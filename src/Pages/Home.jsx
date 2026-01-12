import { useState } from "react";
import Hero from "../components/Hero";
import Products from "../components/Products";
import QuickView from "../components/QuickView";
import Footer from "../components/Footer";

const Home = ({ search }) => { // RECEIVE search as prop
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <>
      <Hero />
      <Products openQuickView={setSelectedProduct} search={search} />
      <QuickView product={selectedProduct} close={() => setSelectedProduct(null)} />
      <Footer />
    </>
  );
};

export default Home;