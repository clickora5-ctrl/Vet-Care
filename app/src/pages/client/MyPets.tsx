import { useEffect, useState } from 'react';
import { PawPrint, Calendar, Weight, AlertTriangle, Pill } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { useAuth } from '@/context/AuthContext';
import { useClientManagement, usePetManagement } from '@/context/DataContext';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import type { Pet } from '@/types';

export default function MyPets() {
  const { user } = useAuth();
  const { getClientByUserId } = useClientManagement();
  const { getPetsByClientId } = usePetManagement();
  
  const [pets, setPets] = useState<Pet[]>([]);
  const [selectedPet, setSelectedPet] = useState<Pet | null>(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);

  useEffect(() => {
    if (user) {
      const client = getClientByUserId(user.id);
      if (client) {
        setPets(getPetsByClientId(client.id));
      }
    }
  }, [user]);

  const openViewDialog = (pet: Pet) => {
    setSelectedPet(pet);
    setIsViewDialogOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-[#2c3f50]">My Pets</h1>
        <p className="text-[#666666]">View and manage your pets information.</p>
      </div>

      {/* Pets Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {pets.map((pet) => (
          <Card 
            key={pet.id} 
            className="hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => openViewDialog(pet)}
          >
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-[#ff6b6b]/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <PawPrint className="w-8 h-8 text-[#ff6b6b]" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-[#2c3f50]">{pet.name}</h3>
                  <p className="text-[#ff6b6b] text-sm">
                    {pet.species} • {pet.breed}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-4">
                <div className="flex items-center gap-2 text-sm text-[#666666]">
                  <Calendar className="w-4 h-4" />
                  {pet.age}
                </div>
                <div className="flex items-center gap-2 text-sm text-[#666666]">
                  <Weight className="w-4 h-4" />
                  {pet.weight} kg
                </div>
              </div>

              {pet.allergies && (
                <div className="mt-4 p-2 bg-orange-50 rounded-lg flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-orange-500 flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-orange-700">
                    <strong>Allergies:</strong> {pet.allergies}
                  </p>
                </div>
              )}

              {pet.previousMedications && (
                <div className="mt-2 p-2 bg-blue-50 rounded-lg flex items-start gap-2">
                  <Pill className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-blue-700">
                    <strong>Previous Meds:</strong> {pet.previousMedications}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {pets.length === 0 && (
        <div className="text-center py-12">
          <PawPrint className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-[#2c3f50]">No pets found</h3>
          <p className="text-[#666666]">Contact your veterinarian to add your pets to the system.</p>
        </div>
      )}

      {/* View Pet Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-[#2c3f50]">Pet Details</DialogTitle>
          </DialogHeader>
          {selectedPet && (
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-[#f4f7f6] rounded-lg">
                <div className="w-16 h-16 bg-[#ff6b6b]/10 rounded-full flex items-center justify-center">
                  <PawPrint className="w-8 h-8 text-[#ff6b6b]" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-[#2c3f50]">{selectedPet.name}</h3>
                  <p className="text-[#666666]">
                    {selectedPet.species} • {selectedPet.breed}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-[#f4f7f6] rounded-lg">
                  <p className="text-xs text-[#999999] mb-1">Age</p>
                  <p className="font-medium text-[#2c3f50]">{selectedPet.age}</p>
                </div>
                <div className="p-3 bg-[#f4f7f6] rounded-lg">
                  <p className="text-xs text-[#999999] mb-1">Weight</p>
                  <p className="font-medium text-[#2c3f50]">{selectedPet.weight} kg</p>
                </div>
                <div className="p-3 bg-[#f4f7f6] rounded-lg">
                  <p className="text-xs text-[#999999] mb-1">Gender</p>
                  <p className="font-medium text-[#2c3f50] capitalize">{selectedPet.gender}</p>
                </div>
                <div className="p-3 bg-[#f4f7f6] rounded-lg">
                  <p className="text-xs text-[#999999] mb-1">Color</p>
                  <p className="font-medium text-[#2c3f50]">{selectedPet.color}</p>
                </div>
              </div>

              {selectedPet.allergies && (
                <div className="p-4 bg-orange-50 rounded-lg border border-orange-100">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle className="w-5 h-5 text-orange-500" />
                    <p className="font-medium text-orange-700">Allergies</p>
                  </div>
                  <p className="text-orange-700">{selectedPet.allergies}</p>
                </div>
              )}

              {selectedPet.previousMedications && (
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
                  <div className="flex items-center gap-2 mb-2">
                    <Pill className="w-5 h-5 text-blue-500" />
                    <p className="font-medium text-blue-700">Previous Medications</p>
                  </div>
                  <p className="text-blue-700">{selectedPet.previousMedications}</p>
                </div>
              )}

              {selectedPet.medicalNotes && (
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-xs text-[#999999] mb-1">Medical Notes</p>
                  <p className="text-[#333333]">{selectedPet.medicalNotes}</p>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
