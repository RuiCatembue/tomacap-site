import Navbar from "../../components/Navbar"
import Footer from "@/components/Footer";
export default function ContactPage(){
    return(
        <main className="min-h-screen flex flex-col bg-black  text-white">
            <Navbar/>
        <div className="flex-1 px-6 py-20">
        <h1 className="text-5xl font-bold mb-10">
        Contact Toma Cap
        </h1>

        <p className="text-gray-300 text-lg mb-12">
            Questions, orders or collaborations? Talk to us.
        </p>

        <div className="space-y-6">
            <a 
            href="http://wa.me/321924408395"
            target="_blank"
            rel="noreferrer"
            className="block bg-zinc-900 p-6 rounded-xl hover:bg-zinc-800 transition">
                WhatsApp
            </a>

            <a 
            href="https://www.instagram.com/tomacap_/"
            target="_blank"
            rel="noreferrer"
            className="block bg-zinc-900 p-6 rounded-xl hover:bg-zinc-800 transition">
                Instagram
            </a>

            <a 
            href="mailto:rcatembue17@gmail.com"
            className="block bg-zinc-900 p-6 rounded-xl hover:bg-zinc-800 transition">
                rcatembue17@gmail.com
            </a>
        </div>
    </div> 
    <Footer/>
</main>
);
}