import { assetUrl } from '../utils/assetUrl'
import './Footer.css'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <h3 className="footer-brand">
            <img src={assetUrl('/brand-logo-circle.png')} alt="" className="footer-logo" />
            <span>SarvaDhenu</span>
          </h3>
          <p className="footer-text">
            Premium cow-based products and natural essentials, crafted for modern living.
          </p>
        </div>
        <div>
          <p className="footer-label">Brand Promise</p>
          <p className="footer-text">Everything from the Cow, All in One Place.</p>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© 2026 SarvaDhenu. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer