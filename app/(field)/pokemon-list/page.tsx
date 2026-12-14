import Card from "@/components/Card";
import { list } from "@/lib/pokemon";
export default async function PokemonList() {
  const entries = await list();
  return (
    <>
      <h1>Pokémon list</h1>
      <div className="grid">
        {entries.map((entry) => (
          <Card key={entry.id} entry={entry} from="list" />
        ))}
      </div>
    </>
  );
}
