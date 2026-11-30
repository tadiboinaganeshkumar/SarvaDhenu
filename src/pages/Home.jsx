import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import './Home.css'

const featuredProducts = [
  {
    name: 'Fresh Cow Milk',
    category: 'Dairy',
    price: '₹120 / litre',
    description: 'Creamy, fresh milk sourced from healthy Jersey cows.',
    image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=900&q=80'
  },
  {
    name: 'Pure Cow Ghee',
    category: 'Traditional',
    price: '₹850 / 500g',
    description: 'Slow-crafted ghee with a rich aroma and golden finish.',
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=900&q=80'
  },
  {
    name: 'Fresh Paneer',
    category: 'Dairy',
    price: '₹360 / 500g',
    description: 'Soft, clean-tasting paneer made for everyday meals.',
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=900&q=80'
  },
  {
    name: 'Traditional Cow Butter',
    category: 'Dairy',
    price: '₹420 / 250g',
    description: 'Naturally churned butter with a smooth, cultured taste.',
    image: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&w=900&q=80'
  },
  {
    name: 'Organic Cow Dung Manure',
    category: 'Farm Care',
    price: '₹180 / kg',
    description: 'Natural manure to support healthy soil and plant growth.',
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=900&q=80'
  },
  {
    name: 'Natural Cow-Based Products',
    category: 'Wellness',
    price: '₹250 / pack',
    description: 'Thoughtfully prepared essentials inspired by traditional use.',
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=900&q=80'
  }
]

const floatingItems = [
  {
    name: 'Glass Milk Bottle',
    img: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=500&q=80',
    style: { top: '12%', left: '8%' },
    delay: 0
  },
  {
    name: 'Ghee Jar',
    img: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=500&q=80',
    style: { top: '10%', right: '10%' },
    delay: 0.4
  },
  {
    name: 'Paneer Block',
    img: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=500&q=80',
    style: { top: '36%', left: '4%' },
    delay: 0.8
  },
  {
    name: 'Butter Container',
    img: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&w=500&q=80',
    style: { top: '38%', right: '5%' },
    delay: 1.2
  },
  {
    name: 'Curd Cup',
    img: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=500&q=80',
    style: { bottom: '14%', left: '12%' },
    delay: 0.2
  },
  {
    name: 'Organic Manure Pack',
    img: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=500&q=80',
    style: { bottom: '12%', right: '12%' },
    delay: 0.6
  }
]

const brandRow1 = [
  { name: 'GreenPastures', className: 'brand-style-1' },
  { name: 'PureMoo', className: 'brand-style-2' },
  { name: 'NatureCow', className: 'brand-style-3' },
  { name: 'DesiRoots', className: 'brand-style-4' },
  { name: 'DairyDew', className: 'brand-style-9' },
  { name: 'GoldenGraze', className: 'brand-style-10' },
]

const brandRow2 = [
  { name: 'FarmCare', className: 'brand-style-5' },
  { name: 'OrganicRoots', className: 'brand-style-6' },
  { name: 'FreshFields', className: 'brand-style-7' },
  { name: 'MooHarvest', className: 'brand-style-8' },
  { name: 'MooVeda', className: 'brand-style-11' },
  { name: 'EarthBloom', className: 'brand-style-12' },
]

