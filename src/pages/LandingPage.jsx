import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Heart, Shield, Calendar, ShoppingBag, BookOpen, Star, ArrowRight, CheckCircle, Users, Award, Globe } from 'lucide-react';
import Footer from './footer';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';

const LandingPage = () => {
  const features = [
    {
      icon: <Heart className="h-8 w-8 text-teal-500" />,
      title: "Pet Health Management",
      description: "Track vaccinations, health records, and medical history for all your pets in one place.",
      benefits: ["Digital health records", "Vaccination reminders", "Medication tracking"]
    },
    {
      icon: <Calendar className="h-8 w-8 text-green-500" />,
      title: "Easy Appointment Booking",
      description: "Schedule veterinary appointments with just a few clicks and get reminders.",
      benefits: ["24/7 booking", "Smart reminders", "Vet availability"]
    },
    {
      icon: <ShoppingBag className="h-8 w-8 text-orange-500" />,
      title: "Pet Products Store",
      description: "Browse and purchase high-quality pet food, toys, and care products.",
      benefits: ["Curated products", "Fast delivery", "Expert reviews"]
    },
    {
      icon: <BookOpen className="h-8 w-8 text-blue-500" />,
      title: "Care & Knowledge Hub",
      description: "Access expert articles, tips, and resources for better pet care.",
      benefits: ["Expert advice", "Video tutorials", "Community support"]
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Pet Owner",
      content: "FurShield has made managing my dog's health so much easier. The vaccination reminders are a lifesaver!",
      avatar: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop&crop=face",
      rating: 5,
      verified: true
    },
    {
      name: "Dr. Michael Chen",
      role: "Veterinarian",
      content: "This platform streamlined my practice. Patient records are organized and accessible whenever I need them.",
      avatar: "https://images.pexels.com/photos/5407206/pexels-photo-5407206.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop&crop=face",
      rating: 5,
      verified: true
    },
    {
      name: "Happy Tails Shelter",
      role: "Animal Shelter",
      content: "FurShield helped us find homes for 50+ animals this year. The adoption features are fantastic!",
      avatar: "https://images.pexels.com/photos/1851164/pexels-photo-1851164.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop&crop=face",
      rating: 5,
      verified: true
    }
  ];

  const stats = [
    { icon: <Users className="h-8 w-8 text-teal-500" />, value: '50,000+', label: 'Happy Pet Families' },
    { icon: <Award className="h-8 w-8 text-blue-500" />, value: '1,200+', label: 'Partner Veterinarians' },
    { icon: <CheckCircle className="h-8 w-8 text-green-500" />, value: '95%', label: 'Customer Satisfaction' },
    { icon: <Globe className="h-8 w-8 text-orange-500" />, value: '25+', label: 'Cities Served' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-teal-50 via-blue-50 to-green-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center lg:text-left"
            >
              {/* <div className="flex items-center justify-center lg:justify-start mb-6">
                <div className="bg-gradient-to-r from-teal-500 to-green-500 p-3 rounded-full">
                  <Heart className="h-8 w-8 text-white" />
                </div>
                <span className="ml-3 text-2xl font-bold bg-gradient-to-r from-teal-600 to-green-600 bg-clip-text text-transparent">
                  Pads Care
                </span>
              </div> */}
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                Every Paw/Wing Deserves a{' '}
                <span className="bg-gradient-to-r from-teal-600 to-green-600 bg-clip-text text-transparent">
                  Shield of Love
                </span>
              </h1>
              
              <p className="text-xl text-gray-600 mb-8 max-w-2xl">
                Comprehensive pet care platform connecting pet owners, veterinarians, and shelters. 
                Manage health records, book appointments, and give your pets the care they deserve.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button
                  as={Link}
                  to="/register"
                  size="xl"
                  className="flex items-center justify-center"
                >
                  Get Started Free
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button
                  as={Link}
                  to="/login"
                  variant="outline"
                  size="xl"
                >
                  Sign In
                </Button>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.pexels.com/photos/1643456/pexels-photo-1643456.jpeg"
                  alt="Happy pets"
                  className="w-full h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
              
              {/* Floating cards */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-6 -right-6 bg-white rounded-xl shadow-lg p-4"
              >
                <div className="flex items-center space-x-3">
                  <Shield className="h-8 w-8 text-green-500" />
                  <div>
                    <p className="font-semibold text-gray-900">99.9% Uptime</p>
                    <p className="text-sm text-gray-600">Always available</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Everything Your Pet Needs
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From health management to finding the perfect products, FurShield is your one-stop platform for all pet care needs.
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card hover className="h-full">
                  <div className="bg-white rounded-full w-16 h-16 flex items-center justify-center shadow-md mb-6">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-4">{feature.description}</p>
                  <div className="space-y-2">
                    {feature.benefits.map((benefit, benefitIndex) => (
                      <div key={benefitIndex} className="flex items-center text-sm text-gray-600">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                        {benefit}
                      </div>
                    ))}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-gray-50 rounded-full shadow-sm">
                    {stat.icon}
                  </div>
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-r from-teal-50 to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Loved by Pet Parents Everywhere
            </h2>
            <p className="text-xl text-gray-600">
              See what our community has to say about FurShield
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    {testimonial.verified && (
                      <Badge variant="success" size="sm">
                        Verified
                      </Badge>
                    )}
                  </div>
                  <p className="text-gray-700 mb-6 italic">"{testimonial.content}"</p>
                  <div className="flex items-center">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover mr-4"
                    />
                    <div>
                      <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                      <p className="text-sm text-gray-600">{testimonial.role}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <Footer/>
    </div>
  );
};

export default LandingPage;