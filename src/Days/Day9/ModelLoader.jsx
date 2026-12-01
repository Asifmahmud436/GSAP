export default function ModelLoader({ label = "Loading 3D…" }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-black/80 pointer-events-none">
      <div className="flex flex-col items-center gap-3 text-white/80 text-sm">
        <div
          className="h-8 w-8 rounded-full border-2 border-white/30 border-t-[#faa307] animate-spin"
          role="status"
          aria-label="Loading"
        />
        <span>{label}</span>
      </div>
    </div>
  );
}