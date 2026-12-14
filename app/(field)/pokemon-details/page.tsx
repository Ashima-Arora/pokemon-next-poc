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
  const returnTo =
    from === "random"
      ? { href: "/random-pokemon", label: "random Pokémon" }
      : from === "favourite"
        ? { href: "/favourite-pokemon", label: "favourite Pokémon" }
        : { href: "/pokemon-list", label: "Pokémon list" };
  return (
    <>
      <Link className="back" href={returnTo.href}>
        ← Back to {returnTo.label}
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
            {pokemon.abilities.map(({ ability }) => (
              <li key={ability.name}>{ability.name.replaceAll("-", " ")}</li>
            ))}
          </ul>
        </section>
      </article>
    </>
  );
}
