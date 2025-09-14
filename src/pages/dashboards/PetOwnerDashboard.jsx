import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus, Heart, Calendar, ShoppingBag, Bell, Activity, Clock, X
} from 'lucide-react';
import { useUser } from '../../context/UserContext';
import Footer from '../footer';

const PetOwnerDashboard = () => {
  const { user } = useUser();

  const [pets] = useState([
    {
      id: 1,
      name: 'Max',
      type: 'Dog',
      breed: 'Golden Retriever',
      age: 3,
      image:
        'https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg?auto=compress&cs=tinysrgb&w=300',
      lastVet: '2 weeks ago',
      nextVaccination: 'Dec 15, 2024',
    },
    {
      id: 2,
      name: 'Whiskers',
      type: 'Cat',
      breed: 'Persian',
      age: 5,
      image:
        'https://images.pexels.com/photos/1170986/pexels-photo-1170986.jpeg?auto=compress&cs=tinysrgb&w=300',
      lastVet: '1 month ago',
      nextVaccination: 'Jan 20, 2025',
    },
  ]);

  const [upcomingAppointments] = useState([
    {
      id: 1,
      pet: 'Max',
      vet: 'Dr. Sarah Johnson',
      date: 'Dec 15, 2024',
      time: '10:00 AM',
      type: 'Vaccination',
    },
    {
      id: 2,
      pet: 'Whiskers',
      vet: 'Dr. Michael Chen',
      date: 'Dec 20, 2024',
      time: '2:30 PM',
      type: 'Check-up',
    },
  ]);

  const [healthRecords] = useState([
    {
      id: 1,
      pet: 'Max',
      date: '2024-11-01',
      type: 'Vaccination',
      description: 'Annual rabies and DHPP vaccination',
      vet: 'Dr. Sarah Johnson',
    },
    {
      id: 2,
      pet: 'Whiskers',
      date: '2024-10-15',
      type: 'Check-up',
      description: 'Routine health examination',
      vet: 'Dr. Michael Chen',
    },
    {
      id: 3,
      pet: 'Max',
      date: '2024-09-20',
      type: 'Treatment',
      description: 'Flea and tick prevention',
      vet: 'Dr. Sarah Johnson',
    },
  ]);

  const [featuredProducts] = useState([
    {
      id: 1,
      name: 'Premium Dog Food',
      price: '$45.99',
      image:
        'https://images.pexels.com/photos/1390358/pexels-photo-1390358.jpeg?auto=compress&cs=tinysrgb&w=300',
      rating: 4.8,
    },
    {
      id: 2,
      name: 'Interactive Cat Toy',
      price: '$19.99',
      image:
        'https://images.pexels.com/photos/1404819/pexels-photo-1404819.jpeg?auto=compress&cs=tinysrgb&w=300',
      rating: 4.6,
    },
    {
      id: 3,
      name: 'Pet Grooming Kit',
      price: '$32.99',
      image:
        'https://images.pexels.com/photos/6568946/pexels-photo-6568946.jpeg?auto=compress&cs=tinysrgb&w=300',
      rating: 4.7,
    },
  ]);

  // ---- Add Pet Modal State ----
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form, setForm] = useState({
    name: '',
    type: '',
    breed: '',
    age: '',
    image: '',
  });

  const handleAddPet = (e) => {
    e.preventDefault();
    // Backend integration point
    console.log('New Pet Data', form);
    setIsModalOpen(false);
    setForm({ name: '', type: '', breed: '', age: '', image: '' });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {user?.name}!
          </h1>
          <p className="text-gray-600 mt-2">
            Here's what's happening with your furry friends today.
          </p>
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
                <p className="text-sm text-gray-600">Total Pets</p>
                <p className="text-2xl font-bold text-gray-900">{pets.length}</p>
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
                <Calendar className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">Appointments</p>
                <p className="text-2xl font-bold text-gray-900">
                  {upcomingAppointments.length}
                </p>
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
              <div className="p-3 bg-orange-100 rounded-full">
                <Bell className="h-6 w-6 text-orange-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">Reminders</p>
                <p className="text-2xl font-bold text-gray-900">3</p>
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
              <div className="p-3 bg-green-100 rounded-full">
                <Activity className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">Health Score</p>
                <p className="text-2xl font-bold text-gray-900">98%</p>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Pet Profiles */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-xl shadow-sm border border-gray-100"
            >
              <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">My Pets</h2>
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="flex items-center space-x-2 px-4 py-2 bg-teal-500 text-white rounded-lg hover:bg-teal-600 transition-colors"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add Pet</span>
                </button>
              </div>

              <div className="p-6">
                <div className="grid md:grid-cols-2 gap-6">
                  {pets.map((pet) => (
                    <div
                      key={pet.id}
                      className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-center space-x-4">
                        <div className="relative">
                          <img
                            src={pet.image}
                            alt={pet.name}
                            className="w-16 h-16 rounded-full object-cover"
                          />
                          <div className="absolute -bottom-1 -right-1 bg-green-500 w-5 h-5 rounded-full border-2 border-white"></div>
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900">
                            {pet.name}
                          </h3>
                          <p className="text-sm text-gray-600">
                            {pet.breed} • {pet.age} years
                          </p>
                          <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                            <span className="flex items-center">
                              <Clock className="h-3 w-3 mr-1" />
                              Last vet: {pet.lastVet}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="mt-4 p-3 bg-amber-50 rounded-lg border border-amber-200">
                        <p className="text-sm text-amber-800">
                          <Bell className="h-4 w-4 inline mr-1" />
                          Next vaccination: {pet.nextVaccination}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Health Records Timeline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-xl shadow-sm border border-gray-100"
            >
              <div className="p-6 border-b border-gray-100">
                <h2 className="text-xl font-semibold text-gray-900">
                  Recent Health Records
                </h2>
              </div>

              <div className="p-6">
                <div className="space-y-4">
                  {healthRecords.map((record) => (
                    <div key={record.id} className="flex items-start space-x-4">
                      <div className="flex-shrink-0">
                        <div className="w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center">
                          <Activity className="h-4 w-4 text-teal-600" />
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="font-medium text-gray-900">
                            {record.type} - {record.pet}
                          </p>
                          <span className="text-sm text-gray-500">
                            {record.date}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600">
                          {record.description}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          By {record.vet}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Upcoming Appointments */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-xl shadow-sm border border-gray-100"
            >
              <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">
                  Upcoming Appointments
                </h2>
                <button className="text-teal-600 text-sm hover:text-teal-700 transition-colors">
                  View All
                </button>
              </div>

              <div className="p-6">
                <div className="space-y-4">
                  {upcomingAppointments.map((appointment) => (
                    <div
                      key={appointment.id}
                      className="border border-gray-200 rounded-lg p-4"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-medium text-gray-900">
                          {appointment.pet}
                        </h3>
                        <span className="text-sm text-teal-600 bg-teal-50 px-2 py-1 rounded">
                          {appointment.type}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">{appointment.vet}</p>
                      <div className="flex items-center justify-between mt-3">
                        <span className="text-sm text-gray-500">
                          {appointment.date}
                        </span>
                        <span className="text-sm font-medium text-gray-900">
                          {appointment.time}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <button className="w-full mt-4 px-4 py-2 border border-teal-500 text-teal-600 rounded-lg hover:bg-teal-50 transition-colors">
                  Book New Appointment
                </button>
              </div>
            </motion.div>

            {/* Featured Products */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-xl shadow-sm border border-gray-100"
            >
              <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">
                  Recommended Products
                </h2>
                <button className="text-teal-600 text-sm hover:text-teal-700 transition-colors">
                  Shop All
                </button>
              </div>

              <div className="p-6">
                <div className="space-y-4">
                  {featuredProducts.map((product) => (
                    <div
                      key={product.id}
                      className="flex items-center space-x-4 border border-gray-200 rounded-lg p-3"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900 text-sm">
                          {product.name}
                        </h3>
                        <div className="flex items-center justify-between mt-1">
                          <span className="font-bold text-teal-600">
                            {product.price}
                          </span>
                          <div className="flex items-center">
                            <span className="text-yellow-500">★</span>
                            <span className="text-xs text-gray-500 ml-1">
                              {product.rating}
                            </span>
                          </div>
                        </div>
                      </div>
                      <button className="p-2 text-teal-600 hover:bg-teal-50 rounded-lg transition-colors">
                        <ShoppingBag className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ---- Add Pet Modal ---- */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="bg-white rounded-xl p-6 w-full max-w-md"
            >
              <div className="flex justify-between mb-4">
                <h2 className="text-xl font-semibold">Add New Pet</h2>
                <button onClick={() => setIsModalOpen(false)}>
                  <X className="h-5 w-5 text-gray-500" />
                </button>
              </div>

              <form onSubmit={handleAddPet} className="space-y-4">
                <input
                  type="text"
                  placeholder="Pet Name"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full border p-2 rounded"
                />
                <input
                  type="text"
                  placeholder="Type (Dog/Cat…)"
                  required
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                  className="w-full border p-2 rounded"
                />
                <input
                  type="text"
                  placeholder="Breed"
                  required
                  value={form.breed}
                  onChange={(e) => setForm({ ...form, breed: e.target.value })}
                  className="w-full border p-2 rounded"
                />
                <input
                  type="number"
                  placeholder="Age (years)"
                  required
                  value={form.age}
                  onChange={(e) => setForm({ ...form, age: e.target.value })}
                  className="w-full border p-2 rounded"
                />
                <input
                  type="url"
                  placeholder="Image URL (optional)"
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                  className="w-full border p-2 rounded"
                />
                <button
                  type="submit"
                  className="w-full bg-teal-500 text-white py-2 rounded hover:bg-teal-600"
                >
                  Save Pet
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
};

export default PetOwnerDashboard;
