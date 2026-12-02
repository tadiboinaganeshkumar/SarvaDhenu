import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import ProductShowcase from '../components/ProductShowcase'
import { assetUrl } from '../utils/assetUrl'
import './Products.css'

const products = [
  {
    name: 'Velvet Sip',
    type: 'Cow Milkshake',
    tagline: 'A little sweetness in every sip.',
    image: '/products/velvet-sip.jpg',
    duration: 6200,
    accent: '#D9E8C7',
    tint: 'rgba(36, 104, 64, 0.3)',
  },
  {
    name: 'MalaiMelt',
    type: 'Fresh Cow Paneer',
    tagline: 'Softness that brings every meal to life.',
    image: '/products/malai-melt.jpg',
    duration: 5800,
    accent: '#E8E3C9',
    tint: 'rgba(167, 201, 154, 0.24)',
  },
  {
    name: 'Swarna Bilona',
    type: 'Cow Ghee',
    tagline: 'Golden richness, inspired by tradition.',
    image: '/products/swarna-bilona.jpg',
    duration: 6500,
    accent: '#F2CF8B',
    tint: 'rgba(196, 132, 48, 0.3)',
  },
  {
    name: 'Meadow Fresh',
    type: 'Cow Curd',
    tagline: 'Freshness made part of your everyday.',
    image: '/products/meadow-fresh.jpg',
    duration: 6000,
    accent: '#CDE8D5',
    tint: 'rgba(126, 184, 150, 0.26)',
  },
  {
    name: 'EarthKind',
    type: 'Cow Dung Compost',
    tagline: 'Nourish the soil. Grow naturally.',
    image: '/products/earthkind.jpg',
    duration: 6400,
    accent: '#D8C4A4',
    tint: 'rgba(121, 85, 52, 0.3)',
  },
  {
    name: 'Sacred Ember',
    type: 'Cow Dung Dhoop',
    tagline: 'Tradition in every fragrant moment.',
    image: '/products/sacred-ember.jpg',
    duration: 6300,
    accent: '#F0C48F',
    tint: 'rgba(190, 112, 42, 0.28)',
  },
  {
    name: 'VedaGlow',
    type: 'Cow Milk & Saffron Soap',
    tagline: 'A gentle touch of nature.',
    image: '/products/vedaglow.jpg',
    duration: 5900,
    accent: '#F2D8A8',
    tint: 'rgba(226, 174, 92, 0.24)',
  },
  {
    name: 'FarmRoot',
    type: 'Cow Feed & Nutrition',
    tagline: 'Thoughtful care for every day.',
    image: '/products/farmroot.jpg',
    duration: 6100,
    accent: '#D6E6A9',
    tint: 'rgba(94, 128, 54, 0.28)',
  },
]

const pureMeadow = {
  eyebrow: 'Fresh Dairy',
  name: 'Pure Meadow',
  productType: 'Fresh Cow Milk',
  tagline: 'Pure freshness, naturally delivered.',
  description:
    'Farm-fresh cow milk, gently collected and carefully bottled to preserve its natural richness. Clean, creamy and full of everyday goodness — brought from our herd to your table with care.',
  image: '/products/Milk.png',
  imageAlt: 'Pure Meadow fresh cow milk',
  tone: 'cream',
  ctaLabel: 'Explore Milk',
  ctaTo: '/order?category=milk',
}

const swarnaBilona = {
  eyebrow: 'Heritage Dairy',
  name: 'Swarna Bilona',
  productType: 'Traditional Cow Ghee',
  tagline: 'Golden richness, inspired by tradition.',
  description:
    'Churned slowly from fresh cow cream using the time-honoured bilona method, this golden ghee brings a rich, nutty warmth and a clean, lingering finish to everyday cooking.',
  image: '/products/Ghee.png',
  imageAlt: 'Swarna Bilona traditional cow ghee',
  tone: 'cream',
  reverse: true,
  ctaLabel: 'Explore Ghee',
  ctaTo: '/order?category=ghee',
}

const malaiMelt = {
  eyebrow: 'Fresh Dairy',
  name: 'MalaiMelt',
  productType: 'Fresh Cow Paneer',
  tagline: 'Softness that brings every meal to life.',
  description:
    'Freshly set from rich cow milk, this soft and delicate paneer melts gently into every dish, bringing a clean, creamy texture and everyday goodness to your table.',
  image: '/products/Paneer.png',
  imageAlt: 'MalaiMelt fresh cow paneer',
  tone: 'cream',
  ctaLabel: 'Explore Paneer',
  ctaTo: '/order?category=paneer',
}

