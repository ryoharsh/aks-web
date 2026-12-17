import Link from "next/link";
import DocumentShell from "./components/document-shell";

export default function NotFound() {
  return (
    <DocumentShell route="404">
      <h1>Page not found</h1>
      <p className="mt-6">
        This link may be out of date. <Link href="/">Return to Aks →</Link>
      </p>
    </DocumentShell>
  );
}
