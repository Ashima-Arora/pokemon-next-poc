import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { cookieName, isSignedIn } from "@/lib/session";
import Header from "@/components/Header";
export default async function FieldLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (!isSignedIn((await cookies()).get(cookieName)?.value)) notFound();
  return (
    <>
      <Header />
      <main className="field">{children}</main>
    </>
  );
}
