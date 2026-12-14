import Image from "next/image";
import { notFound } from "next/navigation";
import Link from "next/link";
import { artwork, detail } from "@/lib/pokemon";
export default async function PokemonDetails({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { id, from } = await searchParams;
  if (typeof id !== "string" || !/^[1-9]\d{0,5}$/.test(id)) notFound();
  const pokemon = await detail(Number(id));
  if (!pokemon) notFound();
  const random = from === "random";
  return (
    <>
      <Link
        className="back"
        href={random ? "/random-pokemon" : "/pokemon-list"}
      >
        ← Back to {random ? "random Pokémon" : "Pokémon list"}
      </Link>
      <article className="details">
        <div className="plate">
          <Image
            src={artwork(pokemon.id)}
            alt={pokemon.name}
            width={360}
            height={300}
            unoptimized
            loading="lazy"
          />
        </div>
        <section>
          <small>#{String(pokemon.id).padStart(3, "0")}</small>
          <h1>{pokemon.name}</h1>
          <h2>Abilities</h2>
          <ul>
            console.log("Ashima......", pokemon.abilities);
            {pokemon.abilities.map(({ ability }) => (
              <li key={ability.name}>{ability.name.replaceAll("-", " ")}</li>
            ))}
          </ul>
        </section>
      </article>
    </>
  );
}
