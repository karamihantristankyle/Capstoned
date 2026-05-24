import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProductGrid from "@/components/ProductGrid";
import OrderForm from "@/components/OrderForm";
import CartDrawer from "@/components/CartDrawer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-background">
      <Navbar />
      <CartDrawer />
      <Hero />
      <ProductGrid />
      
      {/* Features Section */}
      <section id="about" className="py-24 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="flex flex-col gap-4">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary font-bold">01</div>
            <h3 className="text-2xl font-black italic">PREMIUM QUALITY</h3>
            <p className="text-muted-foreground">We use only the finest materials, from Italian fabrics to custom-molded hardware, ensuring every cap is a masterpiece.</p>
          </div>
          <div className="flex flex-col gap-4">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary font-bold">02</div>
            <h3 className="text-2xl font-black italic">ARTISAN CRAFT</h3>
            <p className="text-muted-foreground">Each stitch is placed with precision by our master craftsmen who have decades of experience in high-end headwear.</p>
          </div>
          <div className="flex flex-col gap-4">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary font-bold">03</div>
            <h3 className="text-2xl font-black italic">GLOBAL STYLE</h3>
            <p className="text-muted-foreground">Designed in the heart of the urban jungle, CAPstoned brings a unique perspective to street style that resonates globally.</p>
          </div>
        </div>
      </section>

      <OrderForm />

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-2xl font-black tracking-tighter">
            CAP<span className="text-primary italic">stoned</span>
          </div>
          <div className="flex gap-8 text-sm text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Instagram</a>
            <a href="#" className="hover:text-primary transition-colors">Twitter</a>
            <a href="#" className="hover:text-primary transition-colors">TikTok</a>
          </div>
          <div className="text-xs text-muted-foreground uppercase tracking-widest">
            © 2026 CAPstoned COLLECTIVE. ALL RIGHTS RESERVED.
          </div>
        </div>
      </footer>
    </main>
  );
}
