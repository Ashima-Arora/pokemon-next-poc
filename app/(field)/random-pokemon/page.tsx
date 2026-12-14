import { randomInt } from "node:crypto";
import { connection } from "next/server";
import Card from "@/components/Card";
import { list } from "@/lib/pokemon";
export default async function RandomPokemon() {
  await connection();
  const entries = await list();
  return (
    <>
      <h1>Random Pokémon</h1>
      <div className="featured">
        <Card entry={entries[randomInt(entries.length)]} from="random" />
      </div>
    </>
  );
}
