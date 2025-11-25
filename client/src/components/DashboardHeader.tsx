import { Button } from '@/components/ui/button';
import { LogOut, Settings } from 'lucide-react';
import type { User } from '../../../drizzle/schema';

interface DashboardHeaderProps {
  user: User | null;
  selectedCity: string;
  onCityChange: (city: string) => void;
  selectedTimeFilter: string;
  onTimeFilterChange: (filter: string) => void;
  showEventsMode: boolean;
  onEventsToggle: (show: boolean) => void;
  onLogout: () => void;
}

export default function DashboardHeader({
  user,
  selectedCity,
  onCityChange,
  selectedTimeFilter,
  onTimeFilterChange,
  showEventsMode,
  onEventsToggle,
  onLogout,
}: DashboardHeaderProps) {
  const cities = ['الرياض', 'جدة', 'الدمام', 'الخبر', 'الدرعية'];
  const timeFilters = [
    { id: 'now', label: 'الآن' },
    { id: '+15', label: '+15 دقيقة' },
    { id: '+30', label: '+30 دقيقة' },
    { id: '+60', label: '+60 دقيقة' },
  ];

  return (
    <header className="bg-white border-b border-gray-200 shadow-sm" dir="rtl">
      <div className="px-6 py-4 flex items-center justify-between">
        {/* Left: Logo and Title */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">ر</span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">رتيب</h1>
            <p className="text-xs text-gray-500">نظام إدارة الحركة المرورية الذكي</p>
          </div>
        </div>

        {/* Center: Controls */}
        <div className="flex items-center gap-6">
          {/* City Selector */}
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-gray-700">المدينة:</label>
            <select
              value={selectedCity}
              onChange={(e) => onCityChange(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {cities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>

          {/* Time Filter */}
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-gray-700">التنبؤ:</label>
            <div className="flex gap-1">
              {timeFilters.map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => onTimeFilterChange(filter.id)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    selectedTimeFilter === filter.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>

          {/* Events Mode Toggle */}
          <button
            onClick={() => onEventsToggle(!showEventsMode)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              showEventsMode
                ? 'bg-amber-100 text-amber-700 border border-amber-300'
                : 'bg-gray-100 text-gray-700 border border-gray-300'
            }`}
          >
            {showEventsMode ? '✓ وضع الفعاليات' : 'وضع الفعاليات'}
          </button>
        </div>

        {/* Right: User Menu */}
        <div className="flex items-center gap-4">
          {user && (
            <div className="flex items-center gap-2">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">{user.name || 'مستخدم'}</p>
                <p className="text-xs text-gray-500">{user.role === 'admin' ? 'مسؤول' : 'مستخدم'}</p>
              </div>
              <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                {(user.name || 'م')[0]}
              </div>
            </div>
          )}

          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Settings className="w-5 h-5 text-gray-600" />
          </button>

          <button
            onClick={onLogout}
            className="p-2 hover:bg-red-50 rounded-lg transition-colors text-red-600"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
