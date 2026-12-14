import Card from "@/components/Card";
import { list } from "@/lib/pokemon";

export default async function FavouritePokemon() {
  const entries = await list();

  return (
    <>
      <p className="eyebrow">Make it your own</p>
      <h1>Who&apos;s your favourite?</h1>
      <p className="intro">Choose a Pokémon to explore its details.</p>
      <div className="grid">
        {entries.map((entry) => (
          <Card key={entry.id} entry={entry} from="favourite" />
        ))}
      </div>
    </>
  );
}
