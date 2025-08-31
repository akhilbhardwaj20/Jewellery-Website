import React from "react";
import Header from "./Header";
import heroImage from "./assets/hero.png"; 
import ringsImage from "./assets/rings_jewellery.jpg";
import earringsImage from "./assets/luxury_earrings.jpg";
import braceletImage from "./assets/bracelet_gold.jpg";
import necklaceImage from "./assets/necklace_diamonds.jpg";
import aboutImage from "./assets/About-us.jpg";

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <section className="relative h-[80vh] w-full">
        <img
          src={heroImage}
          alt="Luxury Jewellery"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-center text-center text-white">
          <h1 className="text-5xl font-bold mb-4 drop-shadow-lg">Timeless Elegance</h1>
          <p className="text-lg max-w-2xl">
            Discover our premium collection of handcrafted jewellery designed for sophistication and grace.
          </p>
        </div>
      </section>

      {/* Autoplay Jewellery Videos Section */}
      <section className="relative w-full h-[70vh] overflow-hidden">
        <video
          className="w-full h-full object-cover"
          src={process.env.PUBLIC_URL + "/assets/jewellery-video.mp4"}
          autoPlay
          muted
          loop
          playsInline
        />
        <div className="absolute inset-0 bg-black/30 flex flex-col justify-center items-center text-center text-white">
          <h2 className="text-4xl font-semibold drop-shadow-lg">Our Craftsmanship</h2>
          <p className="mt-4 max-w-xl text-lg">
            Watch the artistry and precision that goes into creating timeless jewellery pieces.
          </p>
        </div>
      </section>

      {/* Discover Our Creations Section */}
      <section className="py-20 px-6 bg-white text-center">
        <h2 className="text-4xl font-bold mb-10">Discover Our Creations</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
          
          {/* Rings */}
          <div className="hover:scale-105 transition-transform">
            <img 
              src={ringsImage}
              alt="Rings" 
              className="rounded-2xl shadow-lg object-cover w-full h-80"
            />
            <h3 className="text-2xl font-semibold mt-4">Rings</h3>
          </div>

          {/* Earrings */}
          <div className="hover:scale-105 transition-transform">
            <img 
              src={earringsImage}
              alt="Earrings" 
              className="rounded-2xl shadow-lg object-cover w-full h-80"
            />
            <h3 className="text-2xl font-semibold mt-4">Earrings</h3>
          </div>

          {/* Bracelets */}
          <div className="hover:scale-105 transition-transform">
            <img 
              src={braceletImage}
              alt="Bracelets" 
              className="rounded-2xl shadow-lg object-cover w-full h-80"
            />
            <h3 className="text-2xl font-semibold mt-4">Bracelets</h3>
          </div>

          {/* Necklaces */}
          <div className="hover:scale-105 transition-transform">
            <img 
              src={necklaceImage}
              alt="Necklaces" 
              className="rounded-2xl shadow-lg object-cover w-full h-80"
            />
            <h3 className="text-2xl font-semibold mt-4">Necklaces</h3>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-20 px-6 bg-white text-center">
        <h2 className="text-4xl font-bold mb-6">About Us</h2>
        <p className="max-w-2xl mx-auto text-lg text-gray-700 mb-8">
          At Bangkok Vaults, we create luxurious jewellery that blends timeless design with modern elegance. 
          Each piece is crafted to perfection using the finest materials, bringing sophistication to every occasion.
        </p>
        <div className="flex justify-center">
          <img 
            src={aboutImage} 
            alt="About Us" 
            className="rounded-2xl shadow-lg max-w-3xl"
          />
        </div>
      </section>
    </div>
  );
}

export default App;
