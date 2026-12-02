import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import OurCore from './components/OurCore'
import ContactUs from './components/ContactUs'
import EnquiryPage from './components/EnquiryPage'
import Events from './components/Events'
import BlogPage from './components/BlogPage'
import BlogDetail from './components/BlogDetail'
import BlogAviromDetail from './components/BlogAviromDetail'
import BlogBreederDetail from './components/BlogBreederDetail'
import OurFoundations from './components/OurFoundations'
import PoultryProducts from './components/PoultryProducts'
import AllPoultryCategories from './components/AllPoultryCategories'
import CategoryMarquee from './components/CategoryMarquee'
import ComplianceCertifications from './components/ComplianceCertifications'
import WhyChooseUs from './components/WhyChooseUs'
import GlanceProducts from './components/GlanceProducts'
import BlogSection from './components/BlogSection'
import AdvertisementCarousel from './components/AdvertisementCarousel'
import Footer from './components/Footer'
import RequestInfoModal from './components/RequestInfoModal'
import SearchModal from './components/SearchModal'
import PoultryIndiaPopup from './components/PoultryIndiaPopup'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import { POULTRY_CATEGORIES } from './data/poultryCategories'

function findCategoryByQuery(query) {
  if (!query) return null
  const q = decodeURIComponent(String(query)).trim().toLowerCase()
  return (
    POULTRY_CATEGORIES.find(
      (c) =>
        c.id.toLowerCase() === q ||
        c.name.toLowerCase() === q ||
        c.label?.toLowerCase() === q
    ) || null
  )
}

function resolveCategorySelection(categoryData = {}) {
  const catObj = findCategoryByQuery(categoryData.categoryId || categoryData.category)
  if (!catObj) {
    return {
      category: null,
      subcategory: null,
      productId: null,
      hash: '#products',
    }
  }

  if (catObj.subcategories && catObj.subcategories.length > 0) {
    const subQuery = categoryData.subcategoryId || categoryData.subcategory
    const prodQuery = categoryData.productId

    let subObj = null
    if (subQuery) {
      const sq = decodeURIComponent(String(subQuery)).trim().toLowerCase()
      subObj =
        catObj.subcategories.find(
          (s) => s.id.toLowerCase() === sq || s.name.toLowerCase() === sq
        ) || null
    }
    if (!subObj && prodQuery) {
      const pq = decodeURIComponent(String(prodQuery)).trim().toLowerCase()
      subObj =
        catObj.subcategories.find((s) =>
          (s.products || []).some((p) => p.id.toLowerCase() === pq)
        ) || null
    }
    if (!subObj) {
      subObj = catObj.subcategories[0]
    }

    const prodList = subObj?.products || []
    let prodObj = null
    if (prodQuery) {
      const pq = decodeURIComponent(String(prodQuery)).trim().toLowerCase()
      prodObj = prodList.find((p) => p.id.toLowerCase() === pq) || null
    }
    if (!prodObj) {
      prodObj = prodList[0] || null
    }

    const hashParts = ['#products', catObj.id]
    if (subObj) hashParts.push(subObj.id)
    if (prodObj) hashParts.push(prodObj.id)

    return {
      category: catObj.name,
      subcategory: subObj ? subObj.name : null,
      productId: prodObj ? prodObj.id : null,
      hash: hashParts.join('/'),
    }
  }

  const prodList = catObj.products || []
  let prodObj = null
  if (categoryData.productId) {
    const pq = decodeURIComponent(String(categoryData.productId)).trim().toLowerCase()
    prodObj = prodList.find((p) => p.id.toLowerCase() === pq) || null
  }
  if (!prodObj) {
    prodObj = prodList[0] || null
  }

  const hash = prodObj ? `#products/${catObj.id}/${prodObj.id}` : `#products/${catObj.id}`
  return {
    category: catObj.name,
    subcategory: null,
    productId: prodObj ? prodObj.id : null,
    hash,
  }
}

