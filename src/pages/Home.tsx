import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import hero from "../assets/hero.png";
import OfferCard from "../components/OfferCard";
import ProductCard from "../components/ProductCard";
import { bestSelling } from "../data/BestSelling";

function Home() {
  const categories = [
    {
      emoji: "🥕",
      title: "Vegetables",
      color: "bg-green-100",
      link: "/veg",
    },
    {
      emoji: "🍗",
      title: "Non Veg",
      color: "bg-red-100",
      link: "/nonveg",
    },
    {
      emoji: "🥛",
      title: "Dairy",
      color: "bg-blue-100",
      link: "/dairy",
    },
  ];

  return (
    <div className="bg-gray-50">

      {/* ================= HERO SECTION ================= */}

      <section className="relative overflow-hidden bg-gradient-to-r from-green-700 via-green-600 to-green-500 text-white">

        {/* Animated Background - Left */}

        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.2, 0.35, 0.2],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
          }}
          className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-green-300 blur-3xl"
        />

        {/* Animated Background - Right */}

        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.15, 0.3, 0.15],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
          }}
          className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-yellow-300 blur-3xl"
        />

        {/* Hero Container */}

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-20 flex flex-col-reverse lg:flex-row items-center justify-between gap-8 lg:gap-12">

          {/* ================= HERO LEFT CONTENT ================= */}

          <motion.div
            initial={{
              opacity: 0,
              x: -80,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.8,
            }}
            className="w-full lg:w-1/2 max-w-xl text-center lg:text-left"
          >

            <p className="uppercase tracking-widest text-xs sm:text-sm text-green-100 font-semibold">
              Fresh Grocery Delivery
            </p>

            <h1 className="mt-3 text-3xl min-[400px]:text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-tight">

              Grocery

              <br />

              Delivered

              <span className="block text-yellow-300">
                in 10 Minutes ⚡
              </span>

            </h1>

            <p className="mt-5 sm:mt-6 text-sm sm:text-base lg:text-lg text-green-100 leading-relaxed">
              Fresh vegetables, dairy products and non-veg items delivered
              directly to your doorstep.
            </p>

            {/* Hero Buttons */}

            <div className="mt-8 sm:mt-10 flex flex-col min-[400px]:flex-row gap-3 sm:gap-4 justify-center lg:justify-start">

              <Link
                to="/veg"
                className="rounded-xl bg-white px-6 sm:px-8 py-3 sm:py-4 font-bold text-green-700 text-center transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              >
                Shop Now
              </Link>

              <Link
                to="/order"
                className="rounded-xl border-2 border-white px-6 sm:px-8 py-3 sm:py-4 font-semibold text-center transition-all duration-300 hover:bg-white hover:text-green-700"
              >
                View Orders
              </Link>

            </div>

          </motion.div>

          {/* ================= HERO IMAGE ================= */}

          <motion.div
            initial={{
              opacity: 0,
              x: 80,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 1,
            }}
            className="w-full lg:w-1/2 flex justify-center"
          >

            <motion.img
              src={hero}
              alt="Fresh groceries from Apna Mart"
              animate={{
                y: [0, -12, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
              }}
              className="w-full max-w-[260px] sm:max-w-sm md:max-w-md lg:max-w-lg drop-shadow-2xl"
            />

          </motion.div>

        </div>

      </section>

      {/* ================= SHOP BY CATEGORY ================= */}

      <section className="max-w-7xl mx-auto py-10 sm:py-14 lg:py-16 px-4 sm:px-6 lg:px-8">

        {/* Section Header */}

        <div className="text-center mb-8 sm:mb-10">

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
            🛒 Shop by Category
          </h2>

          <p className="text-sm sm:text-base text-gray-500 mt-2">
            Find everything you need for your daily groceries.
          </p>

        </div>

        {/* Category Grid */}

        <div className="grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">

          {categories.map((category) => (

            <Link
              key={category.title}
              to={category.link}
              className={`${category.color} rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 text-center shadow-sm hover:-translate-y-2 hover:shadow-xl transition-all duration-300`}
            >

              <div className="text-5xl sm:text-6xl lg:text-7xl">
                {category.emoji}
              </div>

              <h3 className="mt-4 text-xl sm:text-2xl font-bold text-gray-900">
                {category.title}
              </h3>

              <p className="mt-2 text-sm text-gray-600">
                Explore Products →
              </p>

            </Link>

          ))}

        </div>

      </section>

      {/* ================= TODAY'S OFFERS ================= */}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">

        {/* Section Header */}

        <div className="mb-6 sm:mb-8">

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
            🔥 Today's Offers
          </h2>

          <p className="text-sm sm:text-base text-gray-500 mt-2">
            Grab today's best deals before they're gone.
          </p>

        </div>

        {/* Offers Grid */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">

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

      {/* ================= BEST SELLING PRODUCTS ================= */}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">

        {/* Section Header */}

        <div className="mb-6 sm:mb-8">

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
            ⭐ Best Selling Products
          </h2>

          <p className="text-sm sm:text-base text-gray-500 mt-2">
            Popular products our customers love.
          </p>

        </div>

        {/* Product Grid */}

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 lg:gap-5">

          {bestSelling.map((item) => (

            <ProductCard
              key={item.id}
              product={item}
            />

          ))}

        </div>

      </section>

    </div>
  );
}

export default Home;