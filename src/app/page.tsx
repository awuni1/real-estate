"use client";
import Image from "next/image";
import { Phone, Mail, MapPin, Home as HomeIcon, Users, Award, Building2, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black/95 backdrop-blur-sm z-50 border-b border-amber-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Building2 className="h-6 w-6 sm:h-8 sm:w-8 text-amber-500" />
              <span className="text-lg sm:text-2xl font-bold text-white">MARSHALL</span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-6 lg:space-x-8">
              <a href="#home" className="text-amber-500 hover:text-amber-400 transition-colors text-sm lg:text-base">Home</a>
              <a href="#about" className="text-white hover:text-amber-500 transition-colors text-sm lg:text-base">About</a>
              <a href="#services" className="text-white hover:text-amber-500 transition-colors text-sm lg:text-base">Services</a>
              <a href="#properties" className="text-white hover:text-amber-500 transition-colors text-sm lg:text-base">Properties</a>
              <a href="#contact" className="text-white hover:text-amber-500 transition-colors text-sm lg:text-base">Contact</a>
            </div>
            
            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={toggleMenu}
                className="text-white hover:text-amber-500 transition-colors"
                aria-label="Toggle menu"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
          
          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden absolute top-16 left-0 right-0 bg-black/95 backdrop-blur-sm border-b border-amber-500/20">
              <div className="px-4 py-6 space-y-4">
                <a href="#home" onClick={closeMenu} className="block text-amber-500 hover:text-amber-400 transition-colors py-2">Home</a>
                <a href="#about" onClick={closeMenu} className="block text-white hover:text-amber-500 transition-colors py-2">About</a>
                <a href="#services" onClick={closeMenu} className="block text-white hover:text-amber-500 transition-colors py-2">Services</a>
                <a href="#properties" onClick={closeMenu} className="block text-white hover:text-amber-500 transition-colors py-2">Properties</a>
                <a href="#contact" onClick={closeMenu} className="block text-white hover:text-amber-500 transition-colors py-2">Contact</a>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center pt-16">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/80"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')"
          }}
        ></div>
        <div className="relative z-10 text-center max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-8">
            <div className="flex justify-center mb-6">
              <div className="flex space-x-1">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className="w-2 sm:w-3 bg-gradient-to-t from-amber-600 to-amber-400 transform skew-x-12"
                    style={{ height: `${30 + i * 6}px` }}
                  ></div>
                ))}
                {[...Array(3)].map((_, i) => (
                  <div
                    key={i + 5}
                    className="w-2 sm:w-3 bg-gradient-to-t from-amber-600 to-amber-400 transform skew-x-12"
                    style={{ height: `${54 - i * 6}px` }}
                  ></div>
                ))}
              </div>
            </div>
            <h1 className="text-4xl sm:text-6xl lg:text-8xl font-bold mb-2 leading-tight">MARSHALL</h1>
            <p className="text-lg sm:text-xl lg:text-2xl text-amber-500 tracking-widest mb-4">REAL ESTATE</p>
            <p className="text-xl sm:text-2xl lg:text-3xl font-light italic">making realty a reality</p>
          </div>
          <div className="space-y-4">
            <p className="text-lg sm:text-xl lg:text-2xl px-4">Your Premium Real Estate Partner</p>
            <button className="bg-amber-600 hover:bg-amber-700 text-black font-bold py-3 px-6 sm:py-4 sm:px-8 rounded-lg transition-all duration-300 transform hover:scale-105 text-sm sm:text-base">
              Explore Properties
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-12 sm:py-16 lg:py-20 bg-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">About <span className="text-amber-500">Marshall</span></h2>
            <div className="w-24 h-1 bg-amber-500 mx-auto mb-6 sm:mb-8"></div>
            <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              At Marshall Real Estate, we are committed to turning your real estate dreams into reality. 
              As a newly established company, we bring fresh perspectives and innovative approaches to 
              the real estate market.
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <div className="text-center group bg-black/30 p-6 rounded-lg">
              <div className="bg-amber-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-amber-400 transition-colors">
                <Users className="h-8 w-8 text-black" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold mb-4">Expert Team</h3>
              <p className="text-gray-300 leading-relaxed">
                Our experienced professionals are dedicated to providing exceptional service 
                and expertise in every transaction.
              </p>
            </div>
            
            <div className="text-center group bg-black/30 p-6 rounded-lg">
              <div className="bg-amber-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-amber-400 transition-colors">
                <Award className="h-8 w-8 text-black" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold mb-4">Quality Service</h3>
              <p className="text-gray-300 leading-relaxed">
                We pride ourselves on delivering top-tier service that exceeds expectations 
                and builds lasting relationships.
              </p>
            </div>
            
            <div className="text-center group bg-black/30 p-6 rounded-lg sm:col-span-2 lg:col-span-1">
              <div className="bg-amber-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-amber-400 transition-colors">
                <HomeIcon className="h-8 w-8 text-black" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold mb-4">Dream Homes</h3>
              <p className="text-gray-300 leading-relaxed">
                From luxury estates to cozy family homes, we help you find the perfect 
                property that matches your lifestyle.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-12 sm:py-16 lg:py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">Our <span className="text-amber-500">Services</span></h2>
            <div className="w-24 h-1 bg-amber-500 mx-auto mb-6 sm:mb-8"></div>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <div className="bg-zinc-900 p-6 sm:p-8 rounded-lg hover:bg-zinc-800 transition-colors">
              <h3 className="text-xl sm:text-2xl font-bold mb-4 text-amber-500">Property Sales</h3>
              <p className="text-gray-300 leading-relaxed">
                Expert assistance in buying and selling residential and commercial properties 
                with maximum value optimization.
              </p>
            </div>
            
            <div className="bg-zinc-900 p-6 sm:p-8 rounded-lg hover:bg-zinc-800 transition-colors">
              <h3 className="text-xl sm:text-2xl font-bold mb-4 text-amber-500">Property Management</h3>
              <p className="text-gray-300 leading-relaxed">
                Comprehensive property management services to maximize your investment 
                returns and maintain property value.
              </p>
            </div>
            
            <div className="bg-zinc-900 p-6 sm:p-8 rounded-lg hover:bg-zinc-800 transition-colors">
              <h3 className="text-xl sm:text-2xl font-bold mb-4 text-amber-500">Real Estate Consultation</h3>
              <p className="text-gray-300 leading-relaxed">
                Professional advice on market trends, investment opportunities, and 
                strategic real estate decisions.
              </p>
            </div>
            
            <div className="bg-zinc-900 p-6 sm:p-8 rounded-lg hover:bg-zinc-800 transition-colors">
              <h3 className="text-xl sm:text-2xl font-bold mb-4 text-amber-500">Property Valuation</h3>
              <p className="text-gray-300 leading-relaxed">
                Accurate property assessments using current market data and expert 
                analysis for informed decisions.
              </p>
            </div>
            
            <div className="bg-zinc-900 p-6 sm:p-8 rounded-lg hover:bg-zinc-800 transition-colors">
              <h3 className="text-xl sm:text-2xl font-bold mb-4 text-amber-500">Investment Advisory</h3>
              <p className="text-gray-300 leading-relaxed">
                Strategic guidance for real estate investments to help you build 
                a profitable property portfolio.
              </p>
            </div>
            
            <div className="bg-zinc-900 p-6 sm:p-8 rounded-lg hover:bg-zinc-800 transition-colors">
              <h3 className="text-xl sm:text-2xl font-bold mb-4 text-amber-500">Rental Services</h3>
              <p className="text-gray-300 leading-relaxed">
                Complete rental solutions for landlords and tenants, ensuring 
                smooth and profitable rental experiences.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Properties Section */}
      <section id="properties" className="py-12 sm:py-16 lg:py-20 bg-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">Featured <span className="text-amber-500">Properties</span></h2>
            <div className="w-24 h-1 bg-amber-500 mx-auto mb-6 sm:mb-8"></div>
            <p className="text-lg sm:text-xl text-gray-300">Discover our handpicked selection of premium properties</p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <div className="bg-black rounded-lg overflow-hidden hover:transform hover:scale-105 transition-all duration-300 group">
              <div 
                className="h-48 sm:h-64 bg-cover bg-center group-hover:scale-110 transition-transform duration-500"
                style={{
                  backgroundImage: "url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80')"
                }}
              ></div>
              <div className="p-4 sm:p-6">
                <h3 className="text-xl sm:text-2xl font-bold mb-2">Luxury Villa</h3>
                <p className="text-amber-500 text-lg sm:text-xl font-bold mb-2">$2,500,000</p>
                <p className="text-gray-300 text-sm sm:text-base">5 Bed • 4 Bath • 4,500 sq ft</p>
              </div>
            </div>
            
            <div className="bg-black rounded-lg overflow-hidden hover:transform hover:scale-105 transition-all duration-300 group">
              <div 
                className="h-48 sm:h-64 bg-cover bg-center group-hover:scale-110 transition-transform duration-500"
                style={{
                  backgroundImage: "url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80')"
                }}
              ></div>
              <div className="p-4 sm:p-6">
                <h3 className="text-xl sm:text-2xl font-bold mb-2">Modern Condo</h3>
                <p className="text-amber-500 text-lg sm:text-xl font-bold mb-2">$850,000</p>
                <p className="text-gray-300 text-sm sm:text-base">3 Bed • 2 Bath • 2,100 sq ft</p>
              </div>
            </div>
            
            <div className="bg-black rounded-lg overflow-hidden hover:transform hover:scale-105 transition-all duration-300 group sm:col-span-2 lg:col-span-1">
              <div 
                className="h-48 sm:h-64 bg-cover bg-center group-hover:scale-110 transition-transform duration-500"
                style={{
                  backgroundImage: "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80')"
                }}
              ></div>
              <div className="p-4 sm:p-6">
                <h3 className="text-xl sm:text-2xl font-bold mb-2">Family Home</h3>
                <p className="text-amber-500 text-lg sm:text-xl font-bold mb-2">$1,200,000</p>
                <p className="text-gray-300 text-sm sm:text-base">4 Bed • 3 Bath • 3,200 sq ft</p>
              </div>
            </div>
          </div>
          
          <div className="text-center mt-8 sm:mt-12">
            <button className="bg-amber-600 hover:bg-amber-700 text-black font-bold py-3 px-6 sm:px-8 rounded-lg transition-colors text-sm sm:text-base">
              View All Properties
            </button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-12 sm:py-16 lg:py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">Contact <span className="text-amber-500">Us</span></h2>
            <div className="w-24 h-1 bg-amber-500 mx-auto mb-6 sm:mb-8"></div>
            <p className="text-lg sm:text-xl text-gray-300">Ready to make your real estate dreams a reality?</p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8">Get in Touch</h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-amber-500 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="h-6 w-6 text-black" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-gray-300 text-sm sm:text-base">Phone</p>
                    <p className="text-lg sm:text-xl break-all">+233 59 919 6187</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="bg-amber-500 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="h-6 w-6 text-black" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-gray-300 text-sm sm:text-base">Email</p>
                    <p className="text-lg sm:text-xl break-all">info@marshallrealestate.com</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="bg-amber-500 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-6 w-6 text-black" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-gray-300 text-sm sm:text-base">Office</p>
                    <p className="text-lg sm:text-xl">Accra, Ghana</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-zinc-900 p-6 sm:p-8 rounded-lg">
              <form className="space-y-6">
                <div>
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full p-3 sm:p-4 bg-black border border-amber-500/30 rounded-lg text-white placeholder-gray-400 focus:border-amber-500 focus:outline-none text-sm sm:text-base"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    placeholder="Your Email"
                    className="w-full p-3 sm:p-4 bg-black border border-amber-500/30 rounded-lg text-white placeholder-gray-400 focus:border-amber-500 focus:outline-none text-sm sm:text-base"
                  />
                </div>
                <div>
                  <input
                    type="tel"
                    placeholder="Your Phone"
                    className="w-full p-3 sm:p-4 bg-black border border-amber-500/30 rounded-lg text-white placeholder-gray-400 focus:border-amber-500 focus:outline-none text-sm sm:text-base"
                  />
                </div>
                <div>
                  <textarea
                    rows={4}
                    placeholder="Your Message"
                    className="w-full p-3 sm:p-4 bg-black border border-amber-500/30 rounded-lg text-white placeholder-gray-400 focus:border-amber-500 focus:outline-none resize-none text-sm sm:text-base"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-amber-600 hover:bg-amber-700 text-black font-bold py-3 sm:py-4 px-6 sm:px-8 rounded-lg transition-colors text-sm sm:text-base"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-zinc-900 py-8 sm:py-12 border-t border-amber-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center items-center space-x-2 mb-4">
              <Building2 className="h-6 w-6 sm:h-8 sm:w-8 text-amber-500" />
              <span className="text-lg sm:text-2xl font-bold">MARSHALL REAL ESTATE</span>
            </div>
            <p className="text-gray-400 mb-4 text-sm sm:text-base">Making realty a reality</p>
            <p className="text-gray-500 text-xs sm:text-sm">© 2025 Marshall Real Estate. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}