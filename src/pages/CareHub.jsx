import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Play, MessageCircle, Search, Filter, Clock, User, Heart, Eye } from 'lucide-react';
import Footer from './footer';

const CareHub = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedType, setSelectedType] = useState('all');

  const categories = [
    { id: 'all', name: 'All Topics' },
    { id: 'health', name: 'Health & Wellness' },
    { id: 'nutrition', name: 'Nutrition & Diet' },
    { id: 'behavior', name: 'Behavior & Training' },
    { id: 'grooming', name: 'Grooming & Hygiene' },
    { id: 'emergency', name: 'Emergency Care' }
  ];

  const contentTypes = [
    { id: 'all', name: 'All Content', icon: <BookOpen className="h-4 w-4" /> },
    { id: 'articles', name: 'Articles', icon: <BookOpen className="h-4 w-4" /> },
    { id: 'videos', name: 'Videos', icon: <Play className="h-4 w-4" /> },
    { id: 'faqs', name: 'FAQs', icon: <MessageCircle className="h-4 w-4" /> }
  ];

  const content = [
    {
      id: 1,
      type: 'article',
      category: 'health',
      title: 'Essential Vaccinations for Your New Puppy',
      description: 'A comprehensive guide to puppy vaccination schedules and what to expect during your first vet visits.',
      author: 'Dr. Sarah Johnson',
      readTime: '8 min read',
      image: 'https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg?auto=compress&cs=tinysrgb&w=400',
      views: 1247,
      likes: 89,
      featured: true
    },
    {
      id: 2,
      type: 'video',
      category: 'behavior',
      title: 'How to Stop Your Dog from Excessive Barking',
      description: 'Professional dog trainer demonstrates effective techniques to manage and reduce excessive barking behavior.',
      author: 'Mark Thompson',
      duration: '12:34',
      image: 'https://images.pexels.com/photos/1851164/pexels-photo-1851164.jpeg?auto=compress&cs=tinysrgb&w=400',
      views: 3456,
      likes: 234,
      featured: false
    },
    {
      id: 3,
      type: 'article',
      category: 'nutrition',
      title: 'Raw Food Diet: Benefits and Risks for Cats',
      description: 'Expert analysis of raw food diets for cats, including nutritional benefits, potential risks, and safe preparation methods.',
      author: 'Dr. Emily Chen',
      readTime: '12 min read',
      image: 'https://images.pexels.com/photos/1170986/pexels-photo-1170986.jpeg?auto=compress&cs=tinysrgb&w=400',
      views: 892,
      likes: 156,
      featured: true
    },
    {
      id: 4,
      type: 'faq',
      category: 'emergency',
      title: 'What to Do If Your Pet Ingests Toxic Food',
      description: 'Emergency steps to take when your pet accidentally eats chocolate, onions, or other toxic foods.',
      author: 'Pet Emergency Team',
      readTime: '5 min read',
      image: '',
      views: 2134,
      likes: 312,
      featured: false
    },
    {
      id: 5,
      type: 'video',
      category: 'grooming',
      title: 'Professional Dog Grooming at Home',
      description: 'Step-by-step tutorial showing how to groom your dog professionally at home, including nail trimming and brushing techniques.',
      author: 'Lisa Martinez',
      duration: '18:45',
      image: 'https://images.pexels.com/photos/6568946/pexels-photo-6568946.jpeg?auto=compress&cs=tinysrgb&w=400',
      views: 1876,
      likes: 198,
      featured: false
    },
    {
      id: 6,
      type: 'article',
      category: 'health',
      title: 'Senior Pet Care: Aging Gracefully',
      description: 'Comprehensive guide to caring for senior pets, including diet changes, exercise modifications, and health monitoring.',
      author: 'Dr. Michael Brown',
      readTime: '15 min read',
      image: 'https://images.pexels.com/photos/1805164/pexels-photo-1805164.jpeg?auto=compress&cs=tinysrgb&w=400',
      views: 756,
      likes: 87,
      featured: true
    }
  ];

  const faqs = [
    {
      id: 1,
      question: 'How often should I bathe my dog?',
      answer: 'Most dogs should be bathed every 4-6 weeks, but this varies based on breed, lifestyle, and skin conditions. Dogs with oily coats may need weekly baths, while others can go 2-3 months between baths.',
      category: 'grooming'
    },
    {
      id: 2,
      question: 'What foods are toxic to cats?',
      answer: 'Common toxic foods include chocolate, onions, garlic, grapes, raisins, avocado, caffeine, and alcohol. Even small amounts can be dangerous, so contact your vet immediately if ingestion occurs.',
      category: 'health'
    },
    {
      id: 3,
      question: 'When should I spay/neuter my pet?',
      answer: 'The optimal age varies by species and breed. Generally, cats can be spayed/neutered at 4-6 months, while dogs may benefit from waiting until 6-12 months. Consult your veterinarian for personalized advice.',
      category: 'health'
    }
  ];

  const filteredContent = content.filter(item => {
    const categoryMatch = selectedCategory === 'all' || item.category === selectedCategory;
    const typeMatch = selectedType === 'all' || item.type === selectedType;
    return categoryMatch && typeMatch;
  });

  const getTypeIcon = (type) => {
    switch (type) {
      case 'video':
        return <Play className="h-5 w-5 text-red-600" />;
      case 'faq':
        return <MessageCircle className="h-5 w-5 text-blue-600" />;
      default:
        return <BookOpen className="h-5 w-5 text-green-600" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Care & Knowledge Hub</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Expert advice, tips, and resources to help you provide the best care for your beloved pets
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search articles, videos, and FAQs..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>
            <button className="flex items-center space-x-2 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              <Filter className="h-4 w-4" />
              <span>Advanced Filters</span>
            </button>
          </div>

          {/* Content Type Filters */}
          <div className="flex flex-wrap gap-2 mb-4">
            {contentTypes.map((type) => (
              <button
                key={type.id}
                onClick={() => setSelectedType(type.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  selectedType === type.id
                    ? 'bg-teal-100 text-teal-800 border border-teal-200'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {type.icon}
                <span>{type.name}</span>
              </button>
            ))}
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-blue-100 text-blue-800 border border-blue-200'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Content */}
        {selectedCategory === 'all' && selectedType === 'all' && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Featured Content</h2>
            <div className="grid lg:grid-cols-2 gap-8">
              {content.filter(item => item.featured).slice(0, 2).map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow"
                >
                  <div className="relative">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <div className="flex items-center space-x-2 bg-white rounded-full px-3 py-1">
                        {getTypeIcon(item.type)}
                        <span className="text-sm font-medium capitalize">{item.type}</span>
                      </div>
                    </div>
                    <div className="absolute top-4 right-4 bg-yellow-400 text-yellow-900 px-2 py-1 rounded-full text-xs font-bold">
                      FEATURED
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                    <p className="text-gray-600 mb-4">{item.description}</p>
                    
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <div className="flex items-center space-x-4">
                        <span className="flex items-center">
                          <User className="h-4 w-4 mr-1" />
                          {item.author}
                        </span>
                        <span className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {item.readTime || item.duration}
                        </span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <span className="flex items-center">
                          <Eye className="h-4 w-4 mr-1" />
                          {item.views}
                        </span>
                        <span className="flex items-center">
                          <Heart className="h-4 w-4 mr-1" />
                          {item.likes}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                {selectedType === 'all' ? 'All Content' : contentTypes.find(t => t.id === selectedType)?.name}
              </h2>
              <span className="text-gray-600">{filteredContent.length} items</span>
            </div>

            <div className="space-y-6">
              {filteredContent.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow"
                >
                  <div className="md:flex">
                    <div className="md:w-1/3">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-48 md:h-full object-cover"
                      />
                    </div>
                    <div className="md:w-2/3 p-6">
                      <div className="flex items-center space-x-2 mb-3">
                        {getTypeIcon(item.type)}
                        <span className="text-sm font-medium text-gray-600 capitalize">
                          {item.type}
                        </span>
                        <span className="text-gray-400">•</span>
                        <span className="text-sm text-gray-600 capitalize">
                          {item.category.replace('-', ' ')}
                        </span>
                      </div>
                      
                      <h3 className="text-xl font-bold text-gray-900 mb-3 hover:text-teal-600 cursor-pointer transition-colors">
                        {item.title}
                      </h3>
                      
                      <p className="text-gray-600 mb-4">{item.description}</p>
                      
                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <div className="flex items-center space-x-4">
                          <span className="flex items-center">
                            <User className="h-4 w-4 mr-1" />
                            {item.author}
                          </span>
                          <span className="flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            {item.readTime || item.duration}
                          </span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <span className="flex items-center">
                            <Eye className="h-4 w-4 mr-1" />
                            {item.views}
                          </span>
                          <span className="flex items-center">
                            <Heart className="h-4 w-4 mr-1" />
                            {item.likes}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-8">
            {/* Popular FAQs */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Popular FAQs</h3>
              <div className="space-y-4">
                {faqs.map((faq) => (
                  <div key={faq.id} className="border-b border-gray-100 pb-4 last:border-b-0 last:pb-0">
                    <h4 className="font-medium text-gray-900 mb-2 cursor-pointer hover:text-teal-600 transition-colors">
                      {faq.question}
                    </h4>
                    <p className="text-sm text-gray-600">{faq.answer}</p>
                  </div>
                ))}
              </div>
              <button className="w-full mt-4 text-center text-teal-600 hover:text-teal-700 font-medium transition-colors">
                View All FAQs
              </button>
            </div>

            {/* Quick Tips */}
            <div className="bg-gradient-to-br from-teal-50 to-green-50 rounded-xl p-6 border border-teal-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Tip</h3>
              <div className="flex items-start space-x-3">
                <div className="p-2 bg-teal-100 rounded-full">
                  <Heart className="h-5 w-5 text-teal-600" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Daily Exercise</h4>
                  <p className="text-sm text-gray-700">
                    Regular exercise is crucial for your pet's physical and mental health. Dogs need 30 minutes to 2 hours daily, while cats benefit from 10-15 minutes of active play.
                  </p>
                </div>
              </div>
            </div>

            {/* Expert Contributors */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Expert Contributors</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <img
                    src="https://images.pexels.com/photos/5407206/pexels-photo-5407206.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop&crop=face"
                    alt="Dr. Sarah Johnson"
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-medium text-gray-900">Dr. Sarah Johnson</h4>
                    <p className="text-sm text-gray-600">Veterinarian • 15+ years</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <img
                    src="https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop&crop=face"
                    alt="Mark Thompson"
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-medium text-gray-900">Mark Thompson</h4>
                    <p className="text-sm text-gray-600">Dog Trainer • 10+ years</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
     <Footer/>
    </div>
  );
};

export default CareHub;