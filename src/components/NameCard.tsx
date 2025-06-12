"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Copy, Check } from "lucide-react";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";

interface NameCardProps {
  name: string;
  index: number;
}

export function NameCard({ name, index }: NameCardProps) {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Delay visibility for staggered animation effect
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, index * 100);
    return () => clearTimeout(timer);
  }, [index]);

  const handleCopy = () => {
    navigator.clipboard.writeText(name);
    setCopied(true);
    toast({
      title: "Copied!",
      description: `"${name}" copied to clipboard.`,
    });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Card 
      className={`transition-all duration-500 ease-out ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-5 scale-95'} hover:shadow-lg border-border hover:border-primary/50 group`}
      data-ai-hint="community name"
    >
      <CardContent className="p-4 flex items-center justify-between space-x-3">
        <p className="text-lg font-medium text-foreground truncate group-hover:text-primary transition-colors">
          {name}
        </p>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleCopy}
          aria-label={`Copy name ${name}`}
          className="text-muted-foreground hover:text-accent focus-visible:text-accent"
        >
          {copied ? <Check className="h-5 w-5 text-green-500" /> : <Copy className="h-5 w-5" />}
        </Button>
      </CardContent>
    </Card>
  );
}
