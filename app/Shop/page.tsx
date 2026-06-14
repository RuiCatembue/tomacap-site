import Navbar from "../../components/Navbar";
import Footer from "@/components/Footer";

export default function ShopPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      <section className="max-w-6xl mx-auto px-6 py-12">
        <h1 className="text-5xl font-bold mb-12">
          TOMACAP SHOP
        </h1>

        <div className="grid md:grid-cols-3 gap-8">

          {/* +244 Cap */}
          <div className="bg-zinc-900 rounded-xl overflow-hidden">
            <img
              src="/images/three-stars.jpg"
              alt="+244 Cap"
              className="w-full h-80 object-cover"
            />

            <div className="p-6">
              <a href="/Products/+244_Cap">
                <h2 className="text-2xl font-semibold mb-2 hover:text-gray-300">
                  +244 Cap
                </h2>
              </a>

              <p className="text-gray-400 mb-4">
                Premium embroidery • Limited Release
              </p>

              <p className="text-gray-500 line-through">
                €24.99
              </p>

              <p className="text-3xl font-bold mb-6">
                €19.99
              </p>

              <a
                href="/Products/+244_Cap"
                className="block text-center bg-white text-black py-3 rounded-lg font-semibold hover:bg-gray-200"
              >
                View Product
              </a>
            </div>
          </div>

          {/* Ohrro */}
          <div className="bg-zinc-900 rounded-xl overflow-hidden">
            <img
              src="/images/three-stars.jpg"
              alt="Signature"
              className="w-full h-80 object-cover"
            />

            <div className="p-6">
              <a href="/Products/Ohrro_Cap">
                <h2 className="text-2xl font-semibold mb-2 hover:text-gray-300">
                  Ohrro Cap
                </h2>
              </a>

              <p className="text-gray-400 mb-4">
                Premium embroidery • Limited Release
              </p>

              <p className="text-gray-500 line-through">
                €24.99
              </p>

              <p className="text-3xl font-bold mb-6">
                €19.99
              </p>

              <a
                href="/Products/Ohrro_Cap"
                className="block text-center bg-white text-black py-3 rounded-lg font-semibold hover:bg-gray-200"
              >
                View Product
              </a>
            </div>
          </div>

          {/* Tou malaike */}
          <div className="bg-zinc-900 rounded-xl overflow-hidden">
            <img
              src="/images/three-stars.jpg"
              alt="Heritage"
              className="w-full h-80 object-cover"
            />

            <div className="p-6">
              <a href="/Products/Tou_malaike_Cap">
                <h2 className="text-2xl font-semibold mb-2 hover:text-gray-300">
                  Tou malaike Cap
                </h2>
              </a>

              <p className="text-gray-400 mb-4">
                Premium embroidery • Limited Release
              </p>

              <p className="text-gray-500 line-through">
                €24.99
              </p>

              <p className="text-3xl font-bold mb-6">
                €19.99
              </p>

              <a
                href="/Products/Tou_malaike_Cap"
                className="block text-center bg-white text-black py-3 rounded-lg font-semibold hover:bg-gray-200"
              >
                View Product
              </a>
            </div>
          </div>

        </div>
      </section>

      <Footer />
    </main>
  );
}