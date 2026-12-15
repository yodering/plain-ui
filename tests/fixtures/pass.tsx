import React from "react";

// Clean App UI: single plain heading, direct controls, helper text only for real side effects
export function SettingsPage() {
  return (
    <main>
      <h1>Notifications</h1>

      <section>
        <h2>Email digests</h2>
        <label>
          <span>Daily summary</span>
          <input type="checkbox" />
        </label>
      </section>

      <section>
        <h2>Public profile</h2>
        <label>
          <span>Make projects public</span>
          <input type="checkbox" />
        </label>
        <p>Anyone with your link can view these projects.</p>
      </section>

      <section>
        <h2>API keys</h2>
        <p>No API keys yet.</p>
        <button>Create key</button>
      </section>

      <form>
        <label htmlFor="email">Billing email</label>
        <input id="email" placeholder="alex@company.com" />
        <button type="submit">Save changes</button>
      </form>

      <div role="alert">
        <p>Could not save changes. Check your connection and try again.</p>
      </div>

      <dialog>
        <h3>Delete API key?</h3>
        <p>Active requests using this key will fail immediately.</p>
        <button>Cancel</button>
        <button>Delete key</button>
      </dialog>
    </main>
  );
}
