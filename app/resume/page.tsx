import type { Metadata } from "next";
import Image from "next/image";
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
    <main className="container mx-auto flex min-h-screen flex-col items-center justify-center gap-8 px-4 py-28 text-center text-zinc-100">
      <div className="flex flex-col gap-3">
        <h1 className="text-3xl font-bold tracking-tight md:text-5xl">
          My <span className="text-accent">Resume</span>
        </h1>
        <p className="text-zinc-400">
          A preview of my experience, skills, and selected projects.
        </p>
      </div>

      <Link
        href="/resume.pdf"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open the full resume PDF"
        className="block w-full max-w-5xl overflow-hidden rounded-xl border border-zinc-700 shadow-2xl transition hover:border-accent/70"
      >
        <Image
          src={previewImage}
          alt="Preview of David Uwagbale's resume"
          width={1200}
          height={630}
          priority
          className="h-auto w-full"
        />
      </Link>

      <Button asChild size="lg">
        <Link href="/resume.pdf" target="_blank" rel="noopener noreferrer">
          Open full resume (PDF)
          <ArrowUpRightFromSquareIcon />
        </Link>
      </Button>
    </main>
  );
}
