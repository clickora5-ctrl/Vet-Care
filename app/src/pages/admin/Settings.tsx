import { useState } from 'react';
import { Building2, Clock, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';

export default function AdminSettings() {
  const [settings, setSettings] = useState({
    clinicName: 'VetCare Clinic',
    address: '123 Veterinary Street, Medical City, MC 12345',
    phone: '+1 234 567 8900',
    email: 'info@vetcare.com',
    workingHours: {
      monday: '9:00 AM - 8:00 PM',
      tuesday: '9:00 AM - 8:00 PM',
      wednesday: '9:00 AM - 8:00 PM',
      thursday: '9:00 AM - 8:00 PM',
      friday: '9:00 AM - 8:00 PM',
      saturday: '9:00 AM - 6:00 PM',
      sunday: 'Emergency Only',
    },
  });

  const handleSave = () => {
    // In a real app, this would save to the backend
    toast.success('Settings saved successfully!');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-[#2c3f50]">Clinic Settings</h1>
        <p className="text-[#666666]">Manage your clinic information and working hours.</p>
      </div>

      {/* Clinic Information */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg text-[#2c3f50] flex items-center gap-2">
            <Building2 className="w-5 h-5 text-[#ff6b6b]" />
            Clinic Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#333333] mb-1">Clinic Name</label>
            <Input
              value={settings.clinicName}
              onChange={(e) => setSettings({ ...settings, clinicName: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#333333] mb-1">Address</label>
            <Input
              value={settings.address}
              onChange={(e) => setSettings({ ...settings, address: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#333333] mb-1">Phone</label>
              <Input
                value={settings.phone}
                onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#333333] mb-1">Email</label>
              <Input
                type="email"
                value={settings.email}
                onChange={(e) => setSettings({ ...settings, email: e.target.value })}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Working Hours */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg text-[#2c3f50] flex items-center gap-2">
            <Clock className="w-5 h-5 text-[#ff6b6b]" />
            Working Hours
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            {Object.entries(settings.workingHours).map(([day, hours]) => (
              <div key={day}>
                <label className="block text-sm font-medium text-[#333333] mb-1 capitalize">
                  {day}
                </label>
                <Input
                  value={hours}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      workingHours: {
                        ...settings.workingHours,
                        [day]: e.target.value,
                      },
                    })
                  }
                />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button onClick={handleSave} className="bg-[#ff6b6b] hover:bg-[#ff5252] text-white">
          <Save className="w-4 h-4 mr-2" />
          Save Settings
        </Button>
      </div>
    </div>
  );
}
