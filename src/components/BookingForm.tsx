import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, User, Users as Horse, DollarSign, FileText } from 'lucide-react';
import { apiService } from '../services/api';

interface BookingFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (bookingData: any) => void;
  booking?: any;
}

const BookingForm: React.FC<BookingFormProps> = ({ isOpen, onClose, onSubmit, booking }) => {
  const [formData, setFormData] = useState({
    member: '',
    horse: '',
    type: 'Lesson',
    date: '',
    time: '',
    duration: 60,
    instructor: '',
    price: 75,
    notes: '',
    status: 'Pending',
    paymentStatus: 'Pending'
  });

  const [members, setMembers] = useState([]);
  const [horses, setHorses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isOpen) {
      loadMembers();
      loadHorses();
      
      if (booking) {
        setFormData({
          member: booking.member._id || booking.member,
          horse: booking.horse._id || booking.horse,
          type: booking.type,
          date: booking.date.split('T')[0],
          time: booking.time,
          duration: booking.duration,
          instructor: booking.instructor,
          price: booking.price,
          notes: booking.notes || '',
          status: booking.status,
          paymentStatus: booking.paymentStatus
        });
      } else {
        // Reset form for new booking
        setFormData({
          member: '',
          horse: '',
          type: 'Lesson',
          date: '',
          time: '',
          duration: 60,
          instructor: '',
          price: 75,
          notes: '',
          status: 'Pending',
          paymentStatus: 'Pending'
        });
      }
    }
  }, [isOpen, booking]);

  const loadMembers = async () => {
    try {
      const response = await apiService.getMembers({ status: 'Active' });
      setMembers(response);
    } catch (error) {
      console.error('Failed to load members:', error);
    }
  };

  const loadHorses = async () => {
    try {
      const response = await apiService.getHorses({ status: 'Available' });
      setHorses(response);
    } catch (error) {
      console.error('Failed to load horses:', error);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'duration' || name === 'price' ? Number(value) : value
    }));

    // Update price based on type and duration
    if (name === 'type' || name === 'duration') {
      updatePrice(name === 'type' ? value : formData.type, name === 'duration' ? Number(value) : formData.duration);
    }

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const updatePrice = (type: string, duration: number) => {
    const baseRates = {
      'Lesson': 1.25,
      'Trail Ride': 1.5,
      'Advanced Training': 2.5,
      'Competition Prep': 3.0
    };
    
    const basePrice = (baseRates[type] || 1.25) * duration;
    setFormData(prev => ({ ...prev, price: Math.round(basePrice) }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.member) newErrors.member = 'Please select a member';
    if (!formData.horse) newErrors.horse = 'Please select a horse';
    if (!formData.date) newErrors.date = 'Please select a date';
    if (!formData.time) newErrors.time = 'Please select a time';
    if (!formData.instructor.trim()) newErrors.instructor = 'Please enter instructor name';
    if (formData.duration < 30) newErrors.duration = 'Duration must be at least 30 minutes';
    if (formData.price <= 0) newErrors.price = 'Price must be greater than 0';

    // Check if date is in the past
    const selectedDate = new Date(formData.date + 'T' + formData.time);
    if (selectedDate < new Date()) {
      newErrors.date = 'Cannot book in the past';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setLoading(true);
    try {
      await onSubmit(formData);
      onClose();
    } catch (error) {
      console.error('Failed to save booking:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  const instructors = [
    'Emily Rodriguez',
    'John Smith',
    'Sarah Martinez',
    'Mike Wilson',
    'Lisa Thompson',
    'David Chen'
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-slate-200">
          <h2 className="text-xl font-semibold text-slate-900">
            {booking ? 'Edit Booking' : 'New Booking'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Member and Horse Selection */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                <User className="h-4 w-4 inline mr-1" />
                Member *
              </label>
              <select
                name="member"
                value={formData.member}
                onChange={handleInputChange}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 ${
                  errors.member ? 'border-red-300' : 'border-slate-300'
                }`}
              >
                <option value="">Select a member</option>
                {members.map((member: any) => (
                  <option key={member._id} value={member._id}>
                    {member.name} - {member.membershipType}
                  </option>
                ))}
              </select>
              {errors.member && <p className="text-red-600 text-sm mt-1">{errors.member}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                <Horse className="h-4 w-4 inline mr-1" />
                Horse *
              </label>
              <select
                name="horse"
                value={formData.horse}
                onChange={handleInputChange}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 ${
                  errors.horse ? 'border-red-300' : 'border-slate-300'
                }`}
              >
                <option value="">Select a horse</option>
                {horses.map((horse: any) => (
                  <option key={horse._id} value={horse._id}>
                    {horse.name} - {horse.breed} ({horse.experienceLevel})
                  </option>
                ))}
              </select>
              {errors.horse && <p className="text-red-600 text-sm mt-1">{errors.horse}</p>}
            </div>
          </div>

          {/* Booking Type and Instructor */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Booking Type *
              </label>
              <select
                name="type"
                value={formData.type}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              >
                <option value="Lesson">Lesson</option>
                <option value="Trail Ride">Trail Ride</option>
                <option value="Advanced Training">Advanced Training</option>
                <option value="Competition Prep">Competition Prep</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Instructor *
              </label>
              <select
                name="instructor"
                value={formData.instructor}
                onChange={handleInputChange}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 ${
                  errors.instructor ? 'border-red-300' : 'border-slate-300'
                }`}
              >
                <option value="">Select an instructor</option>
                {instructors.map((instructor) => (
                  <option key={instructor} value={instructor}>
                    {instructor}
                  </option>
                ))}
              </select>
              {errors.instructor && <p className="text-red-600 text-sm mt-1">{errors.instructor}</p>}
            </div>
          </div>

          {/* Date and Time */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                <Calendar className="h-4 w-4 inline mr-1" />
                Date *
              </label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleInputChange}
                min={new Date().toISOString().split('T')[0]}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 ${
                  errors.date ? 'border-red-300' : 'border-slate-300'
                }`}
              />
              {errors.date && <p className="text-red-600 text-sm mt-1">{errors.date}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                <Clock className="h-4 w-4 inline mr-1" />
                Time *
              </label>
              <input
                type="time"
                name="time"
                value={formData.time}
                onChange={handleInputChange}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 ${
                  errors.time ? 'border-red-300' : 'border-slate-300'
                }`}
              />
              {errors.time && <p className="text-red-600 text-sm mt-1">{errors.time}</p>}
            </div>
          </div>

          {/* Duration and Price */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Duration (minutes) *
              </label>
              <select
                name="duration"
                value={formData.duration}
                onChange={handleInputChange}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 ${
                  errors.duration ? 'border-red-300' : 'border-slate-300'
                }`}
              >
                <option value={30}>30 minutes</option>
                <option value={60}>1 hour</option>
                <option value={90}>1.5 hours</option>
                <option value={120}>2 hours</option>
                <option value={180}>3 hours</option>
              </select>
              {errors.duration && <p className="text-red-600 text-sm mt-1">{errors.duration}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                <DollarSign className="h-4 w-4 inline mr-1" />
                Price ($) *
              </label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleInputChange}
                min="0"
                step="5"
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 ${
                  errors.price ? 'border-red-300' : 'border-slate-300'
                }`}
              />
              {errors.price && <p className="text-red-600 text-sm mt-1">{errors.price}</p>}
            </div>
          </div>

          {/* Status Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Booking Status
              </label>
              <select
                name="status"
                value={formData.status}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              >
                <option value="Pending">Pending</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Completed">Completed</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Payment Status
              </label>
              <select
                name="paymentStatus"
                value={formData.paymentStatus}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              >
                <option value="Pending">Pending</option>
                <option value="Paid">Paid</option>
                <option value="Refunded">Refunded</option>
              </select>
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              <FileText className="h-4 w-4 inline mr-1" />
              Notes
            </label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleInputChange}
              rows={3}
              placeholder="Any special requirements or notes..."
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
            />
          </div>

          {/* Form Actions */}
          <div className="flex justify-end space-x-3 pt-6 border-t border-slate-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? 'Saving...' : booking ? 'Update Booking' : 'Create Booking'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookingForm;