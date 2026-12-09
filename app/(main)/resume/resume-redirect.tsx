"use client";

import { useEffect } from "react";

export default function ResumeRedirect() {
  useEffect(() => {
    window.location.replace("/resume.pdf");
  }, []);

  return null;
}
