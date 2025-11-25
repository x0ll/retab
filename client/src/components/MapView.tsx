import { useState, useEffect } from 'react';
import { AlertCircle, MapPin, Camera, Flag } from 'lucide-react';

interface MapViewProps {
  timeFilter: string;
  eventsMode: boolean;
  city: string;
  onCongestionClick: (congestionId: string) => void;
}

interface CongestionPoint {
  id: string;
  name: string;
  lat: number;
  lng: number;
  severity: 'low' | 'medium' | 'high';
  currentSpeed: number;
}

interface Patrol {
  id: string;
  lat: number;
  lng: number;
}

interface Event {
  id: string;
  name: string;
  lat: number;
  lng: number;
}

interface Street {
  id: string;
  name: string;
  points: Array<{ x: number; y: number }>;
  type: 'major' | 'secondary';
}

export default function MapView({
  timeFilter,
  eventsMode,
  city,
  onCongestionClick,
}: MapViewProps) {
  // نقاط الازدحام - مواقع واقعية في الرياض
  const [congestionPoints, setCongestionPoints] = useState<CongestionPoint[]>([
    {
      id: 'c1',
      name: 'طريق الملك فهد - تقاطع الملك عبدالعزيز',
      lat: 24.7136,
      lng: 46.6753,
      severity: 'high',
      currentSpeed: 15,
    },
    {
      id: 'c2',
      name: 'تقاطع العليا - طريق الملك فهد',
      lat: 24.8,
      lng: 46.7,
      severity: 'medium',
      currentSpeed: 35,
    },
    {
      id: 'c3',
      name: 'طريق الملك عبدالعزيز - حي الملز',
      lat: 24.75,
      lng: 46.65,
      severity: 'low',
      currentSpeed: 55,
    },
    {
      id: 'c4',
      name: 'مخرج 5 - طريق الملك فهد',
      lat: 24.72,
      lng: 46.68,
      severity: 'high',
      currentSpeed: 20,
    },
    {
      id: 'c5',
      name: 'تقاطع الرياض - الملك فهد',
      lat: 24.76,
      lng: 46.72,
      severity: 'medium',
      currentSpeed: 40,
    },
  ]);

  // الدوريات - مواقع واقعية
  const [patrols] = useState<Patrol[]>([
    { id: 'p1', lat: 24.7136, lng: 46.6753 },
    { id: 'p2', lat: 24.8, lng: 46.7 },
    { id: 'p3', lat: 24.75, lng: 46.65 },
    { id: 'p4', lat: 24.72, lng: 46.68 },
    { id: 'p5', lat: 24.76, lng: 46.72 },
  ]);

  // الفعاليات - مواقع حقيقية
  const [events] = useState<Event[]>([
    {
      id: 'e1',
      name: 'استاد الملك فهد',
      lat: 24.71,
      lng: 46.68,
    },
    {
      id: 'e2',
      name: 'مركز الملك عبدالعزيز الثقافي',
      lat: 24.79,
      lng: 46.72,
    },
  ]);

  // الشوارع الرئيسية - تصميم واقعي
  const [streets] = useState<Street[]>([
    {
      id: 'st1',
      name: 'طريق الملك فهد',
      points: [
        { x: 20, y: 30 },
        { x: 40, y: 35 },
        { x: 60, y: 40 },
        { x: 80, y: 50 },
      ],
      type: 'major',
    },
    {
      id: 'st2',
      name: 'طريق الملك عبدالعزيز',
      points: [
        { x: 30, y: 20 },
        { x: 35, y: 40 },
        { x: 40, y: 60 },
        { x: 45, y: 80 },
      ],
      type: 'major',
    },
    {
      id: 'st3',
      name: 'شارع التخطيط',
      points: [
        { x: 25, y: 50 },
        { x: 50, y: 55 },
        { x: 75, y: 60 },
      ],
      type: 'secondary',
    },
    {
      id: 'st4',
      name: 'طريق الملك سلمان',
      points: [
        { x: 10, y: 45 },
        { x: 35, y: 50 },
        { x: 60, y: 55 },
        { x: 85, y: 60 },
      ],
      type: 'secondary',
    },
    {
      id: 'st5',
      name: 'شارع العليا',
      points: [
        { x: 50, y: 20 },
        { x: 55, y: 45 },
        { x: 60, y: 70 },
      ],
      type: 'secondary',
    },
  ]);

  // محاكاة تغيير الازدحام حسب الوقت
  useEffect(() => {
    if (timeFilter === '+30' || timeFilter === '+60') {
      setCongestionPoints((prev) =>
        prev.map((point) => ({
          ...point,
          severity: point.severity === 'high' ? 'medium' : 'high',
          currentSpeed: Math.max(20, point.currentSpeed - 10),
        }))
      );
    }
  }, [timeFilter]);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high':
        return '#ef4444';
      case 'medium':
        return '#f59e0b';
      case 'low':
        return '#10b981';
      default:
        return '#6b7280';
    }
  };

  const getSeverityLabel = (severity: string) => {
    switch (severity) {
      case 'high':
        return 'ازدحام عالي';
      case 'medium':
        return 'ازدحام متوسط';
      case 'low':
        return 'انسيابي';
      default:
        return 'غير معروف';
    }
  };

  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-100 to-slate-200 relative overflow-hidden">
      {/* SVG Map Container */}
      <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
        <defs>
          {/* Gradient for background */}
          <linearGradient id="mapGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#f1f5f9', stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: '#e2e8f0', stopOpacity: 1 }} />
          </linearGradient>

          {/* Pattern for city blocks */}
          <pattern id="cityGrid" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
            <rect width="100" height="100" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="0.5" />
            <circle cx="20" cy="20" r="2" fill="#94a3b8" opacity="0.3" />
          </pattern>
        </defs>

        {/* Background */}
        <rect width="100%" height="100%" fill="url(#mapGradient)" />
        <rect width="100%" height="100%" fill="url(#cityGrid)" opacity="0.5" />

        {/* Streets/Roads */}
        {streets.map((street) => (
          <g key={street.id}>
            {/* Road line */}
            <polyline
              points={street.points.map((p) => `${p.x}%,${p.y}%`).join(' ')}
              fill="none"
              stroke={street.type === 'major' ? '#475569' : '#94a3b8'}
              strokeWidth={street.type === 'major' ? '2.5' : '1.5'}
              opacity="0.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Road markings for major streets */}
            {street.type === 'major' && (
              <polyline
                points={street.points.map((p) => `${p.x}%,${p.y}%`).join(' ')}
                fill="none"
                stroke="#fbbf24"
                strokeWidth="0.5"
                opacity="0.5"
                strokeDasharray="5,5"
              />
            )}

            {/* Street name label */}
            {street.points.length > 0 && (
              <text
                x={`${street.points[Math.floor(street.points.length / 2)].x}%`}
                y={`${street.points[Math.floor(street.points.length / 2)].y}%`}
                fontSize="10"
                fill="#64748b"
                textAnchor="middle"
                opacity="0.6"
                fontWeight="500"
              >
                {street.name}
              </text>
            )}
          </g>
        ))}
      </svg>

      {/* Interactive Elements Overlay */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Congestion Points */}
        {congestionPoints.map((point) => {
          const x = 30 + (point.lng - 46.6) * 20;
          const y = 40 + (point.lat - 24.7) * 20;

          return (
            <div
              key={point.id}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group pointer-events-auto"
              style={{
                left: `${x}%`,
                top: `${y}%`,
              }}
              onClick={() => onCongestionClick(point.id)}
            >
              {/* Animated Ring */}
              <div
                className="absolute inset-0 rounded-full animate-pulse"
                style={{
                  width: '50px',
                  height: '50px',
                  backgroundColor: getSeverityColor(point.severity),
                  opacity: 0.2,
                  transform: 'translate(-50%, -50%)',
                  left: '50%',
                  top: '50%',
                }}
              />

              {/* Main Circle */}
              <div
                className="absolute w-7 h-7 rounded-full border-3 border-white shadow-lg transform -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2 hover:scale-125 transition-transform"
                style={{
                  backgroundColor: getSeverityColor(point.severity),
                }}
              >
                <AlertCircle className="w-3.5 h-3.5 text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
              </div>

              {/* Tooltip */}
              <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 bg-gray-900 text-white px-3 py-2 rounded-lg text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10 shadow-lg">
                <div className="font-semibold">{point.name}</div>
                <div className="text-gray-300">{getSeverityLabel(point.severity)}</div>
                <div className="text-gray-400">{point.currentSpeed} كم/س</div>
              </div>
            </div>
          );
        })}

        {/* Patrols */}
        {patrols.map((patrol) => {
          const x = 30 + (patrol.lng - 46.6) * 20;
          const y = 40 + (patrol.lat - 24.7) * 20;

          return (
            <div
              key={patrol.id}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 pointer-events-auto"
              style={{
                left: `${x}%`,
                top: `${y}%`,
              }}
            >
              <div className="w-6 h-6 bg-blue-500 rounded-full border-2 border-white shadow-lg flex items-center justify-center hover:scale-110 transition-transform">
                <MapPin className="w-3 h-3 text-white" />
              </div>
            </div>
          );
        })}

        {/* Cameras */}
        <div className="absolute pointer-events-auto" style={{ left: '55%', top: '50%' }}>
          <div className="w-6 h-6 bg-purple-500 rounded-full border-2 border-white shadow-lg flex items-center justify-center hover:scale-110 transition-transform transform -translate-x-1/2 -translate-y-1/2">
            <Camera className="w-3 h-3 text-white" />
          </div>
        </div>

        {/* Events */}
        {eventsMode &&
          events.map((event) => {
            const x = 30 + (event.lng - 46.6) * 20;
            const y = 40 + (event.lat - 24.7) * 20;

            return (
              <div
                key={event.id}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 pointer-events-auto group"
                style={{
                  left: `${x}%`,
                  top: `${y}%`,
                }}
              >
                <div className="w-7 h-7 bg-yellow-400 rounded-full border-2 border-white shadow-lg flex items-center justify-center hover:scale-110 transition-transform">
                  <Flag className="w-3.5 h-3.5 text-gray-900" />
                </div>
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-1 bg-gray-900 text-white px-2 py-1 rounded text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                  {event.name}
                </div>
              </div>
            );
          })}
      </div>

      {/* Legend */}
      <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg p-4 max-w-xs z-20">
        <h3 className="font-semibold text-gray-900 mb-3 text-right text-sm">المفتاح</h3>
        <div className="space-y-2 text-xs">
          <div className="flex items-center gap-2 justify-end">
            <span className="text-gray-700">ازدحام عالي</span>
            <div className="w-4 h-4 rounded-full bg-red-500" />
          </div>
          <div className="flex items-center gap-2 justify-end">
            <span className="text-gray-700">ازدحام متوسط</span>
            <div className="w-4 h-4 rounded-full bg-amber-500" />
          </div>
          <div className="flex items-center gap-2 justify-end">
            <span className="text-gray-700">انسيابي</span>
            <div className="w-4 h-4 rounded-full bg-emerald-500" />
          </div>
          <div className="flex items-center gap-2 justify-end mt-3 pt-3 border-t border-gray-200">
            <span className="text-gray-700">دورية</span>
            <div className="w-4 h-4 rounded-full bg-blue-500" />
          </div>
          <div className="flex items-center gap-2 justify-end">
            <span className="text-gray-700">كاميرا</span>
            <div className="w-4 h-4 rounded-full bg-purple-500" />
          </div>
          <div className="flex items-center gap-2 justify-end">
            <span className="text-gray-700">فعالية</span>
            <div className="w-4 h-4 rounded-full bg-yellow-400" />
          </div>
        </div>
      </div>

      {/* Time Filter Info */}
      <div className="absolute top-4 left-4 bg-white rounded-lg shadow-lg p-3 z-20">
        <p className="text-sm font-medium text-gray-900">
          {timeFilter === 'now'
            ? 'البيانات الحالية'
            : `التنبؤ ${timeFilter}`}{' '}
        </p>
        <p className="text-xs text-gray-500 mt-1">
          {eventsMode && '✓ وضع الفعاليات مفعّل'}
        </p>
      </div>
    </div>
  );
}
