import Image from "next/image";
import Link from "next/link";
import { artwork, type Entry } from "@/lib/pokemon";

export default function Card({
  entry: { id, name },
  from,
}: {
  entry: Entry;
  from: "list" | "random";
}) {
  return (
    // console.log("Card render", id, name, from),
    <Link
      className="card"
      prefetch={false}
      href={`/pokemon-details?id=${id}&from=${from}`}
    >
      console.log("Ashima......", id, name, from);
      <div className="plate">
        <Image
          src={artwork(id)}
          alt=""
          width={210}
          height={180}
          unoptimized
          loading="lazy"
        />
      </div>
      <div className="caption">
        <div>
          <small>#{String(id).padStart(3, "0")}</small>
          <h2>{name}</h2>
        </div>
        <span aria-hidden="true">↗</span>
      </div>
    </Link>
  );
}
