import ProductCard from './ProductCard'

function ProductGrid({ products, onOpen, emptyState }) {
  if (!products.length) return emptyState

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onOpen={onOpen} />
      ))}
    </div>
  )
}

export default ProductGrid
