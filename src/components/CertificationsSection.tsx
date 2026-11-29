import { useEffect, useState } from 'react';
import { Award, ExternalLink, Maximize2, X } from 'lucide-react';
import { CERTIFICATIONS, Certification } from '../data/certifications';
import { MediaFrame } from './MediaFrame';

export function CertificationsSection() {
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);

  useEffect(() => {
    if (!selectedCert) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCert]);

  return (
    <section
      id="certifications"
      className="py-16 sm:py-24 border-b border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400 mb-2">
            Certifications
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white text-balance">
            Verified coursework &amp; technical credentials.
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
            Focused training in Python programming, data structures, and algorithmic problem solving.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {CERTIFICATIONS.map((cert) => (
            <article
              key={cert.id}
              className="group rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#0B1224] overflow-hidden flex flex-col transition-colors duration-150 hover:border-indigo-400/60 dark:hover:border-indigo-500/50"
            >
              {/* Certificate Visual Slot (replaceable with scanned certificate image later) */}
              <button
                type="button"
                onClick={() => setSelectedCert(cert)}
                aria-label={`Inspect ${cert.issuer} ${cert.title} certificate preview`}
                className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 dark:bg-[#060B18] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500"
              >
                <MediaFrame
                  src={cert.imageUrl}
                  alt={cert.imageAlt}
                  fallbackTitle={`${cert.issuer} — ${cert.title}`}
                  className="w-full h-full"
                  imgClassName="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-lg bg-slate-950/75 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-150 backdrop-blur-sm"
                >
                  <Maximize2 className="w-4 h-4" />
                </span>
              </button>

              <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                <div className="space-y-2.5">
                  <div className="inline-flex items-center gap-2 text-xs font-medium text-indigo-600 dark:text-indigo-400">
                    <Award className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Issued by {cert.issuer}</span>
                  </div>

                  <h3 className="font-display text-xl font-semibold text-slate-950 dark:text-white leading-snug">
                    {cert.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {cert.focus}
                  </p>
                </div>

                {cert.credentialUrl && (
                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80">
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-slate-900 dark:text-slate-100 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-indigo-500/60 transition-colors"
                    >
                      <span>View Credential</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Certificate Lightbox Modal */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="relative w-full max-w-2xl rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1224] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedCert(null)}
              aria-label="Close certificate preview"
              className="absolute top-3 right-3 z-10 inline-flex items-center justify-center w-9 h-9 rounded-lg bg-slate-950/75 text-white hover:bg-slate-900 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>

            <div className="aspect-[4/3] w-full bg-slate-100 dark:bg-[#060B18]">
              <MediaFrame
                src={selectedCert.imageUrl}
                alt={selectedCert.imageAlt}
                fallbackTitle={`${selectedCert.issuer} — ${selectedCert.title}`}
                className="w-full h-full"
                imgClassName="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 space-y-2">
              <div className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
                Issued by {selectedCert.issuer}
              </div>
              <h3
                id="cert-modal-title"
                className="font-display text-xl font-semibold text-slate-950 dark:text-white"
              >
                {selectedCert.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300">{selectedCert.focus}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
