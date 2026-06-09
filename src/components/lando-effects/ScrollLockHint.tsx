export function ScrollLockHint() {
  return (
    <div className="pointer-events-none fixed right-5 top-1/2 z-[80] hidden -translate-y-1/2 lg:block">
      <div className="rounded-full border border-white/10 bg-white/[0.05] px-4 py-3 text-center text-[10px] font-black uppercase tracking-[0.24em] text-cortex-muted backdrop-blur-xl">
        <span className="block text-cortex-cyan">tap to lock</span>
        <span>back to scroll</span>
      </div>
    </div>
  );
}
