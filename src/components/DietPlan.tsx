import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Clock, CheckCircle, AlertCircle, Coffee, Sunrise, Sun, Moon } from 'lucide-react';

interface Patient {
  id: string;
  name: string;
  prakriti: string;
  phase: string;
}

interface DietItem {
  id: string;
  name: string;
  description: string;
  time: string;
  category: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  ingredients: string[];
  benefits: string[];
  restrictions?: string[];
  completed?: boolean;
}

interface DietPlanProps {
  patient: Patient;
}

const mockDietPlan: DietItem[] = [
  {
    id: '1',
    name: 'Warm Ginger Tea',
    description: 'Freshly brewed ginger tea with honey to stimulate digestion',
    time: '06:30 AM',
    category: 'breakfast',
    ingredients: ['Fresh ginger', 'Honey', 'Warm water', 'Lemon (optional)'],
    benefits: ['Improves digestion', 'Reduces inflammation', 'Boosts immunity'],
    completed: true
  },
  {
    id: '2',
    name: 'Kitchari (Rice & Lentil Porridge)',
    description: 'Easily digestible meal with basmati rice, mung dal, and mild spices',
    time: '08:00 AM',
    category: 'breakfast',
    ingredients: ['Basmati rice', 'Yellow mung dal', 'Turmeric', 'Cumin', 'Ghee', 'Rock salt'],
    benefits: ['Easy to digest', 'Provides complete protein', 'Balances all doshas'],
    completed: true
  },
  {
    id: '3',
    name: 'Fresh Vegetable Soup',
    description: 'Light vegetable soup with seasonal vegetables and digestive spices',
    time: '12:30 PM',
    category: 'lunch',
    ingredients: ['Bottle gourd', 'Carrots', 'Green beans', 'Coriander', 'Black pepper', 'Rock salt'],
    benefits: ['Hydrating', 'Light on stomach', 'Rich in nutrients'],
    completed: false
  },
  {
    id: '4',
    name: 'Herbal Tea (Tulsi & Mint)',
    description: 'Refreshing herbal tea blend for afternoon relaxation',
    time: '03:30 PM',
    category: 'snack',
    ingredients: ['Fresh tulsi leaves', 'Mint leaves', 'Warm water'],
    benefits: ['Calming effect', 'Supports respiratory health', 'Natural detox'],
    completed: false
  },
  {
    id: '5',
    name: 'Steamed Vegetables with Quinoa',
    description: 'Light dinner with steamed seasonal vegetables and quinoa',
    time: '07:00 PM',
    category: 'dinner',
    ingredients: ['Quinoa', 'Broccoli', 'Carrots', 'Zucchini', 'Olive oil', 'Cumin seeds'],
    benefits: ['High protein', 'Fiber rich', 'Easy to digest'],
    completed: false
  },
  {
    id: '6',
    name: 'Golden Milk (Turmeric Latte)',
    description: 'Warm milk with turmeric and spices for better sleep',
    time: '09:00 PM',
    category: 'dinner',
    ingredients: ['Almond milk', 'Turmeric powder', 'Cinnamon', 'Cardamom', 'Honey'],
    benefits: ['Anti-inflammatory', 'Promotes sleep', 'Boosts immunity'],
    completed: false
  }
];

const dietaryRestrictions = [
  'Avoid cold foods and drinks',
  'No processed or fried foods',
  'Limit dairy (except warm milk)',
  'Avoid raw vegetables during therapy',
  'No caffeine or alcohol',
  'Eat at regular intervals',
  'Chew food thoroughly'
];

const getCategoryIcon = (category: string) => {
  switch (category) {
    case 'breakfast':
      return <Sunrise className="w-4 h-4" />;
    case 'lunch':
      return <Sun className="w-4 h-4" />;
    case 'dinner':
      return <Moon className="w-4 h-4" />;
    case 'snack':
      return <Coffee className="w-4 h-4" />;
    default:
      return <Clock className="w-4 h-4" />;
  }
};

