import { useState } from 'react';
import { Plus, Search, Calendar, User, PawPrint } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { toast } from 'sonner';
import { useAppointmentManagement, useClientManagement, usePetManagement } from '@/context/DataContext';
import { useAuth } from '@/context/AuthContext';
import { formatDate, formatTime, getTodayDate } from '@/hooks/useStorage';

export default function ManageAppointments() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  
  const { user } = useAuth();
  const { addAppointment, updateAppointment, getAllAppointments } = useAppointmentManagement();
  const { clients, getClientById } = useClientManagement();
  const { getPetById, getPetsByClientId } = usePetManagement();

  const [formData, setFormData] = useState({
    clientId: '',
    petId: '',
    date: '',
    time: '',
    reason: '',
    notes: '',
  });

  const filteredAppointments = getAllAppointments().filter((apt) => {
    const matchesSearch = 
      apt.reason.toLowerCase().includes(searchQuery.toLowerCase()) ||
      getClientById(apt.clientId)?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      getPetById(apt.petId)?.name.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = filterStatus === 'all' || apt.status === filterStatus;
    
    return matchesSearch && matchesStatus;
  });

  const timeSlots = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00', '17:30'
  ];

  const handleAdd = () => {
    addAppointment({
      clientId: formData.clientId,
      petId: formData.petId,
      doctorId: user?.id,
      date: formData.date,
      time: formData.time,
      reason: formData.reason,
      status: 'approved',
      notes: formData.notes,
      createdBy: 'doctor',
    });

    toast.success('Appointment scheduled successfully!');
    setIsAddDialogOpen(false);
    setFormData({
      clientId: '',
      petId: '',
      date: '',
      time: '',
      reason: '',
      notes: '',
    });
  };

  const handleStatusChange = (id: string, status: 'approved' | 'completed' | 'cancelled') => {
    updateAppointment(id, { status });
    toast.success(`Appointment ${status} successfully!`);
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
          <h1 className="text-2xl font-bold text-[#2c3f50]">Manage Appointments</h1>
          <p className="text-[#666666]">Schedule and manage patient appointments.</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-[#ff6b6b] hover:bg-[#ff5252] text-white">
              <Plus className="w-4 h-4 mr-2" />
              New Appointment
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle className="text-[#2c3f50]">Schedule Appointment</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#333333] mb-1">Client *</label>
                <select
                  value={formData.clientId}
                  onChange={(e) => setFormData({ ...formData, clientId: e.target.value, petId: '' })}
                  className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm"
                  required
                >
                  <option value="">Select client</option>
                  {clients.map((client) => (
                    <option key={client.id} value={client.id}>
                      {client.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#333333] mb-1">Pet *</label>
                <select
                  value={formData.petId}
                  onChange={(e) => setFormData({ ...formData, petId: e.target.value })}
                  className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm"
                  required
                  disabled={!formData.clientId}
                >
                  <option value="">Select pet</option>
                  {formData.clientId && getPetsByClientId(formData.clientId).map((pet) => (
                    <option key={pet.id} value={pet.id}>
                      {pet.name} ({pet.species})
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#333333] mb-1">Date *</label>
                  <Input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    min={getTodayDate()}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#333333] mb-1">Time *</label>
                  <select
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm"
                    required
                  >
                    <option value="">Select time</option>
                    {timeSlots.map((time) => (
                      <option key={time} value={time}>
                        {time}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#333333] mb-1">Reason *</label>
                <Input
                  value={formData.reason}
                  onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                  placeholder="Annual checkup, vaccination, etc."
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#333333] mb-1">Notes</label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Additional notes..."
                  className="w-full px-3 py-2 border rounded-md text-sm min-h-[80px]"
                />
              </div>
              <Button onClick={handleAdd} className="w-full bg-[#ff6b6b] hover:bg-[#ff5252] text-white">
                Schedule Appointment
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Card className="flex-1">
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                placeholder="Search appointments..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardContent>
        </Card>
        <div className="flex gap-2">
          {['all', 'pending', 'approved', 'completed', 'cancelled'].map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${
                filterStatus === status
                  ? 'bg-[#ff6b6b] text-white'
                  : 'bg-white text-[#666666] hover:bg-gray-100'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Appointments List */}
      <div className="space-y-3">
        {filteredAppointments.map((appointment) => {
          const client = getClientById(appointment.clientId);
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
                      <p className="text-[#666666] text-sm mb-2">{appointment.reason}</p>
                      <div className="flex flex-wrap items-center gap-4 text-sm">
                        <span className="flex items-center gap-1 text-[#666666]">
                          <User className="w-4 h-4" />
                          {client?.name || 'Unknown'}
                        </span>
                        <span className="flex items-center gap-1 text-[#666666]">
                          <PawPrint className="w-4 h-4" />
                          {pet?.name || 'Unknown'} ({pet?.species})
                        </span>
                      </div>
                    </div>
                  </div>

                  {appointment.status === 'pending' && (
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleStatusChange(appointment.id, 'approved')}
                        className="px-3 py-1.5 bg-green-500 text-white rounded-lg text-sm hover:bg-green-600 transition-colors"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleStatusChange(appointment.id, 'cancelled')}
                        className="px-3 py-1.5 bg-red-500 text-white rounded-lg text-sm hover:bg-red-600 transition-colors"
                      >
                        Reject
                      </button>
                    </div>
                  )}

                  {appointment.status === 'approved' && (
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleStatusChange(appointment.id, 'completed')}
                        className="px-3 py-1.5 bg-blue-500 text-white rounded-lg text-sm hover:bg-blue-600 transition-colors"
                      >
                        Mark Complete
                      </button>
                      <button
                        onClick={() => handleStatusChange(appointment.id, 'cancelled')}
                        className="px-3 py-1.5 bg-red-500 text-white rounded-lg text-sm hover:bg-red-600 transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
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
          <p className="text-[#666666]">
            {searchQuery || filterStatus !== 'all' ? 'Try adjusting your filters' : 'Schedule your first appointment'}
          </p>
        </div>
      )}
    </div>
  );
}
