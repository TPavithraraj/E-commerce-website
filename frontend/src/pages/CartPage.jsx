import Cart from '../components/Cart';

const CartPage = () => {
  const cartItems = []; // Get from context/state

  return <Cart cartItems={cartItems} />;
};

export default CartPage;

