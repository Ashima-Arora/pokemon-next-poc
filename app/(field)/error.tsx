"use client";
export default function ErrorState({ reset }: { reset: () => void }) {
  return (
    <section role="alert">
      <h1>Pokémon data is unavailable</h1>
      <p>Please check your connection and try again.</p>
      <button onClick={reset}>Try again</button>
    </section>
  );
}
