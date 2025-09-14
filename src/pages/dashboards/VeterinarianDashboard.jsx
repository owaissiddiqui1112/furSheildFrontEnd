import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Users, FileText, Clock, Phone, Mail, MapPin, Star, Plus } from 'lucide-react';
import { useUser } from '../../context/UserContext';
import Footer from '../footer';

const VeterinarianDashboard = () => {
  const { user } = useUser();
  const [todaysAppointments] = useState([
    {
      id: 1,
      time: '09:00 AM',
      pet: 'Max',
      owner: 'Sarah Johnson',
      type: 'Vaccination',
      status: 'confirmed',
      phone: '(555) 123-4567'
    },
    {
      id: 2,
      time: '10:30 AM',
      pet: 'Whiskers',
      owner: 'Michael Chen',
      type: 'Check-up',
      status: 'in-progress',
      phone: '(555) 987-6543'
    },
    {
      id: 3,
      time: '02:00 PM',
      pet: 'Luna',
      owner: 'Emma Davis',
      type: 'Emergency',
      status: 'urgent',
      phone: '(555) 456-7890'
    },
    {
      id: 4,
      time: '03:30 PM',
      pet: 'Rocky',
      owner: 'James Wilson',
      type: 'Surgery Follow-up',
      status: 'confirmed',
      phone: '(555) 234-5678'
    }
  ]);

  const [recentPatients] = useState([
    {
      id: 1,
      pet: 'Max',
      owner: 'Sarah Johnson',
      lastVisit: '2024-11-01',
      condition: 'Vaccinated',
      image: 'https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg?auto=compress&cs=tinysrgb&w=100'
    },
    {
      id: 2,
      pet: 'Whiskers',
      owner: 'Michael Chen',
      lastVisit: '2024-10-28',
      condition: 'Healthy',
      image: 'https://images.pexels.com/photos/1170986/pexels-photo-1170986.jpeg?auto=compress&cs=tinysrgb&w=100'
    },
    {
      id: 3,
      pet: 'Luna',
      owner: 'Emma Davis',
      lastVisit: '2024-10-25',
      condition: 'Under Treatment',
      image: 'https://images.pexels.com/photos/1851164/pexels-photo-1851164.jpeg?auto=compress&cs=tinysrgb&w=100'
    }
  ]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800';
      case 'in-progress':
        return 'bg-blue-100 text-blue-800';
      case 'urgent':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Good morning, Dr. {user?.name}!</h1>
          <p className="text-gray-600 mt-2">You have {todaysAppointments.length} appointments scheduled for today.</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
          >
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 rounded-full">
                <Calendar className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">Today's Appointments</p>
                <p className="text-2xl font-bold text-gray-900">{todaysAppointments.length}</p>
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
              <div className="p-3 bg-teal-100 rounded-full">
                <Users className="h-6 w-6 text-teal-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">Active Patients</p>
                <p className="text-2xl font-bold text-gray-900">127</p>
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
                <FileText className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">Treatments Logged</p>
                <p className="text-2xl font-bold text-gray-900">15</p>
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
              <div className="p-3 bg-yellow-100 rounded-full">
                <Star className="h-6 w-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">Rating</p>
                <p className="text-2xl font-bold text-gray-900">4.9</p>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Today's Schedule */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-xl shadow-sm border border-gray-100"
            >
              <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">Today's Schedule</h2>
                <button className="flex items-center space-x-2 px-4 py-2 bg-teal-500 text-white rounded-lg hover:bg-teal-600 transition-colors">
                  <Plus className="h-4 w-4" />
                  <span>Add Appointment</span>
                </button>
              </div>
              
              <div className="p-6">
                <div className="space-y-4">
                  {todaysAppointments.map((appointment) => (
                    <div key={appointment.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="text-center">
                            <p className="text-lg font-semibold text-gray-900">{appointment.time}</p>
                            <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
                              {appointment.status}
                            </span>
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900">{appointment.pet}</h3>
                            <p className="text-gray-600">{appointment.owner}</p>
                            <p className="text-sm text-teal-600">{appointment.type}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <button className="p-2 text-gray-400 hover:text-teal-600 rounded-lg hover:bg-gray-100 transition-colors">
                            <Phone className="h-4 w-4" />
                          </button>
                          <button className="p-2 text-gray-400 hover:text-teal-600 rounded-lg hover:bg-gray-100 transition-colors">
                            <Mail className="h-4 w-4" />
                          </button>
                          <button className="px-4 py-2 bg-teal-500 text-white text-sm rounded-lg hover:bg-teal-600 transition-colors">
                            View
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Treatment Logging */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-xl shadow-sm border border-gray-100"
            >
              <div className="p-6 border-b border-gray-100">
                <h2 className="text-xl font-semibold text-gray-900">Quick Treatment Log</h2>
              </div>
              
              <div className="p-6">
                <form className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Patient</label>
                      <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500">
                        <option>Select patient...</option>
                        <option>Max - Sarah Johnson</option>
                        <option>Whiskers - Michael Chen</option>
                        <option>Luna - Emma Davis</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Treatment Type</label>
                      <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500">
                        <option>Select treatment...</option>
                        <option>Vaccination</option>
                        <option>Check-up</option>
                        <option>Surgery</option>
                        <option>Medication</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Treatment Notes</label>
                    <textarea
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                      placeholder="Enter treatment details..."
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="w-full px-4 py-2 bg-teal-500 text-white rounded-lg hover:bg-teal-600 transition-colors"
                  >
                    Log Treatment
                  </button>
                </form>
              </div>
            </motion.div>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Recent Patients */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-xl shadow-sm border border-gray-100"
            >
              <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">Recent Patients</h2>
                <button className="text-teal-600 text-sm hover:text-teal-700 transition-colors">
                  View All
                </button>
              </div>
              
              <div className="p-6">
                <div className="space-y-4">
                  {recentPatients.map((patient) => (
                    <div key={patient.id} className="flex items-center space-x-4 border border-gray-200 rounded-lg p-3">
                      <img
                        src={patient.image}
                        alt={patient.pet}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900">{patient.pet}</h3>
                        <p className="text-sm text-gray-600">{patient.owner}</p>
                        <div className="flex items-center justify-between mt-1">
                          <span className="text-xs text-gray-500">Last: {patient.lastVisit}</span>
                          <span className="text-xs px-2 py-1 bg-green-100 text-green-800 rounded">
                            {patient.condition}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Profile Management */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-xl shadow-sm border border-gray-100"
            >
              <div className="p-6 border-b border-gray-100">
                <h2 className="text-xl font-semibold text-gray-900">Profile Overview</h2>
              </div>
              
              <div className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center">
                      <Users className="h-6 w-6 text-teal-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Dr. {user?.name}</p>
                      <p className="text-sm text-gray-600">Veterinarian</p>
                    </div>
                  </div>
                  
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center text-gray-600">
                      <Mail className="h-4 w-4 mr-3" />
                      {user?.email}
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Phone className="h-4 w-4 mr-3" />
                      (555) 123-4567
                    </div>
                    <div className="flex items-center text-gray-600">
                      <MapPin className="h-4 w-4 mr-3" />
                      Pet Care Clinic
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Clock className="h-4 w-4 mr-3" />
                      Mon-Fri, 8:00 AM - 6:00 PM
                    </div>
                  </div>
                  
                  <button className="w-full px-4 py-2 border border-teal-500 text-teal-600 rounded-lg hover:bg-teal-50 transition-colors">
                    Edit Profile
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
      <Footer/>
    </div>
  );
};

export default VeterinarianDashboard;