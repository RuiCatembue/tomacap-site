import Navbar from "../../components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "../../components/ProductCard";

console.log(ProductCard);


export default function ShopPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      <section className="max-w-6xl mx-auto px-6 py-20">
        <h1 className="text-5xl font-bold mb-12">
          TOMACAP SHOP
        </h1>

        <div className="grid md:grid-cols-3 gap-8">

  <ProductCard 
  name="+244 Cap" 
  image="/images/three-stars.jpg" 
  price="19.99" 
  link="/Products/+244_Cap" />

   <ProductCard 
  name="Ohrro Cap" 
  image="/images/three-stars.jpg" 
  price="19.99" 
  link="/Products/Ohrro_Cap" />

   <ProductCard 
  name="Tou malaike Cap" 
  image="/images/three-stars.jpg" 
  price="19.99" 
  link="/Products/Tou_malaike_Cap" />

  
</div>
</section>

    

      <Footer />
    </main>
  );
}