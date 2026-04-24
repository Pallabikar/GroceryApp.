import { Routes, Route, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Products from "./pages/Products";
import SingleProduct from "./pages/SingleProduct";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Navbar from "./components/Navbar";
import { Toaster } from "react-hot-toast";
import Footer from "./components/Footer";
import { useAppContext } from "./context/AppContext";
import Auth from "./modals/Auth";
import ProductCategory from "./pages/ProductCategory";
import Address from "./pages/Address";
import MyOrders from "./pages/MyOrders";
import SellerLogin from "./components/seller/SellerLogin";
import SellerLayout from "./pages/seller/SellerLayout";
import AddProduct from "./pages/seller/AddProduct";
import ProductList from "./pages/seller/ProductList";
import Orders from "./pages/seller/Orders";
import BackToTop from "./components/BackToTop";
import InfoPage from "./pages/InfoPage";

const App = () => {
  const location = useLocation();
  const isSellerPath = location.pathname.includes("seller");
  const { showUserLogin, isSeller } = useAppContext();

  return (
    <div className="text-default min-h-screen font-outfit">
      {isSellerPath ? null : <Navbar />}
      <AnimatePresence mode="wait">
        {showUserLogin && <Auth />}
      </AnimatePresence>
      <Toaster position="bottom-right" reverseOrder={false} />
      
      <main className={`${isSellerPath ? "" : "px-6 md:px-16 lg:px-24 xl:px-32 pt-20"}`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<Products />} />
              <Route path="/products/:category" element={<ProductCategory />} />
              <Route path="/product/:category/:id" element={<SingleProduct />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/add-address" element={<Address />} />
              <Route path="/my-orders" element={<MyOrders />} />
              <Route path="/info/:slug" element={<InfoPage />} />
              <Route
                path="/seller"
                element={isSeller ? <SellerLayout /> : <SellerLogin />}
              >
                <Route index element={isSeller ? <AddProduct /> : null} />
                <Route
                  path="product-list"
                  element={isSeller ? <ProductList /> : null}
                />
                <Route path="orders" element={isSeller ? <Orders /> : null} />
              </Route>
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>
      
      {isSellerPath ? null : <BackToTop />}
      {isSellerPath ? null : <Footer />}
    </div>
  );
};

export default App;
