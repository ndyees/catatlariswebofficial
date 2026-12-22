import Image from "next/image";

export function HeroDeviceShowcase() {
  return (
    <div className="relative mx-auto flex max-w-xl items-center justify-center py-2">
      {/* Subtle warm halo behind phones */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full bg-[#FFF0D8] opacity-80 blur-3xl"
      />

      <div className="relative flex items-center justify-center">
        {/* Left phone: Kasir */}
        <div className="hidden -mr-8 translate-y-4 -rotate-3 overflow-hidden rounded-[1.75rem] border-[5px] border-[#32190E] bg-[#FFFCF7] shadow-warm-md sm:block">
          <Image
            src="/screenshots/kasir.webp"
            alt="Layar Kasir Catat Laris"
            width={520}
            height={1125}
            priority
            sizes="(max-width: 768px) 160px, 190px"
            className="h-auto w-[165px] lg:w-[185px]"
          />
        </div>

        {/* Center primary phone: Dashboard */}
        <div className="relative z-10 overflow-hidden rounded-[2rem] border-[6px] border-[#32190E] bg-[#FFFCF7] shadow-warm-lg">
          <Image
            src="/screenshots/dashboard.webp"
            alt="Layar Dashboard Catat Laris"
            width={520}
            height={1125}
            priority
            sizes="(max-width: 640px) 240px, 240px"
            className="h-auto w-[235px] sm:w-[225px] lg:w-[240px]"
          />
        </div>

        {/* Right phone: Keuangan */}
        <div className="hidden -ml-8 translate-y-4 rotate-3 overflow-hidden rounded-[1.75rem] border-[5px] border-[#32190E] bg-[#FFFCF7] shadow-warm-md sm:block">
          <Image
            src="/screenshots/keuangan.webp"
            alt="Layar Keuangan Catat Laris"
            width={520}
            height={1125}
            priority
            sizes="(max-width: 768px) 160px, 190px"
            className="h-auto w-[165px] lg:w-[185px]"
          />
        </div>
      </div>
    </div>
  );
}