const velvetSip = {
  eyebrow: 'Chilled Delight',
  name: 'Velvet Sip',
  productType: 'Cow Milkshake',
  tagline: 'A little sweetness in every sip.',
  description:
    'A creamy cow-milk shake blended with a touch of natural sweetness, chilled to silky perfection for a little joy in every sip.',
  image: '/products/MilkShake.png',
  imageAlt: 'Velvet Sip cow milkshake',
  tone: 'cream',
  reverse: true,
  ctaLabel: 'Explore Milkshake',
  ctaTo: '/order?category=milkshake',
}

const meadowFreshCurd = {
  eyebrow: 'Fresh Dairy',
  name: 'Meadow Fresh',
  productType: 'Fresh Cow Curd',
  tagline: 'Freshness made part of your everyday.',
  description:
    'Naturally set from fresh cow milk with a gentle culture, this soft and creamy curd brings a clean, tangy freshness to every meal. Wholesome and simple, it is everyday goodness at its most comforting.',
  image: '/products/Curd.png',
  imageAlt: 'Meadow Fresh fresh cow curd',
  tone: 'cream',
  ctaLabel: 'Explore Curd',
  ctaTo: '/order?category=curd',
}

const velvetButter = {
  eyebrow: 'Heritage Dairy',
  name: 'Velvet Butter',
  productType: 'Traditional Cow Butter',
  tagline: 'A creamy touch of goodness in every bite.',
  description:
    'Churned slowly from fresh cow cream the traditional way, this butter is soft, rich and naturally fragrant. A simple golden spread that brings a creamy touch of goodness to every bite.',
  image: '/products/Butter.png',
  imageAlt: 'Velvet Butter traditional cow butter',
  tone: 'cream',
  reverse: true,
  ctaLabel: 'Explore Butter',
  ctaTo: '/order?category=butter',
}

const earthKindCompost = {
  eyebrow: 'Earth Friendly',
  name: 'EarthKind',
  productType: 'Organic Cow Dung Compost',
  tagline: 'Nourish the soil. Grow naturally.',
  description:
    'Made from well-rotted cow dung, this organic compost enriches the soil gently and naturally. It improves texture, feeds the roots and helps your garden grow with quiet, earthy goodness.',
  image: '/products/Dung.png',
  imageAlt: 'EarthKind organic cow dung compost',
  tone: 'cream',
  ctaLabel: 'Explore Compost',
  ctaTo: '/order?category=compost',
}

const sacredEmber = {
  eyebrow: 'Heritage Ritual',
  name: 'Sacred Ember',
  productType: 'Cow Dung Dhoop Sticks',
  tagline: 'Tradition in every fragrant moment.',
  description:
    'Rolled from cow dung and natural fragrance, these dhoop sticks fill the air with a warm, earthy aroma. A simple ritual that brings a sense of tradition and calm to every moment.',
  image: '/products/DhoopStick.png',
  imageAlt: 'Sacred Ember cow dung dhoop sticks',
  tone: 'cream',
  reverse: true,
  ctaLabel: 'Explore Dhoop Sticks',
  ctaTo: '/order?category=dhoop',
}

const vedaGrow = {
  eyebrow: 'Natural Growth',
  name: 'VedaGrow',
  productType: 'Panchagavya Plant Tonic',
  tagline: 'Rooted in tradition, made for growing.',
  description:
    'A traditional panchagavya blend made from five sacred cow ingredients, gently fermented to nourish plants from root to leaf. A time-honoured tonic that supports natural growth and keeps your garden thriving.',
  image: '/products/vedaglow.jpg',
  imageAlt: 'VedaGrow panchagavya plant tonic',
  tone: 'cream',
  ctaLabel: 'Explore Tonic',
  ctaTo: '/order?category=plant-tonic',
}

const farmRoot = {
  eyebrow: 'Daily Care',
  name: 'FarmRoot',
  productType: 'Cow Feed & Nutrition',
  tagline: 'Thoughtful care for every living day.',
  description:
    'A thoughtful feed blend made for the everyday wellbeing of your herd. Wholesome grains and natural nutrition come together to keep your cows strong, content and cared for, day after day.',
  image: '/products/Feed.png',
  imageAlt: 'FarmRoot cow feed and nutrition',
  tone: 'cream',
  reverse: true,
  ctaLabel: 'Explore Feed',
  ctaTo: '/order?category=cattle-feed',
}

const slideVariants = {
  enter: (direction) => ({
    opacity: 0,
    x: direction > 0 ? '4%' : '-4%',
  }),
  center: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
  exit: (direction) => ({
    opacity: 0,
    x: direction > 0 ? '-3%' : '3%',
    transition: { duration: 0.75, ease: [0.4, 0, 0.2, 1] },
  }),
}

const copyVariants = {
  hidden: (direction) => ({
    opacity: 0,
    x: direction > 0 ? 46 : -46,
  }),
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.09,
    },
  },
  exit: (direction) => ({
    opacity: 0,
    x: direction > 0 ? -30 : 30,
    transition: { duration: 0.4, ease: 'easeIn' },
  }),
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
}

