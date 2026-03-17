import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function Services() {
  const categories = [
    {
      title: "Spa & Body Treatments",
      description: "Relax, rejuvenate, and restore your body's natural balance.",
      services: [
        { name: "G5 Massage", price: "₦27,000", desc: "Deep tissue mechanical massage to break down cellulite and relieve deep muscle tension.", popular: true },
        { name: "Swedish Massage", price: "₦20,000", desc: "A classic full-body massage to relax the entire body and improve circulation." },
        { name: "Hot Stone Massage", price: "₦35,000", desc: "Melt away tension, ease muscle stiffness, and increase circulation and metabolism." },
        { name: "Body Scrub & Polish", price: "₦18,000", desc: "Exfoliate dead skin cells to reveal smoother, brighter, and softer skin." }
      ]
    },
    {
      title: "Facials & Skincare",
      description: "Targeted treatments for a flawless, glowing complexion.",
      services: [
        { name: "Acne Facial", price: "₦22,000", desc: "Targeted treatment to clear breakouts, reduce inflammation, and reveal a smoother complexion.", popular: true },
        { name: "Anti-Aging Facial", price: "₦30,000", desc: "Reduce fine lines and wrinkles while boosting collagen production for youthful skin." },
        { name: "Dermaplaning", price: "₦15,000", desc: "Remove dead skin and vellus hair (peach fuzz) for an ultra-smooth, glowing face." },
        { name: "Chemical Peel", price: "₦40,000", desc: "Advanced exfoliation to treat hyperpigmentation, acne scars, and uneven texture." }
      ]
    },
    {
      title: "Luxury Hairline & Styling",
      description: "Premium hair extensions and professional installation.",
      services: [
        { name: "Frontal Install", price: "₦15,000", desc: "Flawless, melted lace frontal installation for a natural hairline look." },
        { name: "Closure Install", price: "₦10,000", desc: "Neat and secure closure installation." },
        { name: "Wig Revamp", price: "₦8,000", desc: "Wash, deep condition, and restyle your old wigs to look brand new." },
        { name: "Bridal Hair Styling", price: "From ₦50,000", desc: "Elegant and long-lasting hair styling for your special day." }
      ]
    }
  ];

  return (
    <div className="bg-nude-50 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-serif text-nude-900 mb-4">Our Services</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our comprehensive range of premium beauty and wellness treatments, designed to help you look and feel your absolute best.
          </p>
        </div>

        <div className="space-y-20">
          {categories.map((category, idx) => (
            <div key={idx}>
              <div className="mb-10 text-center md:text-left">
                <h2 className="text-3xl font-serif text-nude-900 mb-2">{category.title}</h2>
                <p className="text-gray-500">{category.description}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {category.services.map((service, sIdx) => (
                  <div key={sIdx} className="bg-white p-8 rounded-2xl shadow-sm border border-nude-100 hover:shadow-md transition-shadow relative overflow-hidden group">
                    {service.popular && (
                      <div className="absolute top-0 right-0 bg-gold-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg flex items-center">
                        <Sparkles className="w-3 h-3 mr-1" /> Popular
                      </div>
                    )}
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-xl font-serif text-gray-900 font-semibold pr-4">{service.name}</h3>
                      <span className="text-lg font-medium text-nude-800 whitespace-nowrap">{service.price}</span>
                    </div>
                    <p className="text-gray-600 text-sm mb-6">{service.desc}</p>
                    <Link 
                      to={`/booking?service=${encodeURIComponent(service.name)}`}
                      className="inline-flex items-center text-sm font-medium text-nude-600 hover:text-nude-900 transition-colors group-hover:underline"
                    >
                      Book this service <ArrowRight className="ml-1 w-4 h-4" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 bg-nude-900 rounded-3xl p-10 text-center text-white">
          <h2 className="text-3xl font-serif mb-4">Not sure what you need?</h2>
          <p className="text-nude-200 mb-8 max-w-xl mx-auto">
            Take our Glow Quiz to find the perfect treatment for your skin type and concerns, or book a free consultation with our experts.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="px-8 py-3 bg-white text-nude-900 rounded-full font-medium hover:bg-nude-50 transition-colors">
              Take the Glow Quiz
            </button>
            <a 
              href="https://wa.me/2348000000000?text=Hi,%20I%20need%20a%20consultation"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-transparent border border-white text-white rounded-full font-medium hover:bg-white/10 transition-colors"
            >
              Free Consultation
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
