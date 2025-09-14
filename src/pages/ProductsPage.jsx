import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, ShoppingCart, Star, Plus, Minus } from 'lucide-react';
import Footer from './footer';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Input from '../components/ui/Input';

const ProductsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('name');
  const [cart, setCart] = useState({});

  const categories = [
    { id: 'all', name: 'All Products', count: 24 },
    { id: 'food', name: 'Food & Treats', count: 8 },
    { id: 'toys', name: 'Toys & Play', count: 6 },
    { id: 'grooming', name: 'Grooming', count: 4 },
    { id: 'health', name: 'Health & Care', count: 6 }
  ];

  const products = [
    {
      id: 1,
      name: 'Premium cat Food - Chicken & Rice',
      category: 'food',
      price: 45.99,
      originalPrice: 55.99,
      rating: 4.8,
      reviews: 124,
      image: 'https://images.pexels.com/photos/1084425/pexels-photo-1084425.jpeg',
      inStock: true,
      badge: 'Best Seller'
    },
    {
      id: 2,
      name: 'Interactive Cat Feeder Puzzle',
      category: 'toys',
      price: 29.99,
      rating: 4.6,
      reviews: 89,
      image: 'https://images.pexels.com/photos/1404819/pexels-photo-1404819.jpeg?auto=compress&cs=tinysrgb&w=400',
      inStock: true,
      badge: 'New'
    },
    {
      id: 3,
      name: 'Professional Grooming Kit',
      category: 'grooming',
      price: 79.99,
      rating: 4.9,
      reviews: 156,
      image: 'https://images.pexels.com/photos/220938/pexels-photo-220938.jpeg',
      inStock: true
    },
    {
      id: 4,
      name: 'Organic Dog Treats - Peanut Butter',
      category: 'food',
      price: 18.99,
      originalPrice: 22.99,
      rating: 4.7,
      reviews: 203,
      image: 'https://images.pexels.com/photos/1805164/pexels-photo-1805164.jpeg',
      inStock: true,
      badge: 'Sale'
    },
    {
      id: 5,
      name: 'Cat Scratching Tower with Toys',
      category: 'toys',
      price: 159.99,
      rating: 4.5,
      reviews: 67,
      image: 'https://images.pexels.com/photos/1741205/pexels-photo-1741205.jpeg',
      inStock: true
    },
    {
      id: 6,
      name: 'Vitamin & Mineral Supplements',
      category: 'health',
      price: 34.99,
      rating: 4.8,
      reviews: 91,
      image: 'https://images.pexels.com/photos/1390361/pexels-photo-1390361.jpeg',
      inStock: true
    },
    {
      id: 7,
      name: 'Luxury Pet Bed - Memory Foam',
      category: 'comfort',
      price: 129.99,
      originalPrice: 149.99,
      rating: 4.9,
      reviews: 78,
      image: 'https://images.pexels.com/photos/2607541/pexels-photo-2607541.jpeg',
      inStock: true,
      badge: 'Premium'
    },
    {
      id: 8,
      name: 'Waterproof Dog Collar with GPS',
      category: 'health',
      price: 89.99,
      rating: 4.6,
      reviews: 134,
      image: 'https://images.pexels.com/photos/247522/pexels-photo-247522.jpeg',
      inStock: true,
      badge: 'Tech'
    }
  ];

  useEffect(() => { 
    fetch("http://localhost:5000/")
  }, [])

  const filteredProducts = products.filter(product =>
    selectedCategory === 'all' || product.category === selectedCategory
  );

  const addToCart = (productId) => {
    setCart(prev => ({
      ...prev,
      [productId]: (prev[productId] || 0) + 1
    }));
  };

  const removeFromCart = (productId) => {
    setCart(prev => ({
      ...prev,
      [productId]: Math.max(0, (prev[productId] || 0) - 1)
    }));
  };

  const getTotalItems = () => {
    return Object.values(cart).reduce((total, quantity) => total + quantity, 0);
  };

  const getBadgeColor = (badge) => {
    switch (badge) {
      case 'Best Seller':
        return 'bg-green-100 text-green-800';
      case 'New':
        return 'bg-blue-100 text-blue-800';
      case 'Sale':
        return 'bg-red-100 text-red-800';
      case 'Premium':
        return 'bg-purple-100 text-purple-800';
      case 'Tech':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Pet Products Store</h1>
          <p className="text-gray-600">Everything your furry friends need for a happy, healthy life</p>
        </div>

        {/* Search and Filters */}
        <Card className="mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            <div className="flex-1">
              <Input
                type="text"
                placeholder="Search for pet products..."
                icon={<Search className="h-5 w-5 text-gray-400" />}
              />
            </div>

            <div className="flex gap-4">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                <option value="name">Sort by Name</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>

              <Button variant="primary">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
            </div>
          </div>
        </Card>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Categories Sidebar */}
          <div className="lg:col-span-1">
            <Card className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Categories</h3>
              <div className="space-y-2">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-left transition-colors ${selectedCategory === category.id
                        ? 'bg-teal-100 text-teal-800 border border-teal-200'
                        : 'hover:bg-gray-100 text-gray-700'
                      }`}
                  >
                    <span>{category.name}</span>
                    <Badge variant="default" size="sm">{category.count}</Badge>
                  </button>
                ))}
              </div>
            </Card>

            {/* Cart Summary */}
            <Card>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Shopping Cart</h3>
                <div className="relative">
                  <ShoppingCart className="h-6 w-6 text-gray-600" />
                  {getTotalItems() > 0 && (
                    <Badge variant="primary" size="sm" className="absolute -top-2 -right-2">
                      {getTotalItems()}
                    </Badge>
                  )}
                </div>
              </div>

              {getTotalItems() === 0 ? (
                <p className="text-gray-500 text-sm">Your cart is empty</p>
              ) : (
                <div>
                  <div className="space-y-2 mb-4">
                    {Object.entries(cart).map(([productId, quantity]) => {
                      if (quantity === 0) return null;
                      const product = products.find(p => p.id === parseInt(productId));
                      if (!product) return null;

                      return (
                        <div key={productId} className="flex items-center justify-between text-sm">
                          <span className="text-gray-700">{product.name.slice(0, 20)}...</span>
                          <Badge variant="default" size="sm">{quantity}</Badge>
                        </div>
                      );
                    })}
                  </div>
                  <Button className="w-full">
                    View Cart ({getTotalItems()})
                  </Button>
                </div>
              )}
            </Card>
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card hover className="overflow-hidden h-full">
                    <div className="relative">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-48 object-cover"
                      />
                      {product.badge && (
                        <div className="absolute top-3 left-3">
                          <Badge variant={product.badge === 'Best Seller' ? 'success' : product.badge === 'New' ? 'info' : product.badge === 'Sale' ? 'danger' : 'default'}>
                            {product.badge}
                          </Badge>
                        </div>
                      )}
                      {!product.inStock && (
                        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                          <Badge variant="danger" size="lg">
                            Out of Stock
                          </Badge>
                        </div>
                      )}
                    </div>

                    <div className="p-5">
                      <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{product.name}</h3>

                      <div className="flex items-center mb-2">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${i < Math.floor(product.rating)
                                  ? 'text-yellow-400 fill-current'
                                  : 'text-gray-300'
                                }`}
                            />
                          ))}
                        </div>
                        <span className="ml-2 text-sm text-gray-600">
                          {product.rating} ({product.reviews})
                        </span>
                      </div>

                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <span className="text-xl font-bold text-gray-900">${product.price}</span>
                          {product.originalPrice && (
                            <span className="ml-2 text-sm text-gray-500 line-through">
                              ${product.originalPrice}
                            </span>
                          )}
                        </div>
                      </div>

                      {product.inStock ? (
                        <div className="flex items-center space-x-2">
                          {cart[product.id] > 0 ? (
                            <div className="flex items-center space-x-2 flex-1">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => removeFromCart(product.id)}
                              >
                                <Minus className="h-4 w-4" />
                              </Button>
                              <span className="font-medium text-gray-900 px-3">
                                {cart[product.id]}
                              </span>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => addToCart(product.id)}
                              >
                                <Plus className="h-4 w-4" />
                              </Button>
                            </div>
                          ) : (
                            <Button
                              onClick={() => addToCart(product.id)}
                              className="flex-1"
                            >
                              <ShoppingCart className="h-4 w-4 mr-2" />
                              Add to Cart
                            </Button>
                          )}
                        </div>
                      ) : (
                        <Button
                          disabled
                          variant="secondary"
                          className="w-full"
                        >
                          Out of Stock
                        </Button>
                      )}
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ProductsPage;