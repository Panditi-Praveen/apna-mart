import { Link } from "react-router-dom";
import hero from "../assets/hero.png";
import OfferCard from "../components/OfferCard";
import { bestSelling } from "../data/BestSelling";
import ProductCard from "../components/ProductCard";

function Home() {
  return (
    <div>
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16">

  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-8">
    🔥 Today's Offers
  </h2>

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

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

  <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">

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

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 flex flex-col-reverse lg:flex-row items-center justify-between gap-10">

          {/* Left */}
          <div className="max-w-xl">

           <h1> className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-center lg:text-left"
              Grocery
              <br />
              Delivered
              <br />
              in 10 Minutes ⚡
            </h1>

            <p className="text-base sm:text-lg lg:text-xl mb-8 text-center lg:text-left">
              Fresh Vegetables, Dairy Products and Non-Veg items delivered to your doorstep.
            </p>

            <Link
              to="/veg"
              className="inline-block bg-white text-green-700 px-6 py-3 rounded-xl font-bold hover:bg-green-100">
              Shop Now
            </Link>

          </div>

          {/* Right */}
          <div>

            <img
              src={hero}
              alt="Hero"
              className="w-full max-w-xs sm:max-w-md lg:max-w-lg mx-auto"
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