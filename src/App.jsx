import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Container } from 'react-bootstrap'
import "bootstrap/dist/css/bootstrap.min.css";
import Header from "./components/Header";
import Footer from "./components/Footer";


import Home from "./pages/Home";
import Productos from "./pages/Productos";
import Contacto from "./pages/Contacto";
import Carrito from "./pages/Carrito"
import ProductDetail from './components/ProductDetail';
import RutaProtegida from './components/ProtectedRoute';
import Administracion from './pages/Admin';
import Login from './pages/Login';




function App() {

  const [cart, setCart] = useState([]);

  // Función agregar el producto al carrito
  const handleAddToCart = (productToAdd) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === productToAdd.id);

      if (existingItem) {
        return prevCart.map(item =>
          item.id === productToAdd.id
            ? { ...item, quantity: item.quantity + 1, price: productToAdd.price }
            : item
        );
      } else {
        return [...prevCart, { ...productToAdd, quantity: 1 }];
      }
    });
  };

  // Función decrementar la cantidad de un producto
  const handleRemoveFromCart = (productId) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === productId);

      if (existingItem.quantity === 1) {
        return prevCart.filter(item => item.id !== productId);
      } else {
        return prevCart.map(item =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        );
      }
    });
  };

  // Función para incrementar la cantidad de un producto
  const handleIncrementProduct = (productId) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === productId);

      return prevCart.map(item =>
          item.id === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
    });
  };

  const totalItems = cart.reduce((count, item) => count + item.quantity, 0);

  return (
        <Router>
          <Header totalItemsCarrito={totalItems}/>
                <Container>
                  <Routes>
                    <Route path="/" element={<Home/>} />

                    <Route path="/productos" element={<Productos onAddToCart={handleAddToCart}/>} />

                    <Route path="/contacto" element={<Contacto/>} />

                    <Route path="/carrito" element={<Carrito cart={cart} onRemove={handleRemoveFromCart} onIncrement={handleIncrementProduct}/>} />

                    <Route path="/product/:id" element={<ProductDetail onAddToCart={handleAddToCart} />} />

                    <Route path="/admin" element={<RutaProtegida><Administracion /></RutaProtegida>} />

                    <Route path="/login" element={<Login/>} />

                  </Routes>
                </Container>
          <Footer/>          
        </Router>
  )
}

export default App