const formatIndex = (index) => String(index + 1).padStart(2, '0')

function Products() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [isPlaying, setIsPlaying] = useState(true)
  const touchStartX = useRef(0)

  const nextSlide = useCallback(() => {
    setDirection(1)
    setActiveIndex((current) => (current + 1) % products.length)
  }, [])

  const prevSlide = useCallback(() => {
    setDirection(-1)
    setActiveIndex((current) => (current - 1 + products.length) % products.length)
  }, [])

  const goToSlide = useCallback(
    (index) => {
      if (index === activeIndex) return
      setDirection(index > activeIndex ? 1 : -1)
      setActiveIndex(index)
    },
    [activeIndex],
  )

  useEffect(() => {
    products.forEach((product) => {
      const image = new Image()
      image.src = product.image
    })
  }, [])

  useEffect(() => {
    if (!isPlaying) return undefined
    const timer = window.setTimeout(nextSlide, products[activeIndex].duration)
    return () => window.clearTimeout(timer)
  }, [activeIndex, isPlaying, nextSlide])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'ArrowRight') nextSlide()
      if (event.key === 'ArrowLeft') prevSlide()
      if (event.key === ' ') {
        event.preventDefault()
        setIsPlaying((playing) => !playing)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [nextSlide, prevSlide])

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX
  }

  const handleTouchEnd = (event) => {
    const distance = event.changedTouches[0].clientX - touchStartX.current
    if (Math.abs(distance) < 60) return
    if (distance > 0) prevSlide()
    else nextSlide()
  }

  const activeProduct = products[activeIndex]

  return (
    <>
      <section
        className="showcase"
        aria-label="Featured CowMilk products"
        style={{ '--active-accent': activeProduct.accent }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={activeIndex}
            className="showcase-slide"
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            style={{
              '--slide-duration': `${activeProduct.duration}ms`,
              '--tint': activeProduct.tint,
            }}
          >
            <motion.div
              className="showcase-parallax"
              animate={{ x: [0, -18], y: [0, 10] }}
              transition={{ duration: activeProduct.duration / 1000, ease: 'linear' }}
            >
              <div
                className="showcase-media"
                style={{ backgroundImage: `url("${assetUrl(activeProduct.image)}")` }}
              />
            </motion.div>

            <div className="showcase-shade" />
            <div className="showcase-tint" />
            <div className="showcase-vignette" />

            <div className="showcase-content">
              <motion.div
                className="showcase-copy"
                custom={direction}
                variants={copyVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                aria-live="polite"
              >
                <motion.p className="showcase-kicker" variants={itemVariants}>
                  Featured Collection
                </motion.p>
                <motion.h1 className="showcase-name" variants={itemVariants}>
                  {activeProduct.name}
                </motion.h1>
                <motion.p className="showcase-type" variants={itemVariants}>
                  {activeProduct.type}
                </motion.p>
                <motion.p className="showcase-tagline" variants={itemVariants}>
                  {activeProduct.tagline}
                </motion.p>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="showcase-bottom">
          <div className="showcase-pagination" aria-label="Product slide navigation">
            {products.map((product, index) => (
              <button
                key={product.name}
                type="button"
                className={`showcase-dot ${index === activeIndex ? 'is-active' : ''}`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to slide ${formatIndex(index)}: ${product.name}`}
                aria-current={index === activeIndex ? 'true' : undefined}
              />
            ))}
          </div>

          <div className="showcase-actions">
            <button
              type="button"
              className="showcase-action-btn showcase-nav-btn"
              onClick={prevSlide}
              aria-label="Previous product"
            >
              <ChevronLeft size={19} strokeWidth={1.8} />
            </button>
            <button
              type="button"
              className="showcase-action-btn"
              onClick={() => setIsPlaying((playing) => !playing)}
              aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
            >
              {isPlaying ? <Pause size={18} strokeWidth={1.8} /> : <Play size={18} strokeWidth={1.8} />}
            </button>
            <button
              type="button"
              className="showcase-action-btn showcase-nav-btn"
              onClick={nextSlide}
              aria-label="Next product"
            >
              <ChevronRight size={19} strokeWidth={1.8} />
            </button>
          </div>
        </div>
      </section>

      <ProductShowcase {...pureMeadow} />
      <ProductShowcase {...swarnaBilona} />
      <ProductShowcase {...malaiMelt} />
      <ProductShowcase {...velvetSip} />
      <ProductShowcase {...meadowFreshCurd} />
      <ProductShowcase {...velvetButter} />
      <ProductShowcase {...earthKindCompost} />
      <ProductShowcase {...sacredEmber} />
      <ProductShowcase {...vedaGrow} />
      <ProductShowcase {...farmRoot} />
    </>
  )
}

export default Products
