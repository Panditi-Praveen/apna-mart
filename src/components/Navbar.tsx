import { Link } from "react-router-dom";
import SearchBar from "./SearchBar";
import {
  FaLeaf,
  FaHome,
  FaShoppingCart,
  FaUser,
  FaCarrot,
} from "react-icons/fa";
import { GiMeat } from "react-icons/gi";
import { MdLocalDrink } from "react-icons/md";

function Navbar() {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-4">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <FaLeaf className="text-3xl text-green-600" />
          <h1 className="text-3xl font-bold text-green-700">
            Apna Mart
          </h1>
        </div>

        {/* Search */}
        <SearchBar />   

        {/* Menu */}
        <div className="flex items-center gap-8 text-lg font-semibold">

          <Link to="/" className="flex items-center gap-2 hover:text-green-600">
            <FaHome />
            Home
          </Link>

          <Link to="/veg" className="flex items-center gap-2 hover:text-green-600">
            <FaCarrot />
            Veg
          </Link>

          <Link to="/nonveg" className="flex items-center gap-2 hover:text-green-600">
            <GiMeat />
            Non-Veg
          </Link>

          <Link to="/dairy" className="flex items-center gap-2 hover:text-green-600">
            <MdLocalDrink />
            Dairy
          </Link>

          <Link to="/cart" className="flex items-center gap-2 hover:text-green-600">
            <FaShoppingCart />
            Cart
          </Link>
          <Link to="/order" className="flex items-center gap-2 hover:text-green-600">
            <FaShoppingCart />
            Order
          </Link>
          

          <Link to="/register" className="flex items-center gap-2 hover:text-green-600">
            <FaUser />
            Register
          </Link>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;