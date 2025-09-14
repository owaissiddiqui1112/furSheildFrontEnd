import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Plus, MessageCircle, Camera, MapPin, Calendar, Users, Star, Phone, Mail } from 'lucide-react';
import { useUser } from '../../context/UserContext';
import Footer from '../footer';

const ShelterDashboard = () => {
  const { user } = useUser();
  const [adoptionListings] = useState([
    {
      id: 1,
      name: 'Bella',
      type: 'Dog',
      breed: 'Labrador Mix',
      age: 2,
      gender: 'Female',
      health: 'Excellent',
      image: 'https://images.pexels.com/photos/1805164/pexels-photo-1805164.jpeg?auto=compress&cs=tinysrgb&w=300',
      personality: ['Friendly', 'Energetic', 'Good with kids'],
      adoptionFee: '$150',
      status: 'Available'
    },
    {
      id: 2,
      name: 'Shadow',
      type: 'Cat',
      breed: 'Domestic Shorthair',
      age: 3,
      gender: 'Male',
      health: 'Good',
      image: 'https://images.pexels.com/photos/1276553/pexels-photo-1276553.jpeg?auto=compress&cs=tinysrgb&w=300',
      personality: ['Calm', 'Independent', 'Loves to cuddle'],
      adoptionFee: '$75',
      status: 'Available'
    },
    {
      id: 3,
      name: 'Ruby',
      type: 'Dog',
      breed: 'German Shepherd',
      age: 4,
      gender: 'Female',
      health: 'Excellent',
      image: 'https://images.pexels.com/photos/551628/pexels-photo-551628.jpeg?auto=compress&cs=tinysrgb&w=300',
      personality: ['Loyal', 'Protective', 'Well-trained'],
      adoptionFee: '$200',
      status: 'Pending'
    },
    {
      id: 4,
      name: 'Milo',
      type: 'Cat',
      breed: 'Tabby',
      age: 1,
      gender: 'Male',
      health: 'Excellent',
      image: 'https://images.pexels.com/photos/1741205/pexels-photo-1741205.jpeg?auto=compress&cs=tinysrgb&w=300',
      personality: ['Playful', 'Curious', 'Social'],
      adoptionFee: '$100',
      status: 'Available'
    }
  ]);

  const [inquiries] = useState([
    {
      id: 1,
      petName: 'Bella',
      inquirerName: 'Sarah Johnson',
      email: 'sarah@example.com',
      phone: '(555) 123-4567',
      date: '2024-12-10',
      status: 'New',
      message: 'I am interested in adopting Bella. Can we schedule a meet and greet?'
    },
    {
      id: 2,
      petName: 'Ruby',
      inquirerName: 'Michael Chen',
      email: 'michael@example.com',
      phone: '(555) 987-6543',
      date: '2024-12-09',
      status: 'In Progress',
      message: 'I have experience with German Shepherds and would love to adopt Ruby.'
    },
    {
      id: 3,
      petName: 'Milo',
      inquirerName: 'Emma Davis',
      email: 'emma@example.com',
      phone: '(555) 456-7890',
      date: '2024-12-08',
      status: 'Scheduled',
      message: 'Can I visit Milo this weekend?'
    }
  ]);

  const [careLogs] = useState([
    {
      id: 1,
      petName: 'Bella',
      activity: 'Health Check',
      description: 'Routine health examination - all clear',
      date: '2024-12-10',
      caregiver: 'Dr. Smith'
    },
    {
      id: 2,
      petName: 'Shadow',
      activity: 'Vaccination',
      description: 'Annual vaccinations administered',
      date: '2024-12-09',
      caregiver: 'Nurse Johnson'
    },
    {
      id: 3,
      petName: 'Ruby',
      activity: 'Grooming',
      description: 'Full grooming and nail trim',
      date: '2024-12-08',
      caregiver: 'Volunteer Team'
    }
  ]);

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'available':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'adopted':
        return 'bg-blue-100 text-blue-800';
      case 'new':
        return 'bg-purple-100 text-purple-800';
      case 'in progress':
        return 'bg-orange-100 text-orange-800';
      case 'scheduled':
        return 'bg-teal-100 text-teal-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Welcome to {user?.name || 'Happy Paws'} Shelter</h1>
          <p className="text-gray-600 mt-2">Helping animals find their forever homes, one adoption at a time.</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
          >
            <div className="flex items-center">
              <div className="p-3 bg-teal-100 rounded-full">
                <Heart className="h-6 w-6 text-teal-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">Animals Available</p>
                <p className="text-2xl font-bold text-gray-900">{adoptionListings.filter(pet => pet.status === 'Available').length}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
          >
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 rounded-full">
                <MessageCircle className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">Adoption Inquiries</p>
                <p className="text-2xl font-bold text-gray-900">{inquiries.length}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
          >
            <div className="flex items-center">
              <div className="p-3 bg-green-100 rounded-full">
                <Users className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">Adoptions This Month</p>
                <p className="text-2xl font-bold text-gray-900">12</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
          >
            <div className="flex items-center">
              <div className="p-3 bg-orange-100 rounded-full">
                <Star className="h-6 w-6 text-orange-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">Volunteer Rating</p>
                <p className="text-2xl font-bold text-gray-900">4.8</p>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Adoption Listings */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-xl shadow-sm border border-gray-100"
            >
              <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">Adoption Listings</h2>
                <button className="flex items-center space-x-2 px-4 py-2 bg-teal-500 text-white rounded-lg hover:bg-teal-600 transition-colors">
                  <Plus className="h-4 w-4" />
                  <span>Add Pet</span>
                </button>
              </div>
              
              <div className="p-6">
                <div className="grid md:grid-cols-2 gap-6">
                  {adoptionListings.map((pet) => (
                    <div key={pet.id} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                      <div className="relative">
                        <img
                          src={pet.image}
                          alt={pet.name}
                          className="w-full h-48 object-cover"
                        />
                        <div className="absolute top-3 right-3">
                          <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(pet.status)}`}>
                            {pet.status}
                          </span>
                        </div>
                      </div>
                      
                      <div className="p-4">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-lg font-semibold text-gray-900">{pet.name}</h3>
                          <span className="text-lg font-bold text-teal-600">{pet.adoptionFee}</span>
                        </div>
                        
                        <p className="text-gray-600 text-sm mb-3">
                          {pet.breed} • {pet.age} {pet.age === 1 ? 'year' : 'years'} • {pet.gender}
                        </p>
                        
                        <div className="flex flex-wrap gap-1 mb-3">
                          {pet.personality.map((trait, index) => (
                            <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                              {trait}
                            </span>
                          ))}
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-1">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            <span className="text-xs text-gray-600">{pet.health}</span>
                          </div>
                          <div className="flex space-x-2">
                            <button className="p-2 text-gray-400 hover:text-teal-600 rounded-lg hover:bg-gray-100 transition-colors">
                              <Camera className="h-4 w-4" />
                            </button>
                            <button className="px-3 py-1 bg-teal-500 text-white text-sm rounded-lg hover:bg-teal-600 transition-colors">
                              Edit
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Care Logs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-xl shadow-sm border border-gray-100"
            >
              <div className="p-6 border-b border-gray-100">
                <h2 className="text-xl font-semibold text-gray-900">Recent Care Activities</h2>
              </div>
              
              <div className="p-6">
                <div className="space-y-4">
                  {careLogs.map((log) => (
                    <div key={log.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-teal-100 rounded-full flex items-center justify-center">
                            <Heart className="h-5 w-5 text-teal-600" />
                          </div>
                          <div>
                            <h3 className="font-medium text-gray-900">{log.petName}</h3>
                            <p className="text-sm text-teal-600">{log.activity}</p>
                          </div>
                        </div>
                        <span className="text-sm text-gray-500">{log.date}</span>
                      </div>
                      <p className="text-gray-600 text-sm mb-2">{log.description}</p>
                      <p className="text-xs text-gray-500">Caregiver: {log.caregiver}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Adoption Inquiries */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-xl shadow-sm border border-gray-100"
            >
              <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">Adoption Inquiries</h2>
                <button className="text-teal-600 text-sm hover:text-teal-700 transition-colors">
                  View All
                </button>
              </div>
              
              <div className="p-6">
                <div className="space-y-4">
                  {inquiries.slice(0, 3).map((inquiry) => (
                    <div key={inquiry.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="font-medium text-gray-900">{inquiry.inquirerName}</h3>
                          <p className="text-sm text-gray-600">Interested in {inquiry.petName}</p>
                        </div>
                        <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(inquiry.status)}`}>
                          {inquiry.status}
                        </span>
                      </div>
                      
                      <p className="text-sm text-gray-600 mb-3">{inquiry.message}</p>
                      
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>{inquiry.date}</span>
                        <div className="flex space-x-2">
                          <button className="p-1 text-gray-400 hover:text-teal-600 rounded transition-colors">
                            <Phone className="h-3 w-3" />
                          </button>
                          <button className="p-1 text-gray-400 hover:text-teal-600 rounded transition-colors">
                            <Mail className="h-3 w-3" />
                          </button>
                          <button className="p-1 text-gray-400 hover:text-teal-600 rounded transition-colors">
                            <MessageCircle className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-xl shadow-sm border border-gray-100"
            >
              <div className="p-6 border-b border-gray-100">
                <h2 className="text-xl font-semibold text-gray-900">Quick Actions</h2>
              </div>
              
              <div className="p-6 space-y-4">
                <button className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-teal-100 rounded-full">
                      <Plus className="h-4 w-4 text-teal-600" />
                    </div>
                    <span className="font-medium text-gray-900">Add New Pet</span>
                  </div>
                </button>
                
                <button className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-blue-100 rounded-full">
                      <Calendar className="h-4 w-4 text-blue-600" />
                    </div>
                    <span className="font-medium text-gray-900">Schedule Visit</span>
                  </div>
                </button>
                
                <button className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-green-100 rounded-full">
                      <Heart className="h-4 w-4 text-green-600" />
                    </div>
                    <span className="font-medium text-gray-900">Log Care Activity</span>
                  </div>
                </button>
                
                <button className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-orange-100 rounded-full">
                      <Users className="h-4 w-4 text-orange-600" />
                    </div>
                    <span className="font-medium text-gray-900">Manage Volunteers</span>
                  </div>
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
      <Footer/>
    </div>
    
  );
};

export default ShelterDashboard;