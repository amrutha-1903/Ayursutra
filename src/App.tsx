import { useState } from 'react';
import WelcomePage from './components/WelcomePage';
import ClinicsPage from './components/Clinics';

import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card';
import { Button } from './components/ui/button';
import { Input } from './components/ui/input';
import { Label } from './components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './components/ui/select';
import { Badge } from './components/ui/badge';
import { Avatar, AvatarFallback } from './components/ui/avatar';
import { Progress } from './components/ui/progress';
import { Calendar } from './components/ui/calendar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Alert, AlertDescription } from './components/ui/alert';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import { LanguageSelector } from './components/LanguageSelector';
import { ChatBot } from './components/ChatBot';
import { BodyProgressMap } from './components/BodyProgressMap';
import { NotificationCenter } from './components/NotificationCenter';
import { DietPlan } from './components/DietPlan';
import { TherapyPackages } from './components/TherapyPackages';

import { 
  Calendar as CalendarIcon, 
  Users, 
  UserPlus, 
  Stethoscope, 
  Heart, 
  Clock, 
  TrendingUp, 
  Target, 
  Package, 
  Edit, 
  Eye, 
  LogOut, 
  Plus, 
  Activity 
} from 'lucide-react';

type UserRole = 'admin' | 'doctor' | 'patient';
type Language = 'en' | 'hi';

interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  language?: Language;
}

interface Patient {
  id: string;
  name: string;
  age: number;
  prakriti: string;
  condition: string;
  assignedDoctor: string;
  therapyProgress: Record<string, number>;
  nextAppointment: string;
  phase: string;
  bloodPressure?: string;
  weight?: string;
}

interface Therapy {
  id: string;
  name: string;
  duration: string;
  time: string;
  status: 'completed' | 'upcoming' | 'in-progress';
  patient?: string;
}

const translations = {
  en: {
    welcome: 'Welcome to AyurSutra',
    subtitle: 'Panchakarma Management Platform',
    selectRole: 'Select Your Role',
    management: 'Management',
    doctor: 'Doctor',
    patient: 'Patient',
    username: 'Username',
    password: 'Password',
    login: 'Login',
    dashboard: 'Dashboard',
    logout: 'Logout',
    patients: 'Patients',
    appointments: 'Appointments',
    progress: 'Progress',
    dietPlan: 'Diet Plan',
    notifications: 'Notifications',
    chat: 'Chat Support',
    totalPatients: 'Total Patients',
    activeTherapies: 'Active Therapies',
    todayAppointments: "Today's Appointments",
    nextAppointment: 'Next Appointment',
    therapyProgress: 'Therapy Progress',
    bookAppointment: 'Book Appointment',
    viewProgress: 'View Progress',
    managementPortal: 'Management Portal',
    doctorPortal: 'Doctor Portal',
    patientPortal: 'Patient Portal',
    therapyPackages: 'Therapy Packages',
    bookPackage: 'Book Package'
  },
  hi: {
    welcome: 'आयुर्सूत्र में आपका स्वागत है',
    subtitle: 'पंचकर्म प्रबंधन मंच',
    selectRole: 'अपनी भूमिका चुनें',
    management: 'प्रबंधन',
    doctor: 'डॉक्टर',
    patient: 'रोगी',
    username: 'उपयोगकर्ता नाम',
    password: 'पासवर्ड',
    login: 'लॉगिन',
    dashboard: 'डैशबोर्ड',
    logout: 'लॉगआउट',
    patients: 'रोगी',
    appointments: 'नियुक्तियां',
    progress: 'प्रगति',
    dietPlan: 'आहार योजना',
    notifications: 'सूचनाएं',
    chat: 'चैट सहायता',
    totalPatients: 'कुल रोगी',
    activeTherapies: 'सक्रिय चिकित्सा',
    todayAppointments: 'आज की नियुक्तियां',
    nextAppointment: 'अगली नियुक्ति',
    therapyProgress: 'चिकित्सा प्रगति',
    bookAppointment: 'नियुक्ति बुक करें',
    viewProgress: 'प्रगति देखें',
    managementPortal: 'प्रबंधन पोर्टल',
    doctorPortal: 'डॉक्टर पोर्टल',
    patientPortal: 'रोगी पोर्टल',
    therapyPackages: 'चिकित्सा पैकेज',
    bookPackage: 'पैकेज बुक करें'
  }
};

