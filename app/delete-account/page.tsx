import type { Metadata } from "next";
import DocumentShell from "../components/document-shell";
import { PRIVACY_EMAIL } from "../lib/site";

export const metadata: Metadata = {
  title: "Delete account — Aks",
  description:
    "How to request deletion of your Aks account and data.",
  alternates: { canonical: "/delete-account" },
};

const steps = [
  {
    n: "01",
    t: "Disconnect what you connected (optional)",
    d: "In the app, you can remove any connected calendar, task list, or inbox first. This stops any further syncing right away.",
  },
  {
    n: "02",
    t: "Send a deletion request",
    d: "Contact the developer from the same email address you use with Aks, and say you'd like your account deleted.",
  },
  {
    n: "03",
    t: "Get a confirmation",
    d: "Once your account data has been removed, you'll receive a confirmation that it's done.",
  },
];

export default function DeleteAccountPage() {
  return (
    <DocumentShell route="delete-account">
          <h1>
            Delete your account
          </h1>
          <p className="mt-4 text-[16px] leading-[1.7] text-[#b8b6c0]">
            If you want to leave Aks, you can have your account and its data
            deleted. Here&apos;s how it works.
          </p>

          <ol className="mt-10 border-t border-white/15">
            {steps.map((s) => (
              <li key={s.n} className="flex gap-4 border-b border-white/15 py-5">
                <span className="w-8 shrink-0 font-mono text-[13px] text-[#ffac94]">
                  {s.n}
                </span>
                <div>
                  <p className="text-[15.5px] font-medium text-[#faf9fb]">{s.t}</p>
                  <p className="mt-1 text-[14.5px] leading-[1.65] text-[#b8b6c0]">
                    {s.d}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-8 rounded-3xl border border-white/15 bg-white/5 p-6">
            <p className="text-[15px] font-medium text-[#faf9fb]">
              Request deletion
            </p>
            <p className="mt-1.5 text-[14.5px] leading-[1.65] text-[#b8b6c0]">
              Write to{" "}
              <a
                href={`mailto:${PRIVACY_EMAIL}`}
                className="font-medium break-all text-[#faf9fb] underline underline-offset-4"
              >
                {PRIVACY_EMAIL}
              </a>{" "}
              from the email address you use with Aks, and say you&apos;d like
              your account deleted. Aks is developed by Harsh Kumar Singh at
              Miyal, so your request goes directly to the person who builds it.
            </p>
          </div>

          <div className="mt-10 space-y-8 text-[15.5px] leading-[1.7] text-[#ccc9d3]">
            <section>
              <h2>
                What gets deleted
              </h2>
              <p className="mt-2">
                Your account profile, your Mirror conversations and history,
                and the connections to any services you linked — along with
                anything Aks stored to make those connections work.
              </p>
            </section>
            <section>
              <h2>
                What may be kept
              </h2>
              <p className="mt-2">
                Some records may be kept where the law requires it (for
                example, purchase records). Anything kept this way isn&apos;t
                used for any other purpose.
              </p>
            </section>
          </div>
      </DocumentShell>
  );
}
