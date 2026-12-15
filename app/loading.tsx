export default function Loading() {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#050816]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(99,102,241,0.18),_transparent_55%)]" />

      <div className="relative z-10 flex flex-col items-center">
        <div className="relative mb-8 flex h-24 w-24 items-center justify-center rounded-[1.75rem] bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-400 p-[1px]">
          <div className="flex h-full w-full items-center justify-center rounded-[1.65rem] bg-[#070d1c]">
            <span className="bg-gradient-to-r from-indigo-200 via-white to-cyan-200 bg-clip-text text-3xl font-black text-transparent">
              AM
            </span>
          </div>
          <span className="absolute -inset-3 animate-spin rounded-[2rem] border border-indigo-400/25 border-t-cyan-400/60 motion-reduce:animate-none" />
        </div>

        <p className="text-lg font-bold tracking-tight text-white">
          Abdul Manan Ali
        </p>
        <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-gray-500">
          Loading portfolio
        </p>

        <div className="mt-10 h-1 w-48 overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-1/2 animate-pulse rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 motion-reduce:animate-none" />
        </div>
      </div>
    </div>
  );
}
