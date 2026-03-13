import { useCallback } from 'react';
import type { 
  Doctor, Client, Pet, Appointment, MedicalRecord, 
  Prescription, Vaccination, DashboardStats 
} from '@/types';
import { useLocalStorage, generateId, getTodayDate, calculateAge } from '@/hooks/useStorage';

// Doctor Management
export function useDoctorManagement() {
  const [doctors, setDoctors] = useLocalStorage<Doctor[]>('vetcare_doctors', []);

  const addDoctor = useCallback((doctorData: Omit<Doctor, 'id' | 'createdAt'>): Doctor => {
    const newDoctor: Doctor = {
      ...doctorData,
      id: generateId(),
      createdAt: new Date().toISOString()
    };
    setDoctors(prev => [...prev, newDoctor]);
    return newDoctor;
  }, [setDoctors]);

  const updateDoctor = useCallback((id: string, updates: Partial<Doctor>) => {
    setDoctors(prev => prev.map(doctor => 
      doctor.id === id ? { ...doctor, ...updates } : doctor
    ));
  }, [setDoctors]);

  const deleteDoctor = useCallback((id: string) => {
    setDoctors(prev => prev.map(doctor => 
      doctor.id === id ? { ...doctor, isActive: false } : doctor
    ));
  }, [setDoctors]);

  const getDoctorById = useCallback((id: string): Doctor | undefined => {
    return doctors.find(doctor => doctor.id === id && doctor.isActive);
  }, [doctors]);

  const getDoctorByUserId = useCallback((userId: string): Doctor | undefined => {
    return doctors.find(doctor => doctor.userId === userId && doctor.isActive);
  }, [doctors]);

  const getAllDoctors = useCallback((): Doctor[] => {
    return doctors.filter(doctor => doctor.isActive);
  }, [doctors]);

  return {
    doctors,
    addDoctor,
    updateDoctor,
    deleteDoctor,
    getDoctorById,
    getDoctorByUserId,
    getAllDoctors
  };
}

// Client Management
export function useClientManagement() {
  const [clients, setClients] = useLocalStorage<Client[]>('vetcare_clients', []);

  const addClient = useCallback((clientData: Omit<Client, 'id' | 'registrationDate'>): Client => {
    const newClient: Client = {
      ...clientData,
      id: generateId(),
      registrationDate: new Date().toISOString()
    };
    setClients(prev => [...prev, newClient]);
    return newClient;
  }, [setClients]);

  const updateClient = useCallback((id: string, updates: Partial<Client>) => {
    setClients(prev => prev.map(client => 
      client.id === id ? { ...client, ...updates } : client
    ));
  }, [setClients]);

  const deleteClient = useCallback((id: string) => {
    setClients(prev => prev.filter(client => client.id !== id));
  }, [setClients]);

  const getClientById = useCallback((id: string): Client | undefined => {
    return clients.find(client => client.id === id);
  }, [clients]);

  const getClientByUserId = useCallback((userId: string): Client | undefined => {
    return clients.find(client => client.userId === userId);
  }, [clients]);

  const getAllClients = useCallback((): Client[] => {
    return clients;
  }, [clients]);

  const searchClients = useCallback((query: string): Client[] => {
    const lowerQuery = query.toLowerCase();
    return clients.filter(client => 
      client.name.toLowerCase().includes(lowerQuery) ||
      client.email.toLowerCase().includes(lowerQuery) ||
      client.phone.includes(lowerQuery)
    );
  }, [clients]);

  return {
    clients,
    addClient,
    updateClient,
    deleteClient,
    getClientById,
    getClientByUserId,
    getAllClients,
    searchClients
  };
}

// Pet Management
export function usePetManagement() {
  const [pets, setPets] = useLocalStorage<Pet[]>('vetcare_pets', []);

  const addPet = useCallback((petData: Omit<Pet, 'id' | 'createdAt' | 'age'>): Pet => {
    const newPet: Pet = {
      ...petData,
      id: generateId(),
      age: calculateAge(petData.dateOfBirth),
      createdAt: new Date().toISOString()
    };
    setPets(prev => [...prev, newPet]);
    return newPet;
  }, [setPets]);

  const updatePet = useCallback((id: string, updates: Partial<Pet>) => {
    setPets(prev => prev.map(pet => {
      if (pet.id === id) {
        const updatedPet = { ...pet, ...updates };
        // Recalculate age if dateOfBirth is updated
        if (updates.dateOfBirth) {
          updatedPet.age = calculateAge(updates.dateOfBirth);
        }
        return updatedPet;
      }
      return pet;
    }));
  }, [setPets]);

  const deletePet = useCallback((id: string) => {
    setPets(prev => prev.filter(pet => pet.id !== id));
  }, [setPets]);

  const getPetById = useCallback((id: string): Pet | undefined => {
    return pets.find(pet => pet.id === id);
  }, [pets]);

  const getPetsByClientId = useCallback((clientId: string): Pet[] => {
    return pets.filter(pet => pet.clientId === clientId);
  }, [pets]);

  const getAllPets = useCallback((): Pet[] => {
    return pets;
  }, [pets]);

  const searchPets = useCallback((query: string): Pet[] => {
    const lowerQuery = query.toLowerCase();
    return pets.filter(pet => 
      pet.name.toLowerCase().includes(lowerQuery) ||
      pet.species.toLowerCase().includes(lowerQuery) ||
      pet.breed.toLowerCase().includes(lowerQuery)
    );
  }, [pets]);

  return {
    pets,
    addPet,
    updatePet,
    deletePet,
    getPetById,
    getPetsByClientId,
    getAllPets,
    searchPets
  };
}

