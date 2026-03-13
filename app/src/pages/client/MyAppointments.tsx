import { useEffect, useState } from 'react';
import { Calendar, PawPrint, Plus } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/context/AuthContext';
import { useClientManagement, usePetManagement, useAppointmentManagement } from '@/context/DataContext';
import { formatDate, formatTime } from '@/hooks/useStorage';
import { Link } from 'react-router-dom';
import type { Appointment } from '@/types';

export default function MyAppointments() {
  const { user } = useAuth();
  const { getClientByUserId } = useClientManagement();
  const { getPetById } = usePetManagement();
  const { getAppointmentsByClientId, updateAppointment } = useAppointmentManagement();
  
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'past'>('all');

  useEffect(() => {
    if (user) {
      const client = getClientByUserId(user.id);
      if (client) {
        setAppointments(getAppointmentsByClientId(client.id));
      }
    }
  }, [user]);

  const filteredAppointments = appointments.filter((apt) => {
    const aptDate = new Date(apt.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (filter === 'upcoming') {
      return aptDate >= today && (apt.status === 'approved' || apt.status === 'pending');
    } else if (filter === 'past') {
      return aptDate < today || apt.status === 'completed' || apt.status === 'cancelled';
    }
    return true;
  }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const handleCancel = (id: string) => {
    updateAppointment(id, { status: 'cancelled' });
    setAppointments(appointments.map(apt => 
      apt.id === id ? { ...apt, status: 'cancelled' } : apt
    ));
  };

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
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#2c3f50]">My Appointments</h1>
          <p className="text-[#666666]">View and manage your appointments.</p>
        </div>
        <Link to="/book-appointment">
          <Button className="bg-[#ff6b6b] hover:bg-[#ff5252] text-white">
            <Plus className="w-4 h-4 mr-2" />
            Book Appointment
          </Button>
        </Link>
      </div>

      {/* Filters */}
      <div className="flex gap-2">
        {(['all', 'upcoming', 'past'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${
              filter === f
                ? 'bg-[#ff6b6b] text-white'
                : 'bg-white text-[#666666] hover:bg-gray-100 border'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Appointments List */}
      <div className="space-y-3">
        {filteredAppointments.map((appointment) => {
          const pet = getPetById(appointment.petId);
          return (
            <Card key={appointment.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#ff6b6b]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Calendar className="w-6 h-6 text-[#ff6b6b]" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-semibold text-[#2c3f50]">
                          {formatDate(appointment.date)} at {formatTime(appointment.time)}
                        </p>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusClass(appointment.status)}`}>
                          {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                        </span>
                      </div>
                      <p className="text-[#666666] mb-2">{appointment.reason}</p>
                      <div className="flex items-center gap-2 text-sm text-[#666666]">
                        <PawPrint className="w-4 h-4" />
                        {pet?.name || 'Unknown Pet'} ({pet?.species})
                      </div>
                    </div>
                  </div>

                  {(appointment.status === 'pending' || appointment.status === 'approved') && (
                    new Date(appointment.date) >= new Date() && (
                      <button
                        onClick={() => handleCancel(appointment.id)}
                        className="px-4 py-2 border border-red-500 text-red-500 rounded-lg text-sm hover:bg-red-50 transition-colors"
                      >
                        Cancel
                      </button>
                    )
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredAppointments.length === 0 && (
        <div className="text-center py-12">
          <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-[#2c3f50]">No appointments found</h3>
          <p className="text-[#666666] mb-4">
            {filter === 'all' ? 'You have not booked any appointments yet' : `No ${filter} appointments`}
          </p>
          <Link to="/book-appointment">
            <Button className="bg-[#ff6b6b] hover:bg-[#ff5252] text-white">
              <Plus className="w-4 h-4 mr-2" />
              Book Appointment
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
}
