import React, { useState } from 'react';
import { Search, Plus, Heart, Calendar, Edit, Trash2, Filter } from 'lucide-react';

const Horses = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  const horses = [
    {
      id: 1,
      name: 'Thunder',
      breed: 'Arabian',
      age: 8,
      gender: 'Stallion',
      color: 'Bay',
      status: 'Available',
      experience: 'Intermediate',
      lastVetCheck: '2024-01-05',
      nextVetCheck: '2024-04-05',
      image: 'https://images.pexels.com/photos/635499/pexels-photo-635499.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop'
    },
    {
      id: 2,
      name: 'Storm',
      breed: 'Quarter Horse',
      age: 12,
      gender: 'Mare',
      color: 'Chestnut',
      status: 'Booked',
      experience: 'Beginner',
      lastVetCheck: '2024-01-02',
      nextVetCheck: '2024-04-02',
      image: 'https://images.pexels.com/photos/1996338/pexels-photo-1996338.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop'
    },
    {
      id: 3,
      name: 'Midnight',
      breed: 'Friesian',
      age: 6,
      gender: 'Stallion',
      color: 'Black',
      status: 'Available',
      experience: 'Advanced',
      lastVetCheck: '2023-12-28',
      nextVetCheck: '2024-03-28',
      image: 'https://images.pexels.com/photos/139399/pexels-photo-139399.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop'
    },
    {
      id: 4,
      name: 'Blaze',
      breed: 'Paint Horse',
      age: 9,
      gender: 'Gelding',
      color: 'Pinto',
      status: 'Maintenance',
      experience: 'Intermediate',
      lastVetCheck: '2024-01-08',
      nextVetCheck: '2024-04-08',
      image: 'https://images.pexels.com/photos/3573382/pexels-photo-3573382.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop'
    },
    {
      id: 5,
      name: 'Spirit',
      breed: 'Mustang',
      age: 7,
      gender: 'Mare',
      color: 'Palomino',
      status: 'Available',
      experience: 'Beginner',
      lastVetCheck: '2024-01-03',
      nextVetCheck: '2024-04-03',
      image: 'https://images.pexels.com/photos/1996339/pexels-photo-1996339.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop'
    },
    {
      id: 6,
      name: 'Phoenix',
      breed: 'Thoroughbred',
      age: 10,
      gender: 'Stallion',
      color: 'Brown',
      status: 'Available',
      experience: 'Advanced',
      lastVetCheck: '2024-01-01',
      nextVetCheck: '2024-04-01',
      image: 'https://images.pexels.com/photos/52500/horse-herd-fog-nature-52500.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop'
    },
  ];

  const filteredHorses = horses.filter(horse =>
    horse.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    horse.breed.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadgeColor = (status) => {
    switch (status) {
      case 'Available': return 'bg-emerald-100 text-emerald-800';
      case 'Booked': return 'bg-blue-100 text-blue-800';
      case 'Maintenance': return 'bg-amber-100 text-amber-800';
      case 'Retired': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getExperienceBadgeColor = (experience) => {
    switch (experience) {
      case 'Beginner': return 'bg-green-100 text-green-800';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'Advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Horses</h2>
          <p className="text-slate-600 mt-1">Manage your stable's horses and their information.</p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="inline-flex items-center px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Horse
        </button>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
          <input
            type="text"
            placeholder="Search horses..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
          />
        </div>
        <button className="inline-flex items-center px-4 py-2 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50 transition-colors">
          <Filter className="h-4 w-4 mr-2" />
          Filter
        </button>
      </div>

      {/* Horses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredHorses.map((horse) => (
          <div key={horse.id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow">
            <div className="relative">
              <img
                src={horse.image}
                alt={horse.name}
                className="w-full h-48 object-cover"
              />
              <div className="absolute top-4 right-4 flex space-x-2">
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusBadgeColor(horse.status)}`}>
                  {horse.status}
                </span>
              </div>
            </div>

            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">{horse.name}</h3>
                  <p className="text-slate-600">{horse.breed}</p>
                  <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full mt-2 ${getExperienceBadgeColor(horse.experience)}`}>
                    {horse.experience} Level
                  </span>
                </div>
                <div className="flex space-x-1">
                  <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
                    <Edit className="h-4 w-4" />
                  </button>
                  <button className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-slate-500">Age:</span>
                  <span className="text-slate-900 ml-1">{horse.age} years</span>
                </div>
                <div>
                  <span className="text-slate-500">Gender:</span>
                  <span className="text-slate-900 ml-1">{horse.gender}</span>
                </div>
                <div>
                  <span className="text-slate-500">Color:</span>
                  <span className="text-slate-900 ml-1">{horse.color}</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-slate-200">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center text-slate-600">
                    <Heart className="h-4 w-4 mr-1" />
                    Last Check: {new Date(horse.lastVetCheck).toLocaleDateString()}
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm mt-1">
                  <div className="flex items-center text-slate-600">
                    <Calendar className="h-4 w-4 mr-1" />
                    Next Check: {new Date(horse.nextVetCheck).toLocaleDateString()}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredHorses.length === 0 && (
        <div className="text-center py-12">
          <p className="text-slate-500">No horses found matching your search criteria.</p>
        </div>
      )}
    </div>
  );
};

export default Horses;