"use client";

import { NameCard } from "@/components/NameCard";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState, useMemo, useEffect } from "react";
import { AlertCircle, ListChecks, Info } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

interface NameListProps {
  names: string[];
  isLoading: boolean;
  errorMessage?: string;
}

type SortOption = "az" | "za" | "shortest" | "longest";

export function NameList({ names, isLoading, errorMessage }: NameListProps) {
  const [filter, setFilter] = useState("");
  const [sortOption, setSortOption] = useState<SortOption>("az");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true); // Ensure component is mounted before rendering names for animations
  }, []);

  const filteredAndSortedNames = useMemo(() => {
    let processedNames = [...names];

    if (filter) {
      processedNames = processedNames.filter(name =>
        name.toLowerCase().includes(filter.toLowerCase())
      );
    }

    switch (sortOption) {
      case "az":
        processedNames.sort((a, b) => a.localeCompare(b));
        break;
      case "za":
        processedNames.sort((a, b) => b.localeCompare(a));
        break;
      case "shortest":
        processedNames.sort((a, b) => a.length - b.length);
        break;
      case "longest":
        processedNames.sort((a, b) => b.length - a.length);
        break;
    }
    return processedNames;
  }, [names, filter, sortOption]);

  if (isLoading) {
     return (
        <div className="mt-8 text-center">
          <div className="inline-flex items-center text-lg text-primary">
            <svg className="animate-spin -ml-1 mr-3 h-8 w-8 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Forging amazing names...
          </div>
          <p className="text-sm text-muted-foreground mt-2">This might take a moment.</p>
        </div>
      );
  }

  if (errorMessage) {
    return (
      <Alert variant="destructive" className="mt-8">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>{errorMessage}</AlertDescription>
      </Alert>
    );
  }

  if (names.length === 0 && mounted && !isLoading) {
    return (
      <Alert className="mt-8 bg-accent/10 border-accent/30">
        <Info className="h-4 w-4 text-accent" />
        <AlertTitle className="text-accent">Ready to Forge!</AlertTitle>
        <AlertDescription className="text-accent/80">
          Enter some keywords above and click "Forge Names" to see the magic happen.
        </AlertDescription>
      </Alert>
    );
  }
  
  if (names.length > 0 && filteredAndSortedNames.length === 0 && filter) {
     return (
      <div className="mt-8">
        <div className="mb-6 flex flex-col sm:flex-row gap-4">
          <Input
            type="text"
            placeholder="Filter names..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="flex-grow"
          />
          <Select value={sortOption} onValueChange={(value) => setSortOption(value as SortOption)}>
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="az">A-Z</SelectItem>
              <SelectItem value="za">Z-A</SelectItem>
              <SelectItem value="shortest">Shortest</SelectItem>
              <SelectItem value="longest">Longest</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Alert className="mt-8">
          <ListChecks className="h-4 w-4" />
          <AlertTitle>No Matches</AlertTitle>
          <AlertDescription>
            No names match your current filter "{filter}". Try a different filter or clear it to see all generated names.
          </AlertDescription>
        </Alert>
      </div>
     );
  }

  return (
    <div className="mt-10">
      <h2 className="text-3xl font-headline font-semibold mb-6 text-center sm:text-left">
        Forged Names ({filteredAndSortedNames.length})
      </h2>
      {names.length > 0 && (
        <div className="mb-8 flex flex-col sm:flex-row gap-4 p-4 border rounded-lg bg-card shadow">
          <Input
            type="text"
            placeholder="Filter names..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="flex-grow"
            aria-label="Filter generated names"
          />
          <Select value={sortOption} onValueChange={(value) => setSortOption(value as SortOption)}>
            <SelectTrigger className="w-full sm:w-[180px]" aria-label="Sort names by">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="az">A-Z</SelectItem>
              <SelectItem value="za">Z-A</SelectItem>
              <SelectItem value="shortest">Shortest</SelectItem>
              <SelectItem value="longest">Longest</SelectItem>
            </SelectContent>
          </Select>
        </div>
      )}
      {mounted && filteredAndSortedNames.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredAndSortedNames.map((name, index) => (
            <NameCard key={`${name}-${index}`} name={name} index={index} />
          ))}
        </div>
      )}
    </div>
  );
}
