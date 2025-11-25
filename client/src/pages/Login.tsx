import { useState } from 'react';
import { useAuth, UserRole } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { useLocation } from 'wouter';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const [, setLocation] = useLocation();

  const roles: { id: UserRole; label: string; description: string }[] = [
    {
      id: 'operations',
      label: 'غرفة العمليات',
      description: 'لوحة التحكم الرئيسية لمراقبة المدينة',
    },
    {
      id: 'field_officer',
      label: 'ضابط ميداني',
      description: 'تطبيق الدوريات الميدانية',
    },
    {
      id: 'report_manager',
      label: 'مسؤول التقارير',
      description: 'عرض التقارير والتحليلات',
    },
  ];

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!username || !password || !selectedRole) {
      toast.error('يرجى ملء جميع الحقول واختيار الدور');
      return;
    }

    setIsLoading(true);
    try {
      await login(username, password, selectedRole);
      toast.success('تم تسجيل الدخول بنجاح');
      setLocation('/');
    } catch (error) {
      toast.error('فشل تسجيل الدخول. يرجى المحاولة مجددًا');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo and Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-600 rounded-lg mb-4">
            <span className="text-2xl font-bold text-white">رتيب</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">رتيب</h1>
          <p className="text-gray-600 mt-2">المنصة الذكية لتنظيم الحركة والحشود</p>
        </div>

        {/* Login Form */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>تسجيل الدخول</CardTitle>
            <CardDescription>أدخل بيانات حسابك للمتابعة</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  اسم المستخدم
                </label>
                <Input
                  type="text"
                  placeholder="أدخل اسم المستخدم"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  disabled={isLoading}
                  dir="rtl"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  كلمة المرور
                </label>
                <Input
                  type="password"
                  placeholder="أدخل كلمة المرور"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isLoading}
                  dir="rtl"
                />
              </div>

              <Button
                type="submit"
                disabled={isLoading || !selectedRole}
                className="w-full"
              >
                {isLoading ? 'جاري التحقق...' : 'دخول'}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Role Selection */}
        <div>
          <h3 className="text-sm font-medium text-gray-700 mb-3">اختر دورك:</h3>
          <div className="space-y-2">
            {roles.map((role) => (
              <button
                key={role.id}
                onClick={() => setSelectedRole(role.id)}
                className={`w-full p-3 rounded-lg border-2 transition-all text-right ${
                  selectedRole === role.id
                    ? 'border-indigo-600 bg-indigo-50'
                    : 'border-gray-200 bg-white hover:border-indigo-300'
                }`}
                disabled={isLoading}
              >
                <div className="font-medium text-gray-900">{role.label}</div>
                <div className="text-sm text-gray-600">{role.description}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Demo Credentials */}
        <div className="mt-6 p-3 bg-blue-50 rounded-lg border border-blue-200">
          <p className="text-xs text-blue-800 text-center">
            <strong>بيانات تجريبية:</strong> أي اسم مستخدم وكلمة مرور
          </p>
        </div>
      </div>
    </div>
  );
}
