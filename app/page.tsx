"use client";
import { useActionState } from "react";
import { login } from "./actions";

export default function Login() {
  const [message, action, pending] = useActionState(login, "");
  return (
    <main className="entry">
      <div className="cover">
        <span className="ball" aria-hidden="true" />
        <h1>Pokédex</h1>
        <p>Pokémon field guide</p>
      </div>
      <form action={action} className="login">
        <h2>Trainer login</h2>
        <label>
          Username
          <input name="username" autoComplete="username" required />
        </label>
        <label>
          Password
          <input
            name="password"
            type="password"
            autoComplete="current-password"
            required
          />
        </label>
        {message && <p role="alert">{message}</p>}
        <button disabled={pending}>{pending ? "Logging in…" : "Log in"}</button>
        <small>Demo login · John / 1234</small>
      </form>
    </main>
  );
}
