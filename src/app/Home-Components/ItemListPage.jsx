'use client';

import { useState } from 'react';
import { Search, ChevronDown } from 'lucide-react';

export default function ItemListPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');

  const categories = ['All Categories', 'Electronics', 'Fashion', 'Home & Living', 'Sports', 'Books'];

  const products = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop',
      title: 'Premium Wireless Headphones',
      description: 'High-quality audio with active noise cancellation and 30-hour battery life for immersive listening experience.',
      price: '$299.99',
      category: 'Electronics'
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop',
      title: 'Smart Fitness Watch',
      description: 'Track your health metrics, workouts, and stay connected with notifications on your wrist.',
      price: '$399.99',
      category: 'Electronics'
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=300&fit=crop',
      title: 'Designer Sunglasses',
      description: 'Stylish UV protection eyewear with polarized lenses and durable frame construction.',
      price: '$199.99',
      category: 'Fashion'
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&h=300&fit=crop',
      title: 'Professional Camera',
      description: 'Capture stunning photos with 24MP sensor, 4K video, and advanced autofocus system.',
      price: '$1,299.99',
      category: 'Electronics'
    },
    {
      id: 5,
      image: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400&h=300&fit=crop',
      title: 'Running Sneakers',
      description: 'Comfortable athletic footwear with responsive cushioning and breathable mesh upper.',
      price: '$129.99',
      category: 'Sports'
    },
    {
      id: 6,
      image: 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=400&h=300&fit=crop',
      title: 'Leather Backpack',
      description: 'Premium quality leather bag with multiple compartments and laptop sleeve for daily use.',
      price: '$179.99',
      category: 'Fashion'
    },
    {
      id: 7,
      image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=400&h=300&fit=crop',
      title: 'Minimalist Desk Lamp',
      description: 'Modern LED lamp with adjustable brightness levels and flexible arm for perfect lighting.',
      price: '$79.99',
      category: 'Home & Living'
    },
    {
      id: 8,
      image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=300&fit=crop',
      title: 'Bestseller Novel Collection',
      description: 'Curated set of award-winning fiction books perfect for book lovers and collectors.',
      price: '$89.99',
      category: 'Books'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Page Title and Description */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Our Products
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl">
            Discover our curated collection of premium products. From cutting-edge electronics to stylish fashion, find everything you need in one place.
          </p>
        </div>

        {/* Search Bar and Category Filter */}
        <div className="mb-8 flex flex-col md:flex-row gap-4">
          {/* Search Bar */}
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            />
          </div>

          {/* Category Filter */}
          <div className="relative md:w-64">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg appearance-none cursor-pointer focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none bg-white"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" size={20} />
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden group"
            >
              {/* Product Image */}
              <div className="relative overflow-hidden h-48">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3">
                  <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                    {product.category}
                  </span>
                </div>
              </div>

              {/* Product Details */}
              <div className="p-5">
                {/* Title */}
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {product.title}
                </h3>

                {/* Description with Ellipsis */}
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                  {product.description}
                </p>

                {/* Price and Button */}
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-blue-600">
                    {product.price}
                  </span>
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium">
                    Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Results Count */}
        <div className="mt-8 text-center text-gray-600">
          Showing {products.length} products
        </div>
      </div>
    </div>
  );
}