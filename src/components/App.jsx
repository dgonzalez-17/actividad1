import './App.css'
import {BrowserRouter, Routes, Route} from "react-router-dom";
import {AuthProvider} from "../context/auth/AuthProvider.jsx";
import {CartProvider} from "../context/cart/CartProvider.jsx";
import Header from './utils/Header/Header.jsx';
import Footer from './utils/Footer/Footer.jsx';
import Landing from './pages/Landing/Landing.jsx';
import Home from './pages/Home/Home.jsx';
import Login from './pages/Login/Login.jsx';
import MainContent from './pages/MainContent/MainContent.jsx';
import Catalog from './pages/Catalog/Catalog.jsx';
import BookDetail from "./pages/BookDetail/BookDetail.jsx";
import Checkout from "./pages/Checkout/Checkout.jsx";
import ProtectedRoute from "./utils/ProtectedRoute/ProtectedRoute.jsx";
import Profile from "./pages/Profile/Profile.jsx";

function App() {
  return (
    <>
      <AuthProvider>
        <CartProvider>
        <BrowserRouter>
          <Header />
          <section className="contexto">
            <Routes>
                  <Route path="/" element={<MainContent/>}>
                    <Route index element={<Landing/>} />
                    <Route path='index' element={<Home/>} />
                    <Route path='login' element={<Login/>} />
                    <Route path='catalogo' element={<Catalog/>} />
                    <Route path='catalogo/:bookId' element={<BookDetail/>} />
                    <Route path='checkout' element={<ProtectedRoute><Checkout/></ProtectedRoute>} />
                    <Route path='perfil' element={<ProtectedRoute><Profile/></ProtectedRoute>} />
                  </Route>
            </Routes>
          </section>
          <Footer />
        </BrowserRouter>
        </CartProvider>
      </AuthProvider>
    </>
  )
}

export default App
