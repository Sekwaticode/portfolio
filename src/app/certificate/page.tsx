import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteNav } from "@/components/site-nav";

export const metadata: Metadata = {
  title: "Certificate | Lebogang Sekwati",
  description: "National Certificate: Information Technology: Systems Development, NQF Level 5.",
};

const DETAILS = [
  { term: "Awarded to", value: "Lebogang Lehlogonolo Sekwati" },
  { term: "Level", value: "NQF Level 5" },
  { term: "Issued by", value: "MICT SETA" },
  { term: "Date of issue", value: "10 July 2024" },
  { term: "Qualification number", value: "NLRD 48872" },
];

export default function CertificatePage() {
  return (
    <>
      <SiteNav />
      <main className="section grid items-start gap-12 pt-32 lg:grid-cols-2 lg:gap-20">
        <div className="lg:sticky lg:top-32">
          <h1 className="section-title">National Certificate</h1>
          <p className="mt-4 text-xl">Information Technology: Systems Development</p>
          <dl className="mt-10 border-t">
            {DETAILS.map(({ term, value }) => (
              <div key={term} className="flex flex-wrap justify-between gap-x-6 gap-y-1 border-b py-4">
                <dt className="label text-muted-foreground">{term}</dt>
                <dd className="font-medium">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-sm text-muted-foreground">
            The ID number is covered for privacy. The original is available on request.
          </p>
          <Link href="/" className="button mt-8">
            Back to portfolio
          </Link>
        </div>
        {/* The ID number is painted over in the file itself. Never publish the original. */}
        <Image
          src="/certificate.webp"
          alt="National Certificate in Information Technology: Systems Development, awarded to Lebogang Lehlogonolo Sekwati by MICT SETA on 10 July 2024"
          width={859}
          height={1297}
          preload
          sizes="(min-width: 1024px) 45vw, 100vw"
          className="h-auto w-full rounded-[var(--radius-card)] border"
        />
      </main>
    </>
  );
}
