import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { X, Navigation } from 'lucide-react';

interface PatrolPositioningModalProps {
  onClose: () => void;
  onSend: () => void;
}

interface Patrol {
  id: string;
  name: string;
  currentLocation: string;
  suggestedLocation: string;
  estimatedTime: string;
}

export default function PatrolPositioningModal({
  onClose,
  onSend,
}: PatrolPositioningModalProps) {
  const [patrols] = useState<Patrol[]>([
    {
      id: 'p1',
      name: 'دورية 1',
      currentLocation: 'طريق الملك عبدالعزيز',
      suggestedLocation: 'طريق الملك فهد - مخرج 5',
      estimatedTime: '8 دقائق',
    },
    {
      id: 'p2',
      name: 'دورية 2',
      currentLocation: 'تقاطع العليا',
      suggestedLocation: 'طريق الملك فهد - مخرج 6',
      estimatedTime: '12 دقيقة',
    },
    {
      id: 'p3',
      name: 'دورية 3',
      currentLocation: 'حي الملز',
      suggestedLocation: 'طريق الملك فهد - مخرج 4',
      estimatedTime: '15 دقيقة',
    },
  ]);

  const [isLoading, setIsLoading] = useState(false);

  const handleSend = () => {
    setIsLoading(true);
    setTimeout(() => {
      onSend();
      setIsLoading(false);
    }, 500);
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="flex flex-row items-center justify-between">
          <DialogClose asChild>
            <button className="rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground">
              <X className="h-4 w-4" />
              <span className="sr-only">Close</span>
            </button>
          </DialogClose>
          <DialogTitle className="text-right">خطة تمركز الدوريات الرتيبة</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Mini Map Visualization */}
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 h-64 relative overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <Navigation className="w-12 h-12 text-indigo-600 mx-auto mb-2 opacity-50" />
                <p className="text-gray-600 text-sm">خريطة توضيحية لمواقع الدوريات</p>
              </div>
            </div>

            {/* Patrol Positions */}
            <div className="absolute inset-0 flex items-center justify-around px-8">
              {patrols.map((patrol, idx) => (
                <div key={patrol.id} className="flex flex-col items-center">
                  {/* Current Position */}
                  <div className="w-6 h-6 bg-blue-500 rounded-full border-2 border-white shadow-lg" />
                  <div className="text-xs text-blue-700 font-medium mt-1">
                    {patrol.name}
                  </div>
                  {/* Arrow */}
                  <div className="text-lg text-gray-400 my-1">↓</div>
                  {/* Suggested Position */}
                  <div className="w-6 h-6 bg-green-500 rounded-full border-2 border-white shadow-lg" />
                </div>
              ))}
            </div>
          </div>

          {/* Patrol Details */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3 text-right">
              تفاصيل التمركز
            </h3>
            <div className="space-y-2">
              {patrols.map((patrol) => (
                <div
                  key={patrol.id}
                  className="bg-gray-50 border border-gray-200 rounded-lg p-4"
                >
                  <div className="flex items-start justify-between mb-2">
                    <span className="text-xs font-medium text-gray-500 bg-gray-200 px-2 py-1 rounded">
                      {patrol.estimatedTime}
                    </span>
                    <h4 className="font-semibold text-gray-900">{patrol.name}</h4>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="text-right">
                      <p className="text-xs text-gray-600 mb-1">الموقع الحالي</p>
                      <p className="font-medium text-gray-900">
                        {patrol.currentLocation}
                      </p>
                    </div>
                    <div className="text-right border-r-2 border-gray-300 pr-4">
                      <p className="text-xs text-gray-600 mb-1">الموقع المقترح</p>
                      <p className="font-medium text-green-700">
                        {patrol.suggestedLocation}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Manual Edit Option */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <p className="text-sm text-blue-800 text-right">
              <strong>ملاحظة:</strong> يمكنك تعديل المواقع المقترحة يدويًا بسحب النقاط على
              الخريطة قبل الإرسال
            </p>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4 border-t border-gray-200">
            <Button
              variant="outline"
              onClick={onClose}
              disabled={isLoading}
              className="flex-1"
            >
              إلغاء
            </Button>
            <Button
              onClick={handleSend}
              disabled={isLoading}
              className="flex-1"
            >
              {isLoading ? 'جاري الإرسال...' : 'تأكيد وإرسال للخدمات الميدانية'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
