import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Plus244Page() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12">

          {/* Imagem */}
          <div>
            <img
              src="/images/logo.jpg"
              alt="Tou malaike Cap"
              className="max-h-[500px] rounded-x"
            />
          </div>

          {/* Informação */}
          <div>
            <p className="text-gray-400 mb-2">
              TOMACAP COLLECTION
            </p>

            <h1 className="text-5xl font-bold mb-4">
              Tou malaike Cap
            </h1>

            <p className="text-gray-300 mb-6">
              Premium embroidery Cap inspired by street culture,
              ambition and authenticity.
            </p>

            <div className="mb-6">
              <p className="text-gray-500 line-through">
                €24.99
              </p>

              <p className="text-4xl font-bold">
                €19.99
              </p>

              <p className="text-green-400 mt-2">
                Launch Price
              </p>
            </div>

            <div className="space-y-2 text-gray-300 mb-8">
              <p>✓ Premium Embroidery</p>
              <p>✓ 100% Cotton</p>
              <p>✓ Adjustable Fit</p>
              <p>✓ Limited Release</p>
            </div>

            <div className="space-y-3">

              <a
                href="https://wa.me/351924408395"
                target="_blank"
                rel="noreferrer"
                className="block text-center bg-white text-black py-3 rounded-lg font-semibold"
              >
                Buy via WhatsApp
              </a>

              <button className="w-full bg-zinc-800 py-3 rounded-lg">
                Pay with MB Way
              </button>

              <button className="w-full bg-zinc-800 py-3 rounded-lg">
                Pay with Revolut
              </button>

            </div>
          </div>

        </div>
      </section>

      <Footer />
    </main>
  );
}