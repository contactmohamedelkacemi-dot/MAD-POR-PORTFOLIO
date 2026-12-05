"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Download, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import ResumeDoodle from "./resume-doodle";

// Mad's compiled PDF lives in /public — regenerate it from the site data when it changes.
const RESUME_PATH = "/Mohamed_El_Kacemi_Resume.pdf";

export default function ResumeView() {
  return (
    <div className="flex min-h-screen flex-col font-sans">
      {/* Hide the global nav on mobile, only while this page is mounted */}
      <style
        dangerouslySetInnerHTML={{
          __html:
            "@media (max-width: 767px){ header { display: none !important; } }",
        }}
      />

      {/* Top bar: back (left) + download (right) */}
      <div className="relative z-50 mx-auto w-full max-w-4xl shrink-0 px-4 pt-16 md:pt-24">
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-4 flex items-center justify-between gap-4"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to portfolio
          </Link>
          <a
            href={RESUME_PATH}
            download="Mohamed_El_Kacemi_Resume.pdf"
            className="relative z-50 hidden cursor-pointer md:inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-black shadow hover:bg-zinc-200"
          >
            <Download className="h-4 w-4" />
            Download PDF
          </a>
        </motion.div>
      </div>

      {/* PDF viewer — centered on mobile (short A4 card), top-aligned on desktop (tall) */}
      <div className="mx-auto w-full max-w-4xl px-3 pb-4 md:hidden">
        {/* Phone: PDF iframes do not render reliably, show a preview image instead */}
        <img src="/assets/resume-preview.png" alt="Mohamed El Kacemi CV preview" className="w-full rounded-2xl bg-white shadow-xl" />
        <div className="mt-4 flex gap-3">
          <a href={RESUME_PATH} download="Mohamed_El_Kacemi_Resume.pdf" className="flex-1 rounded-full bg-white px-4 py-3 text-center text-sm font-semibold text-black">Download PDF</a>
          <a href={RESUME_PATH} target="_blank" rel="noreferrer" className="flex-1 rounded-full border border-white/40 px-4 py-3 text-center text-sm font-semibold">Open PDF</a>
        </div>
      </div>
      <div className="mx-auto hidden w-full max-w-4xl flex-1 items-center justify-center px-2 pb-6 md:flex md:items-start md:px-4 md:pb-24">
        {/* opacity-only animation: a transformed ancestor would trap the fixed doodle FAB */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="aspect-[210/297] w-full overflow-hidden rounded-2xl bg-white shadow-xl"
        >
          <ResumeDoodle
            src={`${RESUME_PATH}#toolbar=0&navpanes=0&view=FitH`}
            title="Mohamed El Kacemi — Résumé"
          />
        </motion.div>
      </div>
    </div>
  );
}
