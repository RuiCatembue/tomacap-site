type ProductCardProps = {
  name: string;
  image: string;
  price: string;
  link: string;
};

export default function ProductCard({
  name,
  image,
  price,
  link,
}: ProductCardProps) {
  return (
    <div className="bg-zinc-900 rounded-xl overflow-hidden">
      <img
        src={image}
        alt={name}
        className="w-full h-80 object-cover"
      />

      <div className="p-6">
        <a href={link}>
          <h2 className="text-2xl font-semibold mb-2 hover:text-gray-300">
            {name}
          </h2>
        </a>

        <p className="text-gray-400 mb-4">
          Premium embroidery • Limited Release
        </p>

        <p className="text-gray-500 line-through">
          €24.99
        </p>

        <p className="text-3xl font-bold mb-6">
          €{price}
        </p>

        <a
          href={link}
          className="block text-center bg-white text-black py-3 rounded-lg font-semibold hover:bg-gray-200"
        >
          View Product
        </a>
      </div>
    </div>
  );
}