"use client";

import type { GenerateNamesState } from "@/app/actions";
import { handleGenerateNames } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Wand2 } from "lucide-react";
import React from "react"; // Import React
import { useFormStatus } from "react-dom"; // useFormStatus remains in react-dom

interface NameForgeFormProps {
  setGeneratedNames: (names: string[]) => void;
  setIsLoading: (loading: boolean) => void;
  setErrorMessage: (error: string | undefined) => void;
}

const initialState: GenerateNamesState = {};

export function NameForgeForm({ setGeneratedNames, setIsLoading, setErrorMessage }: NameForgeFormProps) {
  const [state, formAction] = React.useActionState(handleGenerateNames, initialState); // Changed to React.useActionState
  const { pending } = useFormStatus();

  React.useEffect(() => {
    setIsLoading(pending);
  }, [pending, setIsLoading]);

  React.useEffect(() => {
    if (state.names) {
      setGeneratedNames(state.names);
      setErrorMessage(undefined);
    }
    if (state.error && !state.fieldErrors) {
      setErrorMessage(state.error);
      setGeneratedNames([]);
    }
     if (state.fieldErrors?.keywords) {
      setErrorMessage(state.fieldErrors.keywords.join(", "));
      setGeneratedNames([]);
    }
  }, [state, setGeneratedNames, setErrorMessage]);

  return (
    <form action={formAction} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="keywords" className="text-lg">Enter Keywords</Label>
        <p className="text-sm text-muted-foreground">
          Separate keywords with commas (e.g., tech, startups, innovation)
        </p>
        <Input
          id="keywords"
          name="keywords"
          type="text"
          placeholder="e.g., gardening, urban, sustainable"
          required
          className="text-base"
          aria-describedby="keywords-error"
        />
        {state?.fieldErrors?.keywords && (
          <p id="keywords-error" className="text-sm text-destructive">
            {state.fieldErrors.keywords.join(", ")}
          </p>
        )}
      </div>
      <Button type="submit" className="w-full sm:w-auto bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity text-lg py-6 px-8" disabled={pending} aria-live="polite">
        {pending ? (
          <>
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            Forging...
          </>
        ) : (
          <>
            <Wand2 className="mr-2 h-5 w-5" />
            Forge Names
          </>
        )}
      </Button>
    </form>
  );
}