// Mock data
const mockPatients: Patient[] = [
  {
    id: '1',
    name: 'Rajesh Kumar',
    age: 45,
    prakriti: 'Vata-Pitta',
    condition: 'Arthritis, Stress',
    assignedDoctor: 'Dr. Priya Sharma',
    therapyProgress: { head: 75, neck: 60, leftArm: 80, rightArm: 85, chest: 70, leftLeg: 65, rightLeg: 70, back: 55 },
    nextAppointment: '2024-01-20T10:00:00',
    phase: 'Shodana (Purification)',
    bloodPressure: '120/80',
    weight: '72kg'
  },
  {
    id: '2',
    name: 'Priya Nair',
    age: 32,
    prakriti: 'Kapha-Vata',
    condition: 'Digestive Issues, Anxiety',
    assignedDoctor: 'Dr. Arjun Reddy',
    therapyProgress: { head: 90, neck: 85, leftArm: 75, rightArm: 80, chest: 85, leftLeg: 70, rightLeg: 75, back: 80 },
    nextAppointment: '2024-01-21T14:30:00',
    phase: 'Shamana (Palliative)',
    bloodPressure: '110/70',
    weight: '58kg'
  }
];

const mockTherapies: Therapy[] = [
  { id: '1', name: 'Abhyanga (Oil Massage)', duration: '60 min', time: '09:00 AM', status: 'completed', patient: 'Rajesh Kumar' },
  { id: '2', name: 'Shirodhara', duration: '45 min', time: '10:30 AM', status: 'in-progress', patient: 'Priya Nair' },
  { id: '3', name: 'Nasya (Nasal Therapy)', duration: '30 min', time: '02:00 PM', status: 'upcoming', patient: 'Rajesh Kumar' },
  { id: '4', name: 'Udvartana (Herbal Scrub)', duration: '50 min', time: '03:30 PM', status: 'upcoming', patient: 'Priya Nair' }
];

