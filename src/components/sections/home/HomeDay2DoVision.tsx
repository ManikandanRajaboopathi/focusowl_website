import Image from "next/image";
import { Icon } from "@/components/ui";

/**
 * Company-owned "Our Vision for Day2Do" — premium layout parity with the
 * export's testimonial block, without customer quotes, endorsements,
 * or proven-results claims.
 */
export function HomeDay2DoVision() {
  return (
    <section
      id="day2do-vision"
      className="w-full py-20 md:py-28 bg-white"
      aria-labelledby="day2do-vision-heading"
    >
      <div className="max-w-[1280px] mx-auto px-4 md:px-margin">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 relative">
            <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-200 relative">
              <Image
                src="/images/home-hero-executive.jpg"
                alt="Enterprise team collaborating around multi-screen marketing dashboards in a modern workspace"
                width={512}
                height={279}
                className="w-full h-[420px] object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-5 left-5 right-5 p-4 rounded-xl bg-white/95 backdrop-blur-md border border-slate-100 shadow-md">
                <div className="font-headline text-base font-bold text-slate-900">
                  Day2Do Product Vision
                </div>
                <div className="text-xs font-semibold text-blue-600">
                  Focus Owl Tech • Flagship Platform
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6 lg:pl-6">
            <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">
              <Icon name="visibility" className="text-blue-600 text-base" />
              <span className="text-xs font-bold text-blue-700 uppercase tracking-wide font-headline">
                Our Vision for Day2Do
              </span>
            </div>
            <h2
              id="day2do-vision-heading"
              className="font-headline text-2xl sm:text-3xl font-extrabold text-slate-900 leading-snug tracking-tight"
            >
              We built Day2Do so marketing teams can{" "}
              <span className="text-blue-600 underline decoration-blue-200 underline-offset-4">
                move from scattered tools
              </span>{" "}
              to one calm, coordinated operating system.
            </h2>
            <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
              Our focus is practical: unify calendars, campaigns, approvals, and
              analytics in a single workspace so teams spend less time reconciling
              systems and more time shipping work that matters. Day2Do is the
              flagship expression of that direction—designed for clarity,
              control, and long-term enterprise use.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="bg-slate-50 border border-slate-200/80 p-4 rounded-xl">
                <div className="font-headline text-xl font-bold text-blue-600">
                  Simplicity
                </div>
                <div className="text-xs text-slate-500 font-medium mt-1">
                  One workspace for core marketing workflows
                </div>
              </div>
              <div className="bg-slate-50 border border-slate-200/80 p-4 rounded-xl">
                <div className="font-headline text-xl font-bold text-indigo-600">
                  Coordination
                </div>
                <div className="text-xs text-slate-500 font-medium mt-1">
                  Shared calendars, approvals, and channel plans
                </div>
              </div>
              <div className="bg-slate-50 border border-slate-200/80 p-4 rounded-xl">
                <div className="font-headline text-xl font-bold text-slate-900">
                  Clarity
                </div>
                <div className="text-xs text-slate-500 font-medium mt-1">
                  Attribution and status you can actually read
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

HomeDay2DoVision.displayName = "HomeDay2DoVision";
