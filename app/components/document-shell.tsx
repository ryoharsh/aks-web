import Link from "next/link";
import type { ReactNode } from "react";
import { Brand, Filaments } from "./identity";
import { STUDIO_NAME } from "../lib/site";
import "../home.css";
import "./document.css";

const pages = {
  privacy: "Privacy",
  terms: "Terms",
  "delete-account": "Delete account",
};

export default function DocumentShell({
  route,
  children,
}: {
  route: keyof typeof pages | "404";
  children: ReactNode;
}) {
  return (
    <div className="aks document" id="top">
      <Filaments id="thread" />
      <header>
        <Brand href="/" />
        <Link href="/">← Back home</Link>
      </header>
      <main>
        <nav aria-label="Policies and account">
          {Object.entries(pages).map(([key, label]) => (
            <Link
              key={key}
              href={"/" + key}
              aria-current={route === key ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>
        <article>{children}</article>
      </main>
      <footer>
        <span>© 2026 {STUDIO_NAME}</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </div>
  );
}
