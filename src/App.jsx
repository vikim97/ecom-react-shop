import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import RequireAuth from './components/RequireAuth';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import Account from './pages/Account';
import Lab from './pages/Lab';
import Receipt from './pages/Receipt';
import NotFound from './pages/NotFound';

export default function App() {
  const { pathname } = useLocation();
  const bare = pathname.startsWith('/receipt'); // popup window: no header or footer

  return (
    <>
      {!bare && <Header />}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/login" element={<Login />} />
          <Route path="/account" element={<RequireAuth><Account /></RequireAuth>}>
            <Route index element={<Navigate to="orders" replace />} />
            <Route path=":tab" element={null} />
          </Route>
          <Route path="/lab" element={<Lab />} />
          <Route path="/receipt" element={<Receipt />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {!bare && <Footer />}
    </>
  );
}
