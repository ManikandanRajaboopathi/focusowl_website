/**
 * Business-email notification service (Zoho Mail, intended provider).
 *
 * Design (Phase 5):
 * - Config is environment-driven: `ZOHO_MAIL_USER` + `ZOHO_APP_PASSWORD`
 *   (Zoho App Password). If either is missing, notifications return
 *   `{ status: "skipped", reason: "zoho-credentials-not-configured" }` and we
 *   NEVER pretend an email was sent.
 * - `sendViaSmtp` is a small RFC 5321 client (node:net/node:tls) — no extra
 *   dependency; replaceable via env (`ZOHO_SMTP_HOST`).
 * - Recipient: `CONTACT_TO_EMAIL` (or canonical `siteConfig.emails.contact`).
 * - Secrets are never logged.
 *
 * "Do not assume SMTP credentials are available or that the selected Zoho plan
 * supports a particular integration method" — the status field honestly
 * reports sent/failed/skipped so callers can persist accurate notification
 * status.
 */

import { randomUUID } from "node:crypto";
import tls from "node:tls";

import { siteConfig } from "@/lib/site";

export type EmailStatus = "pending" | "sent" | "failed" | "skipped";

export interface EmailResult {
  status: EmailStatus;
  reason?: string;
}

export interface SmtpConfig {
  host: string;
  port: number;
  user: string;
  password: string;
}

const smtpConfig = (): SmtpConfig | null => {
  const user = process.env.ZOHO_MAIL_USER;
  const password = process.env.ZOHO_APP_PASSWORD;
  if (!user || !password) return null;
  return {
    host: process.env.ZOHO_SMTP_HOST ?? "smtp.zoho.com",
    port: 465,
    user,
    password,
  };
};

/* ------------------------------------------------------------------ SMTP --- */

type Waiter = { resolve: (line: string) => void; reject: (err: Error) => void };

/** Minimal SMTP client over an implicit-TLS socket (port 465). */
class SmtpClient {
  private buf = "";
  private waiters: Waiter[] = [];

  constructor(private socket: tls.TLSSocket) {
    socket.on("data", (chunk) => this.onData(chunk));
    socket.on("error", (err) => {
      for (const w of this.waiters.splice(0)) w.reject(err);
    });
    socket.on("close", () => {
      for (const w of this.waiters.splice(0)) {
        w.reject(new Error("SMTP connection closed"));
      }
    });
  }

  private onData(chunk: Buffer): void {
    this.buf += chunk.toString("utf8");
    let idx = this.buf.indexOf("\r\n");
    while (idx >= 0) {
      const line = this.buf.slice(0, idx);
      this.buf = this.buf.slice(idx + 2);
      if (/^\d{3}[ -]/.test(line)) {
        const waiters = this.waiters.splice(0);
        for (const w of waiters) w.resolve(line);
      }
      idx = this.buf.indexOf("\r\n");
    }
  }

  /** Wait for the next final response line without writing a command. */
  wait(): Promise<string> {
    return new Promise((resolve, reject) => {
      this.waiters.push({ resolve, reject });
    });
  }

  send(command: string): Promise<string> {
    const promise = this.wait();
    this.socket.write(`${command}\r\n`);
    return promise;
  }

  close(): void {
    this.socket.end();
  }
}

const isOk = (response: string, codes: number[]): boolean =>
  codes.includes(Number.parseInt(response.slice(0, 3), 10));

async function sendViaSmtp(
  cfg: SmtpConfig,
  to: string,
  subject: string,
  text: string,
): Promise<boolean> {
  const socket = tls.connect({
    host: cfg.host,
    port: cfg.port,
    servername: cfg.host,
    timeout: 10_000, // 10s SMTP operation timeout
  });
  socket.setEncoding("utf8");
  const client = new SmtpClient(socket);
  const from = cfg.user;

  try {
    if (!isOk(await client.wait(), [220])) return false; // greeting
    const ehlo = await client.send("EHLO focus-owl-tech.com");
    if (!isOk(ehlo, [250])) return false;
    // AUTH LOGIN: 334(user) → 334(pass) → 235/250.
    if (!isOk(await client.send("AUTH LOGIN"), [334])) return false;
    if (!isOk(await client.send(Buffer.from(cfg.user).toString("base64")), [334])) return false;
    if (!isOk(await client.send(Buffer.from(cfg.password).toString("base64")), [235, 250])) return false;

    if (!isOk(await client.send(`MAIL FROM:<${from}>`), [250])) return false;
    if (!isOk(await client.send(`RCPT TO:<${to}>`), [250, 251])) return false;
    if (!isOk(await client.send("DATA"), [354])) return false;

    const headers = [
      `From: ${from}`,
      `To: ${to}`,
      `Subject: ${subject}`,
      `Date: ${new Date().toUTCString()}`,
      `Message-ID: <${randomUUID()}@focusowl.tech>`,
      "MIME-Version: 1.0",
      "Content-Type: text/plain; charset=utf-8",
      "",
    ].join("\r\n");
    socket.write(`${headers}\r\n${text}\r\n.\r\n`);
    if (!isOk(await client.wait(), [250])) return false;

    client.send("QUIT").catch(() => undefined);
    return true;
  } catch {
    return false;
  } finally {
    client.close();
  }
}

/* ------------------------------------------------------------ notifications */

/** Honest status: skips when Zoho credentials are not configured. */
export async function notifyBusinessEmail(
  to: string,
  subject: string,
  text: string,
): Promise<EmailResult> {
  const cfg = smtpConfig();
  if (!cfg) {
    return { status: "skipped", reason: "zoho-credentials-not-configured" };
  }
  const sent = await sendViaSmtp(cfg, to, subject, text);
  return sent
    ? { status: "sent" }
    : { status: "failed", reason: "smtp-delivery-failed" };
}

export function contactNotificationSubject(): string {
  return `New enquiry — ${siteConfig.name}`;
}

export function contactNotificationBody(fields: {
  name: string;
  email: string;
  service?: string;
  budget?: string;
  description: string;
}): string {
  const lines = [
    `Name: ${fields.name}`,
    `Email: ${fields.email}`,
    `Service: ${fields.service ?? "Not selected"}`,
  ];
  if (fields.budget) lines.push(`Budget: ${fields.budget}`);
  lines.push("", fields.description);
  return `A new contact enquiry has been received.\n\n${lines.join("\n")}`;
}

export function earlyAccessNotificationSubject(): string {
  return `Day2Do early access — ${siteConfig.name}`;
}

export function earlyAccessNotificationBody(fields: { name?: string; email: string }): string {
  const lines = ["A Day2Do early-access lead has been submitted."];
  if (fields.name) lines.push(`Name: ${fields.name}`);
  lines.push(`Email: ${fields.email}`);
  return lines.join("\n");
}

export function businessEmailRecipient(): string {
  return process.env.CONTACT_TO_EMAIL ?? siteConfig.emails.contact;
}
