export default function Navbar() {
  return (
    <nav className="flex jutify-betewen items-center px 8 py.6 border-zinc-800">
        <img
        src="/images/logo.jpg"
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
  );
}