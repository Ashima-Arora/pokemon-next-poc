import { cookies } from "next/headers";
import { isSignedIn, cookieName } from "@/lib/session";
export default async function Missing() {
  const loggedIn = isSignedIn((await cookies()).get(cookieName)?.value);
  return (
    <main className="field">
      <h1>404</h1>
      <p>Page not found.</p>
      <a href={loggedIn ? "/random-pokemon" : "/"}>Return to field guide</a>
    </main>
  );
}
