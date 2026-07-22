import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import About from "@/components/landing/About";
import WhyChooseUs from "@/components/landing/WhyChooseUs";

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="bg-gray-50 pt-20">
        <div className="bg-navy-900 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl lg:text-5xl font-bold text-white">
              Tentang ShowroomKu
            </h1>
            <p className="mt-4 text-lg text-white/70 max-w-2xl mx-auto">
              Showroom mobil bekas terpercaya yang telah melayani ribuan customer 
              sejak 2015 dengan komitmen kualitas dan pelayanan terbaik.
            </p>
          </div>
        </div>
        <About />
        <WhyChooseUs />
      </main>
      <Footer />
    </>
  );
}
