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
      <div className="rounded-lg border p-4">
        <div className="rounded border p-2">Plan</div> {/* expect: nested-borders */}
      </div>
      <Dialog>
        <AlertDialog>Delete?</AlertDialog> {/* expect: nested-modal */}
      </Dialog>
    </main>
  );
}
