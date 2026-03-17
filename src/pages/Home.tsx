import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Star, CheckCircle2, ArrowRight, PlayCircle, Sparkles, ShieldCheck, Heart } from 'lucide-react';

export default function Home() {
  return (
    <div className="bg-nude-50">
      {/* SECTION 1: HERO */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Image/Video Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
            alt="Luxury Spa Background" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl sm:text-5xl md:text-7xl font-serif text-white leading-tight mb-6"
          >
            Reveal Your Glow. <br/>
            <span className="text-nude-200 italic">Experience Premium Beauty & Spa Care</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg sm:text-xl text-nude-100 mb-10 max-w-2xl mx-auto font-light"
          >
            Trusted by 100+ women for flawless skin, luxury hair & relaxing spa treatments in Lagos.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link 
              to="/booking" 
              className="w-full sm:w-auto px-8 py-4 bg-nude-800 text-white rounded-full font-medium hover:bg-nude-900 transition-all transform hover:scale-105 shadow-lg flex items-center justify-center"
            >
              Book Appointment <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link 
              to="/shop" 
              className="w-full sm:w-auto px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/30 text-white rounded-full font-medium hover:bg-white/20 transition-all flex items-center justify-center"
            >
              Shop Hair Products
            </Link>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: TRUST PROOF */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex justify-center items-center space-x-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-gold-500 text-gold-500" />
              ))}
            </div>
            <h2 className="text-2xl md:text-3xl font-serif text-nude-900 mb-2">Over 100+ Satisfied Clients</h2>
            <p className="text-gray-500">Real women, real glowing results.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <div className="bg-nude-50 p-8 rounded-2xl shadow-sm border border-nude-100">
              <div className="flex items-center space-x-4 mb-6">
                <img src="https://images.unsplash.com/photo-1531123897727-8f129e1bf98c?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80" alt="Christiana" className="w-12 h-12 rounded-full object-cover" referrerPolicy="no-referrer" />
                <div>
                  <h4 className="font-semibold text-gray-900">Christiana A.</h4>
                  <div className="flex text-gold-500">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-current" />)}
                  </div>
                </div>
              </div>
              <p className="text-gray-600 italic">"The Acne Facial completely transformed my skin in just 3 weeks. The luxury experience is unmatched in Lagos!"</p>
            </div>

            {/* Testimonial 2 */}
            <div className="bg-nude-50 p-8 rounded-2xl shadow-sm border border-nude-100">
              <div className="flex items-center space-x-4 mb-6">
                <img src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80" alt="Rachael" className="w-12 h-12 rounded-full object-cover" referrerPolicy="no-referrer" />
                <div>
                  <h4 className="font-semibold text-gray-900">Rachael O.</h4>
                  <div className="flex text-gold-500">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-current" />)}
                  </div>
                </div>
              </div>
              <p className="text-gray-600 italic">"I bought their luxury hair and booked an install. I felt like a queen. The quality is 100% worth the money."</p>
            </div>

            {/* Before/After Teaser */}
            <div className="relative rounded-2xl overflow-hidden group cursor-pointer">
              <img src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Results" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center p-6 text-center">
                <h4 className="text-white font-serif text-2xl mb-4">See Real Results</h4>
                <Link to="/results" className="px-6 py-2 bg-white text-nude-900 rounded-full text-sm font-medium hover:bg-nude-100 transition-colors">
                  View Gallery
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: SERVICES */}
      <section className="py-20 bg-nude-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-serif text-nude-900 mb-4">Our Signature Offerings</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Discover our curated selection of premium beauty treatments and luxury products designed to elevate your self-care routine.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Spa Services',
                desc: 'Clear your skin in weeks, not months. Relax and rejuvenate.',
                img: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                link: '/services'
              },
              {
                title: 'Luxury Hairline',
                desc: 'Premium, long-lasting hair extensions for a flawless look.',
                img: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                link: '/shop'
              },
              {
                title: 'Beauty Store',
                desc: 'Curated skincare and beauty products for your daily glow.',
                img: 'https://images.unsplash.com/photo-1596462502278-27bf85033e5a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                link: '/shop'
              }
            ].map((service, idx) => (
              <div key={idx} className="bg-white rounded-2xl overflow-hidden shadow-sm group hover:shadow-xl transition-all duration-300">
                <div className="relative h-64 overflow-hidden">
                  <img src={service.img} alt={service.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" referrerPolicy="no-referrer" />
                </div>
                <div className="p-8 text-center">
                  <h3 className="text-2xl font-serif text-nude-900 mb-3">{service.title}</h3>
                  <p className="text-gray-500 mb-6 text-sm">{service.desc}</p>
                  <Link to={service.link} className="inline-flex items-center text-nude-800 font-medium hover:text-nude-600 transition-colors">
                    Explore <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: POPULAR SERVICES */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif text-nude-900 mb-2">Most Booked This Week</h2>
              <p className="text-gold-600 font-medium flex items-center">
                <Sparkles className="w-4 h-4 mr-2" /> Limited Slots Available
              </p>
            </div>
            <Link to="/services" className="hidden md:inline-flex items-center text-nude-600 hover:text-nude-900 font-medium">
              View All Services <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Service 1 */}
            <div className="flex flex-col sm:flex-row bg-nude-50 rounded-2xl overflow-hidden border border-nude-100 hover:border-nude-300 transition-colors">
              <div className="sm:w-2/5 h-48 sm:h-auto">
                <img src="https://images.unsplash.com/photo-1519823551278-64ac92734fb1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="G5 Massage" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="p-6 sm:w-3/5 flex flex-col justify-center">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-serif text-nude-900 font-semibold">G5 Massage</h3>
                  <span className="text-lg font-medium text-nude-800">₦27,000</span>
                </div>
                <p className="text-gray-500 text-sm mb-6">Deep tissue mechanical massage to break down cellulite and relieve deep muscle tension.</p>
                <Link to="/booking?service=g5-massage" className="w-full text-center py-3 bg-white border border-nude-800 text-nude-900 rounded-full font-medium hover:bg-nude-800 hover:text-white transition-colors">
                  Book Now
                </Link>
              </div>
            </div>

            {/* Service 2 */}
            <div className="flex flex-col sm:flex-row bg-nude-50 rounded-2xl overflow-hidden border border-nude-100 hover:border-nude-300 transition-colors">
              <div className="sm:w-2/5 h-48 sm:h-auto">
                <img src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Acne Facial" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="p-6 sm:w-3/5 flex flex-col justify-center">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-serif text-nude-900 font-semibold">Acne Facial</h3>
                  <span className="text-lg font-medium text-nude-800">₦22,000</span>
                </div>
                <p className="text-gray-500 text-sm mb-6">Targeted treatment to clear breakouts, reduce inflammation, and reveal a smoother complexion.</p>
                <Link to="/booking?service=acne-facial" className="w-full text-center py-3 bg-white border border-nude-800 text-nude-900 rounded-full font-medium hover:bg-nude-800 hover:text-white transition-colors">
                  Book Now
                </Link>
              </div>
            </div>
          </div>
          
          <div className="mt-8 text-center md:hidden">
            <Link to="/services" className="inline-flex items-center text-nude-600 hover:text-nude-900 font-medium">
              View All Services <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 5: EXPERIENCE */}
      <section className="py-20 bg-nude-900 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-serif mb-4">The Emimial Experience</h2>
            <p className="text-nude-200 max-w-2xl mx-auto">Step into a world of tranquility and luxury. Watch our specialists at work.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              'https://images.unsplash.com/photo-1540555700478-4be289fbecef?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
              'https://images.unsplash.com/photo-1515377905703-c4788e51af15?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
              'https://images.unsplash.com/photo-1522337660859-02fbefca4702?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
              'https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
            ].map((img, idx) => (
              <div key={idx} className="relative aspect-[4/5] rounded-xl overflow-hidden group cursor-pointer">
                <img src={img} alt="Experience" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <PlayCircle className="w-12 h-12 text-white/70 group-hover:text-white transition-colors" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: WHY CHOOSE EMIMIAL */}
      <section className="py-20 bg-nude-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1 relative">
              <div className="absolute -inset-4 bg-nude-200 rounded-3xl transform -rotate-3"></div>
              <img src="https://images.unsplash.com/photo-1552693673-1bf958298935?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Why Choose Us" className="relative rounded-3xl shadow-xl w-full object-cover h-[500px]" referrerPolicy="no-referrer" />
            </div>
            
            <div className="order-1 md:order-2">
              <h2 className="text-3xl md:text-5xl font-serif text-nude-900 mb-8">Why Choose Emimial?</h2>
              
              <div className="space-y-8">
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-12 h-12 rounded-full bg-nude-200 flex items-center justify-center text-nude-800">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                  </div>
                  <div className="ml-6">
                    <h3 className="text-xl font-serif font-semibold text-gray-900 mb-2">Expert Beauty Specialists</h3>
                    <p className="text-gray-600">Our team consists of highly trained professionals dedicated to delivering flawless results tailored to your unique needs.</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-12 h-12 rounded-full bg-nude-200 flex items-center justify-center text-nude-800">
                      <Sparkles className="w-6 h-6" />
                    </div>
                  </div>
                  <div className="ml-6">
                    <h3 className="text-xl font-serif font-semibold text-gray-900 mb-2">Premium Products Only</h3>
                    <p className="text-gray-600">We use only the highest quality, authentic skincare and haircare products to ensure your safety and satisfaction.</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-12 h-12 rounded-full bg-nude-200 flex items-center justify-center text-nude-800">
                      <Heart className="w-6 h-6" />
                    </div>
                  </div>
                  <div className="ml-6">
                    <h3 className="text-xl font-serif font-semibold text-gray-900 mb-2">Luxury Spa Experience</h3>
                    <p className="text-gray-600">From the moment you walk in, enjoy a serene, relaxing environment designed to melt your stress away.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: STRONG CTA */}
      <section className="py-24 bg-nude-200 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0,50 C20,60 40,40 60,50 C80,60 100,40 100,50 L100,100 L0,100 Z" fill="currentColor" className="text-nude-900" />
          </svg>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-6xl font-serif text-nude-900 mb-6">Ready to Glow?</h2>
          <p className="text-xl text-nude-800 mb-10 max-w-2xl mx-auto">
            Book your session today and step into a world of premium beauty and relaxation.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              to="/booking" 
              className="w-full sm:w-auto px-10 py-4 bg-nude-900 text-white rounded-full font-medium hover:bg-black transition-all transform hover:scale-105 shadow-xl text-lg"
            >
              Book Appointment
            </Link>
            <a 
              href="https://wa.me/2348000000000?text=Hi,%20I%20want%20to%20book%20a%20facial%20session"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-10 py-4 bg-white text-nude-900 rounded-full font-medium hover:bg-nude-50 transition-all shadow-md text-lg flex items-center justify-center"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
