import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { assetUrl } from '../utils/assetUrl'
import './ProductShowcase.css'

const revealFromLeft = {
  hidden: { opacity: 0, x: -42 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
}

const revealFromRight = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.12 },
  },
}

function ProductShowcase({
  eyebrow = 'Fresh Dairy',
  name,
  productType,
  tagline,
  description,
  image,
  imageAlt,
  tone = 'cream',
  reverse = false,
  ctaLabel = 'Explore Product',
  ctaTo,
  onExplore,
}) {
  const sectionClassName = [
    'product-showcase',
    `product-showcase--${tone}`,
    reverse ? 'product-showcase--reverse' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <section className={sectionClassName}>
      <div className="product-showcase__inner">
        <motion.div
          className="product-showcase__media"
          variants={revealFromLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          <div className="product-showcase__image-frame">
            <img className="product-showcase__image" src={assetUrl(image)} alt={imageAlt} />
          </div>
        </motion.div>

        <motion.div
          className="product-showcase__content"
          variants={revealFromRight}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          <p className="product-showcase__eyebrow">{eyebrow}</p>
          <h1 className="product-showcase__name">{name}</h1>
          <p className="product-showcase__type">{productType}</p>
          <p className="product-showcase__tagline">{tagline}</p>
          <p className="product-showcase__description">{description}</p>
          {ctaTo ? (
            <Link className="product-showcase__cta" to={ctaTo}>
              <span>{ctaLabel}</span>
              <ArrowRight size={18} strokeWidth={1.9} aria-hidden="true" />
            </Link>
          ) : (
            <button className="product-showcase__cta" type="button" onClick={onExplore}>
              <span>{ctaLabel}</span>
              <ArrowRight size={18} strokeWidth={1.9} aria-hidden="true" />
            </button>
          )}
        </motion.div>
      </div>
    </section>
  )
}

export default ProductShowcase
