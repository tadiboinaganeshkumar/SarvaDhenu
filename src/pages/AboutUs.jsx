import { useId, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  ChevronDown,
  Flame,
  HeartHandshake,
  Leaf,
  Milk as MilkIcon,
  Search,
  ShoppingBag,
  Sprout,
  Store,
  Wheat,
} from 'lucide-react'
import { brands, categories, categoryMap, products } from '../data/products'
import { assetUrl } from '../utils/assetUrl'
import './AboutUs.css'

const BRAND_ORDER = [
  'GreenPastures',
  'PureMoo',
  'NatureCow',
  'DesiRoots',
  'DairyDew',
  'GoldenGraze',
  'FarmCare',
  'OrganicRoots',
  'FreshFields',
  'MooHarvest',
  'MooVeda',
  'EarthBloom',
]

const BRAND_STYLES = {
  GreenPastures: 1,
  PureMoo: 2,
  NatureCow: 3,
  DesiRoots: 4,
  FarmCare: 5,
  OrganicRoots: 6,
  FreshFields: 7,
  MooHarvest: 8,
  DairyDew: 9,
  GoldenGraze: 10,
  MooVeda: 11,
  EarthBloom: 12,
}

const PILLARS = [
  {
    id: 'dairy',
    number: '01',
    title: 'Dairy & Nutrition',
    kicker: 'The everyday table',
    icon: MilkIcon,
    image: '/products/meadow-fresh.jpg',
    imageAlt: 'Creamy cow curd from the SarvaDhenu collection',
    statement: 'The first thing most of us think of. Still only the beginning.',
    description:
      'Milk, ghee, paneer, curd, butter and milkshakes make up the dairy side of the collection — familiar foods gathered for the kitchen and the everyday table.',
    categorySlugs: ['milk', 'ghee', 'paneer', 'milkshake', 'curd', 'butter'],
    ctaLabel: 'Shop dairy favourites',
    ctaTo: '/order?category=milk',
  },
  {
    id: 'farm',
    number: '02',
    title: 'Farm & Soil Care',
    kicker: 'Returning to the ground',
    icon: Sprout,
    image: '/products/earthkind.jpg',
    imageAlt: 'EarthKind cow dung compost from the SarvaDhenu collection',
    statement: 'A marketplace that looks beyond the fridge, into the soil.',
    description:
      'Cow dung compost and plant tonic bring the farm-care side of the range into gardens and growing spaces — the part of the collection that gives back to the ground.',
    categorySlugs: ['compost', 'plant-tonic'],
    ctaLabel: 'Shop farm & soil care',
    ctaTo: '/order?category=compost',
  },
  {
    id: 'traditional',
    number: '03',
    title: 'Traditional Living',
    kicker: 'Ritual, fragrance and care',
    icon: Flame,
    image: '/products/sacred-ember.jpg',
    imageAlt: 'Sacred Ember cow dung dhoop sticks from the SarvaDhenu collection',
    statement: 'The old rituals still have a place in a modern home.',
    description:
      'Dhoop sticks and herbal oils carry the earthy, time-honoured side of cow-based living into everyday routines — slow, sensory and quietly familiar.',
    categorySlugs: ['dhoop', 'oil'],
    ctaLabel: 'Shop traditional living',
    ctaTo: '/order?category=dhoop',
  },
  {
    id: 'cattle',
    number: '04',
    title: 'Cattle Care',
    kicker: 'Care that returns to the herd',
    icon: Wheat,
    image: '/products/farmroot.jpg',
    imageAlt: 'FarmRoot cattle feed from the SarvaDhenu collection',
    statement: 'A cow-first marketplace should care for the cow, too.',
    description:
      'Cattle feed completes the whole-cow picture, with a category focused on the everyday nutrition and wellbeing of the herd at the heart of the story.',
    categorySlugs: ['cattle-feed'],
    ctaLabel: 'Shop cattle care',
    ctaTo: '/order?category=cattle-feed',
  },
]

const JOURNEY_STEPS = [
  {
    number: '01',
    icon: Store,
    title: 'One storefront',
    copy: `${categories.length} categories sit together, from dairy and farm care to traditional living and cattle care.`,
  },
  {
    number: '02',
    icon: Search,
    title: 'Browse across labels',
    copy: `${brands.length} fictional brand labels share the same marketplace, so the whole range is easy to explore in one place.`,
  },
  {
    number: '03',
    icon: ShoppingBag,
    title: 'Build your order',
    copy: 'Use search, filters and the cart to collect products from different parts of the whole-cow collection.',
  },
]

