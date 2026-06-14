import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/*<Navbar/>*/}
      <nav className="flex jutify-betewen items-center px 8 py.6 border-zinc-800">
        <img
        src="images/logo.jpg"
        alt="TOMA CAP"
        className="h-12 w-auto"
        ></img>

        <div className="flex gap-6 text-sm">
          <a href="/Shop">Shop</a>
          <a href="/Contact">Contact</a>
          <a href="/About">About</a>
          <a
          href="https://www.instagram.com/tomacap_/"
          target="blank"
          rel="noreferrer"
          >
            Instagram
          </a>
          
        </div>
      </nav>

      




      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-32">
        <h1 className="text-6xl font-bold mb-4">
          TOMACAP
        </h1>

        <p className="text-xl text-gray-300 max-w-xl mb-8">
          Built for ambitious.
        </p>
        <p className="text-xl text-gray-300 min-w-xl mb-8">
          Premium streetwear caps inspired by culture, ambiion and authenticity.
        </p>

        <button className="bg-white text-black px-8 py-3 rounded-full font-semibold hover:bg-gray-200 transition">
          Shop Now
        </button>
      </section>

      {/* Featured Product */}
      <section className="px-6 py-20 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-10 text-center">
          Caps Collection
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-zinc-900 p-6 rounded-xl">
            <img 
            src="/images/signature.PNG"
            alt="Signature Cap"
            className="bg-zinc-800 h-64 rounded-lg mb-4"/>

            <h3 className="text-xl font-semibold">
              +244 Cap
            </h3>
            <p className="text-gray-400">
              €19,99
            </p>

            <button className="w-full bg-white text-black py-2 rounded-lg font-semibold hover:bg-gray-200">
            Buy </button>
          </div>

          <div className="bg-zinc-900 p-6 rounded-xl">
            <div className="bg-zinc-800 h-64 rounded-lg mb-4"></div>
            <h3 className="text-xl font-semibold">
              Ohrro Cap
            </h3>
            <p className="text-gray-400">
              €19,99
            </p>
              <button className="w-full bg-white text-black py-2 rounded-lg font-semibold hover:bg-gray-200">
            Buy </button>
          </div>

          <div className="bg-zinc-900 p-6 rounded-xl">
            <div className="bg-zinc-800 h-64 rounded-lg mb-4"></div>
            <h3 className="text-xl font-semibold">
              Tou malaike Cap
            </h3>
            <p className="text-gray-400">
              €19,99
            </p>
            <a
              href="https://wa.me/351924408395"
            target="_blank"
            rel="noreferrer"
            className="block text-center bg-white text-black py-3 rounded-lg font-semibold mt-4 hover:bg-gray-200">
              Buy via WhatsApp
</a>
              <button className="w-full bg-white text-black py-2 rounded-lg font-semibold hover:bg-gray-200">
            Buy </button>
          </div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="px-6 py-24 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-6">
          Our Story
        </h2>

        <p className="text-gray-300 leading-8">
          TomaCap was created for those who move differently.
          Inspired by urban culture, ambition and authenticity,
          every piece is designed with attention to detail and
          produced in limited quantities.
        </p>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-8 text-center text-gray-400">
        © 2026 TOMACAP
      </footer>
    </main>
  );
}