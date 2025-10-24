import ShoppingCart from '../components/ShoppingCart';

export default function Carrito({cart, onRemove, onIncrement}) {
  return (
    <>
        <br/>
        <ShoppingCart cart={cart} onRemove={onRemove} onIncrement={onIncrement} />
    </>
  );
}