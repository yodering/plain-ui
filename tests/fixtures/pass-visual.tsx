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
      <span>08/29</span>
      <span>LaunchDarkly, Unleash, Flagsmith</span>
      <h2>How to connect</h2>
      <h2>How do I cancel?</h2>
      <h1>Checkout errors <span className="text-muted-foreground">#4127</span></h1>
      <h2>Replace card</h2>
      <p>The new card is used from your next invoice.</p>
      <h2>Resolve incident?</h2>
      <p>Requests are still failing. This stops all pages for the incident.</p>
      <p>Today, not having a phone would lock you out.</p>
      <p>Something went wrong with the Stripe connection. Reconnect your account.</p>
      <a href="/cards">← Cards</a>
      <p>This is what it says so far.</p>
      <option>01</option>
      <code>DELETE | PATCH</code>
      <p>{!deckId && decks.length !== 1 && (<b>{counts[0]}</b>)}</p>
      <p>{ratings.map((r, i) => { return <b key={r}>{Math.round({ n: counts[i]! / 2 }.n)}</b>; })}</p>
      <TextField error={!!error} helperText={error} />
      <blockquote className="border-l-2 border-border pl-4">Quoted reply</blockquote>
      <div className="size-10 animate-pulse rounded-full bg-muted" />
      <div className="shadow-[0_0_0_1px_var(--border)]">Plan</div>
      <a className={cn("font-medium", isActive && "bg-muted")}>Home</a>
      <Line type="linear" dataKey="total" />
      <Card>
        <input className="rounded border" />
      </Card>
      <button className="transition-colors ease-in-out outline-none focus-visible:ring-2">Save changes</button>
      <div className="transition-[height] duration-200">Details</div>
      <button aria-label="Delete key"><Trash2 className="size-4" /></button>
      <button><Trash2 className="size-4" /><span className="sr-only">Delete key</span></button>
      <button><Trans id="save" /></button>
      <button>{label}</button>
      <button {...props}><Trash2 /></button>
      <a href="/"><img src="/logo.svg" alt="Northwind" /></a>
      <img src="/texture.png" alt="" />
      <Image {...image} />
      <div onClick={(e) => e.stopPropagation()}>Menu</div>
      <div role="button" tabIndex={0} onClick={open} onKeyDown={open}>Plan</div>
      <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=10" />
      <div className="fixed inset-0" onClick={() => close()} />
      <div onClick={() => input.current?.focus()}><input aria-label="Search" /></div>
      <DialogContent className="outline-none">Details</DialogContent>
      <Dialog>Rename project</Dialog>
      <AlertDialog>Delete project?</AlertDialog>
    </main>
  );
}
