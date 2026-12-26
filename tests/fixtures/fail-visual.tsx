import { IconSparkles } from "@tabler/icons-react"; // expect: sparkles-icon

const steps = [
  { step: "01", title: "Connect a repository" }, // expect: zero-padded-number
];

const meta = (a, b) => `${a} · ${b}`; // expect: separator-characters

export function VisualSlop({ isActive, user, plan }) {
  return (
    <main>
      <Sparkles /> {/* expect: sparkles-icon */}
      <span>{user} · {plan}</span> {/* expect: separator-characters */}
      <span>{user} | {plan}</span> {/* expect: separator-characters */}
      <span>Paid &middot; March</span> {/* expect: separator-characters */}
      <span>02</span> {/* expect: zero-padded-number */}
      <span>03 Deploy</span> {/* expect: zero-padded-number */}
      <span>RECENT INVOICES</span> {/* expect: all-caps */}
      <th className="text-xs uppercase">Name</th> {/* expect: all-caps */}
      <button>Submit</button> {/* expect: vague-button */}
      <TextField helperText="Used for receipts" /> {/* expect: input-sublabel */}
      <FormDescription>Used for receipts</FormDescription> {/* expect: input-sublabel */}
      <p className="max-w-prose">Invoices are sent monthly.</p> {/* expect: text-max-width */}
      <div className="border-l-4 border-blue-500 pl-4">Note</div> {/* expect: accent-left-border */}
      <div className="border-l-primary border-l-2">Note</div> {/* expect: accent-left-border */}
      <div style={{ borderLeft: "3px solid #3b82f6" }}>Note</div> {/* expect: accent-left-border */}
      <div className="bg-gradient-to-r from-pink-500">Plan</div> {/* expect: decorative-effect */}
      <div className="shadow-[0_0_40px_rgba(0,0,255,0.4)]">Plan</div> {/* expect: decorative-effect */}
      <span className="size-2 rounded-full bg-green-500 animate-pulse" /> {/* expect: fake-telemetry */}
      <a className={cn("text-sm", isActive && "font-semibold")}>Home</a> {/* expect: weight-shift */}
      <a className="data-[state=active]:font-bold">Home</a> {/* expect: weight-shift */}
      <Line type="monotone" dataKey="total" /> {/* expect: curved-chart */}
      <h2>Where you get them</h2> {/* expect: clause-heading */}
      <h1>Analytics that <em>just works</em></h1> {/* expect: accented-headline */}
      <h1>Analytics that <span className="text-blue-600">just works</span></h1> {/* expect: accented-headline */}
      <p>It knows a promise from a passing thought.</p> {/* expect: personified-product */}
      <p>Something went wrong. Please try again.</p> {/* expect: vague-error */}
      <p>Trusted by 10,000+ teams</p> {/* expect: unsourced-proof */}
      <span>Acme Inc</span> {/* expect: placeholder-data */}
      <a href="/docs">Read the docs →</a> {/* expect: arrow-label */}
      <div className="hover:-translate-y-1">Plan</div> {/* expect: decorative-motion */}
      <h2>Pay for hours, not seats</h2> {/* expect: negative-positive-restatement */}
      <button className="transition-all">Save changes</button> {/* expect: transition-all */}
      <div style={{ transition: "all 200ms" }}>Plan</div> {/* expect: transition-all */}
      <div className="transition-[left,width] duration-200">Plan</div> {/* expect: layout-animation */}
      <div className="duration-200 ease-in">Plan</div> {/* expect: ease-in */}
      <button className="outline-none">Save changes</button> {/* expect: removed-focus */}
      <button onClick={() => remove(id)}><Trash2 className="size-4" /></button> {/* expect: unnamed-control */}
      <a href="/settings"><svg viewBox="0 0 16 16"><path d="M0 0" /></svg></a> {/* expect: unnamed-control */}
      <img src="/team.jpg" /> {/* expect: missing-alt */}
      <div onClick={() => open(id)}>Plan</div> {/* expect: fake-button */}
      <input tabIndex={2} /> {/* expect: positive-tabindex */}
      <meta name="viewport" content="width=device-width, maximum-scale=1" /> {/* expect: blocked-zoom */}
      <div className="rounded-lg border p-4">
        <div className="rounded border p-2">Plan</div> {/* expect: nested-borders */}
      </div>
      <Dialog>
        <AlertDialog>Delete?</AlertDialog> {/* expect: nested-modal */}
      </Dialog>
    </main>
  );
}
