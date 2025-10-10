import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { MapPin, Calendar, Users, Clock } from 'lucide-react';

const demoSteps = [
  {
    id: 1,
    title: "Choose Destination",
    icon: MapPin,
    content: "Paris, France",
    description: "AI suggests top destinations based on your preferences"
  },
  {
    id: 2,
    title: "Set Travel Dates",
    icon: Calendar,
    content: "Dec 15-22, 2024",
    description: "Smart calendar considers weather and local events"
  },
  {
    id: 3,
    title: "Travel Group",
    icon: Users,
    content: "2 Adults",
    description: "Personalized recommendations for your group size"
  },
  {
    id: 4,
    title: "Generated Itinerary",
    icon: Clock,
    content: "7-day adventure plan",
    description: "Complete day-by-day itinerary with timing and routes"
  }
];

export function InteractiveDemo() {
  const [activeStep, setActiveStep] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleNext = () => {
    if (activeStep < demoSteps.length - 1) {
      setActiveStep(activeStep + 1);
    } else {
      setIsGenerating(true);
      setTimeout(() => {
        setIsGenerating(false);
        setActiveStep(0);
      }, 2000);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="grid grid-cols-4 gap-2 mb-8">
        {demoSteps.map((step, index) => (
          <div
            key={step.id}
            className={`h-2 rounded-full transition-colors ${
              index <= activeStep ? 'bg-primary' : 'bg-gray-200'
            }`}
          />
        ))}
      </div>

      <Card className="mb-6">
        <CardContent className="p-6 text-center">
          {isGenerating ? (
            <div className="py-8">
              <div className="animate-spin w-12 h-12 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
              <p className="text-lg font-semibold">Generating your perfect itinerary...</p>
            </div>
          ) : (
            <div className="py-4">
              <div className="w-16 h-16 gradient-ocean rounded-full flex items-center justify-center mx-auto mb-4">
                {React.createElement(demoSteps[activeStep].icon, { className: "w-8 h-8 text-white" })}
              </div>
              <h3 className="text-xl font-semibold mb-2">{demoSteps[activeStep].title}</h3>
              <p className="text-2xl font-bold text-primary mb-2">{demoSteps[activeStep].content}</p>
              <p className="text-muted-foreground">{demoSteps[activeStep].description}</p>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="text-center">
        <Button 
          onClick={handleNext} 
          disabled={isGenerating}
          className="gradient-sunset text-white px-8"
        >
          {activeStep === demoSteps.length - 1 ? 'Generate Itinerary' : 'Next Step'}
        </Button>
      </div>
    </div>
  );
}