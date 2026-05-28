import { useMemo, useState } from 'react'
import { Leaf, Package, ShoppingBag, ShoppingCart, Sparkles, UserCheck } from 'lucide-react'
import { products, type Product } from './data/products'

const categories = ['Todos', 'Hojas verdes', 'Frutos', 'Raíces']

function formatCurrency(value: number) {
  return value.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' })
}

function ProductCard({ product, onAdd }: { product: Product; onAdd: (product: Product) => void }) {
  return (
    <article className="card">
      <div className="card-badge">{product.badge ?? 'Fresco'}</div>
      <div className="card-hero">
        <Leaf size={32} />
        <h3>{product.name}</h3>
      </div>
      <p className="card-description">{product.description}</p>
      <div className="card-footer">
        <span className="price">{formatCurrency(product.price)}</span>
        <button className="button button-primary" onClick={() => onAdd(product)}>
          Añadir
        </button>
      </div>
      <span className="unit">{product.unit}</span>
    </article>
  )
}

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('Todos')
  const [cart, setCart] = useState<Product[]>([])

  const filteredProducts = useMemo(() => {
    return selectedCategory === 'Todos'
      ? products
      : products.filter((product) => product.category === selectedCategory)
  }, [selectedCategory])

  const cartTotal = useMemo(
    () => cart.reduce((total, item) => total + item.price, 0),
    [cart],
  )

  const addToCart = (product: Product) => {
    setCart((prev) => [...prev, product])
  }

  return (
    <div className="page-shell">
      <header className="hero-panel">
        <div>
          <p className="eyebrow">Mercado de verduras</p>
          <h1>Compra verduras frescas con estilo.</h1>
          <p className="hero-copy">
            Explora una selección cuidada de productos, agrega al carrito y disfruta de un proceso de compra claro y agradable.
          </p>
          <div className="hero-stats">
            <div>
              <span>+120</span>
              <p>Clientes felices</p>
            </div>
            <div>
              <span>100%</span>
              <p>Calidad fresca</p>
            </div>
            <div>
              <span>Envío rápido</span>
              <p>En 24 horas</p>
            </div>
          </div>
        </div>
        <div className="hero-card">
          <div>
            <ShoppingBag size={24} />
            <h2>Selecciona tu cosecha</h2>
            <p>Encuentra verduras locales, orgánicas y listas para tu mesa.</p>
          </div>
          <div className="hero-mini">
            <Package size={20} />
            <span>Embalaje ecológico</span>
          </div>
          <div className="hero-mini">
            <UserCheck size={20} />
            <span>Atención personalizada</span>
          </div>
        </div>
      </header>

      <main className="content-grid">
        <section className="catalog">
          <div className="catalog-header">
            <div>
              <span className="eyebrow">Catálogo</span>
              <h2>Verduras de temporada</h2>
            </div>
            <div className="category-group">
              {categories.map((category) => (
                <button
                  key={category}
                  className={category === selectedCategory ? 'pill active' : 'pill'}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="grid-cards">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} onAdd={addToCart} />
            ))}
          </div>
        </section>

        <aside className="summary-card">
          <div className="summary-header">
            <ShoppingCart size={24} />
            <h2>Tu carrito</h2>
          </div>
          <div className="cart-badge">
            <Sparkles size={18} />
            <span>Elige lo mejor para tu mesa</span>
          </div>
          <div className="cart-list">
            {cart.length === 0 ? (
              <p className="empty-state">Tu carrito está vacío. Agrega productos para comenzar.</p>
            ) : (
              cart.map((item, index) => (
                <div className="cart-item" key={`${item.id}-${index}`}>
                  <span>{item.name}</span>
                  <strong>{formatCurrency(item.price)}</strong>
                </div>
              ))
            )}
          </div>
          <div className="cart-total">
            <span>Total</span>
            <strong>{formatCurrency(cartTotal)}</strong>
          </div>
          <button className="button button-secondary" disabled={cart.length === 0}>
            Finalizar compra
          </button>
        </aside>
      </main>
    </div>
  )
}
