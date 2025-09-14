import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, MessageSquare, ThumbsUp, Send, Filter, Search } from 'lucide-react';
import Footer from './footer';


const FeedbackPage = () => {
  const [activeTab, setActiveTab] = useState('leave-review');
  const [selectedRating, setSelectedRating] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const feedbackCategories = [
    { id: 'all', name: 'All Reviews' },
    { id: 'veterinarian', name: 'Veterinarians' },
    { id: 'shelter', name: 'Shelters' },
    { id: 'product', name: 'Products' },
    { id: 'service', name: 'Services' }
  ];

  const existingReviews = [
    {
      id: 1,
      category: 'veterinarian',
      title: 'Dr. Sarah Johnson - Pet Care Clinic',
      author: 'Jennifer Martinez',
      rating: 5,
      date: '2024-12-08',
      content: 'Dr. Johnson was incredible with my anxious cat. She took the time to calm her down and explained everything thoroughly. The clinic is clean and the staff is very professional.',
      helpful: 23,
      image: 'https://images.pexels.com/photos/5407206/pexels-photo-5407206.jpeg?auto=compress&cs=tinysrgb&w=100'
    },
    {
      id: 2,
      category: 'product',
      title: 'Premium Dog Food - Chicken & Rice',
      author: 'Mike Thompson',
      rating: 4,
      date: '2024-12-07',
      content: 'My golden retriever loves this food and his coat has never looked better. The only downside is the price, but the quality is definitely worth it.',
      helpful: 18,
      image: 'https://images.pexels.com/photos/1390358/pexels-photo-1390358.jpeg?auto=compress&cs=tinysrgb&w=100'
    },
    {
      id: 3,
      category: 'shelter',
      title: 'Happy Paws Animal Shelter',
      author: 'Sarah Kim',
      rating: 5,
      date: '2024-12-05',
      content: 'Adopted our rescue dog Luna from here. The staff was amazing, very knowledgeable about the animals, and provided great support during the transition.',
      helpful: 31,
      image: 'https://images.pexels.com/photos/1851164/pexels-photo-1851164.jpeg?auto=compress&cs=tinysrgb&w=100'
    },
    {
      id: 4,
      category: 'veterinarian',
      title: 'Dr. Michael Chen - Exotic Pet Center',
      author: 'Alex Rivera',
      rating: 5,
      date: '2024-12-03',
      content: 'Dr. Chen is the only vet in the area who really understands birds. He saved my parrot and I am forever grateful. Highly recommend for exotic pet owners.',
      helpful: 27,
      image: 'https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=100'
    },
    {
      id: 5,
      category: 'product',
      title: 'Interactive Cat Feeder Puzzle',
      author: 'Emily Watson',
      rating: 4,
      date: '2024-12-01',
      content: 'Great mental stimulation for my cat, but it took her a while to figure it out. Now she loves mealtime! Build quality is excellent.',
      helpful: 15,
      image: 'https://images.pexels.com/photos/1404819/pexels-photo-1404819.jpeg?auto=compress&cs=tinysrgb&w=100'
    }
  ];

  const filteredReviews = selectedCategory === 'all' 
    ? existingReviews 
    : existingReviews.filter(review => review.category === selectedCategory);

  const renderStars = (rating, interactive = false, onRate) => {
    return (
      <div className="flex space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type={interactive ? "button" : undefined}
            onClick={interactive && onRate ? () => onRate(star) : undefined}
            className={interactive ? "cursor-pointer" : ""}
          >
            <Star
              className={`h-5 w-5 ${
                star <= rating
                  ? 'text-yellow-400 fill-current'
                  : 'text-gray-300'
              } ${interactive ? 'hover:text-yellow-400' : ''}`}
            />
          </button>
        ))}
      </div>
    );
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();
    alert('Thank you for your feedback! Your review has been submitted.');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Feedback & Reviews</h1>
          <p className="text-gray-600">Share your experience and help other pet parents make informed decisions</p>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              <button
                onClick={() => setActiveTab('leave-review')}
                className={`py-4 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === 'leave-review'
                    ? 'border-teal-500 text-teal-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Leave a Review
              </button>
              <button
                onClick={() => setActiveTab('browse-reviews')}
                className={`py-4 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === 'browse-reviews'
                    ? 'border-teal-500 text-teal-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Browse Reviews
              </button>
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'leave-review' ? (
              /* Leave Review Form */
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-2xl mx-auto"
              >
                <form onSubmit={handleSubmitReview} className="space-y-6">
                  {/* Review Category */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      What would you like to review?
                    </label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500">
                      <option value="">Select category...</option>
                      <option value="veterinarian">Veterinarian</option>
                      <option value="shelter">Animal Shelter</option>
                      <option value="product">Product</option>
                      <option value="service">Service</option>
                    </select>
                  </div>

                  {/* Specific Item */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Specific item/service/professional
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., Dr. Sarah Johnson, Premium Dog Food, Happy Paws Shelter"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>

                  {/* Rating */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Overall Rating
                    </label>
                    <div className="flex items-center space-x-4">
                      {renderStars(selectedRating, true, setSelectedRating)}
                      <span className="text-gray-600">
                        {selectedRating > 0 ? `${selectedRating}/5 stars` : 'Click to rate'}
                      </span>
                    </div>
                  </div>

                  {/* Review Title */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Review Title
                    </label>
                    <input
                      type="text"
                      placeholder="Summarize your experience in one line"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>

                  {/* Detailed Review */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Detailed Review
                    </label>
                    <textarea
                      rows={5}
                      placeholder="Share your detailed experience. What went well? What could be improved?"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                    ></textarea>
                  </div>

                  {/* Recommend */}
                  <div>
                    <div className="flex items-center">
                      <input
                        id="recommend"
                        type="checkbox"
                        className="h-4 w-4 text-teal-600 focus:ring-teal-500 border-gray-300 rounded"
                      />
                      <label htmlFor="recommend" className="ml-2 block text-sm text-gray-900">
                        I would recommend this to other pet owners
                      </label>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-teal-500 to-green-500 text-white rounded-lg font-medium hover:from-teal-600 hover:to-green-600 transition-all duration-200"
                    >
                      <Send className="h-4 w-4" />
                      <span>Submit Review</span>
                    </button>
                  </div>
                </form>
              </motion.div>
            ) : (
              /* Browse Reviews */
              <div>
                {/* Search and Filter */}
                <div className="flex flex-col md:flex-row gap-4 mb-6">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search reviews..."
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                  <div className="flex gap-2">
                    {feedbackCategories.map((category) => (
                      <button
                        key={category.id}
                        onClick={() => setSelectedCategory(category.id)}
                        className={`px-4 py-2 rounded-lg transition-colors ${
                          selectedCategory === category.id
                            ? 'bg-teal-100 text-teal-800 border border-teal-200'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {category.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Reviews List */}
                <div className="space-y-6">
                  {filteredReviews.map((review, index) => (
                    <motion.div
                      key={review.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-start space-x-4">
                        <img
                          src={review.image}
                          alt={review.title}
                          className="w-16 h-16 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h3 className="font-semibold text-gray-900">{review.title}</h3>
                              <p className="text-sm text-gray-600">by {review.author}</p>
                            </div>
                            <div className="text-right">
                              {renderStars(review.rating)}
                              <p className="text-sm text-gray-500 mt-1">{review.date}</p>
                            </div>
                          </div>
                          
                          <p className="text-gray-700 mb-4">{review.content}</p>
                          
                          <div className="flex items-center justify-between">
                            <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
                              review.category === 'veterinarian' ? 'bg-blue-100 text-blue-800' :
                              review.category === 'shelter' ? 'bg-green-100 text-green-800' :
                              review.category === 'product' ? 'bg-purple-100 text-purple-800' :
                              'bg-gray-100 text-gray-800'
                            }`}>
                              {review.category.charAt(0).toUpperCase() + review.category.slice(1)}
                            </span>
                            
                            <button className="flex items-center space-x-1 text-gray-500 hover:text-teal-600 transition-colors">
                              <ThumbsUp className="h-4 w-4" />
                              <span className="text-sm">Helpful ({review.helpful})</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer/>
    </div>
  );
};

export default FeedbackPage;