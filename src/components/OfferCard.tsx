import { motion } from "framer-motion";
interface OfferCardProps {
  title: string;
  discount: string;
  color: string;
}

function OfferCard({ title, discount, color }: OfferCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      whileHover={{
        y: -10,
        scale: 1.04,
      }}
      className={`${color}
      relative
      overflow-hidden
      rounded-3xl
      p-8
      text-white
      shadow-xl
      transition-all
      duration-300`}
    >
      {/* Background Circle */}
      <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/10"></div>

      <div className="absolute -left-8 -bottom-8 h-24 w-24 rounded-full bg-white/10"></div>

      {/* Discount Badge */}
      <div className="absolute top-5 right-5 rounded-full bg-yellow-300 px-4 py-1 text-sm font-bold text-black shadow-lg">
        🔥 {discount}
      </div>

      {/* Title */}
      <h2 className="relative text-3xl font-bold leading-snug">
        {title}
      </h2>

      <p className="relative mt-5 text-lg text-white/90">
        Fresh products with exciting offers waiting for you.
      </p>

      {/* Shop Button */}
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="relative mt-8 rounded-xl bg-white px-6 py-3 font-semibold text-black shadow-lg transition hover:bg-gray-100"
      >
        Shop Now →
      </motion.button>

    </motion.div>
  );
}

export default OfferCard;