function AboutUs() {
  const reducedMotion = useReducedMotion()
  const faqBaseId = useId()
  const [openFaq, setOpenFaq] = useState(0)

  const categoryImages = useMemo(() => {
    const images = {}
    products.forEach((product) => {
      if (!images[product.category]) images[product.category] = product.thumbnail
    })
    return images
  }, [])

  const brandCounts = useMemo(() => {
    const counts = {}
    products.forEach((product) => {
      counts[product.brand] = (counts[product.brand] ?? 0) + 1
    })
    return counts
  }, [])

  const faqs = useMemo(
    () => [
      {
        question: 'What is SarvaDhenu?',
        answer:
          'SarvaDhenu is a demonstration marketplace for cow-based products. It brings dairy, farm care, traditional living and cattle care into one browsable storefront.',
      },
      {
        question: 'What does the whole-cow philosophy mean?',
        answer:
          'It means looking at the cow as more than a milk source. The collection follows the cow into dairy, soil care, everyday rituals and cattle nutrition, so the range is presented as one connected story.',
      },
      {
        question: 'Which categories can I browse?',
        answer: `There are ${categories.length} categories: ${categories
          .map((category) => category.label)
          .join(', ')}. Each category has its own shortcut and filter on the Order Now page.`,
      },
      {
        question: 'Are the brand names real companies?',
        answer: `No. The ${brands.length} brand names shown on this site are fictional labels created for this project. They are not real external businesses or partners.`,
      },
      {
        question: 'How do I browse and order products?',
        answer:
          'Open Order Now, choose a category from the shortcut row or filters, search by product, brand, type or size, then add products to the cart. The cart is saved in your browser for this demo.',
      },
      {
        question: 'Are the prices, ratings and availability real?',
        answer:
          'No. Prices, ratings, review counts, discounts and stock states are demonstration data. Checkout and payment are not enabled in this preview.',
      },
    ],
    [],
  )

  const reveal = (delay = 0) =>
    reducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 28 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.18 },
          transition: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] },
        }

  return (
    <main className="about-page">
      <section className="about-hero" aria-labelledby="about-hero-title">
        <div className="container about-hero__grid">
          <motion.div className="about-hero__copy" {...reveal()}>
            <p className="about-eyebrow">
              <Leaf size={14} aria-hidden="true" />
              Our Story
            </p>

            <h1 id="about-hero-title">
              One cow.
              <br />
              <em>A whole world.</em>
            </h1>

            <p className="about-hero__lede">
              SarvaDhenu is a multi-brand marketplace built around the whole cow —
              dairy for the table, compost for the soil, dhoop for daily rituals and
              feed for cattle care.
            </p>

            <div className="about-hero__actions">
              <Link to="/order" className="about-btn about-btn--primary">
                Explore the marketplace
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <a href="#whole-cow" className="about-btn about-btn--ghost">
                The whole-cow philosophy
              </a>
            </div>

            <div className="about-hero__stats" aria-label="Marketplace at a glance">
              <div>
                <strong>{products.length}</strong>
                <span>products</span>
              </div>
              <div>
                <strong>{categories.length}</strong>
                <span>categories</span>
              </div>
              <div>
                <strong>{brands.length}</strong>
                <span>fictional brands</span>
              </div>
            </div>
          </motion.div>

          <motion.div className="about-hero__visual" {...reveal(0.12)}>
            <figure className="about-hero__photo">
              <img src={assetUrl('/about/cow-pasture.jpg')} alt="Cow standing in a green pasture" />
              <figcaption>The whole-cow edit · from dairy to everyday care</figcaption>
            </figure>
          </motion.div>
        </div>
      </section>

      <section className="about-statement" aria-labelledby="about-statement-title">
        <div className="container about-statement__inner">
          <motion.h2 id="about-statement-title" {...reveal()}>
            Most marketplaces stop at milk.
            <br />
            <em>SarvaDhenu starts there.</em>
          </motion.h2>
          <motion.p {...reveal(0.08)}>
            Dairy, soil, ritual and cattle care are treated as one connected
            collection — the whole-cow philosophy.
          </motion.p>
        </div>
      </section>

      <section
        id="whole-cow"
        className="about-pillars about-section"
        aria-labelledby="whole-cow-title"
      >
        <div className="container">
          <motion.header className="about-section-head" {...reveal()}>
            <p className="about-eyebrow">
              <Leaf size={14} aria-hidden="true" />
              The Whole-Cow Philosophy
            </p>
            <h2 id="whole-cow-title">Four parts of one story.</h2>
            <p>
              The collection begins with dairy, but it does not end there. Each
              part of SarvaDhenu follows the cow into a different corner of
              everyday life.
            </p>
          </motion.header>

          <div className="about-pillars__list">
            {PILLARS.map((pillar, index) => {
              const Icon = pillar.icon
              return (
                <motion.article
                  key={pillar.id}
                  className={`about-pillar${index % 2 === 1 ? ' about-pillar--reverse' : ''}`}
                  {...reveal(0.05)}
                >
                  <div className="about-pillar__media">
                    <span className="about-pillar__number" aria-hidden="true">
                      {pillar.number}
                    </span>
                    <div className="about-pillar__frame">
                      <img src={assetUrl(pillar.image)} alt={pillar.imageAlt} loading="lazy" />
                    </div>
                    <span className="about-pillar__icon" aria-hidden="true">
                      <Icon size={18} />
                    </span>
                  </div>

                  <div className="about-pillar__copy">
                    <p className="about-pillar__kicker">
                      {pillar.number} / {pillar.kicker}
                    </p>
                    <h3>{pillar.title}</h3>
                    <blockquote className="about-pillar__statement">
                      {pillar.statement}
                    </blockquote>
                    <p className="about-pillar__description">{pillar.description}</p>

                    <div
                      className="about-pillar__categories"
                      aria-label={`${pillar.title} categories`}
                    >
                      {pillar.categorySlugs.map((slug) => {
                        const category = categoryMap[slug]
                        return (
                          <Link
                            key={slug}
                            to={`/order?category=${slug}`}
                            className="about-category-pill"
                          >
                            <span>{category.label}</span>
                            <small>{category.count}</small>
                          </Link>
                        )
                      })}
                    </div>

                    <Link to={pillar.ctaTo} className="about-inline-link">
                      {pillar.ctaLabel}
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  </div>
                </motion.article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="about-farm-band" aria-labelledby="about-farm-title">
        <div className="container about-farm-band__inner">
          <motion.p className="about-eyebrow about-eyebrow--light" {...reveal()}>
            <Leaf size={14} aria-hidden="true" />
            A Different Marketplace
          </motion.p>
          <motion.h2 id="about-farm-title" {...reveal(0.06)}>
            The cow is not one product.
            <br />
            <em>It is a connected collection.</em>
          </motion.h2>
          <motion.p {...reveal(0.12)}>
            SarvaDhenu brings those connections into one place, so the range can
            be explored as a whole rather than as isolated shelves.
          </motion.p>
        </div>
      </section>

      <section
        className="about-marketplace about-section"
        aria-labelledby="about-marketplace-title"
      >
        <div className="container">
          <div className="about-marketplace__head">
            <motion.div
              className="about-section-head about-section-head--left"
              {...reveal()}
            >
              <p className="about-eyebrow">
                <Store size={14} aria-hidden="true" />
                The Marketplace
              </p>
              <h2 id="about-marketplace-title">One shelf for the whole range.</h2>
              <p>
                A simple visual journey through the marketplace concept — choose a
                need, compare the labels, and bring your choices together.
              </p>
            </motion.div>

            <motion.div className="about-marketplace__meters" {...reveal(0.08)}>
              <span>{products.length} products</span>
              <span>{categories.length} categories</span>
              <span>{brands.length} fictional labels</span>
            </motion.div>
          </div>

          <div className="about-journey">
            {JOURNEY_STEPS.map((step, index) => {
              const Icon = step.icon
              return (
                <motion.article
                  key={step.number}
                  className="about-journey__step"
                  {...reveal(index * 0.05)}
                >
                  <span className="about-journey__number" aria-hidden="true">
                    {step.number}
                  </span>
                  <span className="about-journey__icon" aria-hidden="true">
                    <Icon size={19} />
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.copy}</p>
                </motion.article>
              )
            })}
          </div>

          <motion.div className="about-marketplace__note" {...reveal(0.1)}>
            <p>
              Every category links straight into Order Now, where search, filters
              and the cart bring the range together.
            </p>
            <Link to="/order" className="about-inline-link">
              Browse the full marketplace
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </motion.div>
        </div>
      </section>

      <section
        className="about-categories about-section"
        aria-labelledby="about-categories-title"
      >
        <div className="container">
          <div className="about-categories__head">
            <motion.div
              className="about-section-head about-section-head--left"
              {...reveal()}
            >
              <p className="about-eyebrow">
                <Leaf size={14} aria-hidden="true" />
                Shop the Whole Cow
              </p>
              <h2 id="about-categories-title">Browse every category.</h2>
              <p>Each card opens the matching filter in the Order Now marketplace.</p>
            </motion.div>

            <Link to="/order" className="about-inline-link">
              View all products
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="about-category-grid">
            {categories.map((category, index) => (
              <motion.div
                key={category.slug}
                className="about-category-item"
                {...reveal(index * 0.02)}
              >
                <Link
                  to={`/order?category=${category.slug}`}
                  className="about-category-card"
                  aria-label={`Browse ${category.label}, ${category.count} products`}
                >
                  <span className="about-category-card__media">
                    <img src={categoryImages[category.slug]} alt="" loading="lazy" />
                  </span>
                  <span className="about-category-card__body">
                    <span className="about-category-card__label">{category.label}</span>
                    <span className="about-category-card__count">
                      {category.count} {category.count === 1 ? 'product' : 'products'}
                    </span>
                  </span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="about-brands about-section" aria-labelledby="about-brands-title">
        <div className="container">
          <div className="about-brands__panel">
            <motion.div className="about-brands__copy" {...reveal()}>
              <p className="about-eyebrow">
                <HeartHandshake size={14} aria-hidden="true" />
                The Brand Shelf
              </p>
              <h2 id="about-brands-title">Many labels. One cow-first shelf.</h2>
              <p>
                SarvaDhenu is a multi-brand marketplace. These {brands.length} labels
                are fictional names created for this demonstration project — not
                real external businesses or partners.
              </p>
              <Link to="/order" className="about-inline-link">
                Browse the marketplace
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </motion.div>

            <div className="about-brand-grid">
              {BRAND_ORDER.map((brand, index) => (
                <motion.div
                  key={brand}
                  className="about-brand-item"
                  {...reveal(index * 0.02)}
                >
                  <span
                    className={`brand-pill${
                      BRAND_STYLES[brand] ? ` brand-style-${BRAND_STYLES[brand]}` : ''
                    }`}
                  >
                    {brand}
                  </span>
                  <span className="about-brand-item__count">
                    {brandCounts[brand] ?? 0} products
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="about-faq about-section" aria-labelledby="about-faq-title">
        <div className="container about-faq__inner">
          <motion.div className="about-faq__copy" {...reveal()}>
            <p className="about-eyebrow">
              <Search size={14} aria-hidden="true" />
              Good to Know
            </p>
            <h2 id="about-faq-title">Questions, answered.</h2>
            <p>
              A little more about the range, the fictional labels and how to browse
              the marketplace.
            </p>
          </motion.div>

          <div className="about-faq__list">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index
              const questionId = `${faqBaseId}-question-${index}`
              const answerId = `${faqBaseId}-answer-${index}`

              return (
                <motion.div
                  key={faq.question}
                  className={`about-faq__item${isOpen ? ' is-open' : ''}`}
                  {...reveal(index * 0.02)}
                >
                  <h3>
                    <button
                      id={questionId}
                      type="button"
                      className="about-faq__question"
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() => setOpenFaq(isOpen ? -1 : index)}
                    >
                      <span>{faq.question}</span>
                      <span className="about-faq__icon" aria-hidden="true">
                        <ChevronDown size={16} />
                      </span>
                    </button>
                  </h3>

                  <motion.div
                    id={answerId}
                    role="region"
                    aria-labelledby={questionId}
                    aria-hidden={!isOpen}
                    className="about-faq__panel"
                    initial={false}
                    animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
                    transition={
                      reducedMotion
                        ? { duration: 0 }
                        : { duration: 0.3, ease: 'easeInOut' }
                    }
                    style={{ overflow: 'hidden' }}
                  >
                    <p>{faq.answer}</p>
                  </motion.div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="about-cta" aria-labelledby="about-cta-title">
        <div className="container about-cta__inner">
          <motion.div {...reveal()}>
            <p className="about-eyebrow about-eyebrow--light">
              <Leaf size={14} aria-hidden="true" />
              SarvaDhenu
            </p>
            <h2 id="about-cta-title">Bring the whole cow home.</h2>
            <p>
              Explore {products.length} products across {categories.length} categories
              and {brands.length} fictional brands.
            </p>
          </motion.div>

          <motion.div className="about-cta__actions" {...reveal(0.08)}>
            <Link to="/order" className="about-btn about-btn--light">
              Order now
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/products" className="about-btn about-btn--outline-light">
              Explore products
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  )
}

export default AboutUs
