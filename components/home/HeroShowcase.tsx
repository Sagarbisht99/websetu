export default function HeroShowcase() {
  return (
    <div className="reveal relative" data-delay="3">
      <div
        aria-hidden="true"
        className="absolute inset-8 rounded-[2.5rem] bg-gradient-to-tr from-orange-200/60 via-amber-100/50 to-white/40 blur-2xl"
      />

      <div className="relative mx-auto w-full max-w-[560px]">
        <div className="float-soft absolute -right-2 -top-6 z-20 hidden sm:flex items-center gap-2 rounded-2xl border border-orange-100 bg-white px-3 py-2 shadow-lg">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
            <i className="fa-solid fa-magnifying-glass-chart text-xs" />
          </span>
          <div>
            <div className="text-[11px] font-bold leading-tight text-navy">
              SEO Ready
            </div>
            <div className="text-[10px] leading-tight text-slate-500">
              Fast &amp; mobile friendly
            </div>
          </div>
        </div>

        <div
          className="float-soft absolute -bottom-5 -left-2 z-20 hidden sm:flex items-center gap-2 rounded-2xl border border-orange-100 bg-white px-3 py-2 shadow-lg"
          style={{ animationDelay: "1.2s" }}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-100 text-accent">
            <i className="fa-solid fa-users text-xs" />
          </span>
          <div>
            <div className="text-[11px] font-bold leading-tight text-navy">
              150+ Clients
            </div>
            <div className="text-[10px] leading-tight text-slate-500">
              Businesses served
            </div>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-t-[18px] rounded-b-[8px] border-[9px] border-b-[12px] border-slate-800 bg-slate-900 shadow-[0_28px_60px_-18px_rgba(36,26,18,0.5)]">
          <div className="overflow-hidden rounded-[8px] bg-white">
            <div className="flex items-center gap-1.5 border-b border-slate-200 bg-slate-100 px-3 py-2">
              <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
              <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
              <span className="h-2 w-2 rounded-full bg-[#28c840]" />
              <div className="mx-auto flex w-[62%] items-center justify-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-[3px] text-[8px] text-slate-500">
                <i className="fa-solid fa-lock text-[7px] text-emerald-600" />
                www.yourbusiness.com
              </div>
            </div>

            <div className="bg-[#FFFBF7]">
              <div className="flex items-center justify-between gap-2 border-b border-orange-100 bg-white px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="flex h-5 w-5 items-center justify-center rounded-md bg-accent text-white">
                    <i className="fa-solid fa-bolt text-[9px]" />
                  </span>
                  <span className="text-[10px] font-extrabold tracking-tight text-navy">
                    Your<span className="text-accent">Brand</span>
                  </span>
                </div>
                <div className="flex items-center gap-2.5 text-[8px] font-semibold text-slate-500">
                  <span className="text-accent">Home</span>
                  <span>Services</span>
                  <span>About</span>
                  <span>Contact</span>
                </div>
                <span className="rounded-full bg-accent px-2.5 py-1 text-[8px] font-bold text-white">
                  Get a Quote
                </span>
              </div>

              <div className="grid grid-cols-[1.05fr_0.95fr] gap-3 px-4 py-4">
                <div className="flex flex-col justify-center">
                  <span className="w-fit rounded-full border border-orange-200 bg-orange-50 px-2 py-0.5 text-[7px] font-bold uppercase tracking-wide text-orange-700">
                    Web Design &amp; Development
                  </span>
                  <div className="mt-2 text-[15px] font-extrabold leading-[1.15] text-navy">
                    Grow Your Business with a Website That Works
                  </div>
                  <div className="mt-1.5 text-[8px] leading-[1.5] text-slate-500">
                    Fast, modern and mobile-friendly websites designed to turn
                    visitors into customers.
                  </div>
                  <div className="mt-2.5 flex items-center gap-2">
                    <span className="rounded-md bg-accent px-2.5 py-1 text-[8px] font-bold text-white">
                      Get Started
                    </span>
                    <span className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[8px] font-bold text-navy">
                      View Work
                    </span>
                  </div>
                  <div className="mt-3 flex items-center gap-3 text-[7px] font-semibold text-slate-500">
                    <span>
                      <b className="text-navy">150+</b> Projects
                    </span>
                    <span>
                      <b className="text-navy">5★</b> Rated
                    </span>
                    <span>
                      <b className="text-navy">24/7</b> Support
                    </span>
                  </div>
                </div>

                <div className="relative min-h-[152px] overflow-hidden rounded-xl bg-gradient-to-br from-accent via-orange-500 to-amber-400 p-3">
                  <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-white/20" />
                  <div className="absolute -bottom-10 -left-8 h-24 w-24 rounded-full bg-white/10" />
                  <div className="relative rounded-lg bg-white p-2.5 shadow-md">
                    <div className="flex items-center justify-between">
                      <span className="text-[7px] font-bold text-navy">
                        Monthly Leads
                      </span>
                      <span className="text-[7px] font-bold text-emerald-600">
                        +48%
                      </span>
                    </div>
                    <div className="mt-1 flex items-end justify-between">
                      <span className="text-[18px] font-extrabold leading-none text-navy">
                        2,480
                      </span>
                      <div className="flex h-8 items-end gap-[3px]">
                        {[35, 55, 40, 70, 60, 90, 100].map(
                          (height, barIndex) => (
                            <span
                              key={barIndex}
                              className="w-[5px] rounded-t-sm bg-accent/80"
                              style={{ height: `${height}%` }}
                            />
                          ),
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="relative mt-2 ml-auto w-[76%] rounded-lg bg-white/95 p-2 shadow-md backdrop-blur">
                    <div className="flex items-center gap-1.5">
                      <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                        <i className="fa-solid fa-check text-[6px]" />
                      </span>
                      <span className="text-[7px] font-bold text-navy">
                        New Website Enquiry
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full rounded bg-slate-200" />
                    <div className="mt-1 h-1.5 w-2/3 rounded bg-slate-200" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 border-t border-orange-100 bg-white px-4 py-2.5">
                {[
                  { icon: "fa-pen-ruler", label: "Web Design" },
                  { icon: "fa-chart-line", label: "SEO & Ads" },
                  { icon: "fa-headset", label: "Support" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-1.5">
                    <span className="flex h-5 w-5 items-center justify-center rounded-md bg-orange-50 text-accent">
                      <i className={`fa-solid ${item.icon} text-[8px]`} />
                    </span>
                    <span className="text-[8px] font-bold text-navy">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="relative mx-auto -mt-px -ml-[4%] h-3.5 w-[108%] rounded-b-2xl bg-gradient-to-b from-slate-200 via-slate-300 to-slate-400 shadow-xl">
          <div className="absolute left-1/2 top-0 h-1.5 w-20 -translate-x-1/2 rounded-b-full bg-slate-500/40" />
        </div>
      </div>
    </div>
  );
}
