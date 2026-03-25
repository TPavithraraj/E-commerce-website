const Cart = ({ cartItems }) => (
  <div>
    <h3 className="text-2xl font-bold mb-6">Shopping Cart</h3>
    {cartItems.length === 0 ? (
      <p className="text-gray-500">Your cart is empty</p>
    ) : (
      <div>
        {cartItems.map((item) => (
          <div key={item._id} className="flex justify-between items-center p-4 border-b">
            <span>{item.name}</span>
            <span>${item.price} x {item.quantity}</span>
          </div>
        ))}
        <div className="mt-6 text-right">
          <h4 className="text-xl font-bold">Total: ${cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)}</h4>
        </div>
      </div>
    )}
  </div>
);

export default Cart;

