import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AlertCircle, MapPin, Clock } from 'lucide-react';

interface Alert {
  id: string;
  title: string;
  location: string;
  time: string;
  severity: 'high' | 'medium' | 'low';
  description: string;
}

interface AlertsPanelProps {
  onAlertClick: (alertId: string) => void;
  onSuggestAction: (alertId: string) => void;
}

export default function AlertsPanel({ onAlertClick, onSuggestAction }: AlertsPanelProps) {
  const [alerts] = useState<Alert[]>([
    {
      id: 'a1',
      title: 'توقع ازدحام عالي',
      location: 'طريق الملك فهد - قرب مخرج 5',
      time: 'خلال 20 دقيقة',
      severity: 'high',
      description: 'تنبؤ بازدحام عالي بسبب مباراة كرة قدم قادمة',
    },
    {
      id: 'a2',
      title: 'ازدحام متوسط',
      location: 'تقاطع العليا',
      time: 'الآن',
      severity: 'medium',
      description: 'ازدحام متوسط في المنطقة الوسطى',
    },
    {
      id: 'a3',
      title: 'حادث مرور',
      location: 'طريق الملك عبدالعزيز',
      time: 'قبل 5 دقائق',
      severity: 'high',
      description: 'تصادم بين مركبتين يسبب انسداد جزئي',
    },
  ]);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high':
        return 'bg-red-50 border-red-200';
      case 'medium':
        return 'bg-amber-50 border-amber-200';
      case 'low':
        return 'bg-green-50 border-green-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  const getSeverityBadgeColor = (severity: string) => {
    switch (severity) {
      case 'high':
        return 'bg-red-100 text-red-800';
      case 'medium':
        return 'bg-amber-100 text-amber-800';
      case 'low':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getSeverityLabel = (severity: string) => {
    switch (severity) {
      case 'high':
        return 'حرج';
      case 'medium':
        return 'متوسط';
      case 'low':
        return 'منخفض';
      default:
        return 'غير معروف';
    }
  };

  return (
    <Card className="h-fit">
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          <AlertCircle className="w-5 h-5 text-red-600" />
          <CardTitle className="text-right">تنبيهات رتيب الآن</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {alerts.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-500 text-sm">لا توجد تنبيهات حالياً</p>
          </div>
        ) : (
          alerts.map((alert) => (
            <div
              key={alert.id}
              className={`p-3 rounded-lg border-2 transition-all hover:shadow-md cursor-pointer ${getSeverityColor(
                alert.severity
              )}`}
              onClick={() => onAlertClick(alert.id)}
            >
              {/* Alert Header */}
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900 text-right text-sm">
                    {alert.title}
                  </h4>
                </div>
                <span
                  className={`px-2 py-1 rounded text-xs font-medium whitespace-nowrap ${getSeverityBadgeColor(
                    alert.severity
                  )}`}
                >
                  {getSeverityLabel(alert.severity)}
                </span>
              </div>

              {/* Alert Details */}
              <div className="space-y-1 mb-3 text-sm">
                <div className="flex items-center gap-2 text-gray-700 justify-end">
                  <span>{alert.location}</span>
                  <MapPin className="w-4 h-4 flex-shrink-0" />
                </div>
                <div className="flex items-center gap-2 text-gray-600 justify-end">
                  <span>{alert.time}</span>
                  <Clock className="w-4 h-4 flex-shrink-0" />
                </div>
              </div>

              {/* Description */}
              <p className="text-xs text-gray-600 mb-3 text-right">
                {alert.description}
              </p>

              {/* Actions */}
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  className="flex-1 text-xs"
                  onClick={(e) => {
                    e.stopPropagation();
                    onAlertClick(alert.id);
                  }}
                >
                  عرض على الخريطة
                </Button>
                <Button
                  size="sm"
                  className="flex-1 text-xs"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSuggestAction(alert.id);
                  }}
                >
                  اقتراح إجراء
                </Button>
              </div>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}
