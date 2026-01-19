import React, { useState } from 'react';
import { GlassCard, Typography, Button, Input, Select } from './UI';
import { X } from 'lucide-react';
import { rooms, Booking } from '../utils/mockData';

interface NewBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (booking: Booking) => void;
}

const NewBookingModal: React.FC<NewBookingModalProps> = ({ isOpen, onClose, onAdd }) => {
  const [title, setTitle] = useState('');
  const [room, setRoom] = useState(rooms[0].name);
  const [day, setDay] = useState('Mon');
  const [startTime, setStartTime] = useState('09:00');
  const [duration, setDuration] = useState('60');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Calculate end time
    const [h, m] = startTime.split(':').map(Number);
    const totalMinutes = h * 60 + m + parseInt(duration);
    const endH = Math.floor(totalMinutes / 60);
    const endM = totalMinutes % 60;
    const endTime = `${endH.toString().padStart(2, '0')}:${endM.toString().padStart(2, '0')}`;

    const newBooking: Booking = {
      id: Math.random().toString(36).substr(2, 9),
      title,
      room,
      day,
      startTime,
      endTime,
      status: 'Upcoming',
      attendees: Math.floor(Math.random() * 10) + 2, // Mock attendees
    };

    onAdd(newBooking);
    onClose();
    // Reset form
    setTitle('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in" onClick={onClose} />
      
      <GlassCard className="w-full max-w-md relative z-10 animate-slide-up border-white/20 shadow-2xl">
        <div className="flex justify-between items-center mb-6">
          <Typography.H3>New Booking</Typography.H3>
          <button onClick={onClose} className="text-apple-gray hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-wider text-apple-gray font-medium">Meeting Title</label>
            <Input placeholder="e.g., Q3 Strategy Sync" value={title} onChange={e => setTitle(e.target.value)} required autoFocus />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wider text-apple-gray font-medium">Room</label>
              <Select value={room} onChange={e => setRoom(e.target.value)}>
                {rooms.map(r => <option key={r.id} value={r.name} className="bg-gray-900">{r.name}</option>)}
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wider text-apple-gray font-medium">Day</label>
              <Select value={day} onChange={e => setDay(e.target.value)}>
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map(d => <option key={d} value={d} className="bg-gray-900">{d}</option>)}
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wider text-apple-gray font-medium">Start Time</label>
              <Input type="time" value={startTime} onChange={e => setStartTime(e.target.value)} required />
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wider text-apple-gray font-medium">Duration</label>
              <Select value={duration} onChange={e => setDuration(e.target.value)}>
                <option value="30" className="bg-gray-900">30 min</option>
                <option value="60" className="bg-gray-900">1 hour</option>
                <option value="90" className="bg-gray-900">1.5 hours</option>
                <option value="120" className="bg-gray-900">2 hours</option>
              </Select>
            </div>
          </div>

          <div className="pt-4 flex gap-3">
            <Button variant="ghost" onClick={onClose} className="flex-1 justify-center">Cancel</Button>
            <Button variant="primary" className="flex-1 justify-center shadow-neon">Confirm Booking</Button>
          </div>
        </form>
      </GlassCard>
    </div>
  );
};

export default NewBookingModal;