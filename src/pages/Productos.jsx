import ProductList from '../components/ProductList';

export default function Productos({onAddToCart}) {

 return (
  <ProductList onAddToCart={onAddToCart}/>
 );
}