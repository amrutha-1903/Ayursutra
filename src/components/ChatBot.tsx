import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { ScrollArea } from './ui/scroll-area';
import { Avatar, AvatarFallback } from './ui/avatar';
import { X, Send, Bot, User } from 'lucide-react';

interface Message {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
}

interface ChatBotProps {
  onClose: () => void;
  language: string;
}

const botResponses = {
  en: {
    greeting: "Hello! I'm your AyurSutra assistant. How can I help you with your Panchakarma journey today?",
    appointments: "You can book appointments through the Appointments tab in your dashboard. Would you like me to guide you through the process?",
    diet: "Your personalized diet plan is available in the Diet Plan section. It includes recommendations based on your prakriti and current therapy phase.",
    therapy: "Your therapy sessions are progressing well! You can view detailed progress in the Progress tab with our interactive body map.",
    default: "I understand you need help. Could you please be more specific about your question? I can assist with appointments, diet plans, therapy progress, or general Ayurvedic guidance."
  },
  hi: {
    greeting: "नमस्ते! मैं आपका आयुर्सूत्र सहायक हूं। आज मैं आपकी पंचकर्म यात्रा में कैसे मदद कर सकता हूं?",
    appointments: "आप अपने डैशबोर्ड के अपॉइंटमेंट्स टैब के माध्यम से अपॉइंटमेंट बुक कर सकते हैं। क्या आप चाहते हैं कि मैं आपको इस प्रक्रिया के बारे में बताऊं?",
    diet: "आपकी व्यक्तिगत आहार योजना डाइट प्लान सेक्शन में उपलब्ध है। इसमें आपकी प्रकृति और वर्तमान चिकित्सा चरण के आधार पर सिफारिशें शामिल हैं।",
    therapy: "आपके चिकित्सा सत्र अच्छी तरह से प्रगति कर रहे हैं! आप हमारे इंटरैक्टिव बॉडी मैप के साथ प्रोग्रेस टैब में विस्तृत प्रगति देख सकते हैं।",
    default: "मैं समझता हूं कि आपको मदद चाहिए। क्या आप कृपया अपने प्रश्न के बारे में अधिक स्पष्ट हो सकते हैं? मैं अपॉइंटमेंट्स, डाइट प्लान, थेरेपी प्रोग्रेस या सामान्य आयुर्वेदिक मार्गदर्शन में सहायता कर सकता हूं।"
  }
};

export function ChatBot({ onClose, language }: ChatBotProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'bot',
      content: botResponses[language as keyof typeof botResponses]?.greeting || botResponses.en.greeting,
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);

    // Simple keyword-based responses
    const responses = botResponses[language as keyof typeof botResponses] || botResponses.en;
    let botResponse = responses.default;

    const input = inputValue.toLowerCase();
    if (input.includes('appointment') || input.includes('book') || input.includes('अपॉइंटमेंट')) {
      botResponse = responses.appointments;
    } else if (input.includes('diet') || input.includes('food') || input.includes('आहार')) {
      botResponse = responses.diet;
    } else if (input.includes('therapy') || input.includes('progress') || input.includes('चिकित्सा') || input.includes('प्रगति')) {
      botResponse = responses.therapy;
    }

    setTimeout(() => {
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        content: botResponse,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMessage]);
    }, 1000);

    setInputValue('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <Card className="w-80 h-96 shadow-xl">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Bot className="w-5 h-5 text-green-600" />
              <span>AyurSutra Assistant</span>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4">
          <ScrollArea className="h-56 mb-4">
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex items-start space-x-2 max-w-[80%] ${message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                    <Avatar className="w-6 h-6">
                      <AvatarFallback>
                        {message.type === 'user' ? <User className="w-3 h-3" /> : <Bot className="w-3 h-3" />}
                      </AvatarFallback>
                    </Avatar>
                    <div
                      className={`p-3 rounded-lg text-sm ${
                        message.type === 'user'
                          ? 'bg-green-600 text-white'
                          : 'bg-muted'
                      }`}
                    >
                      {message.content}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
          
          <div className="flex space-x-2">
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message..."
              className="flex-1"
            />
            <Button onClick={handleSendMessage} size="icon" className="bg-green-600 hover:bg-green-700">
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}