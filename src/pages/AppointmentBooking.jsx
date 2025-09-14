import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, Star, Phone, Mail, ChevronLeft, ChevronRight, Check } from 'lucide-react';
import Footer from './footer';

const AppointmentBooking = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedVet, setSelectedVet] = useState(null);
  const [appointmentType, setAppointmentType] = useState('');
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const veterinarians = [
    {
      id: 1,
      name: 'Dr. Sarah Johnson',
      specialty: 'General Practice & Surgery',
      rating: 4.9,
      reviews: 156,
      image: 'https://images.pexels.com/photos/5407206/pexels-photo-5407206.jpeg?auto=compress&cs=tinysrgb&w=300',
      clinic: 'Pet Care Clinic',
      address: '123 Main St, Pet City',
      phone: '(555) 123-4567',
      email: 'dr.johnson@petcare.com',
      experience: '15+ years',
      nextAvailable: 'Today'
    },
    {
      id: 2,
      name: 'Dr. Michael Chen',
      specialty: 'Exotic Animals & Birds',
      rating: 4.8,
      reviews: 89,
      image: 'https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=300',
      clinic: 'Exotic Pet Center',
      address: '456 Oak Ave, Animal Town',
      phone: '(555) 987-6543',
      email: 'dr.chen@exoticpets.com',
      experience: '12+ years',
      nextAvailable: 'Tomorrow'
    },
    {
      id: 3,
      name: 'Dr. Emily Rodriguez',
      specialty: 'Emergency & Critical Care',
      rating: 4.9,
      reviews: 234,
      image: 'https://images.pexels.com/photos/6749778/pexels-photo-6749778.jpeg?auto=compress&cs=tinysrgb&w=300',
      clinic: 'Emergency Animal Hospital',
      address: '789 Pine St, Pet City',
      phone: '(555) 456-7890',
      email: 'dr.rodriguez@emergency.com',
      experience: '18+ years',
      nextAvailable: 'Today'
    }
  ];

  const appointmentTypes = [
    { id: 'checkup', name: 'General Check-up', duration: '30 min', price: '$75' },
    { id: 'vaccination', name: 'Vaccination', duration: '15 min', price: '$45' },
    { id: 'surgery', name: 'Surgery Consultation', duration: '45 min', price: '$150' },
    { id: 'emergency', name: 'Emergency Visit', duration: '60 min', price: '$200' },
    { id: 'dental', name: 'Dental Care', duration: '60 min', price: '$125' },
    { id: 'grooming', name: 'Medical Grooming', duration: '90 min', price: '$100' }
  ];

  const timeSlots = [
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
    '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM'
  ];

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    
    // Add empty cells for previous month days
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    // Add days of current month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day));
    }
    
    return days;
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const isToday = (date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const isPastDate = (date) => {
    const today = new Date();
    return date < today;
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  const prevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const handleBookAppointment = () => {
    if (!selectedVet || !selectedDate || !selectedTime || !appointmentType) {
      alert('Please fill in all required fields');
      return;
    }
    
    alert('Appointment booked successfully! You will receive a confirmation email shortly.');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Book an Appointment</h1>
          <p className="text-gray-600">Schedule a visit with our expert veterinarians</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Veterinarians */}
          <div className="lg:col-span-1">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Choose a Veterinarian</h2>
            <div className="space-y-4">
              {veterinarians.map((vet) => (
                <motion.div
                  key={vet.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`bg-white rounded-xl p-4 border-2 cursor-pointer transition-all ${
                    selectedVet === vet.id 
                      ? 'border-teal-500 shadow-lg' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setSelectedVet(vet.id)}
                >
                  <div className="flex items-start space-x-4">
                    <img
                      src={vet.image}
                      alt={vet.name}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{vet.name}</h3>
                      <p className="text-sm text-teal-600 mb-1">{vet.specialty}</p>
                      <div className="flex items-center mb-2">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-3 w-3 ${
                                i < Math.floor(vet.rating)
                                  ? 'text-yellow-400 fill-current'
                                  : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="ml-2 text-xs text-gray-600">
                          {vet.rating} ({vet.reviews})
                        </span>
                      </div>
                      <div className="text-xs text-gray-500 space-y-1">
                        <div className="flex items-center">
                          <MapPin className="h-3 w-3 mr-1" />
                          {vet.clinic}
                        </div>
                        <div className="flex items-center">
                          <Clock className="h-3 w-3 mr-1" />
                          Next available: {vet.nextAvailable}
                        </div>
                      </div>
                    </div>
                    {selectedVet === vet.id && (
                      <div className="text-teal-500">
                        <Check className="h-5 w-5" />
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Middle Column - Calendar and Time Selection */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-gray-900">Select Date</h2>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={prevMonth}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <span className="font-medium text-gray-900">
                    {currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                  </span>
                  <button
                    onClick={nextMonth}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Calendar Grid */}
              <div className="grid grid-cols-7 gap-1 mb-4">
                {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((day) => (
                  <div key={day} className="text-center text-sm font-medium text-gray-500 p-2">
                    {day}
                  </div>
                ))}
                {getDaysInMonth(currentMonth).map((date, index) => (
                  <button
                    key={index}
                    disabled={!date || isPastDate(date)}
                    onClick={() => date && setSelectedDate(date)}
                    className={`p-2 text-sm rounded-lg transition-colors ${
                      !date
                        ? 'invisible'
                        : isPastDate(date)
                        ? 'text-gray-300 cursor-not-allowed'
                        : date.toDateString() === selectedDate.toDateString()
                        ? 'bg-teal-500 text-white'
                        : isToday(date)
                        ? 'bg-blue-100 text-blue-800 hover:bg-blue-200'
                        : 'hover:bg-gray-100'
                    }`}
                  >
                    {date?.getDate()}
                  </button>
                ))}
              </div>

              <div className="text-center text-sm text-gray-600">
                Selected: {formatDate(selectedDate)}
              </div>
            </div>

            {/* Time Slots */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Available Times</h3>
              <div className="grid grid-cols-2 gap-2">
                {timeSlots.map((time) => (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={`p-3 text-sm rounded-lg border transition-colors ${
                      selectedTime === time
                        ? 'bg-teal-500 text-white border-teal-500'
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Appointment Type and Booking */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Appointment Type</h3>
              <div className="space-y-3">
                {appointmentTypes.map((type) => (
                  <button
                  
                    key={type.id}
                    onClick={() => setAppointmentType(type.id)}
                    className={`w-full p-4 text-left border rounded-lg transition-colors ${
                      appointmentType === type.id
                        ? 'border-teal-500 bg-teal-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-medium text-gray-900">{type.name}</h4>
                        <p className="text-sm text-gray-600">{type.duration}</p>
                      </div>
                      <span className="font-semibold text-teal-600">{type.price}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Booking Summary */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Appointment Summary</h3>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Veterinarian:</span>
                  <span className="font-medium">
                    {selectedVet ? veterinarians.find(v => v.id === selectedVet)?.name : 'Not selected'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Date:</span>
                  <span className="font-medium">{selectedDate.toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Time:</span>
                  <span className="font-medium">{selectedTime || 'Not selected'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Service:</span>
                  <span className="font-medium">
                    {appointmentType ? appointmentTypes.find(t => t.id === appointmentType)?.name : 'Not selected'}
                  </span>
                </div>
                <div className="flex justify-between pt-3 border-t border-gray-200">
                  <span className="font-semibold text-gray-900">Total Cost:</span>
                  <span className="font-semibold text-teal-600">
                    {appointmentType ? appointmentTypes.find(t => t.id === appointmentType)?.price : '$0'}
                  </span>
                </div>
              </div>

              <button
                onClick={handleBookAppointment}
                className="w-full bg-gradient-to-r from-teal-500 to-green-500 text-white py-4 rounded-lg font-semibold hover:from-teal-600 hover:to-green-600 transition-all duration-200 shadow-md hover:shadow-lg"
              >
                Book Appointment
              </button>

              <p className="text-xs text-gray-500 mt-3 text-center">
                By booking, you agree to our terms and cancellation policy
              </p>
            </div>
          </div>
        </div>
      </div>
      <Footer/>
    </div>
  );
};

export default AppointmentBooking;