import { useState } from 'react';
import { Download, FileText, ExternalLink } from 'lucide-react';
import Reveal from './Reveal';

export default function ResumeSection() {
  const [showPreview, setShowPreview] = useState(false);

  return (
    <section id="resume" className="py-16 border-b border-outline-variant bg-surface">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <Reveal>
          <div className="bg-surface-container-low border border-outline-variant rounded-md p-8 md:p-12 flex flex-col gap-8">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="flex flex-col gap-4 max-w-2xl">
                <div className="w-12 h-1 bg-primary" aria-hidden="true" />
                <div className="inline-flex items-center gap-2 font-label text-label-sm text-primary uppercase">
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  <span>PDF Document · /resume.pdf</span>
                </div>
                <h2 className="font-display text-display-lg text-on-surface tracking-tight">
                  THE FULL PROFILE.
                </h2>
                <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                  Review Sai Tejas R&apos;s academic credentials, technical foundation in C++ and web
                  development, and project work directly from the resume PDF.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setShowPreview((prev) => !prev)}
                  aria-expanded={showPreview}
                  className="inline-flex items-center justify-center gap-2 px-5 py-4 bg-transparent text-on-surface font-label text-label-lg uppercase rounded-sm border border-on-surface transition-colors duration-180 hover:bg-on-surface hover:text-on-charcoal-surface whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-surface"
                >
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  <span>{showPreview ? 'Hide PDF Preview' : 'Preview PDF'}</span>
                </button>

                <a
                  href="/resume.pdf"
                  download="Sai_Tejas_R_Resume.pdf"
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-primary text-on-primary font-label text-label-lg uppercase rounded-sm border border-primary transition-colors duration-180 hover:bg-on-surface hover:border-on-surface whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              </div>
            </div>

            {/* Real PDF Preview Area */}
            {showPreview ? (
              <div className="border border-outline-variant rounded-sm bg-surface overflow-hidden">
                <div className="px-4 py-3 border-b border-outline-variant bg-surface-container flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 font-label text-label-sm text-on-surface uppercase">
                    <FileText className="w-4 h-4 text-primary" aria-hidden="true" />
                    <span>Sai Tejas R — Resume PDF</span>
                  </div>
                  <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-label text-label-sm text-primary uppercase hover:text-on-surface transition-colors"
                  >
                    <span>Open PDF in New Tab</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>

                <object
                  data="/resume.pdf#view=FitH"
                  type="application/pdf"
                  aria-label="Sai Tejas R Resume PDF Preview"
                  className="w-full h-[540px] bg-surface-container-low"
                >
                  <div className="p-8 flex flex-col items-center justify-center text-center gap-4">
                    <FileText className="w-10 h-10 text-primary" aria-hidden="true" />
                    <p className="font-body text-body-md text-on-surface-variant max-w-md">
                      Inline PDF preview is unavailable in this browser view. Use the direct links
                      to open or download the PDF file.
                    </p>
                    <a
                      href="/resume.pdf"
                      download="Sai_Tejas_R_Resume.pdf"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-on-primary font-label text-label-md uppercase rounded-sm hover:bg-on-surface transition-colors"
                    >
                      <Download className="w-4 h-4" aria-hidden="true" />
                      <span>Download /resume.pdf</span>
                    </a>
                  </div>
                </object>
              </div>
            ) : (
              <div className="border border-outline-variant rounded-sm bg-surface p-5 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 bg-surface-container border border-outline-variant rounded-sm flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5 text-primary" aria-hidden="true" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-title text-title-md text-on-surface">
                      Sai_Tejas_R_Resume.pdf
                    </span>
                    <span className="font-body text-body-sm text-on-surface-variant">
                      Hosted at /resume.pdf — click Preview PDF to inspect inline or Download Resume
                      for your copy.
                    </span>
                  </div>
                </div>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-label text-label-md uppercase text-on-surface hover:text-primary transition-colors whitespace-nowrap"
                >
                  <span>Open File</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
