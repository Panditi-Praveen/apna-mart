interface OfferCardProps {
  title: string;
  discount: string;
  color: string;
}

function OfferCard({ title, discount, color }: OfferCardProps) {
  return (
    <div
      className={`${color} rounded-2xl p-6 text-white shadow-lg hover:scale-105 transition duration-300`}
    >
      <h2 className="text-2xl font-bold">{title}</h2>

      <p className="text-4xl font-extrabold mt-4">
        {discount}
      </p>

      <button className="bg-white text-black px-5 py-2 rounded-lg mt-6 font-semibold">
        Shop Now
      </button>
    </div>
  );
}

export default OfferCard;