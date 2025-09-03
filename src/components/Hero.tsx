import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Truck, Clock, Award } from 'lucide-react';

export function Hero() {
  return (
    <div className="relative bg-gradient-to-br from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-4xl mx-auto">
          <div className="mb-12">
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Professional
              <span className="text-blue-600 block">Medical Supplies</span>
              for Healthcare Providers
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
              Access premium pharmaceutical supplies through our exclusive B2B portal. 
              Quality assured, competitively priced, and delivered when you need them.
            </p>
          </div>
          
          <div className="mb-16">
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/products"
                className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-10 py-4 rounded-lg text-lg font-bold hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                Shop Medical Supplies
              </Link>
              <Link
                to="/contact"
                className="border-2 border-blue-600 text-blue-600 px-10 py-4 rounded-lg text-lg font-bold hover:bg-blue-50 hover:border-blue-700 transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-105"
              >
                Get Custom Quote
              </Link>
            </div>
          </div>
          
          <div className="relative max-w-2xl mx-auto">
            <img
              src="https://images.pexels.com/photos/356040/pexels-photo-356040.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Medical supplies and equipment"
              className="rounded-2xl shadow-2xl"
            />
            <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center space-x-3">
                <Shield className="h-8 w-8 text-blue-600" />
                <div>
                  <p className="font-semibold text-gray-900">FDA Approved</p>
                  <p className="text-sm text-gray-600">Quality Assured</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <Truck className="h-12 w-12 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Fast Delivery</h3>
            <p className="text-gray-600">Same-day shipping for urgent orders within metro areas</p>
          </div>
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <Clock className="h-12 w-12 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">24/7 Support</h3>
            <p className="text-gray-600">Round-the-clock customer service for healthcare professionals</p>
          </div>
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <Award className="h-12 w-12 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Certified Quality</h3>
            <p className="text-gray-600">All products meet or exceed medical industry standards</p>
          </div>
        </div>
      </div>
    </div>
  );
}