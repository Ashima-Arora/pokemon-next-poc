import type { ReactNode } from "react";
import "./style.css";
export const metadata = {
  title: "Pokédex · Field guide",
  description: "Explore Pokémon and their abilities.",
};
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
