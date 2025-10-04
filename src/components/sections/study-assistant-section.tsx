"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen, Sparkles, AlertCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function StudyAssistantSection() {
  const [topic, setTopic] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Placeholder for AI functionality
  };

  return (
    <section id="study-assistant" className="py-20 md:py-32 bg-background/50 backdrop-blur-sm">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center animate-in fade-in slide-in-from-bottom-12 duration-500">
          <div className="mb-8">
            <Sparkles className="h-16 w-16 mx-auto text-primary text-glow" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-glow">AI Study Assistant</h2>
          <p className="text-muted-foreground font-body text-lg mb-8">
            Enter any space-related topic to generate summaries, flashcards, and quizzes to accelerate your learning.
          </p>

          <Alert className="mb-8 border-primary/20">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>AI Features Coming Soon</AlertTitle>
            <AlertDescription>
              AI-powered study guides require additional configuration. To enable this feature, you&apos;ll need to set up a Gemini API key and configure the client-side AI integration.
            </AlertDescription>
          </Alert>

          <Card className="border-accent/20 shadow-xl shadow-accent/10">
            <CardContent className="p-6">
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
                <div className="flex-grow space-y-2">
                  <Input
                    type="text"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="e.g., Orbital Mechanics, CubeSats..."
                    className="text-base"
                    disabled
                  />
                </div>
                <Button type="submit" size="lg" className="font-accent tracking-widest uppercase" disabled>
                  <BookOpen className="mr-2 h-5 w-5" />
                  Generate Guide (Disabled)
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}