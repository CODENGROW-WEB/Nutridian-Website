import { useState } from 'react'
import BlogSocialShare from './BlogSocialShare'
import Picture from './Picture'

export default function BlogAviromDetail({ onBackToHome, onOpenRequestModal }) {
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
            <span>Home</span> &nbsp;/&nbsp; <span>Blog</span> &nbsp;/&nbsp; <span className="text-[#ea580c] font-bold">Gut Health Guide</span>
          </div>
        </div>

        {/* ─────────────────────────────────────────────────────────────
            MAIN ARTICLE CONTENT SECTION (Exact same layout as first card)
            ───────────────────────────────────────────────────────────── */}
        <article id="avirom-article-content" className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-10 lg:p-12 max-w-5xl mx-auto">

          {/* Header Title Bar */}
          <div className="border-b border-slate-200 pb-6 mb-8">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#15803d] tracking-tight">
              AVIROM PLUS &bull; GUT HEALTH SCIENCE
            </h2>
            <h3 className="text-lg sm:text-xl md:text-2xl font-black italic text-slate-900 mt-1.5 tracking-tight">
              SYNERGISTIC GUT HEALTH SUPPORT AGAINST BACTERIAL AND PROTOZOAL ENTERIC CHALLENGES
            </h3>
            <div className="flex flex-wrap items-center justify-between gap-4 mt-4 pt-3 border-t border-slate-100">
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold text-slate-500">
                <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full font-bold">
                  Gut Health Guide
                </span>
                <span>&bull;</span>
                <span>Technical Whitepaper</span>
                <span>&bull;</span>
                <span>Poultry Intestinal Integrity</span>
              </div>

              {/* Exact Share : Facebook, WhatsApp, LinkedIn */}
              <BlogSocialShare
                url="https://nutridian.netlify.app/#blog-avirom"
                title="Synergistic Gut Health Support Against Bacterial and Protozoal Enteric Challenges"
                size="md"
              />
            </div>
          </div>

          {/* Article Layout Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

            {/* Left 8 Columns: Story Text with Drop Cap */}
            <div className="lg:col-span-8 space-y-5 text-slate-700 text-sm sm:text-base leading-relaxed text-justify">

              {/* Section 1: Why digestive health matters? */}
              <div>
                <h4 className="text-xl sm:text-2xl font-black text-slate-900 mb-3 border-l-4 border-[#ea580c] pl-3 text-left">
                  Why digestive health matters?
                </h4>

                <p className="leading-relaxed">
                  <span className="float-left mr-3.5 mt-1 font-serif text-5xl sm:text-6xl font-bold text-slate-900 leading-none select-none">
                    D
                  </span>
                  igestive health is one of the <strong className="text-slate-900">main determinants of productive efficiency</strong> in modern monogastric production, particularly in poultry. The intestine is not only the site of digestion and nutrient absorption, but also a major functional barrier against pathogens, toxins, and inflammatory insults. When intestinal integrity is compromised, the result is often a cascade of negative effects: poorer digestibility, lower feed efficiency, reduced growth or laying performance, higher mortality, increased flock heterogeneity, and greater dependence on therapeutic interventions.
                </p>

                <p className="mt-4">
                  Among the main challenges affecting gut function, bacterial enteropathogens such as <strong className="text-slate-900">Salmonella spp.</strong>, <strong className="text-slate-900">Escherichia coli</strong>, and <strong className="text-slate-900">Clostridium perfringens</strong> remain highly relevant due to their impact on intestinal integrity, productive performance, and farm sanitary pressure. In parallel, protozoal challenges such as <strong className="text-slate-900">coccidiosis</strong> and <strong className="text-slate-900">histomoniasis</strong> can severely damage the intestinal mucosa, predispose animals to secondary bacterial overgrowth, and further aggravate enteric dysbiosis.
                </p>

                <p className="mt-4">
                  <strong className="text-purple-900">AVIROM</strong> <span className="font-semibold text-purple-600">PLUS</span> is a synergistic nutritional solution developed to support gut health through a dual mode of action. It combines <strong className="text-slate-900">microencapsulated essential oils</strong> with <strong className="text-slate-900">stabilized sodium butyrate</strong>, allowing both direct action against enteric challenge pressure and functional support of the intestinal mucosa. Its technological design protects active compounds against feed processing and early degradation, improving their delivery to the target areas of the gastrointestinal tract.
                </p>
              </div>

              {/* Section 2: Antimicrobial mechanism of action */}
              <div className="pt-4">
                <h4 className="text-xl sm:text-2xl font-black text-slate-900 mb-3 border-l-4 border-[#ea580c] pl-3 text-left">
                  Antimicrobial mechanism of action - AVIROM PLUS
                </h4>

                <p className="mt-3">
                  The antimicrobial activity of AVIROM PLUS is based primarily on its phytogenic fraction, supported by the trophic and barrier-reinforcing effects of stabilized sodium butyrate.
                </p>

                <p className="mt-4">
                  The <strong className="text-slate-900">essential oils</strong> included in AVIROM PLUS, especially thymol, carvacrol, cinnamaldehyde, and eugenol, <strong className="text-slate-900">exert antimicrobial activity</strong> through several complementary mechanisms. Phenolic compounds such as thymol and carvacrol alter the structure and function of the bacterial cytoplasmic membrane, increasing permeability and causing leakage of critical intracellular components such as K+ ions and ATP. Carvacrol can also disrupt the outer membrane of Gram-negative bacteria through lipopolysaccharide destabilization. Cinnamaldehyde has been associated with reduced membrane potential, increased permeability, and interference with quorum sensing and biofilm-related behavior, while eugenol also contributes to membrane disruption and bacterial communication interference. Together, these effects compromise bacterial viability and reduce pathogen fitness in the intestinal environment.
                </p>

                <p className="mt-4">
                  At the same time, the <strong className="text-slate-900">stabilized sodium butyrate</strong> fraction plays a key complementary role. Butyrate is an important <strong className="text-slate-900">energy source for intestinal epithelial cells</strong> and contributes to villus development, mucosal renewal, goblet cell support, and tight-junction integrity. In practical terms, this means a stronger intestinal barrier, reduced translocation of pathogens and toxins, and better resilience under enteric challenge.
                </p>

                <p className="mt-4">
                  An additional advantage of AVIROM PLUS is its <strong className="text-slate-900">delivery technology</strong>. Essential oils are rapidly absorbed when unprotected, which can limit their luminal concentration at the distal intestinal level. Protection technologies are therefore critical to improve gastrointestinal availability. AVIROM PLUS addresses this need by combining <strong className="text-slate-900">microencapsulation and stabilization</strong>, supporting a more targeted and gradual release of its active ingredients along the digestive tract.
                </p>

                {/* Dual-action Highlight Block */}
                <div className="my-6 p-5 rounded-xl bg-orange-50 border-l-4 border-[#ea580c] shadow-xs text-left">
                  <p className="font-bold text-slate-900 text-sm sm:text-base mb-2">
                    Overall, AVIROM PLUS should be understood not as a simple antimicrobial additive, but as a <span className="underline">dual-action intestinal support strategy</span>:
                  </p>
                  <ul className="space-y-1.5 font-serif italic text-sm sm:text-base text-slate-900 pl-1">
                    <li className="flex items-start gap-2">
                      <span className="text-[#ea580c] font-black not-italic">&raquo;</span>
                      <span>Direct reduction of bacterial pressure through essential oil activity.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#ea580c] font-black not-italic">&raquo;</span>
                      <span>Reinforcement of intestinal structure and function through stabilized sodium butyrate.</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Section 3: Spectrum of action */}
              <div className="pt-4 space-y-5">
                <h4 className="text-xl sm:text-2xl font-black text-slate-900 mb-3 border-l-4 border-[#ea580c] pl-3 text-left">
                  Spectrum of action
                </h4>

                {/* BACTERIA */}
                <div className="space-y-4">
                  <div className="text-xs sm:text-sm font-black tracking-wider uppercase text-blue-900">
                    BACTERIA
                  </div>

                  <div>
                    <h5 className="font-bold text-slate-900 text-sm sm:text-base mb-1 text-left">
                      &ndash; Salmonella spp.
                    </h5>
                    <p>
                      Salmonella remains one of the most important enteric pathogens due to its productive impact and food safety implications. AVIROM PLUS is relevant in this context because its phytogenic fraction targets bacterial membranes and metabolic functionality, while its gut-supporting fraction helps preserve epithelial integrity and mucosal defense. This combination is especially valuable when the objective is to reduce intestinal colonization pressure and support a more robust intestinal barrier under challenge conditions.
                    </p>
                  </div>

                  <div>
                    <h5 className="font-bold text-slate-900 text-sm sm:text-base mb-1 text-left">
                      &ndash; Escherichia coli
                    </h5>
                    <p>
                      Pathogenic E. coli strains can rapidly exploit moments of intestinal instability, especially during stress, dysbiosis, or mucosal compromise. The essential oils present in AVIROM PLUS are particularly relevant against E. coli because of their capacity to permeabilize and depolarize bacterial membranes. In parallel, sodium butyrate helps maintain epithelial functionality and barrier competence, limiting the conditions that favor bacterial proliferation, adhesion, and translocation.
                    </p>
                  </div>

                  <div>
                    <h5 className="font-bold text-slate-900 text-sm sm:text-base mb-1 text-left">
                      &ndash; Clostridium perfringens
                    </h5>
                    <p>
                      C. perfringens is especially important in poultry because of its role in necrotic enteritis, both clinical and subclinical. AVIROM PLUS is well positioned in this context because the essential oil components show activity against Clostridium-related enteric pressure, while butyrate supports mucosal recovery and intestinal structure. This is particularly relevant in challenge situations where epithelial injury, undigested substrate, and dysbiosis allow opportunistic clostridial overgrowth.
                    </p>
                  </div>
                </div>

                {/* PARASITES */}
                <div className="space-y-4 pt-2">
                  <div className="text-xs sm:text-sm font-black tracking-wider uppercase text-blue-900">
                    PARASITES
                  </div>

                  <div>
                    <h5 className="font-bold text-slate-900 text-sm sm:text-base mb-1 text-left">
                      &ndash; Coccidia (Eimeria spp.)
                    </h5>
                    <p>
                      Coccidiosis is one of the most economically important parasitic diseases in poultry because it damages the intestinal epithelium, reduces nutrient absorption, and frequently predisposes birds to secondary bacterial complications, especially <strong className="text-slate-900">C. perfringens</strong>. In this scenario, AVIROM PLUS works as a <strong className="text-slate-900">complementary nutritional support tool</strong>. On one side, phytogenic compounds such as <strong className="text-slate-900">eugenol</strong> can exert anticoccidial activity and modulate immune and inflammatory pathways relevant to Eimeria challenge. On the other, protected sodium butyrate has been shown to reinforce the gut barrier in coccidiosis-challenged broilers by preserving goblet cell counts and improving gut resilience. Therefore, AVIROM PLUS is relevant not only from the perspective of direct challenge pressure, but also from the standpoint of <strong className="text-slate-900">supporting mucosal recovery, intestinal integrity, and resilience during coccidial insult</strong>.
                    </p>
                  </div>

                  <div>
                    <h5 className="font-bold text-slate-900 text-sm sm:text-base mb-1 text-left">
                      &ndash; Histomonas meleagridis
                    </h5>
                    <p>
                      Histomoniasis is a severe protozoal disease with relevance in turkeys and increasing concern in other poultry systems. The biological rationale for AVIROM PLUS in this area is twofold. First, essential oil-based plant extracts, especially those containing <strong className="text-slate-900">cinnamon-derived compounds</strong>, have shown <strong className="text-slate-900">in vitro lethal activity against Histomonas meleagridis</strong>. Second, Histomonas is closely linked to intestinal ecology, and its growth can be supported by associated bacteria such as <strong className="text-slate-900">E. coli</strong>. This means that reducing enteric bacterial pressure and stabilizing cecal health may help create a less favorable intestinal environment for disease expression. For that reason, AVIROM PLUS works as a <strong className="text-slate-900">supportive phytogenic strategy</strong> within broader control programs aimed at reducing enteric challenge pressure and improving intestinal resilience.
                    </p>
                  </div>
                </div>
              </div>

              {/* Section 4: Conclusion */}
              <div className="pt-4">
                <h4 className="text-xl sm:text-2xl font-black text-slate-900 mb-3 border-l-4 border-[#ea580c] pl-3 text-left">
                  Conclusion
                </h4>

                <p className="mt-3">
                  <strong className="text-purple-900">AVIROM</strong> <span className="font-semibold text-purple-600">PLUS</span> provides a <strong className="text-slate-900">synergistic approach to intestinal health management</strong>. Its value lies in combining <strong className="text-slate-900">direct phytogenic antimicrobial activity</strong> with <strong className="text-slate-900">functional intestinal support</strong> through stabilized sodium butyrate. This dual action makes it especially relevant against major bacterial enteropathogens such as <strong className="text-slate-900">Salmonella spp., E. coli, and Clostridium perfringens</strong>, while also supporting intestinal resilience under protozoal challenges such as <strong className="text-slate-900">coccidiosis</strong> and <strong className="text-slate-900">histomoniasis</strong>.
                </p>

                <p className="mt-4">
                  Rather than acting only as a product against one isolated challenge, AVIROM PLUS is a <strong className="text-slate-900">broad gut health support solution</strong> that helps reduce pathogen pressure, reinforce the intestinal barrier, and protect productive efficiency under modern production conditions.
                </p>
              </div>

            </div>

            {/* Right 4 Columns: Solution Image & Quick Profile Cards (Exact match to Card 1 sidebar) */}
            <div className="lg:col-span-4 space-y-6">

              {/* Featured Product Showcase Card with Caption Bar */}
              <div className="bg-white rounded-xl overflow-hidden border-2 border-slate-300 shadow-md">
                <div className="bg-gradient-to-b from-slate-50 to-slate-100 p-5 flex items-center justify-center">
                  <Picture
                    src="/products/avirom_plus_25kg.webp"
                    alt="AVIROM PLUS - Digestive Health Booster"
                    className="w-full max-w-[230px] h-auto object-contain drop-shadow-lg block"
                  />
                </div>
                <div className="bg-black/95 text-white py-2.5 px-3 text-center">
                  <div className="font-bold text-sm tracking-wide">AVIROM PLUS</div>
                  <div className="text-[11px] text-slate-300 font-medium tracking-wider uppercase">Digestive Health Booster</div>
                </div>
              </div>

              {/* Solution Highlights Card */}
              <div className="bg-slate-50 rounded-xl p-5 border border-slate-200 space-y-3">
                <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Quick Profile
                </h5>
                <div className="space-y-2 text-xs text-slate-700">
                  <div>
                    <span className="font-bold text-slate-900">Product:</span> AVIROM PLUS
                  </div>
                  <div>
                    <span className="font-bold text-slate-900">Technology:</span> Microencapsulated Essential Oils &amp; Stabilized Sodium Butyrate
                  </div>
                  <div>
                    <span className="font-bold text-slate-900">R&amp;D Partner:</span> Igusol SA (Spain) &amp; Nutridian Animal Health
                  </div>
                  <div>
                    <span className="font-bold text-slate-900">Target Spectrum:</span> Salmonella spp., E. coli, C. perfringens, Coccidia, Histomonas meleagridis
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

              {/* Original Document Pages Toggle Card */}
              <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-xs text-center space-y-3">
                <div className="text-xs font-bold text-slate-800">
                  Technical Whitepaper Pages
                </div>
                <p className="text-[11px] text-slate-500">
                  Inspect the 4 technical document pages detailing AVIROM PLUS mode of action and spectrum.
                </p>
                <button
                  onClick={() => setActiveTab(activeTab === 'spread' ? 'article' : 'spread')}
                  className="w-full py-2 px-3 rounded-lg border border-slate-300 hover:border-orange-500 text-xs font-bold text-slate-700 hover:text-orange-600 transition-colors cursor-pointer"
                >
                  {activeTab === 'spread' ? 'Hide Document Pages' : 'View Document Pages (1 - 4)'}
                </button>
              </div>

            </div>

          </div>

          {/* Original Document Pages (Toggled) */}
          {activeTab === 'spread' && (
            <div className="mt-10 pt-8 border-t border-slate-200 space-y-6">
              <h4 className="text-base font-bold text-slate-900 text-center uppercase tracking-wider">
                Technical Whitepaper &bull; Pages 1 to 4
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="rounded-xl overflow-hidden border border-slate-200 shadow-md bg-white">
                  <Picture src="/blog/avirom_gut_page1.webp" alt="Avirom Plus Gut Health - Page 1" className="w-full h-auto" />
                </div>
                <div className="rounded-xl overflow-hidden border border-slate-200 shadow-md bg-white">
                  <Picture src="/blog/avirom_gut_page2.webp" alt="Avirom Plus Gut Health - Page 2" className="w-full h-auto" />
                </div>
                <div className="rounded-xl overflow-hidden border border-slate-200 shadow-md bg-white">
                  <Picture src="/blog/avirom_gut_page3.webp" alt="Avirom Plus Gut Health - Page 3" className="w-full h-auto" />
                </div>
                <div className="rounded-xl overflow-hidden border border-slate-200 shadow-md bg-white">
                  <Picture src="/blog/avirom_gut_page4.webp" alt="Avirom Plus Gut Health - Page 4" className="w-full h-auto" />
                </div>
              </div>
            </div>
          )}

          {/* Share Section at bottom of article */}
          <div className="mt-10 p-5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h5 className="text-sm font-bold text-slate-900">Found this article informative?</h5>
              <p className="text-xs text-slate-600 mt-0.5">Share it with your veterinary and poultry farming network.</p>
            </div>
            <BlogSocialShare
              url="https://nutridian.netlify.app/#blog-avirom"
              title="Synergistic Gut Health Support Against Bacterial and Protozoal Enteric Challenges"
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
