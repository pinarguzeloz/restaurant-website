import React from 'react';
import HeroSection from '../components/home/HeroSection';
import FeaturedItems from '../components/home/FeaturedItems';
import { categories } from '../data/menuData';
import { Link } from 'react-router-dom';

const HomePage: React.FC = () => {
  return (
    <div>
      <HeroSection />
      
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Menu Categories</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore our diverse menu offerings, crafted with the freshest ingredients and culinary expertise.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category) => (
              <Link 
                key={category.id} 
                to={`/menu?category=${category.name}`}
                className="group relative overflow-hidden rounded-lg shadow-md h-40"
              >
                <img 
                  src={category.image} 
                  alt={category.name} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                  <span className="text-white font-semibold p-4 w-full text-center">{category.name}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      
      <FeaturedItems />
      
      <section className="py-16 bg-amber-600 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">A Taste of Tradition</h2>
            <p className="text-lg mb-8">
              At Restoran, we combine traditional recipes with modern techniques to create unforgettable 
              dining experiences. Each dish tells a story of culinary passion and excellence.
            </p>
            <div className="flex flex-col md:flex-row justify-center gap-4">
              <Link to="/menu" className="bg-white text-amber-600 hover:bg-gray-100 px-6 py-3 rounded-lg font-semibold transition-colors">
                View Our Menu
              </Link>
              <Link to="/about" className="bg-transparent border-2 border-white hover:bg-white/10 px-6 py-3 rounded-lg font-semibold transition-colors">
                Our Story
              </Link>
            </div>
          </div>
        </div>
      </section>
      
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Reserve Your Table</h2>
              <p className="text-gray-600 mb-6">
                Planning a special occasion or a casual dinner? Reserve a table at Restoran 
                and experience exceptional dining in a warm, inviting atmosphere.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start">
                  <span className="text-amber-600 font-bold mr-2">•</span>
                  <span>Easy online reservation system</span>
                </li>
                <li className="flex items-start">
                  <span className="text-amber-600 font-bold mr-2">•</span>
                  <span>Flexible scheduling options</span>
                </li>
                <li className="flex items-start">
                  <span className="text-amber-600 font-bold mr-2">•</span>
                  <span>Special accommodations for events and celebrations</span>
                </li>
                <li className="flex items-start">
                  <span className="text-amber-600 font-bold mr-2">•</span>
                  <span>Priority seating for reservations</span>
                </li>
              </ul>
              <Link to="/reservations" className="inline-block bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
                Make a Reservation
              </Link>
            </div>
            <div className="rounded-lg overflow-hidden shadow-lg">
              <img 
                src="https://images.pexels.com/photos/2403391/pexels-photo-2403391.jpeg" 
                alt="Restaurant interior" 
                className="w-full h-[400px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>
      
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">What Our Customers Say</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Hear from our satisfied customers about their dining experiences at Restoran.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <div className="text-amber-500">
                  {'★'.repeat(5)}
                </div>
              </div>
              <p className="text-gray-600 mb-4 italic">
                "The food was exceptional, and the service was impeccable. I'll definitely be returning soon!"
              </p>
              <div className="font-semibold">Sarah M.</div>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <div className="text-amber-500">
                  {'★'.repeat(5)}
                </div>
              </div>
              <p className="text-gray-600 mb-4 italic">
                "The flavors in each dish were perfectly balanced. This is now my favorite restaurant in town."
              </p>
              <div className="font-semibold">Michael T.</div>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <div className="text-amber-500">
                  {'★'.repeat(4)}{'☆'.repeat(1)}
                </div>
              </div>
              <p className="text-gray-600 mb-4 italic">
                "Great ambiance and delicious food. The online ordering system made everything so convenient."
              </p>
              <div className="font-semibold">Emily L.</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;