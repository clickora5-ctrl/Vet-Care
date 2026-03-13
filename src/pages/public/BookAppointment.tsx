import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, User, PawPrint, Mail, Phone, MessageSquare, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import { useAppointmentManagement } from '@/context/DataContext';
import { generateId, getTodayDate } from '@/hooks/useStorage';

export default function BookAppointment() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    petName: '',
    petType: '',
    date: '',
    time: '',
    reason: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  
  const { addAppointment } = useAppointmentManagement();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      // For public bookings, we create a pending appointment
      // In a real app, this would also create a temporary client record
      addAppointment({
        clientId: 'guest-' + generateId(),
        petId: 'guest-pet-' + generateId(),
        date: formData.date,
        time: formData.time,
        reason: formData.reason,
        status: 'pending',
        notes: `Guest booking - Name: ${formData.name}, Email: ${formData.email}, Phone: ${formData.phone}, Pet: ${formData.petName} (${formData.petType})`,
        createdBy: 'client',
      });
      
      toast.success('Appointment request submitted! We will contact you to confirm.');
      setFormData({
        name: '',
        email: '',
        phone: '',
        petName: '',
        petType: '',
        date: '',
        time: '',
        reason: '',
      });
    } catch (error) {
      toast.error('Failed to book appointment. Please try again.');
    }
    
    setIsLoading(false);
  };

  const timeSlots = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00', '17:30'
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-[#2c3f50] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Book an Appointment
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Schedule a visit for your pet with our expert veterinarians
          </p>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-16 bg-[#f4f7f6]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Personal Information */}
              <div>
                <h3 className="text-lg font-semibold text-[#2c3f50] mb-4 flex items-center gap-2">
                  <User className="w-5 h-5 text-[#ff6b6b]" />
                  Your Information
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#333333] mb-2">
                      Full Name *
                    </label>
                    <Input
                      type="text"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#333333] mb-2">
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <Input
                        type="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-[#333333] mb-2">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <Input
                        type="tel"
                        placeholder="Enter your phone number"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        required
                        className="pl-10"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Pet Information */}
              <div className="pt-6 border-t">
                <h3 className="text-lg font-semibold text-[#2c3f50] mb-4 flex items-center gap-2">
                  <PawPrint className="w-5 h-5 text-[#ff6b6b]" />
                  Pet Information
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#333333] mb-2">
                      Pet Name *
                    </label>
                    <Input
                      type="text"
                      placeholder="Enter your pet name"
                      value={formData.petName}
                      onChange={(e) => setFormData({ ...formData, petName: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#333333] mb-2">
                      Pet Type *
                    </label>
                    <select
                      value={formData.petType}
                      onChange={(e) => setFormData({ ...formData, petType: e.target.value })}
                      required
                      className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm"
                    >
                      <option value="">Select pet type</option>
                      <option value="dog">Dog</option>
                      <option value="cat">Cat</option>
                      <option value="bird">Bird</option>
                      <option value="rabbit">Rabbit</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Appointment Details */}
              <div className="pt-6 border-t">
                <h3 className="text-lg font-semibold text-[#2c3f50] mb-4 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-[#ff6b6b]" />
                  Appointment Details
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#333333] mb-2">
                      Preferred Date *
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <Input
                        type="date"
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        min={getTodayDate()}
                        required
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#333333] mb-2">
                      Preferred Time *
                    </label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <select
                        value={formData.time}
                        onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                        required
                        className="w-full h-10 pl-10 pr-3 rounded-md border border-input bg-background text-sm"
                      >
                        <option value="">Select time</option>
                        {timeSlots.map((time) => (
                          <option key={time} value={time}>
                            {time}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-[#333333] mb-2">
                      Reason for Visit *
                    </label>
                    <div className="relative">
                      <MessageSquare className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                      <Textarea
                        placeholder="Describe the reason for your visit"
                        value={formData.reason}
                        onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                        required
                        rows={3}
                        className="pl-10 resize-none"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <Button 
                type="submit"
                className="w-full bg-[#ff6b6b] hover:bg-[#ff5252] text-white py-6"
                disabled={isLoading}
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
                    Submitting...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    Book Appointment
                    <ArrowRight className="w-5 h-5" />
                  </span>
                )}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-[#666666] text-sm">
                Want to manage your appointments?{' '}
                <Link to="/login" className="text-[#ff6b6b] hover:underline font-medium">
                  Login to your account
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="w-14 h-14 bg-[#ff6b6b]/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Phone className="w-7 h-7 text-[#ff6b6b]" />
              </div>
              <h3 className="text-lg font-semibold text-[#2c3f50] mb-2">Call Us</h3>
              <p className="text-[#666666]">+1 234 567 8900</p>
            </div>
            <div>
              <div className="w-14 h-14 bg-[#ff6b6b]/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Mail className="w-7 h-7 text-[#ff6b6b]" />
              </div>
              <h3 className="text-lg font-semibold text-[#2c3f50] mb-2">Email Us</h3>
              <p className="text-[#666666]">appointments@vetcare.com</p>
            </div>
            <div>
              <div className="w-14 h-14 bg-[#ff6b6b]/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Clock className="w-7 h-7 text-[#ff6b6b]" />
              </div>
              <h3 className="text-lg font-semibold text-[#2c3f50] mb-2">Working Hours</h3>
              <p className="text-[#666666]">Mon - Sat: 9:00 AM - 8:00 PM</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
