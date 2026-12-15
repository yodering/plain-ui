import React from "react";

export function BloatedSettingsPage() {
  return (
    <main>
      <span className="text-xs uppercase tracking-widest text-muted">
        CONFIGURATION
      </span>
      <h1>Notification Settings</h1>
      <p className="text-muted">
        Manage your notification settings and preferences below.
      </p>

      <span className="font-mono uppercase">// 01 — SYSTEM STATUS</span>
      <span className="animate-pulse badge">ACTIVE</span>

      <section>
        <h2>🚀 Dark Mode</h2>
        <p>
          Enable this switch if you prefer a darker color scheme in low light.
        </p>
        <button>Save 3 contacts as known people</button>
      </section>

      <section>
        <h3>Empty Workspace</h3>
        <p>Your workspace is a blank canvas! Ready to bring your ideas to life?</p>
        <input placeholder="Ask me anything about your data..." />
        <input placeholder="Enter your primary email address here" />
      </section>

      <div>
        <p>Oops! Something went a little sideways on our end!</p>
        <p>100% Client-Side WebAssembly Processing</p>
        <p>Are you sure you want to proceed with this action?</p>
      </div>
    </main>
  );
}
