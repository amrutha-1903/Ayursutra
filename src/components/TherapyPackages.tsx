import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Separator } from './ui/separator';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { 
  Calendar as CalendarIcon, 
  Star, 
  Package,
  Leaf,
  Sparkles,
  Heart,
  Star as StarIcon,
  CheckCircle
} from 'lucide-react';

interface TherapyPackage {
  id: string;
  name: string;
  duration: string; // e.g. "3 Days", "1 Week", "1-Month"
  description: string;
  therapies: string[];
  benefits: string[];
  includes: string[];
  category: 'detox' | 'rejuvenation' | 'wellness' | 'specialized';
  popularity: number; // 1-5 stars
}

const therapyPackages: TherapyPackage[] = [
  {
    id: 'pkg-3d-wellness',
    name: 'Weekend Wellness Retreat',
    duration: "3 Days",
    description: 'Perfect introduction to Panchakarma therapies for busy professionals',
    therapies: ['Abhyanga', 'Shirodhara', 'Steam Bath', 'Consultation'],
    benefits: ['Stress Relief', 'Better Sleep', 'Mental Clarity', 'Relaxation'],
    includes: ['Daily consultation', 'Herbal medicines', 'Diet plan', 'Yoga sessions'],
    category: 'wellness',
    popularity: 4,
  },
  {
    id: 'pkg-4d-detox',
    name: 'Quick Detox Program',
    duration: "4 Days",
    description: 'Short but effective detox program for busy individuals',
    therapies: ['Abhyanga', 'Udvartana', 'Shirodhara', 'Steam therapy', 'Consultation'],
    benefits: ['Quick Detox', 'Energy Boost', 'Skin Glow', 'Mental Clarity'],
    includes: ['Daily consultation', 'Herbal medicines', 'Diet plan', 'Yoga sessions', 'Take-home kit'],
    category: 'detox',
    popularity: 4,
  },
  {
    id: 'pkg-5d-detox',
    name: 'Essential Detox Program',
    duration: "5 Days",
    description: 'Comprehensive detoxification program to cleanse body and mind',
    therapies: ['Abhyanga', 'Udvartana', 'Shirodhara', 'Nasya', 'Basti preparation'],
    benefits: ['Deep Detox', 'Weight Management', 'Improved Digestion', 'Energy Boost'],
    includes: ['Daily consultation', 'Personalized medicines', 'Special diet', 'Meditation', 'Follow-up care'],
    category: 'detox',
    popularity: 5,
  },
  {
    id: 'pkg-7d-balance',
    name: 'Prakriti Balance Program',
    duration: "1 Week",
    description: 'Restore your natural constitution and achieve mind-body harmony',
    therapies: ['Full Abhyanga', 'Shirodhara', 'Udvartana', 'Nasya', 'Karna Purana', 'Steam therapy'],
    benefits: ['Constitutional Balance', 'Hormonal Harmony', 'Stress Relief', 'Mental Peace'],
    includes: ['Prakriti analysis', 'Customized treatments', 'Herbal supplements', 'Yoga & meditation', 'Diet counseling'],
    category: 'wellness',
    popularity: 4,
  },
  {
    id: "pkg-14d-intensive",
    name: "Intensive Healing Program",
    duration: "2 Weeks",
    description: "Comprehensive 14-day program for chronic conditions and deep healing",
    therapies: ["Complete Panchakarma cycle", "Specialized Bastis", "Advanced Shirodhara", "Pizhichil", "Kativasti"],
    benefits: ["Chronic Pain Relief", "Neurological Support", "Digestive Healing", "Mental Wellness"],
    includes: ["Specialist consultations", "Lab investigations", "Customized protocols", "Accommodation support", "Extended follow-up"],
    category: "specialized",
    popularity: 5,
  },
  {
    id: 'pkg-15d-transformation',
    name: 'Life Transformation Journey',
    duration: "15 Days",
    description: 'Transformative journey for complete lifestyle and health transformation',
    therapies: ['Extended Panchakarma', 'Rasayana therapies', 'Advanced treatments', 'Lifestyle coaching'],
    benefits: ['Life Transformation', 'Health Optimization', 'Lifestyle Change', 'Long-term Wellness'],
    includes: ['Comprehensive planning', 'Expert guidance', 'Holistic approach', 'Lifestyle coaching', 'Long-term support'],
    category: 'rejuvenation',
    popularity: 5,
  },
  {
    id: 'pkg-20d-mastery',
    name: 'Wellness Mastery Program',
    duration: "20 Days",
    description: '20-day mastery program for achieving optimal wellness and life balance',
    therapies: ['Master protocols', 'Advanced systems', 'Comprehensive care', 'Mastery techniques'],
    benefits: ['Wellness Mastery', 'Life Balance', 'Optimal Health', 'Personal Excellence'],
    includes: ['Mastery coaching', 'Advanced protocols', 'Personal guidance', 'Excellence training', 'Ongoing mastery'],
    category: 'specialized',
    popularity: 5,
  },
  {
    id: 'pkg-28d-transformation',
    name: 'Complete Life Transformation',
    duration: "1-Month",
    description: 'Ultimate 28-day journey for complete physical, mental, and spiritual transformation',
    therapies: ['Extended Panchakarma', 'Rasayana protocols', 'Advanced therapeutics', 'Spiritual practices', 'Lifestyle reconstruction'],
    benefits: ['Total Transformation', 'Disease Prevention', 'Longevity Enhancement', 'Spiritual Awakening', 'Life Mastery'],
    includes: ['VIP treatment', 'Personal Ayurvedic doctor', 'Luxury accommodation', 'Comprehensive follow-up', 'Lifetime support'],
    category: 'rejuvenation',
    popularity: 5,
  }
];

