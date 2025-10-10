import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, Star } from 'lucide-react';

const plans = [
  {
    name: "Free Explorer",
    price: "Free",
    period: "forever",
    description: "Perfect for casual travelers",
    features: [
      "Basic trip planning",
      "Limited place discovery",
      "Community access",
      "Basic deals & offers",
      "Standard support"
    ],
    cta: "Download Free",
    popular: false
  },
  {
    name: "Basic Traveler",
    price: "$4.99",
    period: "per month",
    description: "Enhanced features for regular travelers",
    features: [
      "Unlimited trip planning",
      "Advanced place discovery",
      "Offline maps access",
      "Premium deals",
      "Travel statistics",
      "Priority support"
    ],
    cta: "Start Free Trial",
    popular: false
  },
  {
    name: "Premium Explorer",
    price: "$9.99",
    period: "per month",
    description: "Complete travel experience",
    features: [
      "Full AI assistant access",
      "Unlimited favorites",
      "Advanced social features",
      "Exclusive deals & offers",
      "Emergency services",
      "Travel achievements",
      "Premium support"
    ],
    cta: "Go Premium",
    popular: true
  },
  {
    name: "Pro Traveler",
    price: "$19.99",
    period: "per month",
    description: "Ultimate travel companion",
    features: [
      "Everything in Premium",
      "Business travel features",
      "Advanced analytics",
      "Custom integrations",
      "Dedicated support",
      "Early access to features"
    ],
    cta: "Contact Sales",
    popular: false
  }
];

export function Pricing() {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
      {plans.map((plan, index) => (
        <Card 
          key={index} 
          className={`relative border-border/50 hover:shadow-lg transition-all duration-300 ${
            plan.popular ? 'border-primary shadow-lg scale-105' : ''
          }`}
        >
          {plan.popular && (
            <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary text-primary-foreground">
              <Star className="w-3 h-3 mr-1" />
              Most Popular
            </Badge>
          )}
          
          <CardHeader className="text-center pb-4">
            <CardTitle className="text-xl font-heading">{plan.name}</CardTitle>
            <div className="mt-4">
              <span className="text-4xl font-bold text-foreground">{plan.price}</span>
              {plan.period && (
                <span className="text-muted-foreground ml-2">/{plan.period}</span>
              )}
            </div>
            <p className="text-muted-foreground text-sm mt-2">{plan.description}</p>
          </CardHeader>
          
          <CardContent className="pt-0">
            <ul className="space-y-3 mb-6">
              {plan.features.map((feature, featureIndex) => (
                <li key={featureIndex} className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">{feature}</span>
                </li>
              ))}
            </ul>
            
            <Button 
              className={`w-full ${
                plan.popular 
                  ? 'gradient-sunset text-white' 
                  : 'border-primary text-primary hover:bg-primary hover:text-primary-foreground'
              }`}
              variant={plan.popular ? 'default' : 'outline'}
            >
              {plan.cta}
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}