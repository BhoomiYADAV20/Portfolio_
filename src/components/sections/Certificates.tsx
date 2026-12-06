import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Award, FileText } from 'lucide-react';
import {
  CertificateCategory,
  CertificateItem,
  certificates,
} from '../../data/certificates';
import { SectionHeader } from '../ui/SectionHeader';
import { HudFrame } from '../ui/HudFrame';
import { TiltSheenCard } from '../ui/TiltSheenCard';
import { DocumentLightbox } from '../ui/DocumentLightbox';

interface CertificatesProps {
  showPlaceholders: boolean;
}

export const Certificates: React.FC<CertificatesProps> = ({
  showPlaceholders,
}) => {
  const [activeCategory, setActiveCategory] = useState<'All' | CertificateCategory>('All');
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);

  const hasEntries = certificates.length > 0;
  const hasAnyCredentialUrl = certificates.some((c) => Boolean(c.credentialUrl));

  const categories = useMemo(() => {
    const existing = Array.from(new Set(certificates.map((c) => c.category)));
    return ['All', ...existing] as ('All' | CertificateCategory)[];
  }, []);

  const visibleCerts = useMemo(() => {
    if (activeCategory === 'All') return certificates;
    return certificates.filter((c) => c.category === activeCategory);
  }, [activeCategory]);

  const navigateCert = (dir: 'prev' | 'next') => {
    if (!selectedCert || visibleCerts.length === 0) return;
    const idx = visibleCerts.findIndex((c) => c.id === selectedCert.id);
    if (idx === -1) return;
    const nextIdx =
      dir === 'next'
        ? (idx + 1) % visibleCerts.length
        : (idx - 1 + visibleCerts.length) % visibleCerts.length;
    setSelectedCert(visibleCerts[nextIdx]);
  };

  if (!hasEntries && !showPlaceholders) {
    return null;
  }

  return (
    <section
      id="certificates"
      className="bg-blush/65 py-20 sm:py-24 lg:py-28 border-t border-[var(--border-hairline)]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-10 lg:px-14">
        <SectionHeader
          title="Proof of practice."
          eyebrow="06 / CERTIFICATES"
          badge={
            hasEntries ? (
              <span className="border border-raspberry/40 bg-[var(--surface-elevated)] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-cherry">
                {certificates.length}{' '}
                {certificates.length === 1 ? 'certificate' : 'certificates'}
              </span>
            ) : null
          }
        />

        {/* Intro line shown ONLY when real entries exist; never claims "verified" unless credentialUrl exists */}
        {hasEntries && (
          <p className="mb-10 max-w-2xl text-sm sm:text-base leading-relaxed text-charcoal">
            {hasAnyCredentialUrl
              ? 'Verified learning and internship credentials.'
              : 'Documented internship and learning credentials.'}
          </p>
        )}

        {/* Category Filter Bar — hidden when fewer than 3 entries */}
        {certificates.length >= 3 && (
          <div
            className="mb-10 flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter certificates by category"
          >
            {categories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] border transition-colors ${
                    active
                      ? 'gradient-btn-sweep text-ivory border-raspberry'
                      : 'bg-[var(--surface-elevated)] text-charcoal border-[var(--border-hairline)] hover:border-raspberry'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        )}

        {/* Real Certificate Cards OR Empty Placeholder Slots */}
        {hasEntries ? (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start"
          >
            {visibleCerts.map((cert, idx) => (
              <motion.div
                layout
                key={cert.id}
                className={idx % 3 === 1 ? 'lg:mt-8' : ''}
              >
                <TiltSheenCard cursorLabel="View" className="group">
                  <HudFrame scanOnHover>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedCert(cert);
                      }}
                      className="w-full text-left border border-[var(--border-hairline)] bg-ivory p-5 transition-colors hover:border-raspberry focus-visible:outline focus-visible:outline-2 focus-visible:outline-raspberry"
                    >
                      {/* Thumbnail */}
                      <div className="relative h-48 w-full overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-cream mb-4 certificate-thumbnail">
                        {(cert.fileType === 'image' ? cert.file : cert.thumbnail) && <img src={cert.fileType === 'image' ? cert.file : cert.thumbnail} alt={cert.fileType === 'image' ? `${cert.title} certificate` : ''} width={600} height={420} loading="lazy" className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]" onError={(event) => { event.currentTarget.style.display = 'none'; event.currentTarget.parentElement?.classList.add('thumbnail-missing'); }} />}
                        <span className={`certificate-thumb-fallback ${(cert.fileType === 'image' ? cert.file : cert.thumbnail) ? '' : 'is-visible'}`} aria-hidden="true"><FileText className="h-7 w-7 text-raspberry" /></span>
                        {(cert.fileType === 'image' ? cert.file : cert.thumbnail) && <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#4B1728]/20 via-transparent to-[#D6336C]/15" />}
                      </div>

                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="border border-[var(--border-hairline)] bg-cream px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-raspberry">
                          {cert.category}
                        </span>
                        {cert.issueDate && (
                          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-charcoal-muted">
                            {cert.issueDate}
                          </span>
                        )}
                      </div>

                      <h3 className="font-serif text-2xl leading-snug text-cherry group-hover:text-raspberry transition-colors">
                        {cert.title}
                      </h3>

                      <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-charcoal-muted">
                        {cert.issuer}
                      </p>

                      {cert.description && (
                        <p className="mt-3 text-xs leading-relaxed text-charcoal-muted">
                          {cert.description}
                        </p>
                      )}

                      {cert.skills && cert.skills.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[var(--border-hairline)] pt-3">
                          {cert.skills.map((sk) => (
                            <span
                              key={sk}
                              className="bg-cream px-2 py-0.5 font-mono text-[10px] text-charcoal"
                            >
                              {sk}
                            </span>
                          ))}
                        </div>
                      )}
                    </button>
                  </HudFrame>
                </TiltSheenCard>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 items-start">
            {[0, 1, 2].map((slot) => (
              <div
                key={slot}
                className={slot === 1 ? 'md:mt-6' : ''}
              >
                <HudFrame bracketColor="border-raspberry/45">
                  <div className="border border-raspberry/50 bg-[var(--surface-elevated)] p-6 min-h-[260px] flex flex-col items-center justify-center text-center">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center border border-raspberry/45 text-raspberry">
                      <Award className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-raspberry mb-2">
                      Placeholder Slot 0{slot + 1}
                    </span>
                    <p className="text-xs leading-relaxed text-charcoal-muted max-w-xs">
                      Certificate slot &#x2014; add a file to{' '}
                      <code className="font-mono text-[11px] text-cherry">
                        /public/certificates/
                      </code>{' '}
                      and an entry in{' '}
                      <code className="font-mono text-[11px] text-cherry">
                        /src/data/certificates.ts
                      </code>
                      .
                    </p>
                  </div>
                </HudFrame>
              </div>
            ))}
          </div>
        )}
      </div>

      <DocumentLightbox item={selectedCert?.file ? { title: selectedCert.title, issuer: selectedCert.issuer, category: selectedCert.category, file: selectedCert.file, fileType: selectedCert.fileType, credentialUrl: selectedCert.credentialUrl } : null} onClose={() => setSelectedCert(null)} onNavigate={navigateCert} />
    </section>
  );
};
