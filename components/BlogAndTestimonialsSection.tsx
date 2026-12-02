"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Quote, X } from "lucide-react";
import {
  BLOG_GUIDES,
  BlogArticle,
  TESTIMONIALS,
} from "@/data/centralTowingContent";
import { SectionHeader } from "@/components/SectionHeader";

export function BlogAndTestimonialsSection() {
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(
    null
  );
  const [activeReviewIdx, setActiveReviewIdx] = useState(0);

  const activeReview = TESTIMONIALS[activeReviewIdx];

  const handlePrev = () => {
    setActiveReviewIdx((prev) =>
      prev === 0 ? TESTIMONIALS.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveReviewIdx((prev) =>
      prev === TESTIMONIALS.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <>
      {/* Band 7: OUR BLOG / ROADSIDE GUIDES */}
      <section id="blog" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeader
            headingLight="OUR"
            headingBold="BLOG"
            subCaption="ST. CLOUD ROADSIDE DISPATCH GUIDES & SERVICE INSIGHTS"
            align="center"
            theme="light"
            accent="orange"
          />

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
            {BLOG_GUIDES.map((post, idx) => (
              <article
                key={post.id}
                className="group flex flex-col overflow-hidden border border-slate-200 bg-white shadow-xs transition-shadow hover:shadow-md"
              >
                <div className="relative h-52 w-full overflow-hidden bg-slate-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={post.image}
                    alt={post.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 text-center">
                  <div>
                    <h3 className="font-heading text-[15px] font-bold leading-snug text-[#1C272B]">
                      {post.title}
                    </h3>
                    <p className="mt-2.5 text-[12.5px] leading-relaxed text-slate-500">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-slate-100 pt-3.5">
                    <div
                      className={`text-[10.5px] font-bold uppercase tracking-[0.14em] ${
                        idx === 1 ? "text-[#F95E17]" : "text-[#1D5FD6]"
                      }`}
                    >
                      {post.dateLabel}
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedArticle(post)}
                      className="mt-2 inline-block cursor-pointer text-[11.5px] font-bold uppercase tracking-wider text-[#1C272B] underline decoration-[#F95E17] decoration-2 underline-offset-4 hover:text-[#F95E17]"
                    >
                      Read Details
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Band 8: Dark #1C272B Testimonial Carousel with Orange + Blue Glow */}
      <section
        id="reviews"
        className="relative overflow-hidden bg-[#1C272B] py-16 text-white sm:py-20"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 30%, rgba(249,94,23,0.38) 0, transparent 42%), radial-gradient(circle at 80% 70%, rgba(29,95,214,0.42) 0, transparent 45%), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "100% 100%, 100% 100%, 72px 72px, 72px 72px",
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6">
          {/* Centered Circular Badge */}
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#F95E17] bg-[#141C20] ring-4 ring-[#1D5FD6]/30 shadow-lg">
            <Quote className="h-7 w-7 text-[#F95E17]" />
          </div>

          <div className="text-[15px] tracking-widest text-[#F95E17]">
            {activeReview.rating}
          </div>

          <div className="mt-4 flex items-center justify-between gap-3 sm:gap-6">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous customer review"
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/25 text-slate-300 transition-colors hover:border-[#F95E17] hover:text-[#F95E17]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <blockquote className="text-[14px] sm:text-[16px] italic leading-relaxed text-slate-200">
              &ldquo;{activeReview.quote}&rdquo;
            </blockquote>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next customer review"
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/25 text-slate-300 transition-colors hover:border-[#60A5FA] hover:text-[#60A5FA]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-5">
            <div className="font-heading text-[13px] font-bold uppercase tracking-widest text-[#F95E17]">
              {activeReview.author}
            </div>
            <div className="text-[11.5px] text-[#93C5FD]">
              {activeReview.sourceLabel}
            </div>
          </div>

          <div className="mt-5 flex items-center justify-center gap-2">
            {TESTIMONIALS.map((t, idx) => (
              <button
                key={t.id}
                type="button"
                aria-label={`Show review ${idx + 1}`}
                onClick={() => setActiveReviewIdx(idx)}
                className={`h-2 cursor-pointer rounded-full transition-all ${
                  idx === activeReviewIdx
                    ? "w-6 bg-[#F95E17]"
                    : "w-2 bg-[#60A5FA]/40 hover:bg-[#60A5FA]"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Blog Article Reader Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto bg-white shadow-2xl">
            <div className="relative h-56 w-full bg-[#1C272B]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={selectedArticle.image}
                alt={selectedArticle.title}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                aria-label="Close article"
                className="absolute right-3 top-3 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#1C272B]/85 text-white hover:bg-[#F95E17]"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>
            <div className="p-6 space-y-3">
              <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#1D5FD6]">
                {selectedArticle.dateLabel}
              </div>
              <h3 className="font-heading text-[20px] font-bold text-[#1C272B]">
                {selectedArticle.title}
              </h3>
              {selectedArticle.fullText.map((para, i) => (
                <p
                  key={i}
                  className="text-[13.5px] leading-relaxed text-slate-600"
                >
                  {para}
                </p>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
