// User Roles
export type UserRole = 'admin' | 'doctor' | 'staff' | 'client';

// Base User Interface
export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  phone?: string;
  createdAt: string;
  isActive: boolean;
}

// Doctor Interface
export interface Doctor {
  id: string;
  userId: string;
  name: string;
  email: string;
  phone: string;
  specialization: string;
  licenseNumber: string;
  experience: number;
  bio?: string;
  image?: string;
  isActive: boolean;
  createdAt: string;
}

// Client Interface
export interface Client {
  id: string;
  userId?: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  registrationDate: string;
  notes?: string;
  createdBy?: string; // doctorId who created this client
}

// Pet Interface
export interface Pet {
  id: string;
  clientId: string;
  name: string;
  species: string;
  breed: string;
  gender: 'male' | 'female';
  dateOfBirth: string;
  age?: string;
  weight: number;
  color: string;
  medicalNotes?: string;
  allergies?: string; // Previous history of animal allergies
  previousMedications?: string; // Previous medication history
  image?: string;
  createdAt: string;
}

// Appointment Status
export type AppointmentStatus = 'pending' | 'approved' | 'completed' | 'cancelled';

// Appointment Interface
export interface Appointment {
  id: string;
  clientId: string;
  petId: string;
  doctorId?: string;
  date: string;
  time: string;
  reason: string;
  status: AppointmentStatus;
  notes?: string;
  createdAt: string;
  createdBy: 'client' | 'doctor';
}

// Medical Record Interface
export interface MedicalRecord {
  id: string;
  petId: string;
  doctorId: string;
  appointmentId?: string;
  symptoms: string;
  diagnosis: string;
  treatment: string;
  medicines: string;
  dosage?: string;
  instructions?: string;
  notes?: string;
  date: string;
  followUpDate?: string;
}

// Prescription Interface
export interface Prescription {
  id: string;
  petId: string;
  clientId: string;
  doctorId: string;
  medicalRecordId: string;
  medicines: string;
  dosage: string;
  instructions: string;
  diagnosis: string;
  date: string;
}

// Vaccination Interface
export interface Vaccination {
  id: string;
  petId: string;
  vaccineName: string;
  dateGiven: string;
  nextDueDate: string;
  veterinarian: string;
  notes?: string;
}

// Notification Interface
export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'appointment' | 'vaccination' | 'followup' | 'system';
  isRead: boolean;
  createdAt: string;
}

// Clinic Settings
export interface ClinicSettings {
  name: string;
  address: string;
  phone: string;
  email: string;
  logo?: string;
  workingHours: {
    monday: string;
    tuesday: string;
    wednesday: string;
    thursday: string;
    friday: string;
    saturday: string;
    sunday: string;
  };
}

// Dashboard Stats
export interface DashboardStats {
  totalClients: number;
  totalPets: number;
  totalAppointments: number;
  todayAppointments: number;
  pendingAppointments: number;
  totalRevenue: number;
  monthlyRevenue: number;
}

// Auth Context Type
export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
  isLoading: boolean;
}
