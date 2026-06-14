import Navbar from "../../components/Navbar"
import Footer from "@/components/Footer"

export default function AboutPage(){
    return(
        <main className="min-h-screen flex flex-col bg-black  text-white ">
            <Navbar/>
            <div className="flex-1 px-6 py-20">
                <h1 className="text-5xl font-bold mb-10">
                    About Toma Cap
                </h1>

                <div className="space-y-8 text-lg text-gray-300 leading-8">
                    <p>
                        Toma Cap was born from a passion for 3 Angolan elements: street culture, art and self-expression.
                    </p>

                    <p>
                        Every piece is made whith attention to detail and produced in limited quantities to mantain quality and exclusivity.
                    </p>

                    <p>
                        We believe that what you wear should represent who you are - your ambition, your mindset and your story.
                    </p> 

                    
                    <p>
                        More than clothes, Toma Cap is a statement.
                    </p>

                </div>
            </div>
            <Footer/>
        </main>
    )
}