const getCategoryIcon = (category: string) => {
  switch (category) {
    case 'detox': return <Leaf className="w-5 h-5" />;
    case 'rejuvenation': return <Sparkles className="w-5 h-5" />;
    case 'wellness': return <Heart className="w-5 h-5" />;
    case 'specialized': return <StarIcon className="w-5 h-5" />;
    default: return <Package className="w-5 h-5" />;
  }
};

const getCategoryColor = (category: string) => {
  switch (category) {
    case 'detox': return 'bg-green-100 text-green-800 border-green-200';
    case 'rejuvenation': return 'bg-purple-100 text-purple-800 border-purple-200';
    case 'wellness': return 'bg-blue-100 text-blue-800 border-blue-200';
    case 'specialized': return 'bg-orange-100 text-orange-800 border-orange-200';
    default: return 'bg-gray-100 text-gray-800 border-gray-200';
  }
};

interface TherapyPackagesProps {
  userRole: 'admin' | 'doctor' | 'patient';
}

const allowedDurations = new Set([
  "3 Days",
  "4 Days",
  "5 Days",
  "1 Week",
  "2 Weeks",
  "15 Days",
  "20 Days",
  "1-Month"
]);

export function TherapyPackages({ userRole }: TherapyPackagesProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedDuration, setSelectedDuration] = useState<string>('all');
  const [openPackage, setOpenPackage] = useState<TherapyPackage | null>(null);

  const filteredPackages = therapyPackages.filter(pkg => {
    if (!allowedDurations.has(pkg.duration)) return false;

    const categoryMatch = selectedCategory === 'all' || pkg.category === selectedCategory;

    const durationDays = (() => {
      const match = pkg.duration.match(/\d+/);
      return match ? parseInt(match[0], 10) : 0;
    })();

    const durationMatch = selectedDuration === 'all' || 
      (selectedDuration === 'short' && durationDays <= 7) ||
      (selectedDuration === 'medium' && durationDays > 7 && durationDays <= 14) ||
      (selectedDuration === 'long' && durationDays > 14);
    
    return categoryMatch && durationMatch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center space-x-2">
          <Package className="w-8 h-8 text-green-600" />
          <h2 className="text-3xl text-green-800">Panchakarma Therapy Packages</h2>
        </div>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Choose from our carefully designed therapy packages, from 3-day wellness retreats to 28-day transformation journeys
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 items-center justify-center">
        <div className="flex items-center space-x-2">
          <label className="font-medium">Category:</label>
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="wellness">Wellness</SelectItem>
              <SelectItem value="detox">Detox</SelectItem>
              <SelectItem value="rejuvenation">Rejuvenation</SelectItem>
              <SelectItem value="specialized">Specialized</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="flex items-center space-x-2">
          <label className="font-medium">Duration:</label>
          <Select value={selectedDuration} onValueChange={setSelectedDuration}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Durations</SelectItem>
              <SelectItem value="short">Short (3-7 days)</SelectItem>
              <SelectItem value="medium">Medium (8-14 days)</SelectItem>
              <SelectItem value="long">Long (15+ days)</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Package Grid */}
      <div className="relative">
        <div className="flex overflow-x-auto scrollbar-thin scrollbar-thumb-green-300 scrollbar-track-green-50 pb-4 space-x-6 snap-x snap-mandatory">
          {filteredPackages.map((pkg) => (
            <Card key={pkg.id} className="relative overflow-hidden hover:shadow-lg transition-all duration-300 bg-white border-2 hover:border-green-200 min-w-[320px] w-[320px] snap-start flex-shrink-0">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      {getCategoryIcon(pkg.category)}
                      <Badge className={getCategoryColor(pkg.category)}>
                        {pkg.category.charAt(0).toUpperCase() + pkg.category.slice(1)}
                      </Badge>
                    </div>
                    <CardTitle className="text-xl">{pkg.name}</CardTitle>
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center space-x-1">
                        <CalendarIcon className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm font-medium">{pkg.duration} Days</span>
                      </div>
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            className={`w-4 h-4 ${i < pkg.popularity ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} 
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">{pkg.description}</p>
                
                <div className="space-y-3">
                  <div>
                    <h4 className="font-medium mb-2">Key Therapies:</h4>
                    <div className="flex flex-wrap gap-1">
                      {pkg.therapies.slice(0, 3).map((therapy, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {therapy}
                        </Badge>
                      ))}
                      {pkg.therapies.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{pkg.therapies.length - 3} more
                        </Badge>
                      )}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-medium mb-2">Benefits:</h4>
                    <div className="space-y-1">
                      {pkg.benefits.slice(0, 2).map((benefit, index) => (
                        <div key={index} className="flex items-center space-x-1">
                          <CheckCircle className="w-3 h-3 text-green-500" />
                          <span className="text-xs">{benefit}</span>
                        </div>
                      ))}
                      {pkg.benefits.length > 2 && (
                        <span className="text-xs text-muted-foreground">
                          +{pkg.benefits.length - 2} more benefits
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                
                <Separator />
                
                <div className="flex items-center justify-between">
                  <div className="text-sm text-muted-foreground">
                    <span>Duration: {pkg.duration} days</span>
                  </div>
                  <Button 
                    onClick={() => setOpenPackage(pkg)}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    View Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {/* Scroll Indicators */}
        <div className="flex justify-center mt-4 space-x-2">
          {[...Array(Math.ceil(filteredPackages.length / 3))].map((_, i) => (
            <div key={i} className="w-2 h-2 rounded-full bg-green-200"></div>
          ))}
        </div>
      </div>

      {/* Package Details Dialog */}
      <Dialog open={!!openPackage} onOpenChange={(open: any) => !open && setOpenPackage(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-white">
          <DialogHeader className="border-b border-green-100 pb-4">
            <DialogTitle className="flex items-center space-x-3 text-xl">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <Package className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <span className="text-green-800">{openPackage?.name}</span>
                <p className="text-sm text-muted-foreground font-normal">{openPackage?.description}</p>
              </div>
            </DialogTitle>
          </DialogHeader>

          {openPackage && (
            <div className="space-y-6 pt-6">
              <div className="flex items-center space-x-3 mb-4">
                <Badge className={`${getCategoryColor(openPackage.category)} px-3 py-1 flex items-center`}>
                  {getCategoryIcon(openPackage.category)}
                  <span className="ml-1">{openPackage.category.charAt(0).toUpperCase() + openPackage.category.slice(1)}</span>
                </Badge>
                <div className="flex items-center space-x-2 text-sm text-green-800">
                  <CalendarIcon className="w-4 h-4" />
                  <span>{openPackage.duration} days</span>
                </div>
                <div className="flex items-center space-x-1 text-yellow-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < openPackage.popularity ? 'fill-yellow-400' : 'text-gray-300'}`} />
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-green-800 mb-2">Therapies Included</h4>
                <ul className="list-disc list-inside space-y-1 text-sm">
                  {openPackage.therapies.map((therapy, idx) => (
                    <li key={idx}>{therapy}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-green-800 mb-2">Benefits</h4>
                <ul className="list-disc list-inside space-y-1 text-sm">
                                    {openPackage.benefits.map((benefit, idx) => (
                    <li key={idx}>{benefit}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-green-800 mb-2">Package Includes</h4>
                <ul className="list-disc list-inside space-y-1 text-sm">
                  {openPackage.includes.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="flex justify-end pt-4 border-t border-gray-200">
                <Button onClick={() => setOpenPackage(null)} className="bg-green-600 hover:bg-green-700">
                  Close
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
