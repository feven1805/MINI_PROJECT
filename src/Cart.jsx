function Cart({ cart, increaseAmount, decreaseAmount, removeFromCart }) {
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  if (cart.length === 0) {
    return <h2>Your cart is empty</h2>
  }

  return (
    <div className="container">
      <h2>Cart</h2>

{cart.map(item => (
  <div key={item.id} className="cart-item">
    <img src={item.image} alt={item.name} className="cart-img" />

    <div className="cart-details">
      <h3>{item.name}</h3>
      <p>${item.price} × {item.quantity}</p>

      <div className="qty">
        <button onClick={() => decreaseAmount(item.id)}>-</button>
        <span>{item.quantity}</span>
        <button onClick={() => increaseAmount(item.id)}>+</button>
      </div>

      <button className="remove" onClick={() => removeFromCart(item.id)}>
        Remove
      </button>
    </div>
  </div>
))}


      <h3 className="total">Total: ${totalPrice}</h3>
    </div>
  )
}

export default Cart
