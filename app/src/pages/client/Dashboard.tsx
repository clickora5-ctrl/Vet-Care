import { useEffect, useState } from 'react';
import { 
  PawPrint, Calendar, FileText, Clock
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/context/AuthContext';
import { useClientManagement, usePetManagement, useAppointmentManagement } from '@/context/DataContext';
import { formatDate, formatTime } from '@/hooks/useStorage';
import { Link } from 'react-router-dom';

export default function ClientDashboard() {
  const { user } = useAuth();
  const { getClientByUserId } = useClientManagement();
  const { getPetsByClientId } = usePetManagement();
  const { getAppointmentsByClientId } = useAppointmentManagement();
  
  const [client, setClient] = useState(() => getClientByUserId(user?.id || ''));
  const [pets, setPets] = useState(() => client ? getPetsByClientId(client.id) : []);
  const [appointments, setAppointments] = useState(() => client ? getAppointmentsByClientId(client.id) : []);

  useEffect(() => {
    if (user) {
      const c = getClientByUserId(user.id);
      if (c) {
        setClient(c);
        setPets(getPetsByClientId(c.id));
        setAppointments(getAppointmentsByClientId(c.id));
      }
    }
  }, [user]);

  const upcomingAppointments = appointments
    .filter(apt => apt.status === 'approved' || apt.status === 'pending')
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 3);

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
        <h1 className="text-2xl font-bold text-[#2c3f50]">Welcome, {user?.name}!</h1>
        <p className="text-[#666666]">Here is an overview of your pets and appointments.</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-[#666666]">
              My Pets
            </CardTitle>
            <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center">
              <PawPrint className="w-5 h-5 text-white" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-[#2c3f50]">{pets.length}</div>
            <Link to="/client/pets" className="text-sm text-[#ff6b6b] hover:underline">
              View all pets
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-[#666666]">
              Upcoming Appointments
            </CardTitle>
            <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
              <Calendar className="w-5 h-5 text-white" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-[#2c3f50]">
              {upcomingAppointments.length}
            </div>
            <Link to="/client/appointments" className="text-sm text-[#ff6b6b] hover:underline">
              View appointments
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-[#666666]">
              Medical Records
            </CardTitle>
            <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-white" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-[#2c3f50]">
              {pets.length}
            </div>
            <Link to="/client/records" className="text-sm text-[#ff6b6b] hover:underline">
              View records
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* My Pets */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg text-[#2c3f50] flex items-center gap-2">
            <PawPrint className="w-5 h-5 text-[#ff6b6b]" />
            My Pets
          </CardTitle>
        </CardHeader>
        <CardContent>
          {pets.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {pets.map((pet) => (
                <div key={pet.id} className="flex items-center gap-4 p-4 bg-[#f4f7f6] rounded-lg">
                  <div className="w-12 h-12 bg-[#ff6b6b]/10 rounded-full flex items-center justify-center">
                    <PawPrint className="w-6 h-6 text-[#ff6b6b]" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#2c3f50]">{pet.name}</p>
                    <p className="text-sm text-[#666666]">
                      {pet.species} • {pet.breed}
                    </p>
                    <p className="text-xs text-[#999999]">{pet.age}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <PawPrint className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-[#666666]">No pets registered yet</p>
              <p className="text-sm text-[#999999]">Contact your vet to add your pets</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Upcoming Appointments */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg text-[#2c3f50] flex items-center gap-2">
            <Clock className="w-5 h-5 text-[#ff6b6b]" />
            Upcoming Appointments
          </CardTitle>
        </CardHeader>
        <CardContent>
          {upcomingAppointments.length > 0 ? (
            <div className="space-y-3">
              {upcomingAppointments.map((appointment) => (
                <div
                  key={appointment.id}
                  className="flex items-center justify-between p-4 bg-[#f4f7f6] rounded-lg"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-[#2c3f50] rounded-full flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#2c3f50]">
                        {formatDate(appointment.date)} at {formatTime(appointment.time)}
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
              <p className="text-[#666666]">No upcoming appointments</p>
              <Link to="/book-appointment" className="text-sm text-[#ff6b6b] hover:underline">
                Book an appointment
              </Link>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
