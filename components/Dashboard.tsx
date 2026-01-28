'use client';

import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { TrendingUp, AlertCircle, CheckCircle, Clock } from 'lucide-react';

interface DashboardProps {
  userPhone: string;
}

export default function Dashboard({ userPhone }: DashboardProps) {
  const [userData, setUserData] = useState<any>(null);
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await fetch(`/api/dashboard?phone=${userPhone}`);
      const data = await response.json();
      setUserData(data.user);
      setStats(data.stats);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    }
    setLoading(false);
  };

  if (loading) {
    return <div className="text-center py-12">Loading...</div>;
  }

  return (
    <div className="space-y-8">
      {/* Welcome Card */}
      <Card className="p-8 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
        <h2 className="text-3xl font-bold mb-2">नमस्ते, {userData?.name || 'User'}!</h2>
        <p className="text-blue-100">आपका स्वागत है SAHAYOG में</p>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon={<TrendingUp className="w-8 h-8 text-green-600" />}
          label="कुल आय"
          value={`₹${stats?.totalEarnings || 0}`}
          color="green"
        />
        <StatCard
          icon={<CheckCircle className="w-8 h-8 text-blue-600" />}
          label="पूर्ण किए गए काम"
          value={stats?.completedJobs || 0}
          color="blue"
        />
        <StatCard
          icon={<Clock className="w-8 h-8 text-yellow-600" />}
          label="चल रहे काम"
          value={stats?.activeJobs || 0}
          color="yellow"
        />
        <StatCard
          icon={<AlertCircle className="w-8 h-8 text-red-600" />}
          label="खुली शिकायतें"
          value={stats?.openGrievances || 0}
          color="red"
        />
      </div>

      {/* Recent Activity */}
      <Card className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4">हाल की गतिविधि</h3>
        <div className="space-y-4">
          <ActivityItem
            title="खेती का काम - दिन 3/5"
            description="₹500/दिन • 2 दिन बाकी"
            status="active"
          />
          <ActivityItem
            title="कौशल प्रशिक्षण शुरू किया"
            description="डिजिटल साक्षरता • 30% पूर्ण"
            status="progress"
          />
          <ActivityItem
            title="शिकायत समाधान"
            description="मजदूरी में देरी • 3 दिन पहले समाधान"
            status="resolved"
          />
        </div>
      </Card>

      {/* Quick Actions */}
      <Card className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4">त्वरित कार्य</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Button className="w-full bg-green-600 hover:bg-green-700 text-white py-6">
            नई नौकरी खोजें
          </Button>
          <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-6">
            कौशल सीखें
          </Button>
          <Button className="w-full bg-red-600 hover:bg-red-700 text-white py-6">
            शिकायत दर्ज करें
          </Button>
          <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white py-6">
            योजनाएं देखें
          </Button>
        </div>
      </Card>

      {/* Grievance Promise */}
      <Card className="p-6 bg-gradient-to-r from-orange-50 to-red-50 border-l-4 border-orange-500">
        <h3 className="text-lg font-bold text-gray-900 mb-2">5-दिन की शिकायत प्रतिश्रुति</h3>
        <p className="text-gray-700">
          हम सभी शिकायतों को 5 दिन के भीतर पूरी पारदर्शिता के साथ हल करने का वादा करते हैं।
        </p>
      </Card>

      {/* User Info */}
      <Card className="p-6 bg-gray-50">
        <h3 className="text-lg font-bold text-gray-900 mb-4">आपकी जानकारी</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-gray-600">फोन नंबर</p>
            <p className="font-semibold text-gray-900">{userData?.phone_number}</p>
          </div>
          <div>
            <p className="text-gray-600">भाषा</p>
            <p className="font-semibold text-gray-900">हिंदी</p>
          </div>
          <div>
            <p className="text-gray-600">राज्य</p>
            <p className="font-semibold text-gray-900">{userData?.state || 'Not set'}</p>
          </div>
          <div>
            <p className="text-gray-600">जिला</p>
            <p className="font-semibold text-gray-900">{userData?.district || 'Not set'}</p>
          </div>
        </div>
      </Card>
    </div>
  );
}

function StatCard({ icon, label, value, color }: any) {
  const colorClasses = {
    green: 'bg-green-50 border-green-200',
    blue: 'bg-blue-50 border-blue-200',
    yellow: 'bg-yellow-50 border-yellow-200',
    red: 'bg-red-50 border-red-200',
  };

  return (
    <Card className={`p-6 border-2 ${colorClasses[color as keyof typeof colorClasses]}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm font-medium">{label}</p>
          <p className="text-2xl font-bold text-gray-900 mt-2">{value}</p>
        </div>
        {icon}
      </div>
    </Card>
  );
}

function ActivityItem({ title, description, status }: any) {
  const statusColors = {
    active: 'bg-blue-100 text-blue-800',
    progress: 'bg-yellow-100 text-yellow-800',
    resolved: 'bg-green-100 text-green-800',
  };

  return (
    <div className="flex items-start justify-between p-4 bg-gray-50 rounded-lg">
      <div>
        <p className="font-semibold text-gray-900">{title}</p>
        <p className="text-sm text-gray-600 mt-1">{description}</p>
      </div>
      <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[status as keyof typeof statusColors]}`}>
        {status === 'active' ? 'चल रहा है' : status === 'progress' ? 'प्रगति' : 'समाधान'}
      </span>
    </div>
  );
}
