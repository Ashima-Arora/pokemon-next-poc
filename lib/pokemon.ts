const base = "https://pokeapi.co/api/v2/pokemon";
export type Entry = { id: number; name: string };
type Listing = { results: { name: string; url: string }[] };
export type Detail = Entry & { abilities: { ability: { name: string } }[] };

async function read<T>(url: string): Promise<T | null> {
  const response = await fetch(url, {
    next: { revalidate: 86400 },
    signal: AbortSignal.timeout(12000),
  });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error("PokéAPI is unavailable.");
  return response.json() as Promise<T>;
}
export async function list(): Promise<Entry[]> {
  const data = await read<Listing>(`${base}?limit=20`);
  if (!data?.results.length) throw new Error("No Pokémon available.");
  return data.results.map(({ name, url }) => ({
    name,
    id: Number(new URL(url).pathname.split("/").filter(Boolean).at(-1)),
  }));
}
export const detail = (id: number) => read<Detail>(`${base}/${id}`);
export const artwork = (id: number) =>
  id >= 1 && id <= 20
    ? `/art/${id}.svg`
    : `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/${id}.svg`;
