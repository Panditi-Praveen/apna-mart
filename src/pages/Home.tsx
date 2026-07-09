import { Link } from "react-router-dom";
import hero from "../assets/hero.png";
import OfferCard from "../components/OfferCard";
import { bestSelling } from "../data/BestSelling";
import ProductCard from "../components/ProductCard";

function Home() {
  return (
    <div>
        <section className="max-w-7xl mx-auto px-8 pb-16">

  <h2 className="text-4xl font-bold mb-10">
    🔥 Today's Offers
  </h2>

  <div className="grid md:grid-cols-3 gap-8">

    <OfferCard
      title="Fresh Vegetables"
      discount="30% OFF"
      color="bg-green-600"
    />

    <OfferCard
      title="Chicken & Fish"
      discount="25% OFF"
      color="bg-red-500"
    />

    <OfferCard
      title="Dairy Products"
      discount="20% OFF"
      color="bg-blue-500"
    />

  </div>

</section>
<section className="max-w-7xl mx-auto px-8 py-16">

  <h2 className="text-4xl font-bold mb-10">
    ⭐ Best Selling Products
  </h2>

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

    {bestSelling.map((item) => (
      <ProductCard
        key={item.id}
        product={item}
      />
    ))}

  </div>

</section>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-600 to-green-400 text-white">

        <div className="max-w-7xl mx-auto px-8 py-16 flex flex-col md:flex-row items-center justify-between">

          {/* Left */}
          <div className="max-w-xl">

            <h1 className="text-6xl font-bold leading-tight mb-6">
              Grocery
              <br />
              Delivered
              <br />
              in 10 Minutes ⚡
            </h1>

            <p className="text-xl mb-8">
              Fresh Vegetables, Dairy Products and Non-Veg items delivered to your doorstep.
            </p>

            <Link
              to="/veg"
              className="bg-white text-green-700 px-8 py-4 rounded-xl font-bold hover:bg-green-100"
            >
              Shop Now
            </Link>

          </div>

          {/* Right */}
          <div>

            <img
              src={hero}
              alt="Hero"
              className="w-[450px]"
            />

          </div>

        </div>

      </section>

      {/* Categories */}

      <section className="max-w-7xl mx-auto py-16 px-8">

        <h2 className="text-4xl font-bold mb-10">
          Shop by Category
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          <Link
            to="/veg"
            className="bg-green-100 p-10 rounded-2xl text-center hover:scale-105 transition"
          >
            <div className="text-7xl">🥕</div>
            <h3 className="text-3xl font-bold mt-4">
              Vegetables
            </h3>
          </Link>

          <Link
            to="/nonveg"
            className="bg-red-100 p-10 rounded-2xl text-center hover:scale-105 transition"
          >
            <div className="text-7xl">🍗</div>
            <h3 className="text-3xl font-bold mt-4">
              Non-Veg
            </h3>
          </Link>

          <Link
            to="/dairy"
            className="bg-blue-100 p-10 rounded-2xl text-center hover:scale-105 transition"
          >
            <div className="text-7xl">🥛</div>
            <h3 className="text-3xl font-bold mt-4">
              Dairy
            </h3>
          </Link>

        </div>

      </section>

    </div>
  );
}

export default Home;