import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertCircle, Zap, Calendar, TrendingUp } from 'lucide-react';

export default function MetricsPanel() {
  const metrics = [
    {
      label: 'النقاط الحرجة',
      value: '3',
      icon: AlertCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
    },
    {
      label: 'متوسط زمن الاستجابة',
      value: '7 دقائق',
      icon: Zap,
      color: 'text-amber-600',
      bgColor: 'bg-amber-50',
    },
    {
      label: 'الفعاليات الجارية',
      value: '2',
      icon: Calendar,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      label: 'مؤشر رتابة الحركة',
      value: '72/100',
      icon: TrendingUp,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
  ];

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-right">المؤشرات الرئيسية</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <div
              key={index}
              className={`p-3 rounded-lg ${metric.bgColor} border border-gray-200`}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-xs text-gray-600 text-right">{metric.label}</p>
                  <p className={`text-lg font-bold ${metric.color} text-right`}>
                    {metric.value}
                  </p>
                </div>
                <Icon className={`w-6 h-6 ${metric.color} flex-shrink-0`} />
              </div>
            </div>
          );
        })}

        {/* Traffic Rhythm Index Details */}
        <div className="mt-4 pt-4 border-t border-gray-200">
          <h4 className="text-sm font-semibold text-gray-900 text-right mb-2">
            حالة الحشود
          </h4>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">منخفض (0-30)</span>
              <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-red-500" style={{ width: '0%' }} />
              </div>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">متوسط (30-70)</span>
              <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-amber-500" style={{ width: '30%' }} />
              </div>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">مرتفع (70-100)</span>
              <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-green-500" style={{ width: '72%' }} />
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
