import React from 'react';
import { GlassCard, Typography } from './UI';
import { analyticsData } from '../utils/mockData';

const AnalyticsView: React.FC = () => {
  const maxMeetings = Math.max(...analyticsData.meetingsPerDay);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fade-in">
      {/* Weekly Activity Chart */}
      <GlassCard className="h-80 flex flex-col justify-between">
        <div className="mb-6">
          <Typography.H3>Weekly Activity</Typography.H3>
          <Typography.Body className="text-sm">Meetings per day</Typography.Body>
        </div>
        
        <div className="flex items-end justify-between h-40 gap-2">
          {analyticsData.meetingsPerDay.map((count, i) => (
            <div key={i} className="flex flex-col items-center gap-2 flex-1 group">
              <div className="relative w-full flex justify-center items-end h-full">
                <div 
                  className="w-full max-w-[40px] bg-gradient-to-t from-apple-blue/40 to-apple-blue rounded-t-lg transition-all duration-1000 ease-out group-hover:shadow-neon group-hover:from-apple-blue/60"
                  style={{ height: `${(count / maxMeetings) * 100}%` }}
                >
                  <div className="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-black/80 text-white text-xs py-1 px-2 rounded transition-opacity">
                    {count}
                  </div>
                </div>
              </div>
              <span className="text-xs text-apple-gray font-medium">
                {['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}
              </span>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Room Utilization */}
      <GlassCard className="h-80">
        <div className="mb-6">
          <Typography.H3>Room Utilization</Typography.H3>
          <Typography.Body className="text-sm">Average daily occupancy</Typography.Body>
        </div>

        <div className="space-y-5">
          {analyticsData.roomUtilization.map((room, i) => (
            <div key={room.name} className="space-y-2 group">
              <div className="flex justify-between text-sm">
                <span className="text-white font-medium">{room.name}</span>
                <span className="text-apple-gray">{room.percentage}%</span>
              </div>
              <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-green-400 to-apple-blue rounded-full transition-all duration-1000 ease-out group-hover:shadow-neon"
                  style={{ width: `${room.percentage}%`, transitionDelay: `${i * 100}ms` }}
                />
              </div>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Quick Stat */}
      <GlassCard className="lg:col-span-2 flex items-center justify-between bg-gradient-to-r from-apple-blue/20 to-transparent">
        <div>
          <Typography.H3>Most Popular Room</Typography.H3>
          <Typography.Body>Infinite Loop is booked 85% of the time.</Typography.Body>
        </div>
        <div className="text-right">
          <Typography.H2 className="text-apple-blue">Infinite Loop</Typography.H2>
          <Typography.Body className="text-sm">1st Floor</Typography.Body>
        </div>
      </GlassCard>
    </div>
  );
};

export default AnalyticsView;