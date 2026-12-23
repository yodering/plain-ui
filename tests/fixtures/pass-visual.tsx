import { useState } from "react";

// Near misses · each line resembles a banned pattern but is fine | keep them passing
export function NearMisses({ isActive, error }) {
  const [card, setCard] = useState<Card>(null);
  const [name, setName] = useState<string | null>(null);
  return (
    <main>
      <title>Billing | Acme</title>
      <title>Billing · Acme</title>
      <p>Include one uppercase letter.</p>
      <span>•••• 4242</span>
      <span>col·lecció</span>
      <span>05 Jan 2026</span>
      <span>HTTP API</span>
      <option>01</option>
      <code>DELETE | PATCH</code>
      <TextField error={!!error} helperText={error} />
      <blockquote className="border-l-2 border-border pl-4">Quoted reply</blockquote>
      <div className="size-10 animate-pulse rounded-full bg-muted" />
      <div className="shadow-[0_0_0_1px_var(--border)]">Plan</div>
      <a className={cn("font-medium", isActive && "bg-muted")}>Home</a>
      <Line type="linear" dataKey="total" />
      <Card>
        <input className="rounded border" />
      </Card>
      <Dialog>Rename project</Dialog>
      <AlertDialog>Delete project?</AlertDialog>
    </main>
  );
}
