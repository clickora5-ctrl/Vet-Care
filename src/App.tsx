import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from '@/context/AuthContext';
import { Toaster } from '@/components/ui/sonner';

// Public Pages
import Home from '@/pages/public/Home';
import About from '@/pages/public/About';
import Services from '@/pages/public/Services';
import Contact from '@/pages/public/Contact';
import Login from '@/pages/public/Login';
import Register from '@/pages/public/Register';
import BookAppointment from '@/pages/public/BookAppointment';

// Admin Pages
import AdminDashboard from '@/pages/admin/Dashboard';
import ManageDoctors from '@/pages/admin/ManageDoctors';
import AdminSettings from '@/pages/admin/Settings';

// Doctor Pages
import DoctorDashboard from '@/pages/doctor/Dashboard';
import ManageClients from '@/pages/doctor/ManageClients';
import ManagePets from '@/pages/doctor/ManagePets';
import ManageAppointments from '@/pages/doctor/ManageAppointments';
import MedicalRecords from '@/pages/doctor/MedicalRecords';
import Prescriptions from '@/pages/doctor/Prescriptions';

// Client Pages
import ClientDashboard from '@/pages/client/Dashboard';
import MyPets from '@/pages/client/MyPets';
import MyAppointments from '@/pages/client/MyAppointments';
import MyMedicalRecords from '@/pages/client/MyMedicalRecords';
import ClientProfile from '@/pages/client/Profile';

// Layouts
import PublicLayout from '@/layouts/PublicLayout';
import AdminLayout from '@/layouts/AdminLayout';
import DoctorLayout from '@/layouts/DoctorLayout';
import ClientLayout from '@/layouts/ClientLayout';

// Protected Route Component
function ProtectedRoute({ 
  children, 
  allowedRoles 
}: { 
  children: React.ReactNode; 
  allowedRoles: ('admin' | 'doctor' | 'client')[];
}) {
  const { user, isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#2c3f50]"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(user?.role as 'admin' | 'doctor' | 'client')) {
    // Redirect to appropriate dashboard based on role
    if (user?.role === 'admin') return <Navigate to="/admin" replace />;
    if (user?.role === 'doctor') return <Navigate to="/doctor" replace />;
    if (user?.role === 'client') return <Navigate to="/client" replace />;
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}

function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/book-appointment" element={<BookAppointment />} />
      </Route>

      {/* Admin Routes */}
      <Route path="/admin" element={
        <ProtectedRoute allowedRoles={['admin']}>
          <AdminLayout />
        </ProtectedRoute>
      }>
        <Route index element={<AdminDashboard />} />
        <Route path="doctors" element={<ManageDoctors />} />
        <Route path="settings" element={<AdminSettings />} />
      </Route>

      {/* Doctor Routes */}
      <Route path="/doctor" element={
        <ProtectedRoute allowedRoles={['doctor']}>
          <DoctorLayout />
        </ProtectedRoute>
      }>
        <Route index element={<DoctorDashboard />} />
        <Route path="clients" element={<ManageClients />} />
        <Route path="pets" element={<ManagePets />} />
        <Route path="appointments" element={<ManageAppointments />} />
        <Route path="records" element={<MedicalRecords />} />
        <Route path="prescriptions" element={<Prescriptions />} />
      </Route>

      {/* Client Routes */}
      <Route path="/client" element={
        <ProtectedRoute allowedRoles={['client']}>
          <ClientLayout />
        </ProtectedRoute>
      }>
        <Route index element={<ClientDashboard />} />
        <Route path="pets" element={<MyPets />} />
        <Route path="appointments" element={<MyAppointments />} />
        <Route path="records" element={<MyMedicalRecords />} />
        <Route path="profile" element={<ClientProfile />} />
      </Route>

      {/* Catch all */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
        <Toaster position="top-right" richColors />
      </Router>
    </AuthProvider>
  );
}

export default App;
