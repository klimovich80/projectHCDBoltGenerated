import React from 'react';
import { Users, Users as Horse, Calendar, DollarSign, TrendingUp, Activity } from 'lucide-react';

const Dashboard = () => {
  const stats = [
    {
      title: 'Total Members',
      value: '127',
      change: '+12%',
      changeType: 'positive',
      icon: Users,
      color: 'bg-blue-500',
    },
    {
      title: 'Active Horses',
      value: '24',
      change: '+2',
      changeType: 'positive',
      icon: Horse,
      color: 'bg-emerald-500',
    },
    {
      title: 'This Week Bookings',
      value: '89',
      change: '+18%',
      changeType: 'positive',
      icon: Calendar,
      color: 'bg-amber-500',
    },
    {
      title: 'Monthly Revenue',
      value: '$12,450',
      change: '+8%',
      changeType: 'positive',
      icon: DollarSign,
      color: 'bg-purple-500',
    },
  ];

  const recentActivity = [
    { id: 1, type: 'booking', message: 'Sarah Johnson booked a lesson with Thunder', time: '2 hours ago' },
    { id: 2, type: 'member', message: 'New member registration: Mike Davis', time: '4 hours ago' },
    { id: 3, type: 'horse', message: 'Veterinary checkup scheduled for Midnight', time: '6 hours ago' },
    { id: 4, type: 'booking', message: 'Trail ride cancelled by Emma Wilson', time: '8 hours ago' },
    { id: 5, type: 'member', message: 'Payment received from Alex Thompson', time: '1 day ago' },
  ];

  const upcomingBookings = [
    { id: 1, member: 'Sarah Johnson', horse: 'Thunder', type: 'Lesson', time: 'Today 2:00 PM' },
    { id: 2, member: 'Mike Davis', horse: 'Storm', type: 'Trail Ride', time: 'Today 4:00 PM' },
    { id: 3, member: 'Emma Wilson', horse: 'Blaze', type: 'Lesson', time: 'Tomorrow 10:00 AM' },
    { id: 4, member: 'James Brown', horse: 'Spirit', type: 'Trail Ride', time: 'Tomorrow 2:00 PM' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Dashboard</h2>
        <p className="text-slate-600 mt-1">Welcome back! Here's what's happening at your club today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-slate-900 mt-2">{stat.value}</p>
                  <div className="flex items-center mt-2">
                    <TrendingUp className="h-4 w-4 text-emerald-500 mr-1" />
                    <span className="text-sm font-medium text-emerald-600">{stat.change}</span>
                    <span className="text-sm text-slate-500 ml-1">from last month</span>
                  </div>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-slate-900">Recent Activity</h3>
            <Activity className="h-5 w-5 text-slate-400" />
          </div>
          <div className="space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3">
                <div className="flex-shrink-0 w-2 h-2 bg-emerald-500 rounded-full mt-2"></div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-slate-900">{activity.message}</p>
                  <p className="text-xs text-slate-500 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Bookings */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-slate-900">Upcoming Bookings</h3>
            <Calendar className="h-5 w-5 text-slate-400" />
          </div>
          <div className="space-y-4">
            {upcomingBookings.map((booking) => (
              <div key={booking.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-slate-900">{booking.member}</p>
                  <p className="text-xs text-slate-600">{booking.horse} • {booking.type}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-medium text-slate-900">{booking.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;