export function DietPlan({ patient }: DietPlanProps) {
  const [dietItems, setDietItems] = useState(mockDietPlan);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const toggleCompletion = (id: string) => {
    setDietItems(prev => 
      prev.map(item => 
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const completedItems = dietItems.filter(item => item.completed).length;
  const completionPercentage = Math.round((completedItems / dietItems.length) * 100);



  const filteredItems = selectedCategory === 'all' 
    ? dietItems 
    : dietItems.filter(item => item.category === selectedCategory);

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="bg-gradient-to-r from-green-50 to-blue-50">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-xl text-green-800">Personalized Diet Plan</h3>
              <p className="text-muted-foreground">
                Customized for {patient.prakriti} constitution • {patient.phase}
              </p>
            </div>
            <div className="relative w-24 h-24">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1677599082447-6549af4c5454?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBzcGljZXMlMjBoZXJicyUyMG5hdHVyYWx8ZW58MXx8fHwxNzU4MDg3NTI4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Ayurvedic herbs and spices"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Today's Progress</span>
              <span>{completedItems}/{dietItems.length} completed</span>
            </div>
            <Progress value={completionPercentage} className="h-2" />
          </div>
        </CardContent>
      </Card>

      {/* Diet Items */}
      <Tabs defaultValue="all" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="breakfast">Breakfast</TabsTrigger>
          <TabsTrigger value="lunch">Lunch</TabsTrigger>
          <TabsTrigger value="dinner">Dinner</TabsTrigger>
          <TabsTrigger value="snack">Snacks</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {dietItems.map((item) => (
            <DietItemCard 
              key={item.id} 
              item={item} 
              onToggle={() => toggleCompletion(item.id)}
            />
          ))}
        </TabsContent>

        <TabsContent value="breakfast" className="space-y-4">
          {dietItems.filter(item => item.category === 'breakfast').map((item) => (
            <DietItemCard 
              key={item.id} 
              item={item} 
              onToggle={() => toggleCompletion(item.id)}
            />
          ))}
        </TabsContent>

        <TabsContent value="lunch" className="space-y-4">
          {dietItems.filter(item => item.category === 'lunch').map((item) => (
            <DietItemCard 
              key={item.id} 
              item={item} 
              onToggle={() => toggleCompletion(item.id)}
            />
          ))}
        </TabsContent>

        <TabsContent value="dinner" className="space-y-4">
          {dietItems.filter(item => item.category === 'dinner').map((item) => (
            <DietItemCard 
              key={item.id} 
              item={item} 
              onToggle={() => toggleCompletion(item.id)}
            />
          ))}
        </TabsContent>

        <TabsContent value="snack" className="space-y-4">
          {dietItems.filter(item => item.category === 'snack').map((item) => (
            <DietItemCard 
              key={item.id} 
              item={item} 
              onToggle={() => toggleCompletion(item.id)}
            />
          ))}
        </TabsContent>
      </Tabs>

      {/* Dietary Restrictions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <AlertCircle className="w-5 h-5 text-orange-600" />
            <span>Important Dietary Guidelines</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {dietaryRestrictions.map((restriction, index) => (
              <div key={index} className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                <span className="text-sm">{restriction}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function DietItemCard({ item, onToggle }: { item: DietItem; onToggle: () => void }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <Card className={`transition-all duration-200 ${item.completed ? 'bg-green-50 border-green-200' : ''}`}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-start space-x-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggle}
              className={`mt-1 ${item.completed ? 'text-green-600' : 'text-muted-foreground'}`}
            >
              <CheckCircle className={`w-5 h-5 ${item.completed ? 'fill-current' : ''}`} />
            </Button>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-1">
                {getCategoryIcon(item.category)}
                <h4 className={`font-medium ${item.completed ? 'line-through text-muted-foreground' : ''}`}>
                  {item.name}
                </h4>
                <Badge variant="outline" className="text-xs">
                  {item.time}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground mb-2">{item.description}</p>
            </div>
          </div>
        </div>

        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-green-600 hover:text-green-700"
        >
          {isExpanded ? 'Show Less' : 'View Details'}
        </Button>

        {isExpanded && (
          <div className="mt-4 space-y-4 border-t pt-4">
            <div>
              <h5 className="font-medium mb-2">Ingredients:</h5>
              <div className="flex flex-wrap gap-2">
                {item.ingredients.map((ingredient, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {ingredient}
                  </Badge>
                ))}
              </div>
            </div>

            <div>
              <h5 className="font-medium mb-2">Benefits:</h5>
              <ul className="list-disc list-inside space-y-1">
                {item.benefits.map((benefit, index) => (
                  <li key={index} className="text-sm text-muted-foreground">{benefit}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}