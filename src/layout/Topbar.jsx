export default function Topbar() {
  return (
    <header className="glass sticky top-4 z-30 mb-6 flex h-16 items-center justify-between rounded-3xl px-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight">IPL Analytics</h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">Premium match insights & predictions</p>
      </div>
    </header>
  );
}