function parseProductHash(rawHash) {
  const cleaned = rawHash.replace(/^#/, '')
  const segments = cleaned.split('/').filter(Boolean)
  if (segments.length <= 1) {
    return resolveCategorySelection({})
  }

  const catObj = findCategoryByQuery(segments[1])
  if (!catObj) {
    return resolveCategorySelection({})
  }

  if (segments.length === 2) {
    return resolveCategorySelection({ categoryId: catObj.id })
  }

  if (segments.length === 3) {
    const second = segments[2]
    const subMatch = catObj.subcategories?.find(
      (s) => s.id.toLowerCase() === decodeURIComponent(second).toLowerCase()
    )
    if (subMatch) {
      return resolveCategorySelection({ categoryId: catObj.id, subcategoryId: subMatch.id })
    }
    return resolveCategorySelection({ categoryId: catObj.id, productId: second })
  }

  return resolveCategorySelection({
    categoryId: catObj.id,
    subcategoryId: segments[2],
    productId: segments[3],
  })
}

function App() {
  const [activePage, setActivePage] = useState('HOME')
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [selectedSubcategory, setSelectedSubcategory] = useState(null)
  const [selectedProductId, setSelectedProductId] = useState(null)
  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false)
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false)
  const [isPoultryPopupOpen, setIsPoultryPopupOpen] = useState(false)

  // Automatic Poultry India 2026 Exhibition popup on opening the website
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsPoultryPopupOpen(true)
    }, 700)
    return () => clearTimeout(timer)
  }, [])

  const applyCategorySelection = (categoryData = {}, { replaceHash = false } = {}) => {
    const resolved = resolveCategorySelection(categoryData)
    setSelectedCategory(resolved.category)
    setSelectedSubcategory(resolved.subcategory)
    setSelectedProductId(resolved.productId)
    if (window.location.hash.toLowerCase() !== resolved.hash.toLowerCase()) {
      if (replaceHash) {
        window.history.replaceState(null, '', resolved.hash)
      } else {
        window.location.hash = resolved.hash
      }
    }
    return resolved
  }

  useEffect(() => {
    const handleHash = () => {
      const rawHash = window.location.hash
      const hash = rawHash.toLowerCase()
      if (hash === '#our-core') {
        setActivePage('OUR CORE')
      } else if (
        hash === '#products' ||
        hash === '#poultry' ||
        hash.startsWith('#products/') ||
        hash.startsWith('#poultry/')
      ) {
        const resolved = parseProductHash(rawHash)
        setActivePage('POULTRY PRODUCT')
        setSelectedCategory(resolved.category)
        setSelectedSubcategory(resolved.subcategory)
        setSelectedProductId(resolved.productId)
      } else if (hash === '#events') {
        setActivePage('EVENTS')
      } else if (hash === '#blog-detail' || hash === '#article' || hash === '#pharma-outlook') {
        setActivePage('BLOG_DETAIL')
      } else if (hash === '#blog-avirom' || hash === '#gut-health') {
        setActivePage('BLOG_AVIROM')
      } else if (hash === '#blog-breeder' || hash === '#breeder-fertility') {
        setActivePage('BLOG_BREEDER')
      } else if (hash === '#our-foundations' || hash === '#foundations' || hash === '#about-us' || hash === '#about') {
        setActivePage('OUR FOUNDATIONS')
      } else if (hash === '#blog' || hash === '#blogs') {
        setActivePage('BLOG')
      } else if (hash === '#contact') {
        setActivePage('CONTACT')
      } else if (hash === '#enquiry' || hash === '#enquire' || hash === '#enquire-now' || hash === '#enquiry-now') {
        setActivePage('ENQUIRY')
      } else if (hash === '#home') {
        setActivePage('HOME')
      }
    }
    handleHash()
    window.addEventListener('hashchange', handleHash)
    return () => window.removeEventListener('hashchange', handleHash)
  }, [])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [activePage])

  const handleNavigate = (pageName, anchor, categoryData) => {
    const normalizedPage = pageName === 'PRODUCTS' ? 'POULTRY PRODUCT' : pageName
    setActivePage(normalizedPage)

    if (normalizedPage === 'OUR CORE') {
      window.location.hash = '#our-core'
    } else if (normalizedPage === 'POULTRY PRODUCT') {
      applyCategorySelection(categoryData || {})
    } else if (normalizedPage === 'EVENTS') {
      window.location.hash = '#events'
    } else if (normalizedPage === 'BLOG_DETAIL' || normalizedPage === 'ARTICLE') {
      window.location.hash = '#blog-detail'
    } else if (normalizedPage === 'BLOG_AVIROM') {
      window.location.hash = '#blog-avirom'
    } else if (normalizedPage === 'BLOG_BREEDER') {
      window.location.hash = '#blog-breeder'
    } else if (normalizedPage === 'OUR FOUNDATIONS' || normalizedPage === 'FOUNDATIONS') {
      window.location.hash = '#our-foundations'
    } else if (normalizedPage === 'BLOG' || normalizedPage === 'BLOGS') {
      window.location.hash = '#blogs'
    } else if (normalizedPage === 'CONTACT' || normalizedPage === 'CONTACT US') {
      window.location.hash = '#contact'
    } else if (normalizedPage === 'ENQUIRY' || normalizedPage === 'ENQUIRE NOW' || normalizedPage === 'ENQUIRE') {
      window.location.hash = '#enquiry'
    } else if (normalizedPage === 'HOME') {
      if (anchor) {
        window.location.hash = anchor
        setTimeout(() => {
          const el = document.querySelector(anchor)
          if (el) el.scrollIntoView({ behavior: 'smooth' })
        }, 50)
        return
      } else {
        window.location.hash = '#home'
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-white text-slate-900 font-sans flex flex-col selection:bg-orange-500 selection:text-white">
      
      {/* Sticky Mobile-Friendly Navigation Header */}
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        onOpenRequestModal={() => handleNavigate('ENQUIRY')}
        onOpenSearch={() => setIsSearchModalOpen(true)}
      />

      {/* Main Content */}
      <main className="flex-1">
        {activePage === 'OUR CORE' ? (
          /* Dedicated OUR CORE Page View with Why Choose Us directly at top of footer */
          <>
            <OurCore
              onRequestInfo={() => handleNavigate('ENQUIRY')}
              onBackToHome={() => handleNavigate('HOME')}
              onNavigate={handleNavigate}
            />
            <WhyChooseUs />
          </>
        ) : activePage === 'POULTRY PRODUCT' || activePage === 'PRODUCTS' ? (
          /* POULTRY PRODUCT: Show All 15 Main Categories Overview when no category selected, else Category Product Detail */
          !selectedCategory ? (
            <AllPoultryCategories
              onSelectCategory={(catName, subcatName, prodId) => {
                applyCategorySelection({
                  category: catName,
                  subcategory: subcatName,
                  productId: prodId,
                })
                window.scrollTo({ top: 0, behavior: 'instant' })
              }}
              onBackToHome={() => handleNavigate('HOME')}
            />
          ) : (
            <PoultryProducts
              category={selectedCategory}
              subcategory={selectedSubcategory}
              productId={selectedProductId}
              onSelectCategory={(catName, subcatName, prodId) => {
                applyCategorySelection(
                  {
                    category: catName,
                    subcategory: subcatName,
                    productId: prodId,
                  },
                  { replaceHash: true }
                )
              }}
              onViewAllCategories={() => handleNavigate('POULTRY PRODUCT', null, { category: null })}
              onBackToHome={() => handleNavigate('HOME')}
              onRequestInfo={() => handleNavigate('ENQUIRY')}
            />
          )
        ) : activePage === 'EVENTS' ? (
          /* Dedicated EVENTS Page View */
          <Events
            onBackToHome={() => handleNavigate('HOME')}
          />
        ) : activePage === 'BLOG' || activePage === 'BLOGS' ? (
          /* Dedicated BLOG Page View matching user's mockup & website theme */
          <BlogPage
            onBackToHome={() => handleNavigate('HOME')}
            onNavigate={handleNavigate}
            onOpenRequestModal={() => handleNavigate('ENQUIRY')}
          />
        ) : activePage === 'BLOG_DETAIL' || activePage === 'ARTICLE' ? (
          /* Dedicated Pharma Outlook Feature Blog Detail Page */
          <BlogDetail
            onBackToHome={() => handleNavigate('BLOG')}
            onOpenRequestModal={() => handleNavigate('ENQUIRY')}
            onNavigate={handleNavigate}
          />
        ) : activePage === 'BLOG_AVIROM' ? (
          /* Dedicated Avirom Plus Gut Health Blog Detail Page */
          <BlogAviromDetail
            onBackToHome={() => handleNavigate('BLOG')}
            onOpenRequestModal={() => handleNavigate('ENQUIRY')}
          />
        ) : activePage === 'BLOG_BREEDER' ? (
          /* Dedicated Breeder Male Infertility Blog Detail Page */
          <BlogBreederDetail
            onBackToHome={() => handleNavigate('BLOG')}
            onOpenRequestModal={() => handleNavigate('ENQUIRY')}
          />
        ) : activePage === 'OUR FOUNDATIONS' || activePage === 'FOUNDATIONS' || activePage === 'ABOUT US' || activePage === 'ABOUT' ? (
          /* Dedicated OUR FOUNDATIONS Page View */
          <OurFoundations
            onBackToHome={() => handleNavigate('HOME')}
            onOpenRequestModal={() => handleNavigate('ENQUIRY')}
          />
        ) : activePage === 'CONTACT' || activePage === 'CONTACT US' ? (
          /* Dedicated CONTACT US Page View */
          <ContactUs
            onBackToHome={() => handleNavigate('HOME')}
          />
        ) : activePage === 'ENQUIRY' || activePage === 'ENQUIRE NOW' || activePage === 'ENQUIRE' ? (
          /* Dedicated ENQUIRE NOW Page View */
          <EnquiryPage
            initialProduct={selectedProductId}
            onBackToHome={() => handleNavigate('HOME')}
          />
        ) : (
          /* Main Landing Home Page Sections */
          <>
            {/* 1. Hero Section */}
            <Hero onRequestInfo={() => handleNavigate('ENQUIRY')} />
            
            {/* 2. Infinite Category Marquee Strip */}
            <CategoryMarquee
              onSelectCategory={(catName, subcatName, prodId) =>
                handleNavigate('POULTRY PRODUCT', null, {
                  category: catName,
                  subcategory: subcatName,
                  productId: prodId
                })
              }
            />

            {/* 3. Compliance & Certifications Section */}
            <ComplianceCertifications />

            {/* 4. Why Choose Us Section */}
            <WhyChooseUs />

            {/* 5. A Glance At Our Products Section */}
            <GlanceProducts
              onSelectProduct={(category, productId) =>
                handleNavigate('POULTRY PRODUCT', null, {
                  category: category,
                  productId: productId
                })
              }
            />

            {/* 6. BLOGS Section */}
            <BlogSection onNavigate={handleNavigate} />

            {/* 7. Full-width Continuous Moving Advertisement Carousel */}
            <AdvertisementCarousel />
          </>
        )}
      </main>

      {/* Main Site Footer with Total Traffic Counter & 3-Column Info */}
      <Footer
        onOpenRequestModal={() => handleNavigate('ENQUIRY')}
        onNavigate={handleNavigate}
      />

      {/* Interactive Modals */}
      <RequestInfoModal
        isOpen={isRequestModalOpen}
        onClose={() => setIsRequestModalOpen(false)}
      />

      <SearchModal
        isOpen={isSearchModalOpen}
        onClose={() => setIsSearchModalOpen(false)}
        onNavigate={handleNavigate}
      />

      {/* Poultry India 2026 Welcome Popup */}
      <PoultryIndiaPopup
        isOpen={isPoultryPopupOpen}
        onClose={() => setIsPoultryPopupOpen(false)}
      />

      {/* Floating Bottom-Right WhatsApp Action Button */}
      <FloatingWhatsApp />
    </div>
  )
}

export default App
