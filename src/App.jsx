import { useState } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import products from './products.jsx'
import ProductDetails from './productDetails.jsx'
import Cart from './Cart.jsx'
import './App.css'

function App() {
  const [cart, setCart] = useState([])

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id)
    if (existing) {
      setCart(
        cart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      )
    } else {
      setCart([...cart, { ...product, quantity: 1 }])
    }
  }

  const increaseAmount = (id) => {
    setCart(cart.map(item =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    ))
  }

  const decreaseAmount = (id) => {
    setCart(cart.map(item =>
      item.id === id && item.quantity > 1
        ? { ...item, quantity: item.quantity - 1 }
        : item
    ))
  }

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id))
  }

  return (
    <div className="container">
<nav className="navbar">
  <h2 className="logo">🛒 MyShop</h2>

  <div className="nav-links">
    <Link to="/">Products</Link>
    <Link to="/cart">
      Cart
      {cart.length > 0 && (
        <span className="cart-badge">({cart.length})</span>
      )}
    </Link>
  </div>
</nav>


      <Routes>
        <Route path="/" element={
          <div className="products">
            {products.map(product => (
              <div key={product.id} className="card">
                <img src={product.image} />
                <h3>{product.name}</h3>
                <p>${product.price}</p>

                <Link
                  to={`/product/${product.id}`}
                  className="view-btn">
                  View Details
                </Link>

              </div>
            ))}
          </div>
        } />

        <Route
          path="/product/:id"
          element={<ProductDetails addToCart={addToCart} />}
        />


        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              increaseAmount={increaseAmount}
              decreaseAmount={decreaseAmount}
              removeFromCart={removeFromCart}
            />
          }
        />
      </Routes>
    </div>
  )
}

export default App
