import { Product } from '../types/Product';

export const products: Product[] = [
  {
    id: '1',
    name: 'Emergency Medical Bag 50 Litre - Fiery Red (Unkitted)',
    category: 'Emergency Equipment',
    description: 'Professional emergency medical bag with multiple compartments for organized storage.',
    price: 560.00,
    unit: 'each',
    image: 'https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg?auto=compress&cs=tinysrgb&w=600',
    inStock: true,
    minOrderQty: 1,
    brand: 'Rocksnake',
    model: 'PL13 Viper TX 34'
  },
  {
    id: '2',
    name: 'Professional Stethoscope - Cardiology Grade',
    category: 'Diagnostic Equipment',
    description: 'High-quality cardiology stethoscope with superior acoustic performance.',
    price: 245.00,
    unit: 'each',
    image: 'https://images.pexels.com/photos/40568/medical-appointment-doctor-healthcare-40568.jpeg?auto=compress&cs=tinysrgb&w=600',
    inStock: true,
    minOrderQty: 1,
    brand: 'MediCore',
    model: 'MC-2000 Pro'
  },
  {
    id: '3',
    name: 'Digital Blood Pressure Monitor - Professional',
    category: 'Diagnostic Equipment',
    description: 'Automatic digital blood pressure monitor with large display and memory function.',
    price: 189.99,
    unit: 'each',
    image: 'https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg?auto=compress&cs=tinysrgb&w=600',
    inStock: true,
    minOrderQty: 1,
    brand: 'VitalCheck',
    model: 'VC-BP300'
  },
  {
    id: '4',
    name: 'Surgical Instrument Set - Complete',
    category: 'Surgical Instruments',
    description: 'Complete surgical instrument set with sterilization case included.',
    price: 1250.00,
    unit: 'per set',
    image: 'https://images.pexels.com/photos/356040/pexels-photo-356040.jpeg?auto=compress&cs=tinysrgb&w=600',
    inStock: true,
    minOrderQty: 1,
    brand: 'SurgiPro',
    model: 'SP-Complete-200'
  },
  {
    id: '5',
    name: 'Portable Defibrillator AED - Automated',
    category: 'Emergency Equipment',
    description: 'Fully automated external defibrillator with voice prompts and LCD display.',
    price: 2850.00,
    unit: 'each',
    image: 'https://images.pexels.com/photos/4386431/pexels-photo-4386431.jpeg?auto=compress&cs=tinysrgb&w=600',
    inStock: false,
    minOrderQty: 1,
    brand: 'LifeSaver',
    model: 'LS-AED-Pro'
  },
  {
    id: '6',
    name: 'Medical Examination Table - Adjustable',
    category: 'Furniture & Equipment',
    description: 'Height-adjustable examination table with paper roll holder and storage.',
    price: 1890.00,
    unit: 'each',
    image: 'https://images.pexels.com/photos/4386370/pexels-photo-4386370.jpeg?auto=compress&cs=tinysrgb&w=600',
    inStock: true,
    minOrderQty: 1,
    brand: 'MediTable',
    model: 'MT-Exam-Pro'
  }
];

export const categories = [
  'All Categories',
  'Emergency Equipment',
  'Diagnostic Equipment',
  'Surgical Instruments',
  'Furniture & Equipment'
];