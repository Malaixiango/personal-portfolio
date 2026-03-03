export function Footer() {
  return (
    <footer className="relative px-6 py-10">
      {/* Glowing divider */}
      <div className="mx-auto mb-8 h-px max-w-5xl bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-xs text-muted-foreground">
          {"Zhijie Liu | AI Product Manager"}
        </p>
        <p className="font-mono text-xs tracking-wider text-muted-foreground/40">
          {"© 2026"}
        </p>
      </div>
    </footer>
  )
}
