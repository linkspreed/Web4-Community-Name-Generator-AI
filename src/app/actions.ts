"use server";

import { generateCommunityNames, type GenerateCommunityNamesInput } from "@/ai/flows/generate-community-names";
import { z } from "zod";

const KeywordsSchema = z.object({
  keywords: z.string().min(3, "Please enter at least 3 characters for keywords."),
});

export interface GenerateNamesState {
  names?: string[];
  error?: string;
  fieldErrors?: {
    keywords?: string[];
  };
}

export async function handleGenerateNames(
  prevState: GenerateNamesState,
  formData: FormData
): Promise<GenerateNamesState> {
  const rawKeywords = formData.get("keywords");

  const validationResult = KeywordsSchema.safeParse({ keywords: rawKeywords });

  if (!validationResult.success) {
    return {
      error: "Invalid input.",
      fieldErrors: validationResult.error.flatten().fieldErrors,
    };
  }

  const input: GenerateCommunityNamesInput = {
    keywords: validationResult.data.keywords,
  };

  try {
    const result = await generateCommunityNames(input);
    if (result.names && result.names.length > 0) {
      return { names: result.names };
    }
    return { error: "AI could not generate names. Try different keywords." };
  } catch (e) {
    console.error("Error generating community names:", e);
    return { error: "An unexpected error occurred. Please try again." };
  }
}
