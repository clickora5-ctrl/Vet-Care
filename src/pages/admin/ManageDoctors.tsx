import { useState } from 'react';
import { Plus, Search, Edit2, Trash2, Mail, Phone, Stethoscope, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { toast } from 'sonner';
import { useUserManagement } from '@/context/AuthContext';
import { useDoctorManagement } from '@/context/DataContext';
import type { Doctor } from '@/types';

export default function ManageDoctors() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  
  const { addUser } = useUserManagement();
  const { addDoctor, updateDoctor, deleteDoctor, getAllDoctors } = useDoctorManagement();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    specialization: '',
    licenseNumber: '',
    experience: '',
    bio: '',
    password: '',
  });

  const filteredDoctors = getAllDoctors().filter(doctor =>
    doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    doctor.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    doctor.specialization.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAdd = () => {
    // Create user account for doctor
    const user = addUser({
      name: formData.name,
      email: formData.email,
      password: formData.password || 'doctor123',
      role: 'doctor',
      phone: formData.phone,
      isActive: true,
    });

    // Create doctor profile
    addDoctor({
      userId: user.id,
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      specialization: formData.specialization,
      licenseNumber: formData.licenseNumber,
      experience: parseInt(formData.experience) || 0,
      bio: formData.bio,
      isActive: true,
    });

    toast.success('Doctor added successfully!');
    setIsAddDialogOpen(false);
    setFormData({
      name: '',
      email: '',
      phone: '',
      specialization: '',
      licenseNumber: '',
      experience: '',
      bio: '',
      password: '',
    });
  };

  const handleEdit = () => {
    if (selectedDoctor) {
      updateDoctor(selectedDoctor.id, {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        specialization: formData.specialization,
        licenseNumber: formData.licenseNumber,
        experience: parseInt(formData.experience) || 0,
        bio: formData.bio,
      });
      toast.success('Doctor updated successfully!');
      setIsEditDialogOpen(false);
      setSelectedDoctor(null);
    }
  };

  const handleDelete = () => {
    if (selectedDoctor) {
      deleteDoctor(selectedDoctor.id);
      toast.success('Doctor removed successfully!');
      setIsDeleteDialogOpen(false);
      setSelectedDoctor(null);
    }
  };

  const openEditDialog = (doctor: Doctor) => {
    setSelectedDoctor(doctor);
    setFormData({
      name: doctor.name,
      email: doctor.email,
      phone: doctor.phone,
      specialization: doctor.specialization,
      licenseNumber: doctor.licenseNumber,
      experience: doctor.experience.toString(),
      bio: doctor.bio || '',
      password: '',
    });
    setIsEditDialogOpen(true);
  };

  const openDeleteDialog = (doctor: Doctor) => {
    setSelectedDoctor(doctor);
    setIsDeleteDialogOpen(true);
  };

  const DoctorForm = ({ onSubmit, submitLabel }: { onSubmit: () => void; submitLabel: string }) => (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-[#333333] mb-1">Full Name *</label>
          <Input
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Dr. John Doe"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[#333333] mb-1">Email *</label>
          <Input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="doctor@vetcare.com"
          />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-[#333333] mb-1">Phone *</label>
          <Input
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="+1 234 567 8900"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[#333333] mb-1">Specialization *</label>
          <Input
            value={formData.specialization}
            onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
            placeholder="Small Animal Medicine"
          />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-[#333333] mb-1">License Number *</label>
          <Input
            value={formData.licenseNumber}
            onChange={(e) => setFormData({ ...formData, licenseNumber: e.target.value })}
            placeholder="VET123456"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[#333333] mb-1">Experience (Years)</label>
          <Input
            type="number"
            value={formData.experience}
            onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
            placeholder="5"
          />
        </div>
      </div>
      {!selectedDoctor && (
        <div>
          <label className="block text-sm font-medium text-[#333333] mb-1">Password *</label>
          <Input
            type="password"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            placeholder="Set password for doctor"
          />
        </div>
      )}
      <div>
        <label className="block text-sm font-medium text-[#333333] mb-1">Bio</label>
        <textarea
          value={formData.bio}
          onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
          placeholder="Brief description about the doctor..."
          className="w-full px-3 py-2 border rounded-md text-sm min-h-[80px]"
        />
      </div>
      <Button onClick={onSubmit} className="w-full bg-[#ff6b6b] hover:bg-[#ff5252] text-white">
        {submitLabel}
      </Button>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#2c3f50]">Manage Doctors</h1>
          <p className="text-[#666666]">Add, edit, or remove veterinarians from the system.</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-[#ff6b6b] hover:bg-[#ff5252] text-white">
              <Plus className="w-4 h-4 mr-2" />
              Add Doctor
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle className="text-[#2c3f50]">Add New Doctor</DialogTitle>
            </DialogHeader>
            <DoctorForm onSubmit={handleAdd} submitLabel="Add Doctor" />
          </DialogContent>
        </Dialog>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              placeholder="Search doctors by name, email, or specialization..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Doctors Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDoctors.map((doctor) => (
          <Card key={doctor.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-4">
              <div className="flex items-start justify-between">
                <div className="w-16 h-16 bg-[#2c3f50] rounded-full flex items-center justify-center">
                  <Stethoscope className="w-8 h-8 text-white" />
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => openEditDialog(doctor)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <Edit2 className="w-4 h-4 text-[#2c3f50]" />
                  </button>
                  <button
                    onClick={() => openDeleteDialog(doctor)}
                    className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <h3 className="text-lg font-semibold text-[#2c3f50]">{doctor.name}</h3>
              <p className="text-[#ff6b6b] text-sm mb-3">{doctor.specialization}</p>
              
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-[#666666]">
                  <Mail className="w-4 h-4" />
                  {doctor.email}
                </div>
                <div className="flex items-center gap-2 text-[#666666]">
                  <Phone className="w-4 h-4" />
                  {doctor.phone}
                </div>
                <div className="flex items-center gap-2 text-[#666666]">
                  <Award className="w-4 h-4" />
                  License: {doctor.licenseNumber}
                </div>
                <div className="flex items-center gap-2 text-[#666666]">
                  <Stethoscope className="w-4 h-4" />
                  {doctor.experience} years experience
                </div>
              </div>
              
              {doctor.bio && (
                <p className="mt-3 text-sm text-[#666666] line-clamp-2">{doctor.bio}</p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredDoctors.length === 0 && (
        <div className="text-center py-12">
          <Stethoscope className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-[#2c3f50]">No doctors found</h3>
          <p className="text-[#666666]">
            {searchQuery ? 'Try adjusting your search' : 'Add your first doctor to get started'}
          </p>
        </div>
      )}

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-[#2c3f50]">Edit Doctor</DialogTitle>
          </DialogHeader>
          <DoctorForm onSubmit={handleEdit} submitLabel="Save Changes" />
        </DialogContent>
      </Dialog>

      {/* Delete Dialog */}
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="text-[#2c3f50]">Remove Doctor</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to remove {selectedDoctor?.name}? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-red-500 hover:bg-red-600 text-white">
              Remove
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
