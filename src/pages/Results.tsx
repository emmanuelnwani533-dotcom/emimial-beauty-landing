import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';

export default function Results() {
  const results = [
    {
      id: 1,
      treatment: "Acne Facial Series",
      duration: "6 Weeks",
      before: "https://images.unsplash.com/photo-1512413914695-027581977717?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      after: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      review: "I struggled with hormonal acne for years. Emimial's targeted facials cleared my skin completely. I finally feel confident without makeup!",
      client: "Sarah M."
    },
    {
      id: 2,
      treatment: "Luxury Frontal Install",
      duration: "1 Session",
      before: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      after: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      review: "The melt is insane! You can't even tell I'm wearing a wig. The hair quality is top-notch and the installation was flawless.",
      client: "Jessica T."
    },
    {
      id: 3,
      treatment: "Hyperpigmentation Peel",
      duration: "3 Months",
      before: "https://images.unsplash.com/photo-1531123897727-8f129e1bf98c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      after: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      review: "My dark spots have faded significantly. The estheticians here really know what they are doing and customized a plan just for me.",
      client: "Amina K."
    }
  ];

  return (
    <div className="bg-white min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-serif text-nude-900 mb-4">Real Results. Real Glow.</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Don't just take our word for it. See the transformative power of our premium treatments and luxury products.
          </p>
        </div>

        <div className="space-y-24">
          {results.map((result, idx) => (
            <div key={result.id} className={`flex flex-col ${idx % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center`}>
              
              {/* Image Comparison */}
              <div className="w-full lg:w-1/2 relative">
                <div className="absolute -inset-4 bg-nude-100 rounded-3xl transform rotate-2"></div>
                <div className="relative grid grid-cols-2 gap-2 rounded-2xl overflow-hidden shadow-lg">
                  <div className="relative h-80 sm:h-96">
                    <div className="absolute top-4 left-4 z-10 bg-black/50 text-white text-xs font-bold px-3 py-1 rounded-full backdrop-blur-sm">Before</div>
                    <img src={result.before} alt="Before" className="w-full h-full object-cover grayscale-[30%]" referrerPolicy="no-referrer" />
                  </div>
                  <div className="relative h-80 sm:h-96">
                    <div className="absolute top-4 right-4 z-10 bg-gold-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">After</div>
                    <img src={result.after} alt="After" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                </div>
              </div>

              {/* Details & Review */}
              <div className="w-full lg:w-1/2 space-y-6">
                <div className="inline-block px-4 py-1 bg-nude-100 text-nude-800 rounded-full text-sm font-medium mb-2">
                  {result.treatment} • {result.duration}
                </div>
                
                <div className="flex text-gold-500 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
                </div>
                
                <blockquote className="text-2xl font-serif text-gray-900 italic leading-relaxed">
                  "{result.review}"
                </blockquote>
                
                <div className="pt-4 border-t border-gray-100">
                  <p className="font-semibold text-nude-900">{result.client}</p>
                  <p className="text-sm text-gray-500">Verified Client</p>
                </div>

                <div className="pt-6">
                  <Link 
                    to={`/booking?service=${encodeURIComponent(result.treatment.split(' ')[0])}`}
                    className="inline-flex items-center px-6 py-3 bg-nude-900 text-white rounded-full font-medium hover:bg-black transition-colors"
                  >
                    Book This Treatment <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 text-center bg-nude-50 rounded-3xl p-12 border border-nude-200">
          <h2 className="text-3xl font-serif text-nude-900 mb-4">Ready for your transformation?</h2>
          <p className="text-gray-600 mb-8 max-w-xl mx-auto">
            Join hundreds of women who have discovered their best skin and hair at Emimial.
          </p>
          <Link 
            to="/booking" 
            className="inline-flex items-center px-8 py-4 bg-nude-800 text-white rounded-full font-medium hover:bg-nude-900 transition-colors shadow-md text-lg"
          >
            Start Your Journey Today
          </Link>
        </div>
      </div>
    </div>
  );
}
