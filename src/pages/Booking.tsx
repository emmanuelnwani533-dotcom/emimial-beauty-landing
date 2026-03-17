import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Calendar, Clock, User, Phone, MessageSquare } from 'lucide-react';

export default function Booking() {
  const location = useLocation();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    date: '',
    time: '',
    notes: ''
  });

  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const serviceParam = searchParams.get('service');
    if (serviceParam) {
      setFormData(prev => ({ ...prev, service: decodeURIComponent(serviceParam) }));
    }
  }, [location]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Format message for WhatsApp
    const message = `*New Booking Request*%0A%0A*Name:* ${formData.name}%0A*Phone:* ${formData.phone}%0A*Service:* ${formData.service}%0A*Date:* ${formData.date}%0A*Time:* ${formData.time}%0A*Notes:* ${formData.notes || 'None'}`;
    
    // Redirect to WhatsApp
    window.open(`https://wa.me/2348000000000?text=${message}`, '_blank');
  };

  return (
    <div className="bg-nude-50 min-h-screen py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-serif text-nude-900 mb-4">Book Your Appointment</h1>
          <p className="text-gray-600">
            Fill out the form below to request an appointment. We'll confirm your booking via WhatsApp shortly.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-nude-100 p-8 md:p-12">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="pl-10 block w-full rounded-xl border-gray-300 shadow-sm focus:ring-nude-500 focus:border-nude-500 sm:text-sm py-3 px-4 border"
                    placeholder="Jane Doe"
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">WhatsApp Number</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Phone className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="pl-10 block w-full rounded-xl border-gray-300 shadow-sm focus:ring-nude-500 focus:border-nude-500 sm:text-sm py-3 px-4 border"
                    placeholder="+234 800 000 0000"
                  />
                </div>
              </div>
            </div>

            {/* Service */}
            <div>
              <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2">Select Service</label>
              <select
                id="service"
                name="service"
                required
                value={formData.service}
                onChange={handleChange}
                className="block w-full rounded-xl border-gray-300 shadow-sm focus:ring-nude-500 focus:border-nude-500 sm:text-sm py-3 px-4 border bg-white"
              >
                <option value="" disabled>Choose a service...</option>
                <optgroup label="Spa & Body">
                  <option value="G5 Massage">G5 Massage (₦27,000)</option>
                  <option value="Swedish Massage">Swedish Massage (₦20,000)</option>
                  <option value="Hot Stone Massage">Hot Stone Massage (₦35,000)</option>
                </optgroup>
                <optgroup label="Facials & Skincare">
                  <option value="Acne Facial">Acne Facial (₦22,000)</option>
                  <option value="Anti-Aging Facial">Anti-Aging Facial (₦30,000)</option>
                  <option value="Dermaplaning">Dermaplaning (₦15,000)</option>
                </optgroup>
                <optgroup label="Hairline">
                  <option value="Frontal Install">Frontal Install (₦15,000)</option>
                  <option value="Closure Install">Closure Install (₦10,000)</option>
                </optgroup>
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Date */}
              <div>
                <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-2">Preferred Date</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Calendar className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    required
                    value={formData.date}
                    onChange={handleChange}
                    className="pl-10 block w-full rounded-xl border-gray-300 shadow-sm focus:ring-nude-500 focus:border-nude-500 sm:text-sm py-3 px-4 border"
                  />
                </div>
              </div>

              {/* Time */}
              <div>
                <label htmlFor="time" className="block text-sm font-medium text-gray-700 mb-2">Preferred Time</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Clock className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="time"
                    id="time"
                    name="time"
                    required
                    value={formData.time}
                    onChange={handleChange}
                    className="pl-10 block w-full rounded-xl border-gray-300 shadow-sm focus:ring-nude-500 focus:border-nude-500 sm:text-sm py-3 px-4 border"
                  />
                </div>
              </div>
            </div>

            {/* Notes */}
            <div>
              <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-2">Additional Notes (Optional)</label>
              <div className="relative">
                <div className="absolute top-3 left-3 pointer-events-none">
                  <MessageSquare className="h-5 w-5 text-gray-400" />
                </div>
                <textarea
                  id="notes"
                  name="notes"
                  rows={4}
                  value={formData.notes}
                  onChange={handleChange}
                  className="pl-10 block w-full rounded-xl border-gray-300 shadow-sm focus:ring-nude-500 focus:border-nude-500 sm:text-sm py-3 px-4 border"
                  placeholder="Any specific concerns or requests?"
                />
              </div>
            </div>

            <div className="pt-4">
              <button
                type="submit"
                className="w-full flex justify-center py-4 px-4 border border-transparent rounded-full shadow-sm text-lg font-medium text-white bg-nude-900 hover:bg-black focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-nude-900 transition-colors"
              >
                Request Appointment via WhatsApp
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
