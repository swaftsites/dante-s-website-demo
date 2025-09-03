import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { Header } from './components/Header';
import { Home } from './pages/Home';
import { Products } from './pages/Products';
import { Login } from './pages/Login';
import { Cart } from './pages/Cart';
import { Contact } from './pages/Contact';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <div className="min-h-screen bg-gray-50">
            <Header />
            <main>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/products" element={<Products />} />
                <Route path="/login" element={<Login />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/contact" element={<Contact />} />
              </Routes>
            </main>
            
            {/* Footer */}
            <footer className="bg-white border-t border-gray-200 mt-16">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                  <div className="md:col-span-2">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Medisource Direct</h3>
                    <p className="text-gray-600 mb-4">
                      Your trusted partner for premium medical supplies and pharmaceutical equipment. 
                      Serving healthcare professionals with quality, reliability, and excellence.
                    </p>
                    <p className="text-sm text-gray-500">
                      © 2025 Medisource Direct. All rights reserved.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-4">Quick Links</h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li><a href="/products" className="hover:text-blue-600">Products</a></li>
                      <li><a href="/contact" className="hover:text-blue-600">Contact</a></li>
                      <li><a href="#" className="hover:text-blue-600">Privacy Policy</a></li>
                      <li><a href="#" className="hover:text-blue-600">Terms of Service</a></li>
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-4">Support</h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li><a href="#" className="hover:text-blue-600">Account Setup</a></li>
                      <li><a href="#" className="hover:text-blue-600">Order Tracking</a></li>
                      <li><a href="#" className="hover:text-blue-600">Technical Support</a></li>
                      <li><a href="#" className="hover:text-blue-600">Return Policy</a></li>
                    </ul>
                  </div>
                </div>
              </div>
            </footer>
          </div>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;