import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { useState } from 'react';

interface Clinic {
  id: string;
  name: string;
  address: string;
  specialty: string;
}

interface ClinicsPageProps {
  onClinicSelect: (clinicId: string) => void;
}

const clinics: Clinic[] = [
  { id: '1', name: 'Ayurveda Healing Center', address: 'MG Road, Bengaluru', specialty: 'Panchakarma' },
  { id: '2', name: 'Holistic Wellness Clinic', address: 'Park Street, Kolkata', specialty: 'Detox Therapy' },
  { id: '3', name: 'Natural Health Care', address: 'Banjara Hills, Hyderabad', specialty: 'Stress Management' },
  { id: '4', name: 'Ayurvedic Care', address: 'T Nagar, Chennai', specialty: 'Digestive Health' }
];

export default function ClinicsPage({ onClinicSelect }: ClinicsPageProps) {
  const [selectedClinic, setSelectedClinic] = useState<string | null>(null);

  const handleSelect = (clinicId: string) => {
    setSelectedClinic(clinicId);
    onClinicSelect(clinicId); // callback to parent
  };

  return (
    <div className="relative min-h-screen w-screen flex flex-col items-center justify-center p-4 overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/ayurveda.jpg')" }}
      />
      {/* Dark overlay for contrast */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Page content */}
      <div className="relative z-10 w-full max-w-6xl flex flex-col items-center">
        <h1 className="text-2xl sm:text-3xl font-semibold text-white mb-6 drop-shadow-lg">
          Select a Clinic
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
          {clinics.map((clinic) => (
            <Card
              key={clinic.id}
              className={`cursor-pointer hover:shadow-lg ${selectedClinic === clinic.id ? 'border-green-600 border-2' : ''}`}
            >
              <CardHeader>
                <CardTitle>{clinic.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{clinic.address}</p>
                <Badge variant="outline">{clinic.specialty}</Badge>
                <div className="mt-4">
                  <Button
                    className="w-full bg-green-600 hover:bg-green-700"
                    onClick={() => handleSelect(clinic.id)}
                  >
                    Select Clinic & Continue
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
