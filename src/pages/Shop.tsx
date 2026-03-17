import React from 'react';
import { ShoppingBag, Star, Sparkles } from 'lucide-react';

export default function Shop() {
  const products = [
    {
      id: 1,
      name: "Luxury Bone Straight Hair",
      category: "Hair",
      price: "₦150,000",
      image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      rating: 5,
      reviews: 24,
      tag: "Best Seller"
    },
    {
      id: 2,
      name: "Deep Wave Frontal Wig",
      category: "Hair",
      price: "₦120,000",
      image: "https://images.unsplash.com/photo-1595476108010-b4d1f10d5e43?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      rating: 4.8,
      reviews: 18,
      tag: "Only 2 Left"
    },
    {
      id: 3,
      name: "Vitamin C Glow Serum",
      category: "Skincare",
      price: "₦15,000",
      image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      rating: 4.9,
      reviews: 56,
      tag: "Must Have"
    },
    {
      id: 4,
      name: "Hydrating Face Mist",
      category: "Skincare",
      price: "₦8,500",
      image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      rating: 4.7,
      reviews: 32
    },
    {
      id: 5,
      name: "Raw Donor Hair Bundles",
      category: "Hair",
      price: "₦85,000",
      image: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      rating: 5,
      reviews: 41,
      tag: "Premium"
    },
    {
      id: 6,
      name: "Acne Control Cleanser",
      category: "Skincare",
      price: "₦12,000",
      image: "https://images.unsplash.com/photo-1556228720-192a6af4e865?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      rating: 4.8,
      reviews: 29
    }
  ];

  return (
    <div className="bg-nude-50 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-serif text-nude-900 mb-4">The Beauty Store</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Shop our curated collection of luxury hair extensions, premium wigs, and professional-grade skincare products.
          </p>
        </div>

        {/* Filters/Categories (Static for now) */}
        <div className="flex justify-center space-x-4 mb-12 overflow-x-auto pb-4">
          {['All Products', 'Luxury Hair', 'Skincare', 'Accessories'].map((cat, idx) => (
            <button 
              key={idx}
              className={`px-6 py-2 rounded-full whitespace-nowrap text-sm font-medium transition-colors ${
                idx === 0 
                  ? 'bg-nude-900 text-white' 
                  : 'bg-white text-gray-600 hover:bg-nude-100 border border-nude-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-nude-100 group">
              <div className="relative h-80 overflow-hidden">
                {product.tag && (
                  <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-sm text-nude-900 text-xs font-bold px-3 py-1 rounded-full shadow-sm flex items-center">
                    {product.tag === 'Best Seller' && <Sparkles className="w-3 h-3 mr-1 text-gold-500" />}
                    {product.tag}
                  </div>
                )}
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Quick Add Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-t from-black/60 to-transparent">
                  <button className="w-full py-3 bg-white text-nude-900 rounded-xl font-medium flex items-center justify-center hover:bg-nude-50 transition-colors">
                    <ShoppingBag className="w-4 h-4 mr-2" /> Add to Cart
                  </button>
                </div>
              </div>
              
              <div className="p-6">
                <div className="text-xs text-gray-500 uppercase tracking-wider mb-2">{product.category}</div>
                <h3 className="text-lg font-serif text-gray-900 font-semibold mb-2">{product.name}</h3>
                
                <div className="flex items-center mb-4">
                  <div className="flex text-gold-500 mr-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-3 h-3 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-gray-300'}`} />
                    ))}
                  </div>
                  <span className="text-xs text-gray-500">({product.reviews} reviews)</span>
                </div>
                
                <div className="text-xl font-medium text-nude-900">{product.price}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button className="px-8 py-3 border-2 border-nude-900 text-nude-900 rounded-full font-medium hover:bg-nude-900 hover:text-white transition-colors">
            Load More Products
          </button>
        </div>
      </div>
    </div>
  );
}
