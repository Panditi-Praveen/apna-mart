import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Checkout from "./pages/CheckOut";
import Register from "./pages/Register";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Veg from "./pages/Veg";
import NonVeg from "./pages/NonVeg";
import Dairy from "./pages/Dairy";
import Cart from "./pages/Cart";

function App() {
  return (
    <>
      <Navbar />
       <Routes>
    {/* routes */}
      
  </Routes>
    

  <ToastContainer position="top-right" autoClose={3000} />

      <Routes>
      
        <Route path="/" element={<Home />} />
        <Route path="/veg" element={<Veg />} />
        <Route path="/nonveg" element={<NonVeg />} />
        <Route path="/dairy" element={<Dairy />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/register" element={<Register />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;