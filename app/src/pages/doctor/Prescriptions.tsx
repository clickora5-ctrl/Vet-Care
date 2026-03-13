import { useState, useRef } from 'react';
import { Plus, Search, FileText, Download, Printer } from 'lucide-react';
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
import { usePrescriptionManagement, useClientManagement, usePetManagement, useMedicalRecordManagement } from '@/context/DataContext';
import { useAuth } from '@/context/AuthContext';
import { formatDate } from '@/hooks/useStorage';
import type { Prescription } from '@/types';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export default function Prescriptions() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [selectedPrescription, setSelectedPrescription] = useState<Prescription | null>(null);
  const prescriptionRef = useRef<HTMLDivElement>(null);
  
  const { user } = useAuth();
  const { prescriptions, addPrescription } = usePrescriptionManagement();
  const { clients, getClientById } = useClientManagement();
  const { getPetById, getPetsByClientId } = usePetManagement();
  const { getRecordsByPetId } = useMedicalRecordManagement();

  const [formData, setFormData] = useState({
    clientId: '',
    petId: '',
    medicalRecordId: '',
    medicines: '',
    dosage: '',
    instructions: '',
    diagnosis: '',
  });

  const allPrescriptions = prescriptions;

  const filteredPrescriptions = allPrescriptions.filter((prescription) => {
    const pet = getPetById(prescription.petId);
    const client = getClientById(prescription.clientId);
    return (
      pet?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prescription.diagnosis.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  const handleAdd = () => {
    const pet = getPetById(formData.petId);
    addPrescription({
      petId: formData.petId,
      clientId: pet?.clientId || '',
      doctorId: user?.id || '',
      medicalRecordId: formData.medicalRecordId || '',
      medicines: formData.medicines,
      dosage: formData.dosage,
      instructions: formData.instructions,
      diagnosis: formData.diagnosis,
      date: new Date().toISOString(),
    });

    toast.success('Prescription created successfully!');
    setIsAddDialogOpen(false);
    setFormData({
      clientId: '',
      petId: '',
      medicalRecordId: '',
      medicines: '',
      dosage: '',
      instructions: '',
      diagnosis: '',
    });
  };

  const openViewDialog = (prescription: Prescription) => {
    setSelectedPrescription(prescription);
    setIsViewDialogOpen(true);
  };

  const downloadPDF = async () => {
    if (!prescriptionRef.current) return;
    
    try {
      const canvas = await html2canvas(prescriptionRef.current, {
        scale: 2,
        useCORS: true,
        logging: false,
      });
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`prescription-${selectedPrescription?.id}.pdf`);
      
      toast.success('Prescription downloaded successfully!');
    } catch (error) {
      toast.error('Failed to download prescription');
    }
  };

  const printPrescription = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#2c3f50]">Prescriptions</h1>
          <p className="text-[#666666]">Create and manage prescriptions for your patients.</p>
        </div>
        <Button 
          onClick={() => setIsAddDialogOpen(true)}
          className="bg-[#ff6b6b] hover:bg-[#ff5252] text-white"
        >
          <Plus className="w-4 h-4 mr-2" />
          New Prescription
        </Button>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              placeholder="Search prescriptions by pet, owner, or diagnosis..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Prescriptions List */}
      <div className="space-y-3">
        {filteredPrescriptions.map((prescription) => {
          const pet = getPetById(prescription.petId);
          const client = getClientById(prescription.clientId);
          return (
            <Card 
              key={prescription.id} 
              className="hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => openViewDialog(prescription)}
            >
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#ff6b6b]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FileText className="w-6 h-6 text-[#ff6b6b]" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <p className="font-semibold text-[#2c3f50]">
                          {pet?.name || 'Unknown Pet'}
                        </p>
                        <p className="text-sm text-[#666666]">
                          Owner: {client?.name || 'Unknown'}
                        </p>
                      </div>
                      <span className="text-sm text-[#999999]">
                        {formatDate(prescription.date)}
                      </span>
                    </div>
                    <div className="mt-3">
                      <p className="text-sm text-[#999999] mb-1">Diagnosis</p>
                      <p className="text-[#333333]">{prescription.diagnosis}</p>
                    </div>
                    <div className="mt-3">
                      <p className="text-sm text-[#999999] mb-1">Medicines</p>
                      <p className="text-[#333333] line-clamp-2">{prescription.medicines}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredPrescriptions.length === 0 && (
        <div className="text-center py-12">
          <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-[#2c3f50]">No prescriptions found</h3>
          <p className="text-[#666666]">
            {searchQuery ? 'Try adjusting your search' : 'Create your first prescription'}
          </p>
        </div>
      )}

      {/* Add Prescription Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-[#2c3f50]">Create Prescription</DialogTitle>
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
                onChange={(e) => setFormData({ ...formData, petId: e.target.value, medicalRecordId: '' })}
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
              <label className="block text-sm font-medium text-[#333333] mb-1">Medical Record (Optional)</label>
              <select
                value={formData.medicalRecordId}
                onChange={(e) => setFormData({ ...formData, medicalRecordId: e.target.value })}
                className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm"
                disabled={!formData.petId}
              >
                <option value="">Select record</option>
                {formData.petId && getRecordsByPetId(formData.petId).map((record) => (
                  <option key={record.id} value={record.id}>
                    {formatDate(record.date)} - {record.diagnosis}
                  </option>
                ))}
              </select>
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
              <label className="block text-sm font-medium text-[#333333] mb-1">Medicines *</label>
              <textarea
                value={formData.medicines}
                onChange={(e) => setFormData({ ...formData, medicines: e.target.value })}
                placeholder="List all prescribed medicines..."
                className="w-full px-3 py-2 border rounded-md text-sm min-h-[80px]"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#333333] mb-1">Dosage *</label>
              <Input
                value={formData.dosage}
                onChange={(e) => setFormData({ ...formData, dosage: e.target.value })}
                placeholder="e.g., 1 tablet twice daily for 7 days"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#333333] mb-1">Instructions *</label>
              <textarea
                value={formData.instructions}
                onChange={(e) => setFormData({ ...formData, instructions: e.target.value })}
                placeholder="Special instructions for the pet owner..."
                className="w-full px-3 py-2 border rounded-md text-sm min-h-[80px]"
                required
              />
            </div>
            <Button onClick={handleAdd} className="w-full bg-[#ff6b6b] hover:bg-[#ff5252] text-white">
              Create Prescription
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* View Prescription Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-[#2c3f50]">Prescription</DialogTitle>
          </DialogHeader>
          
          {selectedPrescription && (
            <div className="space-y-4">
              {/* Action Buttons */}
              <div className="flex gap-2 print:hidden">
                <Button onClick={downloadPDF} variant="outline" className="flex-1">
                  <Download className="w-4 h-4 mr-2" />
                  Download PDF
                </Button>
                <Button onClick={printPrescription} variant="outline" className="flex-1">
                  <Printer className="w-4 h-4 mr-2" />
                  Print
                </Button>
              </div>

              {/* Prescription Template */}
              <div 
                ref={prescriptionRef}
                className="bg-white border-2 border-[#2c3f50] p-8 rounded-lg"
              >
                {/* Header */}
                <div className="border-b-2 border-[#2c3f50] pb-4 mb-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-16 h-16 bg-[#ff6b6b] rounded-full flex items-center justify-center">
                        <span className="text-white font-bold text-2xl">V</span>
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold text-[#2c3f50]">VetCare Clinic</h2>
                        <p className="text-sm text-[#666666]">123 Veterinary Street, Medical City</p>
                        <p className="text-sm text-[#666666]">Phone: +1 234 567 8900</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-[#999999]">Prescription #</p>
                      <p className="font-mono text-[#2c3f50]">{selectedPrescription.id.slice(-6).toUpperCase()}</p>
                      <p className="text-sm text-[#999999] mt-2">Date</p>
                      <p className="text-[#2c3f50]">{formatDate(selectedPrescription.date)}</p>
                    </div>
                  </div>
                </div>

                {/* Patient Info */}
                <div className="grid grid-cols-2 gap-6 mb-6 p-4 bg-[#f4f7f6] rounded-lg">
                  <div>
                    <p className="text-sm text-[#999999] mb-1">Patient</p>
                    <p className="font-semibold text-[#2c3f50]">
                      {getPetById(selectedPrescription.petId)?.name}
                    </p>
                    <p className="text-sm text-[#666666]">
                      {getPetById(selectedPrescription.petId)?.species} • {' '}
                      {getPetById(selectedPrescription.petId)?.breed}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-[#999999] mb-1">Owner</p>
                    <p className="font-semibold text-[#2c3f50]">
                      {getClientById(selectedPrescription.clientId)?.name}
                    </p>
                    <p className="text-sm text-[#666666]">
                      {getClientById(selectedPrescription.clientId)?.phone}
                    </p>
                  </div>
                </div>

                {/* Prescription Content */}
                <div className="space-y-6">
                  <div>
                    <p className="text-sm text-[#999999] mb-2">Diagnosis</p>
                    <p className="text-lg text-[#2c3f50] font-medium border-b pb-2">
                      {selectedPrescription.diagnosis}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-[#999999] mb-2">Prescribed Medicines</p>
                    <div className="bg-[#f4f7f6] p-4 rounded-lg">
                      <p className="text-[#333333] whitespace-pre-line">{selectedPrescription.medicines}</p>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm text-[#999999] mb-2">Dosage & Duration</p>
                    <div className="bg-[#f4f7f6] p-4 rounded-lg">
                      <p className="text-[#333333]">{selectedPrescription.dosage}</p>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm text-[#999999] mb-2">Instructions</p>
                    <div className="bg-[#f4f7f6] p-4 rounded-lg">
                      <p className="text-[#333333]">{selectedPrescription.instructions}</p>
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="mt-12 pt-6 border-t border-gray-200">
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-sm text-[#999999]">Prescribed by</p>
                      <p className="font-semibold text-[#2c3f50]">Dr. {user?.name}</p>
                      <p className="text-sm text-[#666666]">Veterinarian</p>
                    </div>
                    <div className="text-center">
                      <div className="w-32 h-0.5 bg-[#2c3f50] mb-2"></div>
                      <p className="text-sm text-[#666666]">Signature</p>
                    </div>
                  </div>
                </div>

                {/* Disclaimer */}
                <div className="mt-8 pt-4 border-t border-gray-200 text-center">
                  <p className="text-xs text-[#999999]">
                    This prescription is valid for 30 days from the date of issue. 
                    Please follow the dosage instructions carefully. Contact us if you have any questions.
                  </p>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