function Home() {
  const [showPartnerForm, setShowPartnerForm] = useState(false)
  const [partnerForm, setPartnerForm] = useState({
    name: '',
    brandName: '',
    email: '',
    message: ''
  })

  const handlePartnerChange = (e) => {
    const { name, value } = e.target
    setPartnerForm((prev) => ({ ...prev, [name]: value }))
  }

  const handlePartnerSubmit = (e) => {
    e.preventDefault()
    setShowPartnerForm(false)
    setPartnerForm({ name: '', brandName: '', email: '', message: '' })
    alert('Thank you for your interest. We will reach out soon.')
  }

  return (
    <main className="home-page">
      <section className="hero-section">
        <div className="hero-bg-overlay" aria-hidden="true" />
        <div className="container hero-grid">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <p className="hero-eyebrow">PURE. NATURAL. AUTHENTIC.</p>
            <h1 className="hero-title">Everything from the Cow,<br />All in One Place.</h1>
            <p className="hero-description">
              Discover a world of dairy goodness, traditional cow-based products and natural essentials for everyday living.
            </p>
            <div className="hero-actions">
              <Link to="/products" className="btn-primary">Explore Products</Link>
              <Link to="/order" className="btn-secondary">Shop Now</Link>
            </div>
          </motion.div>

          <div className="hero-visual">
            <motion.div
              className="cow-stage"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: 'easeOut', delay: 0.1 }}
            >
              <img
                className="cow-image"
                src="https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?auto=format&fit=crop&w=1400&q=80"
                alt="Jersey cow standing in a natural setting"
              />
              <div className="cow-glow" aria-hidden="true" />

              {floatingItems.map((item) => (
                <motion.div
                  key={item.name}
                  className="floating-product"
                  style={item.style}
                  animate={{ y: [0, -12, 0] }}
                  transition={{
                    duration: 4.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: item.delay
                  }}
                >
                  <img src={item.img} alt={item.name} />
                  <span>{item.name}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <section className="featured-section section-padding">
        <div className="container">
          <motion.div
            className="section-heading-wrap"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.6 }}
          >
            <p className="section-eyebrow">FEATURED COLLECTION</p>
            <h2 className="section-title">Explore Our Finest Collection</h2>
            <p className="section-subtitle">Discover products inspired by nature and everything the cow offers.</p>
          </motion.div>

          <div className="products-grid">
            {featuredProducts.map((product, index) => (
              <motion.article
                key={product.name}
                className="product-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <div className="product-image-wrap">
                  <img src={product.image} alt={product.name} className="product-image" />
                </div>
                <div className="product-card-body">
                  <p className="product-category">{product.category}</p>
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-desc">{product.description}</p>
                  <div className="product-card-footer">
                    <span className="product-price">{product.price}</span>
                    <Link to="/products" className="product-link">View Product</Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="partners-section section-padding">
        <div className="container">
          <motion.div
            className="section-heading-wrap"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.6 }}
          >
            <p className="section-eyebrow">OUR BRAND PARTNERS</p>
            <h2 className="section-title">Growing Together, Naturally.</h2>
            <p className="section-subtitle">Discover the brands that share our passion for quality and everything from the cow.</p>
          </motion.div>

          <div className="partners-marquee-wrap">
            <div className="marquee-row" aria-label="Partner brands row 1">
              <div className="marquee-track marquee-left">
                {[...brandRow1, ...brandRow1].map((brand, idx) => (
                  <div className={`brand-pill ${brand.className}`} key={`${brand.name}-r1-${idx}`}>
                    {brand.name}
                  </div>
                ))}
              </div>
            </div>
            <div className="marquee-row" aria-label="Partner brands row 2">
              <div className="marquee-track marquee-right">
                {[...brandRow2, ...brandRow2].map((brand, idx) => (
                  <div className={`brand-pill ${brand.className}`} key={`${brand.name}-r2-${idx}`}>
                    {brand.name}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="partners-cta">
            <p className="partners-collab-text">Have a brand that shares our vision? Let&apos;s grow together!</p>
            <button className="btn-primary partners-btn" onClick={() => setShowPartnerForm(true)}>Become a Partner</button>
          </div>
        </div>
      </section>

      {showPartnerForm && (
        <div className="partner-modal-backdrop" role="dialog" aria-modal="true" aria-label="Become a partner form">
          <div className="partner-modal">
            <div className="partner-modal-header">
              <h3>Become a Partner</h3>
              <button className="partner-close-btn" onClick={() => setShowPartnerForm(false)} aria-label="Close form">×</button>
            </div>
            <form className="partner-form" onSubmit={handlePartnerSubmit}>
              <label>
                Name
                <input type="text" name="name" value={partnerForm.name} onChange={handlePartnerChange} required />
              </label>
              <label>
                Brand Name
                <input type="text" name="brandName" value={partnerForm.brandName} onChange={handlePartnerChange} required />
              </label>
              <label>
                Email
                <input type="email" name="email" value={partnerForm.email} onChange={handlePartnerChange} required />
              </label>
              <label>
                Message
                <textarea name="message" rows="4" value={partnerForm.message} onChange={handlePartnerChange} required />
              </label>
              <div className="partner-form-actions">
                <button type="button" className="btn-secondary" onClick={() => setShowPartnerForm(false)}>Cancel</button>
                <button type="submit" className="btn-primary">Submit</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  )
}

export default Home