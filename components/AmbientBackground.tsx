export function AmbientBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -right-36 -top-32 h-96 w-96 rounded-full bg-primary/[0.06] blur-3xl" />
      <div className="absolute -bottom-40 -left-36 h-96 w-96 rounded-full bg-violet-500/[0.05] blur-3xl" />
    </div>
  );
}
