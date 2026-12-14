"use client";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { logout } from "@/app/actions";
export default function Header() {
  const path = usePathname();
  const from = useSearchParams().get("from");
  const random =
    path === "/random-pokemon" ||
    (path === "/pokemon-details" && from === "random");
  return (
    <header>
      <div className="bar">
        <strong>Pokédex</strong>
        <nav aria-label="Field guide">
          <a
            href="/random-pokemon"
            aria-current={random ? "location" : undefined}
          >
            Random
          </a>
          <Link
            href="/pokemon-list"
            aria-current={!random ? "location" : undefined}
          >
            Pokémons
          </Link>
        </nav>
        <form action={logout}>
          <button className="quiet">Log out</button>
        </form>
      </div>
    </header>
  );
}
