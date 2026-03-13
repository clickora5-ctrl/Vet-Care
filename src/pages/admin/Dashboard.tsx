import { useEffect, useState } from 'react';
import { 
  Users, PawPrint, Calendar, DollarSign,
  TrendingUp, Activity, UserPlus 
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useDashboardStats } from '@/context/DataContext';
import { useUserManagement } from '@/context/AuthContext';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export default function AdminDashboard() {
  const { getStats } = useDashboardStats();
  const { getDoctors } = useUserManagement();
  
  const [stats, setStats] = useState({
    totalClients: 0,
    totalPets: 0,
    totalAppointments: 0,
    todayAppointments: 0,
    pendingAppointments: 0,
    totalDoctors: 0,
    monthlyRevenue: 0,
  });

  useEffect(() => {
    const dashboardStats = getStats();
    const doctors = getDoctors();
    setStats({
      ...dashboardStats,
      totalDoctors: doctors.length,
    });
  }, []);

  const statCards = [
    {
      title: 'Total Doctors',
      value: stats.totalDoctors,
      icon: UserPlus,
      color: 'bg-blue-500',
      link: '/admin/doctors',
    },
    {
      title: 'Total Clients',
      value: stats.totalClients,
      icon: Users,
      color: 'bg-green-500',
    },
    {
      title: 'Total Pets',
      value: stats.totalPets,
      icon: PawPrint,
      color: 'bg-purple-500',
    },
    {
      title: "Today's Appointments",
      value: stats.todayAppointments,
      icon: Calendar,
      color: 'bg-orange-500',
    },
    {
      title: 'Pending Appointments',
      value: stats.pendingAppointments,
      icon: Activity,
      color: 'bg-yellow-500',
    },
    {
      title: 'Monthly Revenue',
      value: `Rs ${stats.monthlyRevenue?.toLocaleString() || 0}`,
      icon: DollarSign,
      color: 'bg-emerald-500',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#2c3f50]">Admin Dashboard</h1>
          <p className="text-[#666666]">Welcome back! Here is what is happening today.</p>
        </div>
        <Link to="/admin/doctors">
          <Button className="bg-[#ff6b6b] hover:bg-[#ff5252] text-white">
            <UserPlus className="w-4 h-4 mr-2" />
            Add Doctor
          </Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {statCards.map((card, index) => {
          const Icon = card.icon;
          const CardWrapper = card.link ? Link : 'div';
          return (
            <CardWrapper key={index} to={card.link || '#'}>
              <Card className={`hover:shadow-md transition-shadow ${card.link ? 'cursor-pointer' : ''}`}>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-[#666666]">
                    {card.title}
                  </CardTitle>
                  <div className={`w-10 h-10 ${card.color} rounded-lg flex items-center justify-center`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-[#2c3f50]">{card.value}</div>
                </CardContent>
              </Card>
            </CardWrapper>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg text-[#2c3f50]">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Link to="/admin/doctors">
              <Button variant="outline" className="w-full justify-start">
                <UserPlus className="w-4 h-4 mr-2" />
                Manage Doctors
              </Button>
            </Link>
            <Link to="/admin/settings">
              <Button variant="outline" className="w-full justify-start">
                <Activity className="w-4 h-4 mr-2" />
                Clinic Settings
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg text-[#2c3f50]">System Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[#666666]">System</span>
                <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">Operational</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#666666]">Database</span>
                <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">Connected</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#666666]">Last Backup</span>
                <span className="text-sm text-[#333333]">Today, 3:00 AM</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg text-[#2c3f50]">Platform Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-[#f4f7f6] rounded-xl">
              <TrendingUp className="w-8 h-8 text-[#ff6b6b] mx-auto mb-2" />
              <p className="text-2xl font-bold text-[#2c3f50]">{stats.totalAppointments}</p>
              <p className="text-sm text-[#666666]">Total Appointments</p>
            </div>
            <div className="text-center p-4 bg-[#f4f7f6] rounded-xl">
              <Users className="w-8 h-8 text-[#ff6b6b] mx-auto mb-2" />
              <p className="text-2xl font-bold text-[#2c3f50]">{stats.totalClients}</p>
              <p className="text-sm text-[#666666]">Registered Clients</p>
            </div>
            <div className="text-center p-4 bg-[#f4f7f6] rounded-xl">
              <PawPrint className="w-8 h-8 text-[#ff6b6b] mx-auto mb-2" />
              <p className="text-2xl font-bold text-[#2c3f50]">{stats.totalPets}</p>
              <p className="text-sm text-[#666666]">Pets Registered</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
