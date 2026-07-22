import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import Branches from "@/components/landing/Branches";
import SectionHeader from "@/components/landing/SectionHeader";

export default function BranchesPage() {
  return (
    <>
      <Header />
      <main className="bg-gray-50 pt-20">
        <div className="bg-navy-900 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl lg:text-5xl font-bold text-white">
              Cabang Kami
            </h1>
            <p className="mt-4 text-lg text-white/70 max-w-2xl mx-auto">
              Kunjungi cabang terdekat dan temukan mobil impian Anda. 
              Kami memiliki 12 cabang yang tersebar di Jabodetabek.
            </p>
          </div>
        </div>
        <div className="pt-16">
          <Branches />
        </div>
      </main>
      <Footer />
    </>
  );
}
