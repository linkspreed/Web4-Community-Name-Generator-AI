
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
    return { error: "AI could not generate names. Try different keywords or check your API key." };
  } catch (e) {
    console.error("Error generating community names:", e);
    let errorMessage = "An unexpected error occurred while trying to generate names. Please try again.";
    if (e instanceof Error) {
      const lowerCaseMessage = e.message.toLowerCase();
      if (
        lowerCaseMessage.includes("api key") ||
        lowerCaseMessage.includes("authentication") ||
        lowerCaseMessage.includes("credential") ||
        lowerCaseMessage.includes("auth") ||
        lowerCaseMessage.includes("permission denied")
      ) {
        errorMessage = "AI service authentication failed. Please ensure your GOOGLE_API_KEY is correctly configured in your .env.local file and is valid. After adding the key, you might need to restart the development server.";
      } else if (lowerCaseMessage.includes("quota") || lowerCaseMessage.includes("limit")) {
        errorMessage = "AI service quota exceeded. Please check your usage limits with the API provider or try again later.";
      } else if (lowerCaseMessage.includes("model not found") || lowerCaseMessage.includes("invalid model")) {
        errorMessage = "AI model configuration error. The specified model might be unavailable or incorrect.";
      }
    }
    return { error: errorMessage };
  }
}
