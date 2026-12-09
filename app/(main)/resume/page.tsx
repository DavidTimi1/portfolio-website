import type { Metadata } from "next";
import Image from "next/image";
import ResumeRedirect from "./resume-redirect";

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
    <main className="flex min-h-dvh w-full flex-col items-center justify-center gap-6 bg-zinc-900 px-4 py-8 font-sans text-zinc-100">
      <Image
        src={previewImage}
        alt="Preview of David Uwagbale's resume"
        width={1200}
        height={630}
        priority
        className="h-auto w-full max-w-5xl rounded-xl border border-zinc-700"
      />
      <p aria-live="polite">Opening the full resume…</p>
      <a
        href="/resume.pdf"
        className="rounded-full border border-white/20 px-5 py-3 text-sm transition hover:bg-white/10"
      >
        Open the PDF manually
      </a>
      <ResumeRedirect />
    </main>
  );
}
