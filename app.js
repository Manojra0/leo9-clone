import { useState } from "react";
import { motion } from "framer-motion";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="font-sans">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-md shadow-sm">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
          {/* Logo */}
          <div className="text-2xl font-bold text-gray-800">Leo9 Clone</div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 text-gray-700 font-medium">
            <a href="#" className="hover:text-black transition">Home</a>
            <a href="#" className="hover:text-black transition">Services</a>
            <a href="#" className="hover:text-black transition">Work</a>
            <a href="#" className="hover:text-black transition">About</a>
            <a href="#" className="hover:text-black transition">Contact</a>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "✖" : "☰"}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-white px-6 pb-4 space-y-2">
            <a href="#" className="block hover:text-black transition">Home</a>
            <a href="#" className="block hover:text-black transition">Services</a>
            <a href="#" className="block hover:text-black transition">Work</a>
            <a href="#" className="block hover:text-black transition">About</a>
            <a href="#" className="block hover:text-black transition">Contact</a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="h-screen flex flex-col justify-center items-center bg-gradient-to-br from-blue-50 to-purple-100 text-center px-6">
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-7xl font-extrabold text-gray-900 mb-6"
        >
          We Build Digital Experiences
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="text-lg md:text-2xl text-gray-600 mb-8 max-w-2xl"
        >
          Crafting beautiful, functional, and impactful digital solutions for brands that want to stand out.
        </motion.p>

        <motion.a
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          href="#services"
          className="px-6 py-3 bg-black text-white rounded-full shadow-lg hover:bg-gray-800 transition"
        >
          Explore Our Work
        </motion.a>
      </section>

      {/* Optional Extra Sections */}
      <section id="services" className="py-20 bg-white text-center">
        <h2 className="text-4xl font-bold mb-6">Our Services</h2>
        <p className="max-w-2xl mx-auto text-gray-600">
          From product design to full-stack development, we deliver solutions tailored to your business needs.
        </p>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8 px-6">
          <div className="p-6 rounded-2xl shadow-md hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">UI/UX Design</h3>
            <p className="text-gray-600">Beautiful and intuitive designs for web and mobile apps.</p>
          </div>
          <div className="p-6 rounded-2xl shadow-md hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">Web Development</h3>
            <p className="text-gray-600">Responsive, modern, and scalable web applications.</p>
          </div>
          <div className="p-6 rounded-2xl shadow-md hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">Brand Strategy</h3>
            <p className="text-gray-600">Creating impactful brand experiences that connect with audiences.</p>
          </div>
        </div>
      </section>

      <section id="work" className="py-20 bg-gray-50 text-center">
        <h2 className="text-4xl font-bold mb-6">Our Work</h2>
        <p className="max-w-2xl mx-auto text-gray-600 mb-10">
          Take a look at some of the exciting projects we’ve worked on.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-6">
          <div className="h-48 bg-gray-300 rounded-2xl"></div>
          <div className="h-48 bg-gray-300 rounded-2xl"></div>
          <div className="h-48 bg-gray-300 rounded-2xl"></div>
        </div>
      </section>
    </div>
  );
}
