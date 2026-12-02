import { useState } from 'react'
import { POULTRY_CATEGORIES } from '../data/poultryCategories'
import AdvertisementCarousel from './AdvertisementCarousel'

function getCategoryProducts(cat) {
  if (cat.subcategories && cat.subcategories.length > 0) {
    return cat.subcategories.flatMap((sub) =>
      (sub.products || []).map((prod) => ({
        ...prod,
        _subcategoryName: sub.name
      }))
    )
  }
  return (cat.products || []).map((prod) => ({
    ...prod,
    _subcategoryName: null
  }))
}

export default function AllPoultryCategories({ onSelectCategory, onBackToHome }) {
  const [searchQuery, setSearchQuery] = useState('')

  const trimmed = searchQuery.trim().toLowerCase()
  const filteredCategories = trimmed
    ? POULTRY_CATEGORIES.filter((cat) => {
        if (cat.name.toLowerCase().includes(trimmed)) return true
        if (cat.subcategories?.some((sub) => sub.name.toLowerCase().includes(trimmed))) return true
        const prods = getCategoryProducts(cat)
        return prods.some(
          (p) =>
            p.name?.toLowerCase().includes(trimmed) ||
            p.title?.toLowerCase().includes(trimmed) ||
            p.subTitle?.toLowerCase().includes(trimmed)
        )
      })
    : POULTRY_CATEGORIES

  return (
    <section id="poultry-categories-overview" className="w-full bg-white overflow-hidden min-h-[90vh]">
      {/* 1. Top Banner Header matching Contact Us & PoultryProducts dimensions */}
      <div className="relative w-full overflow-hidden bg-white border-b border-orange-200/60 shadow-xs">
        <div className="relative w-full">
          <picture className="w-full block">
            <source srcSet="/products/product_banner_custom_bg_hd.avif?v=20261201_contactsize" type="image/avif" />
            <source srcSet="/products/product_banner_custom_bg_hd.webp?v=20261201_contactsize" type="image/webp" />
            <img
              src="/products/product_banner_custom_bg_hd.webp?v=20261201_contactsize"
              alt="Poultry Products Banner"
              className="w-full h-auto block select-none pointer-events-none"
            />
          </picture>

          {/* Centered Title */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pb-[4%] px-4 z-10 pointer-events-none">
            <h1 className="text-lg xs:text-xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black tracking-wider uppercase text-white drop-shadow-[0_4px_14px_rgba(0,0,0,0.55)] font-sans text-center px-2">
              POULTRY PRODUCTS
            </h1>
            <p className="text-xs xs:text-sm sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-extrabold text-white tracking-wider uppercase mt-1 xs:mt-1.5 sm:mt-2.5 font-sans drop-shadow-[0_3px_10px_rgba(0,0,0,0.5)] text-center px-2">
              15 Specialized Solution Categories
            </p>
          </div>
        </div>
      </div>

      {/* 2. Main Directory Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-16">
        {/* Top Navigation Breadcrumb & Filter */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div className="flex items-center gap-3 flex-wrap">
            <button
              onClick={onBackToHome}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 hover:bg-orange-100 text-slate-700 hover:text-orange-700 font-bold text-xs transition-colors cursor-pointer"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <span>Back to Home</span>
            </button>

            <span className="text-xs font-semibold text-slate-400">
              Home &nbsp;/&nbsp; <span className="text-orange-600 font-bold">Poultry Products</span>
            </span>
          </div>

          {/* Quick Category / Product Filter */}
          <div className="relative w-full sm:w-80">
            <svg
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z" />
            </svg>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search category or product..."
              className="w-full pl-10 pr-9 py-2 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 outline-none text-xs sm:text-sm font-medium text-slate-800 transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear filter"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 text-xs font-bold cursor-pointer"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Section Intro */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Select a Poultry Product Category
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-1.5">
            Choose from all 15 main formulation categories or click directly on any product below to view clinical composition, indications, and dosage details.
          </p>
        </div>

        {/* All 15 Categories Grid */}
        {filteredCategories.length === 0 ? (
          <div className="py-16 text-center bg-slate-50 rounded-3xl border border-slate-200">
            <p className="text-slate-600 font-semibold text-base">
              No categories or products matched &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="mt-3 px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold transition-colors cursor-pointer"
            >
              Show All 15 Categories
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredCategories.map((cat) => {
              const allProds = getCategoryProducts(cat)
              const initialSub = cat.subcategories ? cat.subcategories[0]?.name : null
              const initialProd = allProds[0]?.id || null

              return (
                <div
                  key={cat.id}
                  onClick={() => onSelectCategory && onSelectCategory(cat.name, initialSub, initialProd)}
                  className="group relative flex flex-col bg-white rounded-3xl border-2 border-slate-200/90 overflow-hidden shadow-md hover:shadow-2xl hover:border-orange-500/80 transition-all duration-300 cursor-pointer"
                >
                  {/* Category Content Only */}
                  <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between bg-white">
                    <div>
                      <h3 className="text-lg sm:text-xl font-black text-slate-900 group-hover:text-orange-600 transition-colors leading-snug">
                        {cat.name}
                      </h3>

                      {/* Subcategory Grouped Layout (for Anticoccidials) vs Flat Product Pills */}
                      {cat.subcategories && cat.subcategories.length > 0 ? (
                        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3.5">
                          {cat.subcategories.map((sub, subIdx) => (
                            <div key={sub.id} className="space-y-1.5">
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  onSelectCategory &&
                                    onSelectCategory(cat.name, sub.name, sub.products?.[0]?.id || null)
                                }}
                                className="text-left text-xs sm:text-[13px] font-bold text-slate-800 hover:text-orange-600 transition-colors cursor-pointer block leading-snug"
                              >
                                {subIdx + 1}. {sub.name}
                              </button>
                              <div className="flex flex-wrap gap-1.5">
                                {(sub.products || []).map((prod) => (
                                  <button
                                    key={prod.id}
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation()
                                      onSelectCategory &&
                                        onSelectCategory(cat.name, sub.name, prod.id)
                                    }}
                                    className="px-2 py-0.5 rounded-lg bg-slate-100 hover:bg-orange-600 text-slate-700 hover:text-white text-[11px] font-semibold transition-colors border border-slate-200/80 hover:border-orange-600 cursor-pointer text-left"
                                  >
                                    {prod.name}
                                  </button>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="mt-3.5 flex flex-wrap gap-1.5">
                          {allProds.map((prod) => (
                            <button
                              key={prod.id}
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation()
                                onSelectCategory &&
                                  onSelectCategory(cat.name, prod._subcategoryName, prod.id)
                              }}
                              className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-orange-600 text-slate-700 hover:text-white text-[11px] font-bold transition-colors border border-slate-200/80 hover:border-orange-600 cursor-pointer text-left"
                            >
                              {prod.name}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Card Footer CTA */}
                    <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-orange-600 group-hover:text-orange-700">
                      <span>View Formulations</span>
                      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-orange-50 group-hover:bg-orange-600 group-hover:text-white transition-all">
                        <svg className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                        </svg>
                      </span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Bottom Ad Banner Carousel */}
      <AdvertisementCarousel />
    </section>
  )
}
