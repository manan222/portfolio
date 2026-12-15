export default function Loading() {
  return (
    <div className="flex h-screen items-center justify-center bg-[#050816]">
      <div className="flex flex-col items-center gap-6">
        <div className="relative h-16 w-16">
          <div className="absolute inset-0 rounded-full border-4 border-indigo-500/20" />
          <div className="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-indigo-500 border-r-cyan-400 motion-reduce:animate-none" />
        </div>
        <h2 className="tracking-wide text-lg font-semibold text-white">
          Loading Portfolio...
        </h2>
      </div>
    </div>
  );
}
