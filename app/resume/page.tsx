import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRightFromSquareIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

const title = "Resume | David Uwagbale";
const description =
  "View David Uwagbale's software engineering resume, experience, skills, and projects.";
const previewImage = "/assets/resume-preview.png";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    type: "website",
    title,
    description,
    url: "/resume",
    images: [
      {
        url: previewImage,
        width: 1200,
        height: 630,
        alt: "Preview of David Uwagbale's resume",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [previewImage],
  },
  alternates: {
    canonical: "/resume",
  },
};

export default function ResumePage() {
  return (
    <main className="container mx-auto flex min-h-screen flex-col gap-5 px-4 py-28 text-zinc-100">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
            My <span className="text-accent">Resume</span>
          </h1>
          <p className="mt-2 text-zinc-400">
            View the full document in your browser&apos;s PDF viewer.
          </p>
        </div>
        <Button asChild>
          <Link href="/resume.pdf" target="_blank" rel="noopener noreferrer">
            Open PDF in new tab
            <ArrowUpRightFromSquareIcon />
          </Link>
        </Button>
      </header>

      <iframe
        src="/resume.pdf"
        title="David Uwagbale resume PDF"
        className="h-[calc(100vh-13rem)] min-h-[36rem] w-full rounded-xl border border-zinc-700 bg-white"
      >
        <p className="p-4 text-zinc-900">
          Your browser can&apos;t display embedded PDFs.{" "}
          <Link className="underline" href="/resume.pdf" target="_blank">
            Open the resume PDF
          </Link>
          .
        </p>
      </iframe>
    </main>
  );
}
