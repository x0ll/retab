import { useState } from 'react';
import { useAuth } from '@/_core/hooks/useAuth';
import { trpc } from '@/lib/trpc';
import DashboardHeader from '@/components/DashboardHeader';
import MapView from '@/components/MapView';
import AlertsPanel from '@/components/AlertsPanel';
import MetricsPanel from '@/components/MetricsPanel';
import CongestionModal from '@/components/CongestionModal';
import PatrolPositioningModal from '@/components/PatrolPositioningModal';
import { toast } from 'sonner';

export default function Dashboard() {
  const { user, isAuthenticated } = useAuth();
  const logoutMutation = trpc.auth.logout.useMutation();

  const [selectedTimeFilter, setSelectedTimeFilter] = useState('now');
  const [showEventsMode, setShowEventsMode] = useState(false);
  const [selectedCity, setSelectedCity] = useState('الرياض');
  const [selectedCongestion, setSelectedCongestion] = useState<string | null>(null);
  const [showPatrolModal, setShowPatrolModal] = useState(false);

  const handleLogout = async () => {
    try {
      await logoutMutation.mutateAsync();
      toast.success('تم تسجيل الخروج');
      window.location.href = '/login';
    } catch (error) {
      toast.error('حدث خطأ أثناء تسجيل الخروج');
    }
  };

  const handleSuggestAction = (congestionId: string) => {
    setSelectedCongestion(congestionId);
  };

  const handleSuggestPatrolPositioning = () => {
    setShowPatrolModal(true);
  };

  const handleSendToField = () => {
    toast.success('تم إرسال المهام للدوريات الميدانية بنجاح');
    setShowPatrolModal(false);
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col" dir="rtl">
      <DashboardHeader
        user={user}
        selectedCity={selectedCity}
        onCityChange={setSelectedCity}
        selectedTimeFilter={selectedTimeFilter}
        onTimeFilterChange={setSelectedTimeFilter}
        showEventsMode={showEventsMode}
        onEventsToggle={setShowEventsMode}
        onLogout={handleLogout}
      />

      <div className="flex flex-1 gap-4 p-4 overflow-hidden">
        <div className="flex-1 rounded-lg overflow-hidden shadow-lg">
          <MapView
            timeFilter={selectedTimeFilter}
            eventsMode={showEventsMode}
            city={selectedCity}
            onCongestionClick={handleSuggestAction}
          />
        </div>

        <div className="w-96 flex flex-col gap-4 overflow-y-auto">
          <AlertsPanel
            onAlertClick={handleSuggestAction}
            onSuggestAction={handleSuggestAction}
          />
          <MetricsPanel />
        </div>
      </div>

      {selectedCongestion && (
        <CongestionModal
          congestionId={selectedCongestion}
          onClose={() => setSelectedCongestion(null)}
          onSuggestPatrolPositioning={handleSuggestPatrolPositioning}
        />
      )}

      {showPatrolModal && (
        <PatrolPositioningModal
          onClose={() => setShowPatrolModal(false)}
          onSend={handleSendToField}
        />
      )}
    </div>
  );
}
