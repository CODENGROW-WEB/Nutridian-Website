import { useState } from 'react'
import BlogSocialShare from './BlogSocialShare'
import Picture from './Picture'

export default function BlogBreederDetail({ onBackToHome, onOpenRequestModal }) {
  const [activeTab, setActiveTab] = useState('article')

  return (
    <section className="w-full bg-[#faf9f6] min-h-screen py-8 sm:py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Top Header & Breadcrumb */}
        <div className="mb-8 flex items-center justify-between">
          <button
            onClick={onBackToHome}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-orange-50 text-slate-800 hover:text-orange-600 font-bold text-xs sm:text-sm border border-slate-300 shadow-xs transition-colors cursor-pointer group"
          >
            <svg
              className="w-4 h-4 transition-transform group-hover:-translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span>Back to Blogs</span>
          </button>

          <div className="text-xs font-semibold text-slate-500">
            <span>Home</span> &nbsp;/&nbsp; <span>Blog</span> &nbsp;/&nbsp; <span className="text-[#ea580c] font-bold">Breeder Nutrition</span>
          </div>
        </div>

        {/* ─────────────────────────────────────────────────────────────
            MAIN ARTICLE CONTENT SECTION (Same layout as 1st & 2nd cards)
            ───────────────────────────────────────────────────────────── */}
        <article id="breeder-article-content" className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-10 lg:p-12 max-w-5xl mx-auto">

          {/* Header Title Bar */}
          <div className="border-b border-slate-200 pb-6 mb-8">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#15803d] tracking-tight">
              BREEDER MALE FERTILITY MANAGEMENT
            </h2>
            <h3 className="text-lg sm:text-xl md:text-2xl font-black italic text-slate-900 mt-1.5 tracking-tight">
              CURRENT BREEDER MALE INFERTILITY ISSUES: REASONS &amp; KEY NUTRIENT RECOMMENDATIONS
            </h3>
            <div className="flex flex-wrap items-center justify-between gap-4 mt-4 pt-3 border-t border-slate-100">
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold text-slate-500">
                <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full font-bold">
                  Breeder Nutrition
                </span>
                <span>&bull;</span>
                <span>WINGSPAN Technical Advisory</span>
                <span>&bull;</span>
                <span>Male Fertility &amp; Hatchability</span>
              </div>

              {/* Exact Share : Facebook, WhatsApp, LinkedIn */}
              <BlogSocialShare
                url="https://nutridian.netlify.app/#blog-breeder"
                title="Current Breeder Male Infertility Issues: Reasons & Key Nutrient Recommendations"
                size="md"
              />
            </div>
          </div>

          {/* Article Layout Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

            {/* Left 8 Columns: Story Text with Drop Cap */}
            <div className="lg:col-span-8 space-y-6 text-slate-700 text-sm sm:text-base leading-relaxed text-justify">

              <p className="leading-relaxed">
                <span className="float-left mr-3.5 mt-1 font-serif text-5xl sm:text-6xl font-bold text-slate-900 leading-none select-none">
                  B
                </span>
                reeder male fertility directly governs flock hatchability and chick output. Addressing <strong className="text-slate-900">current breeder male infertility issues</strong> requires identifying management, pathological, and nutritional bottlenecks early&mdash;especially body weight uniformity, flock ratios, disease pressure, and targeted supplementation of <strong className="text-slate-900">Vitamin A, Vitamin E, and Selenium</strong>.
              </p>

              {/* Section 1: Reasons */}
              <div className="pt-2">
                <h4 className="text-xl sm:text-2xl font-black text-slate-900 mb-4 border-l-4 border-[#ea580c] pl-3 text-left">
                  Key Reasons Behind Male Infertility
                </h4>

                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <h5 className="font-extrabold text-slate-900 text-sm sm:text-base">
                      1) Male Body Weight (BWT) Variation
                    </h5>
                    <p className="mt-1 text-slate-700">
                      Low body weight is directly linked to poor testicular development and reduced sperm formation.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <h5 className="font-extrabold text-slate-900 text-sm sm:text-base">
                      2) Imbalanced Male–Female Ratio
                    </h5>
                    <p className="mt-1 text-slate-700">
                      An improper mating ratio compromises mating efficiency and lowers fertile egg percentages across the house.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <h5 className="font-extrabold text-slate-900 text-sm sm:text-base">
                      3) Nutritional Deficiencies &amp; Dietary Antagonists
                    </h5>
                    <ul className="mt-2 space-y-1.5 list-disc pl-5 text-slate-700">
                      <li>
                        <strong className="text-slate-900">Vitamin E &amp; Selenium deficiency:</strong> Increases oxidative stress, causing poor sperm motility and reduced viability.
                      </li>
                      <li>
                        <strong className="text-slate-900">Excessive calcium supplementation</strong> in the male diet.
                      </li>
                      <li>
                        <strong className="text-slate-900">Mycotoxins:</strong> Impair semen quality and overall fertility.
                      </li>
                      <li>
                        <strong className="text-slate-900">Poor overall nutrition:</strong> Delays testicular growth and maturation.
                      </li>
                    </ul>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <h5 className="font-extrabold text-slate-900 text-sm sm:text-base">
                      4) Age-Related Decline (After 40 Weeks)
                    </h5>
                    <p className="mt-1 text-slate-700">
                      After 40 weeks of age, males naturally experience testicular shrinkage and reduced spermatogenesis, resulting in lower sperm motility, semen volume, and concentration.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <h5 className="font-extrabold text-slate-900 text-sm sm:text-base">
                      5) Disease Factors
                    </h5>
                    <p className="mt-1 text-slate-700">
                      Infectious challenges including <strong className="text-slate-900">IBV</strong>, <strong className="text-slate-900">MG/MS</strong>, <strong className="text-slate-900">E. coli</strong> infections, and respiratory viral challenges significantly impair male reproductive performance.
                    </p>
                  </div>
                </div>
              </div>

              {/* Section 2: Key Nutrients */}
              <div className="pt-4">
                <h4 className="text-xl sm:text-2xl font-black text-slate-900 mb-3 border-l-4 border-[#ea580c] pl-3 text-left">
                  Role of Key Fertility Nutrients
                </h4>

                <ul className="space-y-3 mt-3">
                  <li className="p-3.5 rounded-xl bg-orange-50/60 border border-orange-200">
                    <strong className="text-slate-900">Vitamin A:</strong> Insufficient Vitamin A causes degeneration of the germinal epithelium, reduced sperm count, and poor semen quality.
                  </li>
                  <li className="p-3.5 rounded-xl bg-orange-50/60 border border-orange-200">
                    <strong className="text-slate-900">Vitamin E:</strong> Deficiency causes increased abnormal sperm morphology and a reduced fertility rate.
                  </li>
                  <li className="p-3.5 rounded-xl bg-orange-50/60 border border-orange-200">
                    <strong className="text-slate-900">Selenium:</strong> Deficiency causes testicular degeneration and reduced sperm quantity.
                  </li>
                </ul>
              </div>

              {/* Highlight Callout Box: Practical Dosage Recommendations */}
              <div className="my-6 p-5 sm:p-6 rounded-xl bg-orange-50 border-l-4 border-[#ea580c] shadow-xs space-y-4">
                <h5 className="text-base sm:text-lg font-black text-slate-900">
                  Supplementation Recommendations (Feed &amp; Water)
                </h5>

                <div className="space-y-3 text-sm text-slate-800">
                  <div>
                    <div className="font-extrabold text-[#ea580c]">Vitamin A</div>
                    <ul className="list-disc pl-5 mt-1 space-y-1">
                      <li><strong className="text-slate-900">In feed:</strong> 15,000 &ndash; 18,000 IU/kg for 7 days</li>
                      <li><strong className="text-slate-900">In water:</strong> 15,000 &ndash; 20,000 IU/litre for 5 days</li>
                      <li><strong className="text-slate-900">Vitamin A (100,000 IU):</strong> @ 30 ml/100 birds for 5 days</li>
                    </ul>
                  </div>

                  <div className="pt-2 border-t border-orange-200/70">
                    <div className="font-extrabold text-[#ea580c]">Vitamin E (50% Concentration)</div>
                    <ul className="list-disc pl-5 mt-1 space-y-1">
                      <li><strong className="text-slate-900">In feed:</strong> Vitamin E 50% concentration @ 250 mg/kg (@ 150 gm/ton) for 7 days, break for 7 days, and repeat again for 7 days</li>
                      <li><strong className="text-slate-900">Through water (50% concentration):</strong> @ 1 ml/4 litre water</li>
                    </ul>
                  </div>

                  <div className="pt-2 border-t border-orange-200/70">
                    <div className="font-extrabold text-[#ea580c]">Selenium</div>
                    <ul className="list-disc pl-5 mt-1 space-y-1">
                      <li><strong className="text-slate-900">Through feed:</strong> @ 0.3 &ndash; 0.4 mg/kg diet</li>
                      <li><strong className="text-slate-900">Through water:</strong> @ 200 ml/100 litre water for 4 days</li>
                    </ul>
                  </div>
                </div>
              </div>

            </div>

            {/* Right 4 Columns: WINGSPAN Showcase & Quick Profile */}
            <div className="lg:col-span-4 space-y-6">

              {/* Featured Logo Card with Caption Bar */}
              <div className="bg-white rounded-xl overflow-hidden border-2 border-slate-300 shadow-md">
                <div className="p-6 bg-white flex items-center justify-center">
                  <Picture
                    src="/blog/wingspan_logo.webp"
                    alt="WINGSPAN - Breeder Management & Fertility Support"
                    className="w-full max-w-[260px] h-auto object-contain block"
                  />
                </div>
                <div className="bg-black/95 text-white py-2.5 px-3 text-center">
                  <div className="font-bold text-sm tracking-wide">WINGSPAN</div>
                  <div className="text-[11px] text-slate-300 font-medium tracking-wider uppercase">Breeder Fertility Advisory</div>
                </div>
              </div>

              {/* Quick Profile Card */}
              <div className="bg-slate-50 rounded-xl p-5 border border-slate-200 space-y-3">
                <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Quick Profile
                </h5>
                <div className="space-y-2 text-xs text-slate-700">
                  <div>
                    <span className="font-bold text-slate-900">Topic:</span> Breeder Male Infertility Issues
                  </div>
                  <div>
                    <span className="font-bold text-slate-900">Critical Window:</span> Post 40 Weeks &amp; Flock Uniformity
                  </div>
                  <div>
                    <span className="font-bold text-slate-900">Key Nutrients:</span> Vitamin A, Vitamin E (50%), Selenium
                  </div>
                  <div>
                    <span className="font-bold text-slate-900">Administration:</span> Feed &amp; Drinking Water Schedules
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={onOpenRequestModal}
                    className="w-full py-2 px-3 rounded-lg bg-[#ea580c] hover:bg-[#c2410c] text-white font-bold text-xs transition-colors cursor-pointer text-center"
                  >
                    Enquire Products
                  </button>
                </div>
              </div>

              {/* Reference Note Toggle Card */}
              <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-xs text-center space-y-3">
                <div className="text-xs font-bold text-slate-800">
                  Original Technical Reference Pages
                </div>
                <p className="text-[11px] text-slate-500">
                  Inspect the uploaded 2-page technical note on breeder male infertility causes and dosages.
                </p>
                <button
                  onClick={() => setActiveTab(activeTab === 'spread' ? 'article' : 'spread')}
                  className="w-full py-2 px-3 rounded-lg border border-slate-300 hover:border-orange-500 text-xs font-bold text-slate-700 hover:text-orange-600 transition-colors cursor-pointer"
                >
                  {activeTab === 'spread' ? 'Hide Reference Pages' : 'View Reference Pages (2 Pages)'}
                </button>
              </div>

            </div>

          </div>

          {/* Original Technical Note Pages (Toggled) */}
          {activeTab === 'spread' && (
            <div className="mt-10 pt-8 border-t border-slate-200 space-y-6">
              <h4 className="text-base font-bold text-slate-900 text-center uppercase tracking-wider">
                Technical Reference &bull; Breeder Male Infertility Notes (Pages 1 &amp; 2)
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="rounded-xl overflow-hidden border border-slate-200 shadow-md bg-white">
                  <Picture src="/blog/breeder_fertility_page1.webp" alt="Breeder Male Infertility - Page 1" className="w-full h-auto" />
                </div>
                <div className="rounded-xl overflow-hidden border border-slate-200 shadow-md bg-white">
                  <Picture src="/blog/breeder_fertility_page2.webp" alt="Breeder Male Infertility Recommendations - Page 2" className="w-full h-auto" />
                </div>
              </div>
            </div>
          )}

          {/* Share Section at bottom of article */}
          <div className="mt-10 p-5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h5 className="text-sm font-bold text-slate-900">Found this article informative?</h5>
              <p className="text-xs text-slate-600 mt-0.5">Share it with your veterinary and poultry breeder network.</p>
            </div>
            <BlogSocialShare
              url="https://nutridian.netlify.app/#blog-breeder"
              title="Current Breeder Male Infertility Issues: Reasons & Key Nutrient Recommendations"
              size="md"
            />
          </div>

          {/* Bottom Navigation */}
          <div className="mt-8 pt-6 border-t border-slate-200 flex items-center justify-between">
            <button
              onClick={onBackToHome}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-orange-50 text-slate-800 hover:text-orange-600 font-bold text-xs transition-colors cursor-pointer"
            >
              &larr; Back to All Blogs
            </button>
            <button
              onClick={onOpenRequestModal}
              className="px-6 py-2.5 rounded-xl bg-[#ea580c] hover:bg-[#c2410c] text-white font-bold text-xs transition-all cursor-pointer shadow-sm"
            >
              Request Information
            </button>
          </div>

        </article>

      </div>
    </section>
  )
}