// Appointment Management
export function useAppointmentManagement() {
  const [appointments, setAppointments] = useLocalStorage<Appointment[]>('vetcare_appointments', []);

  const addAppointment = useCallback((appointmentData: Omit<Appointment, 'id' | 'createdAt'>): Appointment => {
    const newAppointment: Appointment = {
      ...appointmentData,
      id: generateId(),
      createdAt: new Date().toISOString()
    };
    setAppointments(prev => [...prev, newAppointment]);
    return newAppointment;
  }, [setAppointments]);

  const updateAppointment = useCallback((id: string, updates: Partial<Appointment>) => {
    setAppointments(prev => prev.map(appointment => 
      appointment.id === id ? { ...appointment, ...updates } : appointment
    ));
  }, [setAppointments]);

  const deleteAppointment = useCallback((id: string) => {
    setAppointments(prev => prev.filter(appointment => appointment.id !== id));
  }, [setAppointments]);

  const getAppointmentById = useCallback((id: string): Appointment | undefined => {
    return appointments.find(appointment => appointment.id === id);
  }, [appointments]);

  const getAppointmentsByClientId = useCallback((clientId: string): Appointment[] => {
    return appointments.filter(appointment => appointment.clientId === clientId);
  }, [appointments]);

  const getAppointmentsByPetId = useCallback((petId: string): Appointment[] => {
    return appointments.filter(appointment => appointment.petId === petId);
  }, [appointments]);

  const getAppointmentsByDoctorId = useCallback((doctorId: string): Appointment[] => {
    return appointments.filter(appointment => appointment.doctorId === doctorId);
  }, [appointments]);

  const getTodayAppointments = useCallback((): Appointment[] => {
    const today = getTodayDate();
    return appointments.filter(appointment => appointment.date === today);
  }, [appointments]);

  const getPendingAppointments = useCallback((): Appointment[] => {
    return appointments.filter(appointment => appointment.status === 'pending');
  }, [appointments]);

  const getUpcomingAppointments = useCallback((): Appointment[] => {
    const today = getTodayDate();
    return appointments.filter(appointment => 
      appointment.date >= today && 
      (appointment.status === 'approved' || appointment.status === 'pending')
    ).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }, [appointments]);

  const getAllAppointments = useCallback((): Appointment[] => {
    return appointments.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [appointments]);

  return {
    appointments,
    addAppointment,
    updateAppointment,
    deleteAppointment,
    getAppointmentById,
    getAppointmentsByClientId,
    getAppointmentsByPetId,
    getAppointmentsByDoctorId,
    getTodayAppointments,
    getPendingAppointments,
    getUpcomingAppointments,
    getAllAppointments
  };
}

// Medical Record Management
export function useMedicalRecordManagement() {
  const [records, setRecords] = useLocalStorage<MedicalRecord[]>('vetcare_medical_records', []);

  const addRecord = useCallback((recordData: Omit<MedicalRecord, 'id'>): MedicalRecord => {
    const newRecord: MedicalRecord = {
      ...recordData,
      id: generateId()
    };
    setRecords(prev => [...prev, newRecord]);
    return newRecord;
  }, [setRecords]);

  const updateRecord = useCallback((id: string, updates: Partial<MedicalRecord>) => {
    setRecords(prev => prev.map(record => 
      record.id === id ? { ...record, ...updates } : record
    ));
  }, [setRecords]);

  const deleteRecord = useCallback((id: string) => {
    setRecords(prev => prev.filter(record => record.id !== id));
  }, [setRecords]);

  const getRecordById = useCallback((id: string): MedicalRecord | undefined => {
    return records.find(record => record.id === id);
  }, [records]);

  const getRecordsByPetId = useCallback((petId: string): MedicalRecord[] => {
    return records.filter(record => record.petId === petId)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [records]);

  const getRecordsByDoctorId = useCallback((doctorId: string): MedicalRecord[] => {
    return records.filter(record => record.doctorId === doctorId);
  }, [records]);

  const getAllRecords = useCallback((): MedicalRecord[] => {
    return records.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [records]);

  return {
    records,
    addRecord,
    updateRecord,
    deleteRecord,
    getRecordById,
    getRecordsByPetId,
    getRecordsByDoctorId,
    getAllRecords
  };
}

// Prescription Management
export function usePrescriptionManagement() {
  const [prescriptions, setPrescriptions] = useLocalStorage<Prescription[]>('vetcare_prescriptions', []);

  const addPrescription = useCallback((prescriptionData: Omit<Prescription, 'id'>): Prescription => {
    const newPrescription: Prescription = {
      ...prescriptionData,
      id: generateId()
    };
    setPrescriptions(prev => [...prev, newPrescription]);
    return newPrescription;
  }, [setPrescriptions]);

  const getPrescriptionsByPetId = useCallback((petId: string): Prescription[] => {
    return prescriptions.filter(prescription => prescription.petId === petId)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [prescriptions]);

  const getPrescriptionsByClientId = useCallback((clientId: string): Prescription[] => {
    return prescriptions.filter(prescription => prescription.clientId === clientId)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [prescriptions]);

  const getPrescriptionById = useCallback((id: string): Prescription | undefined => {
    return prescriptions.find(prescription => prescription.id === id);
  }, [prescriptions]);

  return {
    prescriptions,
    addPrescription,
    getPrescriptionsByPetId,
    getPrescriptionsByClientId,
    getPrescriptionById
  };
}

// Vaccination Management
export function useVaccinationManagement() {
  const [vaccinations, setVaccinations] = useLocalStorage<Vaccination[]>('vetcare_vaccinations', []);

  const addVaccination = useCallback((vaccinationData: Omit<Vaccination, 'id'>): Vaccination => {
    const newVaccination: Vaccination = {
      ...vaccinationData,
      id: generateId()
    };
    setVaccinations(prev => [...prev, newVaccination]);
    return newVaccination;
  }, [setVaccinations]);

  const updateVaccination = useCallback((id: string, updates: Partial<Vaccination>) => {
    setVaccinations(prev => prev.map(vaccination => 
      vaccination.id === id ? { ...vaccination, ...updates } : vaccination
    ));
  }, [setVaccinations]);

  const deleteVaccination = useCallback((id: string) => {
    setVaccinations(prev => prev.filter(vaccination => vaccination.id !== id));
  }, [setVaccinations]);

  const getVaccinationsByPetId = useCallback((petId: string): Vaccination[] => {
    return vaccinations.filter(vaccination => vaccination.petId === petId)
      .sort((a, b) => new Date(b.dateGiven).getTime() - new Date(a.dateGiven).getTime());
  }, [vaccinations]);

  const getUpcomingVaccinations = useCallback((): Vaccination[] => {
    const today = getTodayDate();
    const thirtyDaysFromNow = new Date();
    thirtyDaysFromNow.setDate(thirtyDaysFromNow.getDate() + 30);
    
    return vaccinations.filter(vaccination => {
      const dueDate = new Date(vaccination.nextDueDate);
      return dueDate >= new Date(today) && dueDate <= thirtyDaysFromNow;
    }).sort((a, b) => new Date(a.nextDueDate).getTime() - new Date(b.nextDueDate).getTime());
  }, [vaccinations]);

  return {
    vaccinations,
    addVaccination,
    updateVaccination,
    deleteVaccination,
    getVaccinationsByPetId,
    getUpcomingVaccinations
  };
}

// Dashboard Stats
export function useDashboardStats() {
  const [clients] = useLocalStorage<Client[]>('vetcare_clients', []);
  const [pets] = useLocalStorage<Pet[]>('vetcare_pets', []);
  const [appointments] = useLocalStorage<Appointment[]>('vetcare_appointments', []);

  const getStats = (): DashboardStats => {
    const today = getTodayDate();
    const todayAppointments = appointments.filter(a => a.date === today).length;
    const pendingAppointments = appointments.filter(a => a.status === 'pending').length;
    
    // Mock revenue calculation (in real app, this would come from billing data)
    const totalRevenue = appointments.length * 500; // Rs 500 per appointment average
    const monthlyRevenue = appointments.filter(a => {
      const appDate = new Date(a.date);
      const currentMonth = new Date().getMonth();
      return appDate.getMonth() === currentMonth;
    }).length * 500;

    return {
      totalClients: clients.length,
      totalPets: pets.length,
      totalAppointments: appointments.length,
      todayAppointments,
      pendingAppointments,
      totalRevenue,
      monthlyRevenue
    };
  };

  return { getStats };
}
