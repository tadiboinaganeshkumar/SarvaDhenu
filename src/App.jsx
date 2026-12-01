import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import CartDrawer from './components/order/CartDrawer'
import Home from './pages/Home'
import Products from './pages/Products'
import AboutUs from './pages/AboutUs'
import OrderNow from './pages/OrderNow'

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/order" element={<OrderNow />} />
        <Route path="/cart" element={<div className="container section-padding" style={{paddingTop: '120px'}}><h1>Cart</h1><p>Cart page placeholder.</p></div>} />
        <Route path="/profile" element={<div className="container section-padding" style={{paddingTop: '120px'}}><h1>Profile</h1><p>Profile page placeholder.</p></div>} />
      </Routes>
      <Footer />
      <CartDrawer />
    </>
  )
}

export default App
