import { useEffect, useState } from 'react';
import { FileText, Calendar, PawPrint, Pill } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { useAuth } from '@/context/AuthContext';
import { useClientManagement, usePetManagement, useMedicalRecordManagement } from '@/context/DataContext';
import { formatDate } from '@/hooks/useStorage';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import type { MedicalRecord } from '@/types';

export default function MyMedicalRecords() {
  const { user } = useAuth();
  const { getClientByUserId } = useClientManagement();
  const { getPetById, getPetsByClientId } = usePetManagement();
  const { getRecordsByPetId } = useMedicalRecordManagement();
  
  const [records, setRecords] = useState<MedicalRecord[]>([]);
  const [selectedRecord, setSelectedRecord] = useState<MedicalRecord | null>(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [selectedPetId, setSelectedPetId] = useState<string>('all');

  useEffect(() => {
    if (user) {
      const client = getClientByUserId(user.id);
      if (client) {
        const pets = getPetsByClientId(client.id);
        const allRecords: MedicalRecord[] = [];
        pets.forEach(pet => {
          allRecords.push(...getRecordsByPetId(pet.id));
        });
        setRecords(allRecords.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
      }
    }
  }, [user]);

  const pets = user ? getPetsByClientId(getClientByUserId(user.id)?.id || '') : [];

  const filteredRecords = selectedPetId === 'all' 
    ? records 
    : records.filter(r => r.petId === selectedPetId);

  const openViewDialog = (record: MedicalRecord) => {
    setSelectedRecord(record);
    setIsViewDialogOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-[#2c3f50]">Medical Records</h1>
        <p className="text-[#666666]">View your pets medical history.</p>
      </div>

      {/* Pet Filter */}
      <Card>
        <CardContent className="pt-6">
          <label className="block text-sm font-medium text-[#333333] mb-2">Filter by Pet</label>
          <select
            value={selectedPetId}
            onChange={(e) => setSelectedPetId(e.target.value)}
            className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm"
          >
            <option value="all">All Pets</option>
            {pets.map((pet) => (
              <option key={pet.id} value={pet.id}>
                {pet.name}
              </option>
            ))}
          </select>
        </CardContent>
      </Card>

      {/* Records List */}
      <div className="space-y-3">
        {filteredRecords.map((record) => {
          const pet = getPetById(record.petId);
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
                          {formatDate(record.date)}
                        </p>
                      </div>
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
          <h3 className="text-lg font-semibold text-[#2c3f50]">No medical records found</h3>
          <p className="text-[#666666]">
            {selectedPetId === 'all' 
              ? 'Your pets do not have any medical records yet' 
              : 'This pet does not have any medical records yet'}
          </p>
        </div>
      )}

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
                    {formatDate(selectedRecord.date)}
                  </p>
                </div>
              </div>

              <div className="grid gap-4">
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
                    <div className="flex items-center gap-2 mb-2">
                      <Pill className="w-4 h-4 text-[#ff6b6b]" />
                      <p className="text-sm text-[#999999]">Prescribed Medicines</p>
                    </div>
                    <p className="text-[#333333]">{selectedRecord.medicines}</p>
                    {selectedRecord.dosage && (
                      <p className="text-sm text-[#666666] mt-2">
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
                    <div className="flex items-center gap-2 mb-2">
                      <Calendar className="w-4 h-4 text-[#ff6b6b]" />
                      <p className="text-sm text-[#999999]">Follow-up Date</p>
                    </div>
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
