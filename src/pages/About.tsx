import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Award, Users } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-white min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-20">
          <h1 className="text-4xl md:text-6xl font-serif text-nude-900 mb-6">Our Story</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Emimial was born from a simple belief: every woman deserves to feel confident, beautiful, and pampered. We are more than just a spa; we are a destination for self-care and transformation.
          </p>
        </div>

        {/* Founder Story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <div className="relative">
            <div className="absolute -inset-4 bg-nude-200 rounded-3xl transform -rotate-2"></div>
            <img 
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Emimial Cassy" 
              className="relative rounded-3xl shadow-xl w-full object-cover h-[600px]"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-6 right-6 bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-lg">
              <p className="font-serif text-xl font-bold text-nude-900">Emimial Cassy</p>
              <p className="text-sm text-gray-500">Founder & Lead Esthetician</p>
            </div>
          </div>
          
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-serif text-nude-900 mb-4">The Vision Behind the Glow</h2>
            <p className="text-gray-600 leading-relaxed">
              "I started Emimial because I saw a gap in the Nigerian beauty market. Women were looking for real results, high-quality products, and a truly luxurious experience, but often had to compromise on one or the other."
            </p>
            <p className="text-gray-600 leading-relaxed">
              "My journey began with a passion for skincare and a desire to help women overcome their insecurities. After years of training and research, I opened Emimial to provide a sanctuary where premium beauty meets expert care."
            </p>
            <p className="text-gray-600 leading-relaxed">
              "Today, we've helped over hundreds of women achieve their dream skin and hair. But our mission remains the same: to empower you to reveal your inner glow."
            </p>
            
            <div className="pt-8 border-t border-gray-100">
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/Stylized_signature_sample.svg/1200px-Stylized_signature_sample.svg.png" alt="Signature" className="h-12 opacity-50" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="bg-nude-50 rounded-3xl p-12 md:p-16 mb-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif text-nude-900">Our Core Values</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 mx-auto bg-white rounded-full flex items-center justify-center shadow-sm text-nude-800">
                <Award className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-serif font-semibold text-gray-900">Excellence</h3>
              <p className="text-gray-600">We never compromise on quality. From our products to our techniques, we strive for perfection in everything we do.</p>
            </div>
            
            <div className="text-center space-y-4">
              <div className="w-16 h-16 mx-auto bg-white rounded-full flex items-center justify-center shadow-sm text-nude-800">
                <Heart className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-serif font-semibold text-gray-900">Care</h3>
              <p className="text-gray-600">Your comfort and well-being are our top priorities. We provide a safe, welcoming, and relaxing environment.</p>
            </div>
            
            <div className="text-center space-y-4">
              <div className="w-16 h-16 mx-auto bg-white rounded-full flex items-center justify-center shadow-sm text-nude-800">
                <Users className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-serif font-semibold text-gray-900">Community</h3>
              <p className="text-gray-600">We build lasting relationships with our clients, supporting them on their long-term beauty and wellness journeys.</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <h2 className="text-3xl font-serif text-nude-900 mb-6">Experience the Emimial Difference</h2>
          <Link 
            to="/booking" 
            className="inline-flex items-center px-8 py-4 bg-nude-900 text-white rounded-full font-medium hover:bg-black transition-colors shadow-md text-lg"
          >
            Book Your First Session <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
