import { useState } from "react";
import Header from "./components/ui/Header.jsx";
import Hero from "./components/sections/Hero.jsx";
import TrustBar from "./components/ui/TrustBar.jsx";
import ShopByCategory from "./components/sections/ShopByCategory";
import FeaturedProducts from "./components/sections/FeaturedProducts";
import FeaturedBrands from "./components/sections/FeaturedBrands";
import FaqSection from "./components/sections/FaqSection";
import ClientReviews from "./components/sections/ClientReviews";
import Footer from "./components/ui/Footer.jsx";
import WhatsAppButton from "./components/ui/WhatsAppButton.jsx";
import Layout from "./Layout.jsx";

function App() {
  const [cartState, setCartState] = useState({
    cartCount: 0,
    openCart: () => {},
  });

  return (
    <>
      <Header
        cartCount={cartState.cartCount}
        onOpenCart={cartState.openCart}
      />
      <main>
      <Hero />
      <TrustBar />
      <ShopByCategory />
      <Layout onCartStateChange={setCartState}>
        {/* FeaturedProducts سيستلم onAddToCart تلقائياً عبر Layout */}
        <FeaturedProducts />
      </Layout>
      <FeaturedBrands />
      {/* <ClientReviews/> */}
      <FaqSection />
      <WhatsAppButton phone="96171123456" />
</main>
      <Footer />
    </>
  );
}

export default App;