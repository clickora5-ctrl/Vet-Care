import { useState } from 'react';
import { Plus, Search, Edit2, Trash2, Mail, Phone, MapPin, PawPrint, Users } from 'lucide-react';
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
import { useClientManagement, usePetManagement } from '@/context/DataContext';
import { useUserManagement } from '@/context/AuthContext';
import { useAuth } from '@/context/AuthContext';
import type { Client } from '@/types';

export default function ManageClients() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isViewPetsDialogOpen, setIsViewPetsDialogOpen] = useState(false);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  
  const { user } = useAuth();
  const { addUser } = useUserManagement();
  const { clients, addClient, updateClient, deleteClient, searchClients } = useClientManagement();
  const { getPetsByClientId } = usePetManagement();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    notes: '',
  });

  const filteredClients = searchQuery ? searchClients(searchQuery) : clients;

  const handleAdd = () => {
    // Create user account for client
    const newUser = addUser({
      name: formData.name,
      email: formData.email,
      password: 'client123', // Default password
      role: 'client',
      phone: formData.phone,
      isActive: true,
    });

    // Create client record
    addClient({
      userId: newUser.id,
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      address: formData.address,
      city: formData.city,
      notes: formData.notes,
      createdBy: user?.id,
    });

    toast.success('Client added successfully!');
    setIsAddDialogOpen(false);
    setFormData({
      name: '',
      email: '',
      phone: '',
      address: '',
      city: '',
      notes: '',
    });
  };

  const handleEdit = () => {
    if (selectedClient) {
      updateClient(selectedClient.id, {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        city: formData.city,
        notes: formData.notes,
      });
      toast.success('Client updated successfully!');
      setIsEditDialogOpen(false);
      setSelectedClient(null);
    }
  };

  const handleDelete = () => {
    if (selectedClient) {
      deleteClient(selectedClient.id);
      toast.success('Client removed successfully!');
      setIsDeleteDialogOpen(false);
      setSelectedClient(null);
    }
  };

  const openEditDialog = (client: Client) => {
    setSelectedClient(client);
    setFormData({
      name: client.name,
      email: client.email,
      phone: client.phone,
      address: client.address,
      city: client.city,
      notes: client.notes || '',
    });
    setIsEditDialogOpen(true);
  };

  const openDeleteDialog = (client: Client) => {
    setSelectedClient(client);
    setIsDeleteDialogOpen(true);
  };

  const openViewPetsDialog = (client: Client) => {
    setSelectedClient(client);
    setIsViewPetsDialogOpen(true);
  };

  const ClientForm = ({ onSubmit, submitLabel }: { onSubmit: () => void; submitLabel: string }) => (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-[#333333] mb-1">Full Name *</label>
          <Input
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="John Doe"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[#333333] mb-1">Email *</label>
          <Input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="john@example.com"
          />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-[#333333] mb-1">Phone *</label>
        <Input
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          placeholder="+1 234 567 8900"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-[#333333] mb-1">Address</label>
        <Input
          value={formData.address}
          onChange={(e) => setFormData({ ...formData, address: e.target.value })}
          placeholder="123 Main Street"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-[#333333] mb-1">City</label>
        <Input
          value={formData.city}
          onChange={(e) => setFormData({ ...formData, city: e.target.value })}
          placeholder="New York"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-[#333333] mb-1">Notes</label>
        <textarea
          value={formData.notes}
          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          placeholder="Any additional notes..."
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
          <h1 className="text-2xl font-bold text-[#2c3f50]">Manage Clients</h1>
          <p className="text-[#666666]">Add, edit, or remove clients from the system.</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-[#ff6b6b] hover:bg-[#ff5252] text-white">
              <Plus className="w-4 h-4 mr-2" />
              Add Client
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle className="text-[#2c3f50]">Add New Client</DialogTitle>
            </DialogHeader>
            <ClientForm onSubmit={handleAdd} submitLabel="Add Client" />
          </DialogContent>
        </Dialog>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              placeholder="Search clients by name, email, or phone..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Clients Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-[#f4f7f6]">
                <tr>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-[#2c3f50]">Name</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-[#2c3f50]">Contact</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-[#2c3f50]">Location</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-[#2c3f50]">Pets</th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-[#2c3f50]">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredClients.map((client) => {
                  const pets = getPetsByClientId(client.id);
                  return (
                    <tr key={client.id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <p className="font-medium text-[#2c3f50]">{client.name}</p>
                      </td>
                      <td className="py-3 px-4">
                        <div className="space-y-1 text-sm">
                          <div className="flex items-center gap-2 text-[#666666]">
                            <Mail className="w-4 h-4" />
                            {client.email}
                          </div>
                          <div className="flex items-center gap-2 text-[#666666]">
                            <Phone className="w-4 h-4" />
                            {client.phone}
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2 text-sm text-[#666666]">
                          <MapPin className="w-4 h-4" />
                          {client.city}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <button
                          onClick={() => openViewPetsDialog(client)}
                          className="flex items-center gap-2 text-[#ff6b6b] hover:underline"
                        >
                          <PawPrint className="w-4 h-4" />
                          {pets.length} pets
                        </button>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => openEditDialog(client)}
                            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                          >
                            <Edit2 className="w-4 h-4 text-[#2c3f50]" />
                          </button>
                          <button
                            onClick={() => openDeleteDialog(client)}
                            className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-4 h-4 text-red-500" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {filteredClients.length === 0 && (
        <div className="text-center py-12">
          <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-[#2c3f50]">No clients found</h3>
          <p className="text-[#666666]">
            {searchQuery ? 'Try adjusting your search' : 'Add your first client to get started'}
          </p>
        </div>
      )}

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-[#2c3f50]">Edit Client</DialogTitle>
          </DialogHeader>
          <ClientForm onSubmit={handleEdit} submitLabel="Save Changes" />
        </DialogContent>
      </Dialog>

      {/* Delete Dialog */}
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="text-[#2c3f50]">Remove Client</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to remove {selectedClient?.name}? This action cannot be undone.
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

      {/* View Pets Dialog */}
      <Dialog open={isViewPetsDialogOpen} onOpenChange={setIsViewPetsDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-[#2c3f50]">
              {selectedClient?.name}'s Pets
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            {selectedClient && getPetsByClientId(selectedClient.id).map((pet) => (
              <div key={pet.id} className="flex items-center gap-4 p-4 bg-[#f4f7f6] rounded-lg">
                <div className="w-12 h-12 bg-[#ff6b6b]/10 rounded-full flex items-center justify-center">
                  <PawPrint className="w-6 h-6 text-[#ff6b6b]" />
                </div>
                <div>
                  <p className="font-semibold text-[#2c3f50]">{pet.name}</p>
                  <p className="text-sm text-[#666666]">
                    {pet.species} • {pet.breed} • {pet.age}
                  </p>
                </div>
              </div>
            ))}
            {selectedClient && getPetsByClientId(selectedClient.id).length === 0 && (
              <p className="text-center text-[#666666] py-4">No pets registered for this client</p>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
