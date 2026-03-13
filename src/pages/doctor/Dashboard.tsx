import { useEffect, useState } from 'react';
import { 
  Users, PawPrint, Calendar, Activity, 
  Clock, CheckCircle2
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useDashboardStats } from '@/context/DataContext';
import { useAppointmentManagement } from '@/context/DataContext';
import { formatDate, formatTime } from '@/hooks/useStorage';
import type { Appointment } from '@/types';

export default function DoctorDashboard() {
  const { getStats } = useDashboardStats();
  const { getTodayAppointments, getPendingAppointments, updateAppointment } = useAppointmentManagement();
  
  const [stats, setStats] = useState({
    totalClients: 0,
    totalPets: 0,
    todayAppointments: 0,
    pendingAppointments: 0,
  });
  const [todayApps, setTodayApps] = useState<Appointment[]>([]);
  const [pendingApps, setPendingApps] = useState<Appointment[]>([]);

  useEffect(() => {
    const dashboardStats = getStats();
    setStats({
      totalClients: dashboardStats.totalClients,
      totalPets: dashboardStats.totalPets,
      todayAppointments: dashboardStats.todayAppointments,
      pendingAppointments: dashboardStats.pendingAppointments,
    });
    setTodayApps(getTodayAppointments());
    setPendingApps(getPendingAppointments());
  }, []);

  const handleApprove = (id: string) => {
    updateAppointment(id, { status: 'approved' });
    setPendingApps(getPendingAppointments());
  };

  const handleReject = (id: string) => {
    updateAppointment(id, { status: 'cancelled' });
    setPendingApps(getPendingAppointments());
  };

  const statCards = [
    {
      title: 'Total Clients',
      value: stats.totalClients,
      icon: Users,
      color: 'bg-blue-500',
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
  ];

  const getStatusClass = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-700';
      case 'completed':
        return 'bg-blue-100 text-blue-700';
      case 'cancelled':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-yellow-100 text-yellow-700';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-[#2c3f50]">Doctor Dashboard</h1>
        <p className="text-[#666666]">Welcome back! Here is your schedule for today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <Card key={index}>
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
          );
        })}
      </div>

      {/* Today's Appointments */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg text-[#2c3f50] flex items-center gap-2">
            <Clock className="w-5 h-5 text-[#ff6b6b]" />
            Today's Appointments
          </CardTitle>
        </CardHeader>
        <CardContent>
          {todayApps.length > 0 ? (
            <div className="space-y-3">
              {todayApps.map((appointment) => (
                <div
                  key={appointment.id}
                  className="flex items-center justify-between p-4 bg-[#f4f7f6] rounded-lg"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-[#2c3f50] rounded-full flex items-center justify-center">
                      <span className="text-white font-semibold">
                        {appointment.time.split(':')[0]}
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold text-[#2c3f50]">
                        {formatTime(appointment.time)}
                      </p>
                      <p className="text-sm text-[#666666]">{appointment.reason}</p>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusClass(appointment.status)}`}>
                    {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-[#666666]">No appointments scheduled for today</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Pending Appointments */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg text-[#2c3f50] flex items-center gap-2">
            <Activity className="w-5 h-5 text-[#ff6b6b]" />
            Pending Approvals
          </CardTitle>
        </CardHeader>
        <CardContent>
          {pendingApps.length > 0 ? (
            <div className="space-y-3">
              {pendingApps.map((appointment) => (
                <div
                  key={appointment.id}
                  className="flex items-center justify-between p-4 bg-[#f4f7f6] rounded-lg"
                >
                  <div>
                    <p className="font-semibold text-[#2c3f50]">
                      {formatDate(appointment.date)} at {formatTime(appointment.time)}
                    </p>
                    <p className="text-sm text-[#666666]">{appointment.reason}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleApprove(appointment.id)}
                      className="px-3 py-1 bg-green-500 text-white rounded-lg text-sm hover:bg-green-600 transition-colors"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => handleReject(appointment.id)}
                      className="px-3 py-1 bg-red-500 text-white rounded-lg text-sm hover:bg-red-600 transition-colors"
                    >
                      Reject
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <CheckCircle2 className="w-12 h-12 text-green-300 mx-auto mb-3" />
              <p className="text-[#666666]">No pending appointments</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
