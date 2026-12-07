import { siteConfig } from "@/config/site";
import { Car, Truck, Fuel, Phone } from "lucide-react";

const { car: carFuels, truck: truckFuels } = siteConfig.fuelTypes;

export function FuelSection() {
  return (
    <section id="fuel" className="relative py-24 md:py-32 px-5 md:px-8 bg-midnight-50 overflow-hidden">
      {/* Decorative glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-sinclair-green/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-sinclair-red/4 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-sinclair-green/25 bg-sinclair-green/8 mb-6">
            <Fuel size={12} className="text-sinclair-green" />
            <span className="text-sinclair-green text-[11px] font-semibold uppercase tracking-[0.2em]">At The Pump</span>
          </div>
          <h2 className="text-white mb-4">Fuel We Carry</h2>
          <p className="text-white/55 text-base max-w-md mx-auto">
            Every grade on-site, 24 hours a day — including E85 flex fuel.
          </p>
        </div>

        {/* E85 callout — the single most common question on the phone */}
        <div className="max-w-5xl mx-auto mb-6">
          <div className="rounded-2xl border border-sinclair-green/30 bg-sinclair-green/[0.07] px-6 py-5 flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-sinclair-green/15 border border-sinclair-green/25 flex items-center justify-center flex-shrink-0">
              <span className="text-sinclair-green font-black text-base">E85</span>
            </div>
            <div className="flex-1">
              <p className="text-white font-bold text-lg">Yes, we have E85.</p>
              <p className="text-white/55 text-sm">
                E85 flex fuel is available at the pump every day — no need to call ahead.
              </p>
            </div>
          </div>
        </div>

        {/* Grade boards */}
        <div className="grid lg:grid-cols-2 gap-4 md:gap-6 max-w-5xl mx-auto">
          {/* Car board */}
          <div className="rounded-2xl border border-white/[0.06] overflow-hidden bg-midnight-100">
            <div className="flex items-center gap-3 px-7 py-5 border-b border-white/[0.05] bg-sinclair-green/8">
              <Car size={18} className="text-sinclair-green" />
              <span className="text-white font-semibold text-sm uppercase tracking-widest">Passenger Vehicles</span>
            </div>
            <div className="p-4 space-y-3">
              {carFuels.map((fuel) => (
                <div
                  key={fuel.grade}
                  className="flex items-center gap-4 p-5 rounded-xl border border-white/[0.04] hover:border-sinclair-green/20 hover:bg-sinclair-green/[0.04] transition-all duration-200"
                >
                  <div className="w-11 h-11 rounded-lg bg-sinclair-green/10 border border-sinclair-green/15 flex items-center justify-center flex-shrink-0">
                    <span className="text-sinclair-green font-black text-xs">{fuel.grade}</span>
                  </div>
                  <p className="text-white/80 font-medium text-sm">{fuel.name}</p>
                  {"highlight" in fuel && fuel.highlight && (
                    <span className="ml-auto text-[10px] font-bold uppercase tracking-[0.15em] text-sinclair-green border border-sinclair-green/30 rounded-full px-2.5 py-1">
                      Available
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Truck board */}
          <div className="rounded-2xl border border-white/[0.06] overflow-hidden bg-midnight-100">
            <div className="flex items-center gap-3 px-7 py-5 border-b border-white/[0.05] bg-white/[0.03]">
              <Truck size={18} className="text-gold" />
              <span className="text-white font-semibold text-sm uppercase tracking-widest">Commercial Trucks</span>
            </div>
            <div className="p-4 space-y-3">
              {truckFuels.map((fuel) => (
                <div
                  key={fuel.grade}
                  className="flex items-center gap-4 p-5 rounded-xl border border-white/[0.04] hover:border-gold/20 hover:bg-gold/[0.03] transition-all duration-200"
                >
                  <div className="w-11 h-11 rounded-lg bg-gold/10 border border-gold/15 flex items-center justify-center flex-shrink-0">
                    <span className="text-gold font-black text-xs">{fuel.grade}</span>
                  </div>
                  <p className="text-white/80 font-medium text-sm">{fuel.name}</p>
                </div>
              ))}
              <div className="px-5 pt-1 pb-2">
                <p className="text-white/40 text-xs leading-relaxed">
                  High-flow diesel lanes with DEF right at the pump.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Pricing note */}
        <div className="text-center mt-10">
          <a
            href={`tel:${siteConfig.phone}`}
            className="inline-flex items-center gap-3 border border-white/15 hover:border-sinclair-green/40 hover:bg-sinclair-green/[0.05] text-white/80 hover:text-white font-semibold px-6 py-3 rounded-xl transition-all duration-200 text-sm"
          >
            <Phone size={15} className="text-sinclair-green" />
            Call for today&apos;s prices — {siteConfig.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
