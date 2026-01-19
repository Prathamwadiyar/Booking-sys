import React from 'react';
import { GlassCard, Typography, Badge } from './UI';
import { Booking } from '../utils/mockData';

const CalendarView: React.FC<{ bookings: Booking[] }> = ({ bookings }) => {
  const hours = Array.from({ length: 9 }, (_, i) => i + 9); // 09:00 to 17:00
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];

  const getPosition = (time: string) => {
    const [h, m] = time.split(':').map(Number);
    return (h - 9) * 60 + m;
  };

  const getDuration = (start: string, end: string) => {
    return getPosition(end) - getPosition(start);
  };

  return (
    <div className="animate-fade-in">
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 0px;
          background: transparent;
        }
      `}</style>
      <div className="grid grid-cols-6 gap-4 mb-4">
        <div className="col-span-1"></div>
        {days.map(day => (
          <div key={day} className="text-center">
            <Typography.Body className="font-semibold text-white">{day}</Typography.Body>
          </div>
        ))}
      </div>

      <div className="relative grid grid-cols-6 gap-4 h-[540px] overflow-y-auto pr-2 custom-scrollbar">
        {/* Time Column */}
        <div className="col-span-1 relative h-full">
          {hours.map((hour, i) => (
            <div key={hour} className="absolute w-full text-right pr-4 text-xs text-apple-gray font-mono -translate-y-1/2" style={{ top: `${i * 60}px` }}>
              {hour}:00
            </div>
          ))}
        </div>

        {/* Grid Lines */}
        <div className="absolute inset-0 left-[16.66%] grid grid-cols-5 pointer-events-none">
          {days.map((_, i) => (
            <div key={i} className="border-l border-white/5 h-full relative">
              {hours.map((_, h) => (
                <div key={h} className="absolute w-full border-t border-white/5" style={{ top: `${h * 60}px` }} />
              ))}
            </div>
          ))}
        </div>

        {/* Events */}
        <div className="col-span-5 relative h-full">
          {bookings.map((booking, index) => {
            // Assign random days for demo if not present, or use mock data logic
            const dayIndex = booking.day ? days.indexOf(booking.day) : index % 5;
            if (dayIndex === -1) return null;

            const top = getPosition(booking.startTime);
            const height = getDuration(booking.startTime, booking.endTime);
            const left = `${dayIndex * 20}%`;
            const width = '19%'; // Slight gap

            return (
              <div
                key={booking.id}
                className="absolute rounded-xl p-2 border-l-4 border-apple-blue bg-apple-blue/10 hover:bg-apple-blue/20 transition-all cursor-pointer group overflow-hidden hover:z-10 hover:scale-[1.02] shadow-sm"
                style={{ top: `${top}px`, height: `${height}px`, left, width }}
              >
                <div className="flex justify-between items-start">
                  <span className="text-xs font-bold text-white truncate">{booking.title}</span>
                  {height > 40 && <Badge status={booking.status} />}
                </div>
                {height > 30 && (
                  <p className="text-[10px] text-apple-gray mt-1 truncate">{booking.room}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CalendarView;