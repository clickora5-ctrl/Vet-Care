import { useState } from 'react';
import { Plus, Search, Edit2, Trash2, PawPrint, User } from 'lucide-react';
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
import { usePetManagement, useClientManagement } from '@/context/DataContext';
import type { Pet } from '@/types';

export default function ManagePets() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedPet, setSelectedPet] = useState<Pet | null>(null);
  
  const { pets, addPet, updatePet, deletePet, searchPets } = usePetManagement();
  const { clients, getClientById } = useClientManagement();

  const [formData, setFormData] = useState({
    clientId: '',
    name: '',
    species: '',
    breed: '',
    gender: 'male' as 'male' | 'female',
    dateOfBirth: '',
    weight: '',
    color: '',
    medicalNotes: '',
    allergies: '',
    previousMedications: '',
  });

  const filteredPets = searchQuery ? searchPets(searchQuery) : pets;

  const handleAdd = () => {
    addPet({
      clientId: formData.clientId,
      name: formData.name,
      species: formData.species,
      breed: formData.breed,
      gender: formData.gender,
      dateOfBirth: formData.dateOfBirth,
      weight: parseFloat(formData.weight) || 0,
      color: formData.color,
      medicalNotes: formData.medicalNotes,
      allergies: formData.allergies,
      previousMedications: formData.previousMedications,
    });

    toast.success('Pet added successfully!');
    setIsAddDialogOpen(false);
    setFormData({
      clientId: '',
      name: '',
      species: '',
      breed: '',
      gender: 'male',
      dateOfBirth: '',
      weight: '',
      color: '',
      medicalNotes: '',
      allergies: '',
      previousMedications: '',
    });
  };

  const handleEdit = () => {
    if (selectedPet) {
      updatePet(selectedPet.id, {
        name: formData.name,
        species: formData.species,
        breed: formData.breed,
        gender: formData.gender,
        dateOfBirth: formData.dateOfBirth,
        weight: parseFloat(formData.weight) || 0,
        color: formData.color,
        medicalNotes: formData.medicalNotes,
        allergies: formData.allergies,
        previousMedications: formData.previousMedications,
      });
      toast.success('Pet updated successfully!');
      setIsEditDialogOpen(false);
      setSelectedPet(null);
    }
  };

  const handleDelete = () => {
    if (selectedPet) {
      deletePet(selectedPet.id);
      toast.success('Pet removed successfully!');
      setIsDeleteDialogOpen(false);
      setSelectedPet(null);
    }
  };

  const openEditDialog = (pet: Pet) => {
    setSelectedPet(pet);
    setFormData({
      clientId: pet.clientId,
      name: pet.name,
      species: pet.species,
      breed: pet.breed,
      gender: pet.gender,
      dateOfBirth: pet.dateOfBirth,
      weight: pet.weight.toString(),
      color: pet.color,
      medicalNotes: pet.medicalNotes || '',
      allergies: pet.allergies || '',
      previousMedications: pet.previousMedications || '',
    });
    setIsEditDialogOpen(true);
  };

  const openDeleteDialog = (pet: Pet) => {
    setSelectedPet(pet);
    setIsDeleteDialogOpen(true);
  };

  const PetForm = ({ onSubmit, submitLabel }: { onSubmit: () => void; submitLabel: string }) => (
    <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
      {!selectedPet && (
        <div>
          <label className="block text-sm font-medium text-[#333333] mb-1">Owner *</label>
          <select
            value={formData.clientId}
            onChange={(e) => setFormData({ ...formData, clientId: e.target.value })}
            className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm"
            required
          >
            <option value="">Select owner</option>
            {clients.map((client) => (
              <option key={client.id} value={client.id}>
                {client.name}
              </option>
            ))}
          </select>
        </div>
      )}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-[#333333] mb-1">Pet Name *</label>
          <Input
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Buddy"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[#333333] mb-1">Species *</label>
          <select
            value={formData.species}
            onChange={(e) => setFormData({ ...formData, species: e.target.value })}
            className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm"
          >
            <option value="">Select species</option>
            <option value="Dog">Dog</option>
            <option value="Cat">Cat</option>
            <option value="Bird">Bird</option>
            <option value="Rabbit">Rabbit</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-[#333333] mb-1">Breed *</label>
          <Input
            value={formData.breed}
            onChange={(e) => setFormData({ ...formData, breed: e.target.value })}
            placeholder="Golden Retriever"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[#333333] mb-1">Gender *</label>
          <select
            value={formData.gender}
            onChange={(e) => setFormData({ ...formData, gender: e.target.value as 'male' | 'female' })}
            className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm"
          >
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-[#333333] mb-1">Date of Birth *</label>
          <Input
            type="date"
            value={formData.dateOfBirth}
            onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[#333333] mb-1">Weight (kg) *</label>
          <Input
            type="number"
            step="0.1"
            value={formData.weight}
            onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
            placeholder="10.5"
          />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-[#333333] mb-1">Color *</label>
        <Input
          value={formData.color}
          onChange={(e) => setFormData({ ...formData, color: e.target.value })}
          placeholder="Golden"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-[#333333] mb-1">Allergies History</label>
        <textarea
          value={formData.allergies}
          onChange={(e) => setFormData({ ...formData, allergies: e.target.value })}
          placeholder="Any known allergies..."
          className="w-full px-3 py-2 border rounded-md text-sm min-h-[60px]"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-[#333333] mb-1">Previous Medications</label>
        <textarea
          value={formData.previousMedications}
          onChange={(e) => setFormData({ ...formData, previousMedications: e.target.value })}
          placeholder="Any previous medications..."
          className="w-full px-3 py-2 border rounded-md text-sm min-h-[60px]"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-[#333333] mb-1">Medical Notes</label>
        <textarea
          value={formData.medicalNotes}
          onChange={(e) => setFormData({ ...formData, medicalNotes: e.target.value })}
          placeholder="Any medical notes..."
          className="w-full px-3 py-2 border rounded-md text-sm min-h-[60px]"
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
          <h1 className="text-2xl font-bold text-[#2c3f50]">Manage Pets</h1>
          <p className="text-[#666666]">Add, edit, or remove pets from the system.</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-[#ff6b6b] hover:bg-[#ff5252] text-white">
              <Plus className="w-4 h-4 mr-2" />
              Add Pet
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle className="text-[#2c3f50]">Add New Pet</DialogTitle>
            </DialogHeader>
            <PetForm onSubmit={handleAdd} submitLabel="Add Pet" />
          </DialogContent>
        </Dialog>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              placeholder="Search pets by name, species, or breed..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Pets Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPets.map((pet) => {
          const owner = getClientById(pet.clientId);
          return (
            <Card key={pet.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-16 h-16 bg-[#ff6b6b]/10 rounded-full flex items-center justify-center">
                    <PawPrint className="w-8 h-8 text-[#ff6b6b]" />
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => openEditDialog(pet)}
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      <Edit2 className="w-4 h-4 text-[#2c3f50]" />
                    </button>
                    <button
                      onClick={() => openDeleteDialog(pet)}
                      className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4 text-red-500" />
                    </button>
                  </div>
                </div>

                <h3 className="text-lg font-semibold text-[#2c3f50]">{pet.name}</h3>
                <p className="text-[#ff6b6b] text-sm mb-3">
                  {pet.species} • {pet.breed}
                </p>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-[#666666]">
                    <User className="w-4 h-4" />
                    Owner: {owner?.name || 'Unknown'}
                  </div>
                  <div className="flex items-center gap-2 text-[#666666]">
                    <span className="text-xs bg-[#f4f7f6] px-2 py-1 rounded">
                      {pet.gender === 'male' ? '♂' : '♀'} {pet.gender}
                    </span>
                    <span className="text-xs bg-[#f4f7f6] px-2 py-1 rounded">
                      {pet.age}
                    </span>
                    <span className="text-xs bg-[#f4f7f6] px-2 py-1 rounded">
                      {pet.weight} kg
                    </span>
                  </div>
                  {pet.allergies && (
                    <div className="text-xs text-orange-600 bg-orange-50 p-2 rounded">
                      <strong>Allergies:</strong> {pet.allergies}
                    </div>
                  )}
                  {pet.previousMedications && (
                    <div className="text-xs text-blue-600 bg-blue-50 p-2 rounded">
                      <strong>Previous Meds:</strong> {pet.previousMedications}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredPets.length === 0 && (
        <div className="text-center py-12">
          <PawPrint className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-[#2c3f50]">No pets found</h3>
          <p className="text-[#666666]">
            {searchQuery ? 'Try adjusting your search' : 'Add your first pet to get started'}
          </p>
        </div>
      )}

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-[#2c3f50]">Edit Pet</DialogTitle>
          </DialogHeader>
          <PetForm onSubmit={handleEdit} submitLabel="Save Changes" />
        </DialogContent>
      </Dialog>

      {/* Delete Dialog */}
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="text-[#2c3f50]">Remove Pet</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to remove {selectedPet?.name}? This action cannot be undone.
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