export default function App() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [showClinics, setShowClinics] = useState(false);
  const [selectedClinic, setSelectedClinic] = useState<string | null>(null);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [selectedRole, setSelectedRole] = useState<UserRole>('patient');
  const [language, setLanguage] = useState<Language>('en');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const t = translations[language];

  // Predefined credentials
  const validCredentials = {
    admin: [
      { username: 'admin', password: 'ayur123', name: 'Admin Manager', email: 'admin@ayursutra.com' }
    ],
    doctor: [
      { username: 'drpriya', password: 'doctor123', name: 'Dr. Priya Sharma', email: 'priya@ayursutra.com' }
    ],
    patient: [
      { username: 'rajesh', password: 'patient123', name: 'Rajesh Kumar', email: 'rajesh@patient.com' }
    ]
  };

  const handleLogin = () => {
    setLoginError('');
    if (!username.trim() || !password.trim()) {
      setLoginError('Please enter both username and password');
      return;
    }

    const roleCredentials = validCredentials[selectedRole];
    const validUser = roleCredentials.find(
      cred => cred.username === username.toLowerCase() && cred.password === password
    );

    if (validUser) {
      const authenticatedUser: User = {
        id: Date.now().toString(),
        name: validUser.name,
        email: validUser.email,
        role: selectedRole,
        language
      };
      setCurrentUser(authenticatedUser);
      setIsLoggedIn(true);
      setUsername('');
      setPassword('');
    } else {
      setLoginError('Invalid username or password for the selected role');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setIsLoggedIn(false);
    setUsername('');
    setPassword('');
    setLoginError('');
  };

  if (showWelcome) {
    return <WelcomePage onContinue={() => { setShowWelcome(false); setShowClinics(true); }} />;
  }

  if (showClinics) {
    return <ClinicsPage onClinicSelect={(id) => { setSelectedClinic(id); setShowClinics(false); }} />;
  }

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center space-y-4">
            <div className="mx-auto w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
              <Heart className="w-10 h-10 text-green-600" />
            </div>
            <div>
              <h1 className="text-2xl text-green-800">{t.welcome}</h1>
              <p className="text-muted-foreground">{t.subtitle}</p>
            </div>
            <LanguageSelector 
  language={language} 
  onLanguageChange={(lang: Language) => setLanguage(lang)} 
/>

          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label>{t.selectRole}</Label>
              <Select value={selectedRole} onValueChange={(value: string) => setSelectedRole(value as UserRole)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="admin">{t.management}</SelectItem>
                  <SelectItem value="doctor">{t.doctor}</SelectItem>
                  <SelectItem value="patient">{t.patient}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username">{t.username}</Label>
                <Input id="username" placeholder={t.username} value={username} onChange={e => setUsername(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">{t.password}</Label>
                <Input id="password" type="password" placeholder={t.password} value={password} onChange={e => setPassword(e.target.value)} />
              </div>

              {loginError && <Alert className="border-red-200 bg-red-50"><AlertDescription className="text-red-700">{loginError}</AlertDescription></Alert>}

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <p className="text-sm text-blue-800 mb-2"><strong>Demo Credentials for {selectedRole}:</strong></p>
                {validCredentials[selectedRole].map((cred, i) => (
                  <div key={i} className="flex justify-between text-xs text-blue-700">
                    <span>Username: {cred.username}</span>
                    <span>Password: {cred.password}</span>
                  </div>
                ))}
              </div>
            </div>

            <Button onClick={handleLogin} className="w-full bg-green-600 hover:bg-green-700">{t.login}</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-green-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <Heart className="w-8 h-8 text-green-600" />
              <div>
                <h1 className="text-xl text-green-800">AyurSutra</h1>
                <p className="text-xs text-muted-foreground">
                  {currentUser?.role === 'admin' ? t.managementPortal : currentUser?.role === 'doctor' ? t.doctorPortal : t.patientPortal}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <LanguageSelector language={language} onLanguageChange={setLanguage} />
              <NotificationCenter userRole={currentUser?.role || 'patient'} />
              <Button variant="ghost" size="icon" onClick={() => setShowChat(!showChat)}>
                <MessageCircle className="w-5 h-5" />
              </Button>
              <div className="flex items-center space-x-2">
                <Avatar><AvatarFallback>{currentUser?.name[0]}</AvatarFallback></Avatar>
                <span className="hidden sm:block">{currentUser?.name}</span>
              </div>
              <Button variant="ghost" size="icon" onClick={handleLogout}><LogOut className="w-5 h-5" /></Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentUser?.role === 'admin' && <AdminDashboard t={t} />}
        {currentUser?.role === 'doctor' && <DoctorDashboard t={t} />}
        {currentUser?.role === 'patient' && <PatientDashboard t={t} currentUser={currentUser} />}
      </div>

      {showChat && <ChatBot onClose={() => setShowChat(false)} language={language} />}
    </div>
  );
}

// --- AdminDashboard, DoctorDashboard, PatientDashboard functions remain the same as you wrote ---


function AdminDashboard({ t }: { t: any }) {
  return (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{t.totalPatients}</p>
                <p className="text-2xl">127</p>
              </div>
              <Users className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{t.activeTherapies}</p>
                <p className="text-2xl">45</p>
              </div>
              <Activity className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Doctors</p>
                <p className="text-2xl">12</p>
              </div>
              <Stethoscope className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{t.todayAppointments}</p>
                <p className="text-2xl">18</p>
              </div>
              <CalendarIcon className="w-8 h-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Patient Management */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              {t.patients}
              <Button size="sm" className="bg-green-600 hover:bg-green-700">
                <UserPlus className="w-4 h-4 mr-2" />
                Add Patient
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockPatients.map((patient) => (
                <div key={patient.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Avatar>
                      <AvatarFallback>{patient.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{patient.name}</p>
                      <p className="text-sm text-muted-foreground">{patient.condition}</p>
                      <p className="text-xs text-green-600">{patient.phase}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant="outline">{patient.prakriti}</Badge>
                    <Button variant="ghost" size="icon">
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <Eye className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Today's Schedule */}
        <Card>
          <CardHeader>
            <CardTitle>{t.todayAppointments}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockTherapies.map((therapy) => (
                <div key={therapy.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">{therapy.name}</p>
                    <p className="text-sm text-muted-foreground">{therapy.patient}</p>
                    <p className="text-xs text-muted-foreground">{therapy.time} • {therapy.duration}</p>
                  </div>
                  <Badge 
                    variant={therapy.status === 'completed' ? 'default' : 
                            therapy.status === 'in-progress' ? 'secondary' : 'outline'}
                  >
                    {therapy.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function DoctorDashboard({ t }: { t: any }) {
  return (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">My Patients</p>
                <p className="text-2xl">24</p>
              </div>
              <Users className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Today's Sessions</p>
                <p className="text-2xl">8</p>
              </div>
              <Clock className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Completed Today</p>
                <p className="text-2xl">5</p>
              </div>
              <TrendingUp className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Patient List */}
        <Card>
          <CardHeader>
            <CardTitle>Assigned Patients</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockPatients.map((patient) => (
                <div key={patient.id} className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <Avatar>
                        <AvatarFallback>{patient.name[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">{patient.name}</p>
                        <p className="text-sm text-muted-foreground">Age: {patient.age}</p>
                      </div>
                    </div>
                    <Badge variant="outline">{patient.prakriti}</Badge>
                  </div>
                  
                  <div className="space-y-2 mb-3">
                    <p className="text-sm"><strong>Condition:</strong> {patient.condition}</p>
                    <p className="text-sm"><strong>Phase:</strong> {patient.phase}</p>
                    <p className="text-sm"><strong>Next:</strong> {new Date(patient.nextAppointment).toLocaleDateString()}</p>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <div className="text-sm">
                      <p>Overall Progress: {Math.round(Object.values(patient.therapyProgress).reduce((a, b) => a + b, 0) / Object.keys(patient.therapyProgress).length)}%</p>
                      <Progress value={Math.round(Object.values(patient.therapyProgress).reduce((a, b) => a + b, 0) / Object.keys(patient.therapyProgress).length)} className="w-32 mt-1" />
                    </div>
                    <Button variant="outline" size="sm">
                      Update Progress
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Today's Schedule */}
        <Card>
          <CardHeader>
            <CardTitle>Today's Therapy Schedule</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockTherapies.map((therapy) => (
                <div key={therapy.id} className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-medium">{therapy.name}</p>
                    <Badge 
                      variant={therapy.status === 'completed' ? 'default' : 
                              therapy.status === 'in-progress' ? 'secondary' : 'outline'}
                    >
                      {therapy.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">Patient: {therapy.patient}</p>
                  <div className="flex justify-between items-center">
                    <p className="text-sm">{therapy.time} • {therapy.duration}</p>
                    {therapy.status === 'upcoming' && (
                      <Button variant="outline" size="sm">
                        Start Session
                      </Button>
                    )}
                    {therapy.status === 'in-progress' && (
                      <Button size="sm" className="bg-green-600 hover:bg-green-700">
                        Complete
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function PatientDashboard({ t, currentUser }: { t: any; currentUser: User }) {
  const currentPatient = mockPatients[0]; // Mock current patient
  
  const handlePackageBooking = (booking: any) => {
    // Handle package booking logic here
    console.log('Package booking:', booking);
    
    // Show success notification
    // You can add toast notification here when sonner is available
    alert(`Package booking confirmed! Your ${booking.packageId} has been booked successfully. We will contact you within 2 business days to schedule your consultation.`);
    
    // Here you would typically make an API call to save the booking
    // Example: await bookingAPI.create(booking);
  };
  
  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="relative h-64 rounded-xl overflow-hidden">
        <ImageWithFallback 
          src="https://images.unsplash.com/photo-1581235052768-b3bcd63c672c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxheXVydmVkYSUyMHBhbmNoYWthcm1hJTIwdGhlcmFweXxlbnwxfHx8fDE3NTgwODc1MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Ayurveda therapy"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
          <div className="text-center text-white">
            <h2 className="text-3xl mb-2">Welcome back, {currentUser.name}</h2>
            <p className="text-lg">Your healing journey continues</p>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{t.nextAppointment}</p>
                <p className="text-lg">Jan 20, 10:00 AM</p>
              </div>
              <CalendarIcon className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Overall Progress</p>
                <p className="text-lg">72%</p>
              </div>
              <TrendingUp className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Current Phase</p>
                <p className="text-lg">Shodana</p>
              </div>
              <Target className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-green-50 to-blue-50 border-green-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-700">Recommended Package</p>
                <p className="text-lg font-medium text-green-800">14-Day Intensive</p>
              </div>
              <Package className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="progress" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="progress">{t.progress}</TabsTrigger>
          <TabsTrigger value="appointments">{t.appointments}</TabsTrigger>
          <TabsTrigger value="packages">{t.therapyPackages}</TabsTrigger>
          <TabsTrigger value="diet">{t.dietPlan}</TabsTrigger>
          <TabsTrigger value="vitals">Vitals</TabsTrigger>
        </TabsList>

        <TabsContent value="progress" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle>Body Progress Map</CardTitle>
              </CardHeader>
              <CardContent>
                <BodyProgressMap progress={currentPatient.therapyProgress} />
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Therapy Sessions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockTherapies.filter(t => t.patient === currentPatient.name).map((therapy) => (
                    <div key={therapy.id} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-medium">{therapy.name}</p>
                        <Badge 
                          variant={therapy.status === 'completed' ? 'default' : 
                                  therapy.status === 'in-progress' ? 'secondary' : 'outline'}
                        >
                          {therapy.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{therapy.time} • {therapy.duration}</p>
                      {therapy.status === 'completed' && (
                        <div className="mt-2">
                          <p className="text-sm text-green-600">✓ Session completed successfully</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="appointments" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                {t.appointments}
                <Button className="bg-green-600 hover:bg-green-700">
                  <Plus className="w-4 h-4 mr-2" />
                  {t.bookAppointment}
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Calendar
                    mode="single"
                    selected={new Date()}
                    className="rounded-md border"
                  />
                </div>
                <div className="space-y-4">
                  <h4 className="font-medium">Available Doctors</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <Avatar>
                          <AvatarFallback>PS</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">Dr. Priya Sharma</p>
                          <p className="text-sm text-muted-foreground">Panchakarma Specialist</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        Book
                      </Button>
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <Avatar>
                          <AvatarFallback>AR</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">Dr. Arjun Reddy</p>
                          <p className="text-sm text-muted-foreground">Ayurvedic Physician</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        Book
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="packages" className="space-y-6">
          <TherapyPackages 
            userRole={currentUser.role}
            onBookPackage={handlePackageBooking}
          />
        </TabsContent>

        <TabsContent value="diet" className="space-y-6">
          <DietPlan patient={currentPatient} />
        </TabsContent>

        <TabsContent value="vitals" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Current Vitals</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span>Blood Pressure</span>
                    <span className="font-medium">{currentPatient.bloodPressure}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Weight</span>
                    <span className="font-medium">{currentPatient.weight}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Prakriti</span>
                    <Badge variant="outline">{currentPatient.prakriti}</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Health Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm">Stress Level</span>
                      <span className="text-sm">Low</span>
                    </div>
                    <Progress value={25} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm">Energy Level</span>
                      <span className="text-sm">Good</span>
                    </div>
                    <Progress value={75} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm">Sleep Quality</span>
                      <span className="text-sm">Excellent</span>
                    </div>
                    <Progress value={90} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}