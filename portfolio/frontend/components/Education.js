"use client";

import ActionIcon from "@/frontend/components/ActionIcon";
import { useState } from "react";
import { ArrowUpRight, BookOpen, CalendarDays, GraduationCap, MapPin } from "lucide-react";
import DetailModal from "@/frontend/components/DetailModal";
import MediaPreview from "@/frontend/components/MediaPreview";
import SafeImage, { LogoFallback } from "@/frontend/components/SafeImage";
import OrganizationLogo from "@/frontend/components/OrganizationLogo";
import { documentationImages, documentationFiles } from "@/frontend/lib/documentation";
import DocumentationFiles from "@/frontend/components/DocumentationFiles";
import { withRecoveredDocumentation } from "@/frontend/lib/recovered-documentation";
import { externalUrl } from "@/frontend/lib/urls";

function educationLogoSource(item = {}) {
  return String(item.logo || item.institutionLogo || item.schoolLogo || item.campusLogo || "").trim();
}

export default function Education({ items = [], section = {} }) {
  const [selected, setSelected] = useState(null);
  const [preview, setPreview] = useState(null);
  if (!items.length) return null;
  const displayItems = items.map((item) => withRecoveredDocumentation(item, "education"));

  return (
    <section id="pendidikan" className="section-pad scroll-mt-28 py-14 sm:scroll-mt-32 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="flex min-w-0 items-end justify-between gap-3 sm:gap-6">
          <div>
            <p className="eyebrow">{section.eyebrow || "Academic journey"}</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-5xl">{section.title || "Pendidikan"}</h2>
          </div>
          <SafeImage src="/illustrations/graduation-cap-3d.webp" alt="" sizes="112px" className="h-14 w-16 shrink-0 sm:h-24 sm:w-28" imgClassName="object-contain" fallback={<GraduationCap size={64} className="text-muted" />} />
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:gap-5">
          {displayItems.map((item) => {
            const logoSrc = educationLogoSource(item);
            const thumbnails = documentationImages(item).slice(0, 3);

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelected(item)}
                className="edge-card glass group grid w-full min-w-0 grid-cols-1 gap-4 rounded-2xl p-4 text-left hover:-translate-y-0.5 hover:shadow-glass-lg sm:gap-6 sm:p-7 lg:grid-cols-[minmax(0,1fr)_auto]"
              >
                <div className={`grid min-w-0 gap-x-3 gap-y-3 sm:gap-x-4 ${logoSrc ? "grid-cols-[auto_minmax(0,1fr)]" : "grid-cols-1"}`}>
                  {logoSrc && (
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-line bg-surface p-2 sm:h-16 sm:w-16">
                      <OrganizationLogo
                        src={logoSrc}
                        alt={`Logo ${item.institution}`}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full"
                        imgClassName="h-full w-full object-contain"
                        fallback={<LogoFallback label={item.institution} icon={GraduationCap} />}
                      />
                    </span>
                  )}
                  <div className="min-w-0 break-words">
                    <span className="inline-block rounded-full bg-emerald-soft px-3 py-1 font-mono text-xs text-emerald-deep">{item.period}</span>
                    <h3 className="mt-2.5 font-display text-xl font-semibold text-ink sm:text-2xl">{item.degree}</h3>
                    <p className="mt-1 text-base font-semibold text-emerald-deep">{item.institution}</p>
                  </div>
                  <div className={`col-span-full min-w-0 ${logoSrc ? "sm:col-start-2" : ""}`}>
                    <p className="max-w-3xl break-words text-sm leading-relaxed text-muted">{item.description}</p>
                    {thumbnails.length > 0 && (
                      <div className="mt-4 grid max-w-[17rem] grid-cols-3 gap-2">
                        {thumbnails.map((src, imageIndex) => (
                          <span key={`${src}-${imageIndex}`} className="block aspect-[4/3] min-w-0 overflow-hidden rounded-lg border border-line bg-surface">
                            <SafeImage
                              src={src}
                              alt=""
                              loading="lazy"
                              decoding="async"
                              sizes="80px"
                              className="h-full w-full"
                              imgClassName="h-full w-full object-cover"
                            />
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex min-w-0 flex-wrap items-center justify-between gap-x-3 gap-y-2 border-t border-line/60 pt-3 lg:flex-col lg:items-end lg:border-0 lg:pt-0">
                  {item.location && (
                    <span className="inline-flex items-center gap-1.5 text-sm text-muted">
                      <MapPin size={15} /> {item.location}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition group-hover:text-emerald">
                    Buka detail <ActionIcon icon={ArrowUpRight} small />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <DetailModal open={Boolean(selected)} onClose={() => setSelected(null)} eyebrow={section.detailEyebrow || "Riwayat pendidikan"} title={selected?.institution} size="wide">
        {selected && (
          <div className="space-y-7">
            <div className="grid gap-5 rounded-2xl border border-line bg-surface p-5 sm:grid-cols-[80px_minmax(0,1fr)] sm:p-6">
              <button type="button" disabled={!educationLogoSource(selected)} onClick={() => setPreview({ src: educationLogoSource(selected), title: `Logo ${selected.institution}` })} aria-label={`Preview logo ${selected.institution}`} className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl border border-line bg-surface">
                {educationLogoSource(selected) ? (
                  <OrganizationLogo
                    src={educationLogoSource(selected)}
                    alt={`Logo ${selected.institution}`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full"
                    imgClassName="h-full w-full object-contain p-2"
                    fallback={<LogoFallback label={selected.institution} icon={GraduationCap} />}
                  />
                ) : (
                  <GraduationCap size={34} className="text-emerald-deep" />
                )}
              </button>
              <div>
                <p className="font-display text-xl font-semibold text-ink">{selected.degree}</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-4 py-2 text-sm text-muted">
                    <CalendarDays size={15} /> {selected.period}
                  </span>
                  {selected.location && (
                    <span className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-4 py-2 text-sm text-muted">
                      <MapPin size={15} /> {selected.location}
                    </span>
                  )}
                  {(selected.grade || selected.gradeScale) && (
                    <span className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-4 py-2 text-sm text-muted">
                      Nilai: {[selected.grade, selected.gradeScale].filter(Boolean).join(" / ")}
                    </span>
                  )}
                </div>
              </div>
            </div>
            <section>
              <h3 className="flex items-center gap-2 border-b border-emerald/25 pb-3 font-display text-xl font-semibold text-ink">
                <BookOpen size={19} className="text-emerald" /> Fokus Pembelajaran
              </h3>
              <p className="mt-4 whitespace-pre-line text-sm leading-7 text-muted">{selected.focus || selected.description}</p>
            </section>
            {selected.activities && (
              <section>
                <h3 className="border-b border-emerald/25 pb-3 font-display text-xl font-semibold text-ink">Aktivitas & Pencapaian</h3>
                <p className="mt-4 whitespace-pre-line text-sm leading-7 text-muted">{selected.activities}</p>
              </section>
            )}
            {(documentationImages(selected).length > 0 || documentationFiles(selected).length > 0) && (
              <section>
                <h3 className="border-b border-emerald/25 pb-3 font-display text-xl font-semibold text-ink">Dokumentasi Pendidikan</h3>
                {selected.recoveredDocumentationLabel && (
                  <p className="mt-3 text-xs text-muted">{selected.recoveredDocumentationLabel}</p>
                )}
                {documentationImages(selected).length > 0 && (
                  <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {documentationImages(selected).map((src, index) => (
                      <button
                        key={src}
                        type="button"
                        onClick={() => setPreview({
                          items: documentationImages(selected).map((image, itemIndex) => ({
                            src: image,
                            title: `Dokumentasi pendidikan ${itemIndex + 1}`,
                          })),
                          initialIndex: index,
                          title: `Dokumentasi pendidikan ${index + 1}`,
                        })}
                        className="group overflow-hidden rounded-2xl border border-line bg-surface text-left"
                      >
                        <SafeImage
                          src={src}
                          alt={`Dokumentasi pendidikan ${index + 1}`}
                          loading="lazy"
                          decoding="async"
                          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 320px"
                          className="h-48 w-full"
                          imgClassName="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                      </button>
                    ))}
                  </div>
                )}
                <DocumentationFiles item={selected} onPreview={setPreview} title="Dokumentasi pendidikan" />
              </section>
            )}
            {selected.link && (
              <a href={externalUrl(selected.link)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper">
                Kunjungi institusi <ArrowUpRight size={15} />
              </a>
            )}
          </div>
        )}
      </DetailModal>
      <MediaPreview
        src={preview?.src}
        items={preview?.items}
        initialIndex={preview?.initialIndex || 0}
        title={preview?.title}
        onClose={() => setPreview(null)}
      />
    </section>
  );
}
