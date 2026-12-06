import React, { useState } from 'react';
import {
  ArrowDownToLine,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  Phone,
} from 'lucide-react';
import { profile, siteConfig } from '../../data/profile';
import { sitePhotos } from '../../data/site';
import { PortraitFrame } from '../ui/PortraitFrame';
import { MagneticWrap } from '../ui/MagneticWrap';

interface ContactProps {
  showPlaceholders: boolean;
}

export const Contact: React.FC<ContactProps> = ({ showPlaceholders }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-24 sm:py-28 lg:py-32 text-ivory"
      style={{ backgroundColor: 'var(--contact-surface)' }}
    >
      {/* Subtle vivid wine -> raspberry -> coral gradient ambient wash */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full opacity-25 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, #D6336C 0%, #FF6B81 45%, transparent 72%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-end">
          {/* Contact statement and supporting portrait */}
          <div className="lg:col-span-7">
            <div className="mb-6 flex items-center gap-4">
              <PortraitFrame
                jpg={sitePhotos.supporting3.jpg}
                webp={sitePhotos.supporting3.webp}
                avif={sitePhotos.supporting3.avif}
                alt={sitePhotos.supporting3.alt}
                width={120}
                height={120}
                shape="circle"
                className="h-16 w-16 sm:h-20 sm:w-20 shrink-0 border-[#FF6B81]/50"
                placeholderLabel="bhoomi-3.jpg"
                showPlaceholderNote={false}
              />
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#FFD6C9]">
                07 / GET IN TOUCH
                <span className="caret-blink ml-1 text-coral" aria-hidden="true">
                  _
                </span>
              </p>
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl md:text-[3.75rem] font-normal leading-[1.02] tracking-[-0.025em] text-[#F7F1E9]">
              {profile.contact.headline}
            </h2>
            <p className="mt-6 max-w-xl text-[15px] sm:text-base leading-[1.75] text-[#FFD6C9]/90">
              {profile.contact.subcopy}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <MagneticWrap>
                <a
                  href={`mailto:${profile.contact.email}`}
                  className="inline-flex items-center gap-2.5 bg-[#F7F1E9] px-7 py-3.5 text-sm font-medium tracking-[0.04em] text-[#4B1728] transition-colors hover:bg-[#FFD6C9]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Send an Email</span>
                </a>
              </MagneticWrap>

              <a
                href={profile.contact.resumeUrl}
                download={profile.contact.resumeFilename}
                className="gradient-btn-sweep inline-flex items-center gap-2.5 border border-[#FF6B81]/50 px-6 py-3.5 font-mono text-xs uppercase tracking-[0.14em] text-[#F7F1E9]"
              >
                <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume (PDF)</span>
              </a>
            </div>
          </div>

          {/* Right Direct Links Ledger */}
          <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-[#FFD6C9]/25 pt-8 lg:pt-0 lg:pl-10 space-y-5">
            <div className="flex items-center justify-between gap-3 border-b border-[#FFD6C9]/20 pb-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#FFD6C9]/75">
                  Email
                </p>
                <a
                  href={`mailto:${profile.contact.email}`}
                  className="mt-1 block text-sm sm:text-base text-[#F7F1E9] hover:text-[#FFD6C9] transition-colors"
                >
                  {profile.contact.email}
                </a>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 border border-[#FF6B81]/40 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#FFD6C9] transition-colors hover:border-[#F7F1E9] hover:text-[#F7F1E9]"
                aria-label="Copy email address"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {siteConfig.showPhone && (
              <div className="border-b border-[#FFD6C9]/20 pb-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#FFD6C9]/75">
                  Phone
                </p>
                <a
                  href={`tel:+91${profile.contact.phone}`}
                  className="mt-1 inline-flex items-center gap-2 text-sm sm:text-base text-[#F7F1E9] hover:text-[#FFD6C9] transition-colors"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>+91 {profile.contact.phone}</span>
                </a>
              </div>
            )}

            <div className="border-b border-[#FFD6C9]/20 pb-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#FFD6C9]/75">
                LinkedIn
              </p>
              <a
                href={profile.contact.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-1.5 text-sm sm:text-base text-[#F7F1E9] hover:text-[#FFD6C9] transition-colors"
              >
                <span>{profile.contact.linkedin.label}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            {profile.contact.github.url ? (
              <div className="border-b border-[#FFD6C9]/20 pb-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#FFD6C9]/75">
                  GitHub
                </p>
                <a
                  href={profile.contact.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1.5 text-sm sm:text-base text-[#F7F1E9] hover:text-[#FFD6C9] transition-colors"
                >
                  <span>{profile.contact.github.label}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            ) : (
              showPlaceholders && (
                <div className="border border-[#FF6B81]/45 px-3.5 py-2.5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#FFD6C9]">
                    Placeholder &#xB7; GitHub Profile
                  </p>
                  <p className="mt-0.5 text-xs text-[#FFD6C9]/80">
                    {profile.contact.github.placeholderNote}
                  </p>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
