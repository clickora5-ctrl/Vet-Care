import { useState } from 'react';
import { Plus, Search, FileText, PawPrint } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { toast } from 'sonner';
import { useMedicalRecordManagement, useClientManagement, usePetManagement } from '@/context/DataContext';
import { useAuth } from '@/context/AuthContext';
import { formatDate } from '@/hooks/useStorage';
import type { MedicalRecord } from '@/types';

export default function MedicalRecords() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<MedicalRecord | null>(null);
  
  const { user } = useAuth();
  const { addRecord, getAllRecords } = useMedicalRecordManagement();
  const { clients, getClientById } = useClientManagement();
  const { getPetById, getPetsByClientId } = usePetManagement();

  const [formData, setFormData] = useState({
    clientId: '',
    petId: '',
    symptoms: '',
    diagnosis: '',
    treatment: '',
    medicines: '',
    dosage: '',
    instructions: '',
    notes: '',
    followUpDate: '',
  });

  const filteredRecords = getAllRecords().filter((record) => {
    const pet = getPetById(record.petId);
    const client = getClientById(record.petId);
    return (
      pet?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.diagnosis.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  const handleAdd = () => {
    addRecord({
      petId: formData.petId,
      doctorId: user?.id || '',
      symptoms: formData.symptoms,
      diagnosis: formData.diagnosis,
      treatment: formData.treatment,
      medicines: formData.medicines,
      dosage: formData.dosage,
      instructions: formData.instructions,
      notes: formData.notes,
      date: new Date().toISOString(),
      followUpDate: formData.followUpDate || undefined,
    });

    toast.success('Medical record added successfully!');
    setIsAddDialogOpen(false);
    setFormData({
      clientId: '',
      petId: '',
      symptoms: '',
      diagnosis: '',
      treatment: '',
      medicines: '',
      dosage: '',
      instructions: '',
      notes: '',
      followUpDate: '',
    });
  };

  const openViewDialog = (record: MedicalRecord) => {
    setSelectedRecord(record);
    setIsViewDialogOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#2c3f50]">Medical Records</h1>
          <p className="text-[#666666]">View and manage patient medical records.</p>
        </div>
        <Button 
          onClick={() => setIsAddDialogOpen(true)}
          className="bg-[#ff6b6b] hover:bg-[#ff5252] text-white"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Record
        </Button>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              placeholder="Search records by pet, owner, or diagnosis..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Records List */}
      <div className="space-y-3">
        {filteredRecords.map((record) => {
          const pet = getPetById(record.petId);
          const client = pet ? getClientById(pet.clientId) : null;
          return (
            <Card 
              key={record.id} 
              className="hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => openViewDialog(record)}
            >
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#ff6b6b]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FileText className="w-6 h-6 text-[#ff6b6b]" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                      <div>
                        <p className="font-semibold text-[#2c3f50]">
                          {pet?.name || 'Unknown Pet'}
                        </p>
                        <p className="text-sm text-[#666666]">
                          Owner: {client?.name || 'Unknown'}
                        </p>
                      </div>
                      <span className="text-sm text-[#999999]">
                        {formatDate(record.date)}
                      </span>
                    </div>
                    <div className="grid md:grid-cols-3 gap-4 mt-3">
                      <div className="bg-[#f4f7f6] p-3 rounded-lg">
                        <p className="text-xs text-[#999999] mb-1">Symptoms</p>
                        <p className="text-sm text-[#333333] line-clamp-2">{record.symptoms}</p>
                      </div>
                      <div className="bg-[#f4f7f6] p-3 rounded-lg">
                        <p className="text-xs text-[#999999] mb-1">Diagnosis</p>
                        <p className="text-sm text-[#333333] line-clamp-2">{record.diagnosis}</p>
                      </div>
                      <div className="bg-[#f4f7f6] p-3 rounded-lg">
                        <p className="text-xs text-[#999999] mb-1">Treatment</p>
                        <p className="text-sm text-[#333333] line-clamp-2">{record.treatment}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredRecords.length === 0 && (
        <div className="text-center py-12">
          <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-[#2c3f50]">No records found</h3>
          <p className="text-[#666666]">
            {searchQuery ? 'Try adjusting your search' : 'Add your first medical record'}
          </p>
        </div>
      )}

      {/* Add Record Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-[#2c3f50]">Add Medical Record</DialogTitle>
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
            <div>
              <label className="block text-sm font-medium text-[#333333] mb-1">Symptoms *</label>
              <textarea
                value={formData.symptoms}
                onChange={(e) => setFormData({ ...formData, symptoms: e.target.value })}
                placeholder="Describe the symptoms..."
                className="w-full px-3 py-2 border rounded-md text-sm min-h-[80px]"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#333333] mb-1">Diagnosis *</label>
              <Input
                value={formData.diagnosis}
                onChange={(e) => setFormData({ ...formData, diagnosis: e.target.value })}
                placeholder="Enter diagnosis"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#333333] mb-1">Treatment *</label>
              <textarea
                value={formData.treatment}
                onChange={(e) => setFormData({ ...formData, treatment: e.target.value })}
                placeholder="Describe the treatment..."
                className="w-full px-3 py-2 border rounded-md text-sm min-h-[80px]"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#333333] mb-1">Medicines</label>
              <Input
                value={formData.medicines}
                onChange={(e) => setFormData({ ...formData, medicines: e.target.value })}
                placeholder="List prescribed medicines"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#333333] mb-1">Dosage</label>
              <Input
                value={formData.dosage}
                onChange={(e) => setFormData({ ...formData, dosage: e.target.value })}
                placeholder="e.g., 1 tablet twice daily"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#333333] mb-1">Instructions</label>
              <textarea
                value={formData.instructions}
                onChange={(e) => setFormData({ ...formData, instructions: e.target.value })}
                placeholder="Special instructions for the pet owner..."
                className="w-full px-3 py-2 border rounded-md text-sm min-h-[60px]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#333333] mb-1">Follow-up Date</label>
              <Input
                type="date"
                value={formData.followUpDate}
                onChange={(e) => setFormData({ ...formData, followUpDate: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#333333] mb-1">Additional Notes</label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Any additional notes..."
                className="w-full px-3 py-2 border rounded-md text-sm min-h-[60px]"
              />
            </div>
            <Button onClick={handleAdd} className="w-full bg-[#ff6b6b] hover:bg-[#ff5252] text-white">
              Save Medical Record
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* View Record Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-[#2c3f50]">Medical Record Details</DialogTitle>
          </DialogHeader>
          {selectedRecord && (
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-[#f4f7f6] rounded-lg">
                <div className="w-12 h-12 bg-[#ff6b6b]/10 rounded-full flex items-center justify-center">
                  <PawPrint className="w-6 h-6 text-[#ff6b6b]" />
                </div>
                <div>
                  <p className="font-semibold text-[#2c3f50]">
                    {getPetById(selectedRecord.petId)?.name}
                  </p>
                  <p className="text-sm text-[#666666]">
                    Owner: {getClientById(getPetById(selectedRecord.petId)?.clientId || '')?.name}
                  </p>
                </div>
              </div>

              <div className="grid gap-4">
                <div className="p-4 border rounded-lg">
                  <p className="text-sm text-[#999999] mb-1">Date</p>
                  <p className="font-medium text-[#2c3f50]">{formatDate(selectedRecord.date)}</p>
                </div>

                <div className="p-4 border rounded-lg">
                  <p className="text-sm text-[#999999] mb-1">Symptoms</p>
                  <p className="text-[#333333]">{selectedRecord.symptoms}</p>
                </div>

                <div className="p-4 border rounded-lg">
                  <p className="text-sm text-[#999999] mb-1">Diagnosis</p>
                  <p className="text-[#333333]">{selectedRecord.diagnosis}</p>
                </div>

                <div className="p-4 border rounded-lg">
                  <p className="text-sm text-[#999999] mb-1">Treatment</p>
                  <p className="text-[#333333]">{selectedRecord.treatment}</p>
                </div>

                {selectedRecord.medicines && (
                  <div className="p-4 border rounded-lg">
                    <p className="text-sm text-[#999999] mb-1">Medicines</p>
                    <p className="text-[#333333]">{selectedRecord.medicines}</p>
                    {selectedRecord.dosage && (
                      <p className="text-sm text-[#666666] mt-1">
                        <strong>Dosage:</strong> {selectedRecord.dosage}
                      </p>
                    )}
                  </div>
                )}

                {selectedRecord.instructions && (
                  <div className="p-4 border rounded-lg">
                    <p className="text-sm text-[#999999] mb-1">Instructions</p>
                    <p className="text-[#333333]">{selectedRecord.instructions}</p>
                  </div>
                )}

                {selectedRecord.followUpDate && (
                  <div className="p-4 border rounded-lg">
                    <p className="text-sm text-[#999999] mb-1">Follow-up Date</p>
                    <p className="text-[#333333]">{formatDate(selectedRecord.followUpDate)}</p>
                  </div>
                )}

                {selectedRecord.notes && (
                  <div className="p-4 border rounded-lg">
                    <p className="text-sm text-[#999999] mb-1">Additional Notes</p>
                    <p className="text-[#333333]">{selectedRecord.notes}</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
