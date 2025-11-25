import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { X, TrendingDown, AlertTriangle } from 'lucide-react';
import { toast } from 'sonner';

interface CongestionModalProps {
  congestionId: string;
  onClose: () => void;
  onSuggestPatrolPositioning: () => void;
}

export default function CongestionModal({
  congestionId,
  onClose,
  onSuggestPatrolPositioning,
}: CongestionModalProps) {
  const [isLoading, setIsLoading] = useState(false);

  // Mock data for the congestion point
  const congestionData = {
    id: congestionId,
    title: 'طريق الملك فهد - اتجاه الشمال',
    currentStatus: 'ازدحام مرتفع',
    currentSeverity: 'high',
    forecast30min: 'سيستمر الازدحام مرتفعاً',
    probableCause: 'فعالية قريبة - مباراة في استاد الملك فهد بعد ساعة',
    speedHistory: [
      { time: '0', speed: 45 },
      { time: '10', speed: 38 },
      { time: '20', speed: 28 },
      { time: '30', speed: 18 },
      { time: '40', speed: 15 },
      { time: '50', speed: 12 },
      { time: '60', speed: 15 },
    ],
  };

  const handleSuggestAlternativeRoutes = () => {
    setIsLoading(true);
    setTimeout(() => {
      toast.success('تم اقتراح مسارات بديلة للسائقين');
      setIsLoading(false);
    }, 500);
  };

  const handleSendAlert = () => {
    setIsLoading(true);
    setTimeout(() => {
      toast.success('تم إرسال تنبيه للدوريات القريبة');
      setIsLoading(false);
    }, 500);
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="flex flex-row items-center justify-between">
          <DialogClose asChild>
            <button className="rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground">
              <X className="h-4 w-4" />
              <span className="sr-only">Close</span>
            </button>
          </DialogClose>
          <DialogTitle className="text-right">{congestionData.title}</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Current Status */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-xs text-red-600 mb-1">الحالة الحالية</p>
              <p className="text-lg font-bold text-red-700">
                {congestionData.currentStatus}
              </p>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-xs text-blue-600 mb-1">التنبؤ (30 دقيقة)</p>
              <p className="text-sm font-medium text-blue-700">
                {congestionData.forecast30min}
              </p>
            </div>
          </div>

          {/* Probable Cause */}
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
            <div className="flex gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-amber-900">السبب المحتمل</p>
                <p className="text-sm text-amber-800 mt-1">
                  {congestionData.probableCause}
                </p>
              </div>
            </div>
          </div>

          {/* Speed Chart */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3 text-right">
              سرعة التدفق (آخر 60 دقيقة)
            </h3>
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-end justify-between h-32 gap-1">
                {congestionData.speedHistory.map((point, idx) => (
                  <div
                    key={idx}
                    className="flex-1 flex flex-col items-center"
                    title={`${point.speed} كم/س`}
                  >
                    <div
                      className={`w-full rounded-t transition-all ${
                        point.speed > 40
                          ? 'bg-green-500'
                          : point.speed > 25
                            ? 'bg-amber-500'
                            : 'bg-red-500'
                      }`}
                      style={{
                        height: `${(point.speed / 60) * 100}%`,
                        minHeight: '2px',
                      }}
                    />
                    <span className="text-xs text-gray-500 mt-2">{point.time}</span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between text-xs text-gray-500 mt-2">
                <span>0 كم/س</span>
                <span>60 كم/س</span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-3 pt-4 border-t border-gray-200">
            <h3 className="text-sm font-semibold text-gray-900 text-right">
              الإجراءات المقترحة
            </h3>
            <div className="grid grid-cols-1 gap-2">
              <Button
                onClick={onSuggestPatrolPositioning}
                disabled={isLoading}
                className="w-full justify-center"
              >
                اقتراح تمركز دوريات
              </Button>
              <Button
                variant="outline"
                onClick={handleSuggestAlternativeRoutes}
                disabled={isLoading}
                className="w-full justify-center"
              >
                اقتراح مسارات بديلة
              </Button>
              <Button
                variant="outline"
                onClick={handleSendAlert}
                disabled={isLoading}
                className="w-full justify-center"
              >
                إرسال تنبيه للدوريات القريبة
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
