import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const faqs = [
  {
    question: "What makes TravelBuddy different from other travel apps?",
    answer: "TravelBuddy combines AI trip planning, social community features, real-time deals, offline capabilities, and comprehensive place discovery in one app. It's like having Instagram, Google Maps, and a personal travel assistant all in one platform."
  },
  {
    question: "How does the AI trip planner work?",
    answer: "Our AI assistant analyzes your travel style, preferences, weather conditions, and real-time data to create personalized itineraries. It suggests activities based on time of day, provides local insider tips, and adapts recommendations based on your behavior."
  },
  {
    question: "Can I use TravelBuddy offline?",
    answer: "Yes! Premium users get offline access to trip data, maps, and place information. The app uses local storage to ensure you can access your travel plans even without internet connectivity."
  },
  {
    question: "What are the social features like?",
    answer: "TravelBuddy has an Instagram-style feed where you can share travel photos, stories, and experiences. Follow other travelers, discover content through hashtags, like and comment on posts, and get inspired by the community."
  },
  {
    question: "How do deals and offers work?",
    answer: "We partner with local businesses to provide real-time deals on restaurants, hotels, attractions, and shopping. Deals are location-based and can be claimed with one click. Premium users get access to exclusive offers."
  },
  {
    question: "Which cities does TravelBuddy cover?",
    answer: "We cover 500+ cities worldwide with comprehensive data on attractions, restaurants, hotels, and local experiences. Our coverage includes major destinations across North America, Europe, Asia, and we're constantly expanding."
  },
  {
    question: "What subscription plans are available?",
    answer: "We offer Free, Basic ($4.99/month), Premium ($9.99/month), and Pro ($19.99/month) plans. Each tier unlocks additional features like unlimited planning, offline access, advanced social features, and exclusive deals."
  },
  {
    question: "Is my data secure and private?",
    answer: "Absolutely. We use Firebase authentication, data encryption, and granular privacy controls. You can control what information is visible to other users and manage all your privacy settings from the app."
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="max-w-3xl mx-auto">
      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <Card key={index} className="border-border/50">
            <CardContent className="p-0">
              <button
                className="w-full p-6 text-left flex justify-between items-center hover:bg-muted/50 transition-colors"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <h3 className="font-semibold text-foreground pr-4">{faq.question}</h3>
                <ChevronDown 
                  className={`w-5 h-5 text-muted-foreground transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="px-6 pb-6">
                  <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}