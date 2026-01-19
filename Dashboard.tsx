import React, { useState } from 'react';
import { GlassCard, Typography, Badge, Button, Tabs } from './UI';
import { stats, bookings as initialBookings, Booking } from '../utils/mockData';
import { Plus, Calendar, Settings, ChevronRight } from 'lucide-react';
import CalendarView from './CalendarView';
import AnalyticsView from './AnalyticsView';
import NewBookingModal from './NewBookingModal';

const StatCard: React.FC<{ label: string; value: string; trend: string; index: number }> = ({ label, value, trend, index }) => (
  <GlassCard className={`animate-slide-up hover:-translate-y-1`} style={{ animationDelay: `${index * 100}ms` }}>
    <Typography.Body className="text-sm uppercase tracking-wider">{label}</Typography.Body>
    <div className="flex items-baseline gap-2 mt-2">
      <Typography.H2>{value}</Typography.H2>
      <span className="text-xs text-green-400 font-medium">{trend}</span>
    </div>
  </GlassCard>
);

const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('Overview');
  const [bookings, setBookings] = useState<Booking[]>(initialBookings);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddBooking = (newBooking: Booking) => {
    setBookings([...bookings, newBooking]);
    // Optionally switch to calendar to see it
    if (newBooking.day !== 'Mon') setActiveTab('Calendar');
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-10">
      <div className="flex flex-col md:flex-row justify-between items-end gap-6">
        <div>
          <Typography.Body className="mb-2">Good morning, Team</Typography.Body>
          <Typography.H1>Workspace</Typography.H1>
        </div>
        <div className="flex gap-4">
          <Button variant="secondary" onClick={() => setActiveTab('Calendar')}>
            <Calendar size={18} />
            View Calendar
          </Button>
          <Button variant="primary" onClick={() => setIsModalOpen(true)}>
            <Plus size={18} />
            Add Booking
          </Button>
        </div>
      </div>

      <Tabs 
        tabs={['Overview', 'Calendar', 'Analytics']} 
        activeTab={activeTab} 
        onChange={setActiveTab} 
      />

      {activeTab === 'Overview' && (
        <div className="space-y-10 animate-fade-in">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <StatCard key={stat.label} {...stat} index={i} />
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Upcoming Meetings List */}
            <GlassCard className="lg:col-span-2 space-y-6">
              <div className="flex justify-between items-center">
                <Typography.H3>Today's Schedule</Typography.H3>
                <Button variant="ghost" className="text-sm">
                  View All <ChevronRight size={16} />
                </Button>
              </div>
              <div className="space-y-4">
                {bookings
                  .filter(b => b.day === 'Mon')
                  .sort((a, b) => a.startTime.localeCompare(b.startTime))
                  .slice(0, 4).map((booking) => (
                  <div 
                    key={booking.id} 
                    className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all hover:scale-[1.01] cursor-pointer group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-apple-blue/20 flex items-center justify-center text-apple-blue font-bold group-hover:bg-apple-blue group-hover:text-white transition-colors">
                        {booking.startTime.split(':')[0]}
                      </div>
                      <div>
                        <Typography.H3 className="text-lg">{booking.title}</Typography.H3>
                        <Typography.Body className="text-sm">{booking.room} • {booking.attendees} attendees</Typography.Body>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <Typography.Body className="text-sm font-medium">{booking.startTime} - {booking.endTime}</Typography.Body>
                      <Badge status={booking.status} />
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>

            {/* Quick Actions / Mini Settings */}
            <div className="space-y-8">
              <GlassCard className="bg-gradient-to-br from-apple-blue/20 to-transparent border-apple-blue/20">
                <Typography.H3 className="mb-2">Room Efficiency</Typography.H3>
                <Typography.Body className="text-sm mb-4">You have 4 rooms available for the next 2 hours.</Typography.Body>
                <Button variant="primary" className="w-full justify-center shadow-neon">Optimize Now</Button>
              </GlassCard>
              
              <GlassCard>
                <Typography.H3 className="mb-4">Admin Quick Links</Typography.H3>
                <div className="space-y-3">
                  {['Manage Rooms', 'Booking Reports', 'System Settings'].map((link) => (
                    <button key={link} className="w-full flex justify-between items-center p-3 rounded-xl hover:bg-white/5 transition-colors group">
                      <span className="text-apple-gray group-hover:text-white transition-colors">{link}</span>
                      <ChevronRight size={16} className="text-apple-gray group-hover:translate-x-1 transition-transform" />
                    </button>
                  ))}
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'Calendar' && <CalendarView bookings={bookings} />}
      {activeTab === 'Analytics' && <AnalyticsView />}

      <NewBookingModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onAdd={handleAddBooking} 
      />
    </div>
  );
};

export default Dashboard;
