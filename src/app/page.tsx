"use client"; // Top-level client component to manage state

import { useState, useEffect } from 'react';
import { SiteHeader } from "@/components/SiteHeader";
import { NameForgeForm } from "@/components/NameForgeForm";
import { NameList } from "@/components/NameList";
import { SiteFooter } from "@/components/SiteFooter";
import { Sparkles } from 'lucide-react';

export default function Home() {
  const [generatedNames, setGeneratedNames] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | undefined>(undefined);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);


  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-[hsl(var(--background))] via-[hsl(var(--primary)/5)] to-[hsl(var(--accent)/10)] dark:from-slate-900 dark:to-slate-800 bg-gradient animate-gradient-shift">
      <SiteHeader />
      <main className="flex-grow container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <section className="text-center py-12 md:py-16">
          <div className="inline-block p-3 bg-primary/10 rounded-full mb-4">
            <Sparkles className="h-10 w-10 text-primary" />
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-headline tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
            Community Name Forge
          </h1>
          <p className="mt-4 text-lg sm:text-xl text-foreground/80 max-w-2xl mx-auto">
            Unleash AI creativity to find the perfect name for your community.
            Enter your keywords and watch unique names come to life!
          </p>
        </section>

        <section className="max-w-2xl mx-auto bg-card p-6 sm:p-8 rounded-xl shadow-2xl">
          {isClient ? (
            <NameForgeForm 
              setGeneratedNames={setGeneratedNames}
              setIsLoading={setIsLoading}
              setErrorMessage={setErrorMessage}
            />
          ) : (
             <div className="space-y-6 animate-pulse">
              <div className="space-y-2">
                <div className="h-6 w-1/3 bg-muted rounded"></div>
                <div className="h-4 w-2/3 bg-muted rounded"></div>
                <div className="h-10 w-full bg-muted rounded"></div>
              </div>
              <div className="h-12 w-full sm:w-auto bg-muted rounded py-6 px-8"></div>
            </div>
          )}
        </section>
        
        {isClient && (
          <section className="mt-12 max-w-4xl mx-auto">
            <NameList 
              names={generatedNames} 
              isLoading={isLoading}
              errorMessage={errorMessage}
            />
          </section>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
