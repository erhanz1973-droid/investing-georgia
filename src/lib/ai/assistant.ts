/**
 * AI Investment Assistant — future implementation.
 *
 * Planned features:
 * - Property recommendations based on budget & goals
 * - ROI/yield calculations with natural language
 * - Multi-language support (EN, TR, HE, DE)
 * - Integration with OpenAI / Anthropic via API route
 */

export interface AssistantMessage {
  role: "user" | "assistant";
  content: string;
}

export interface AssistantContext {
  locale?: string;
  budgetUsd?: number;
  preferredCity?: "batumi" | "tbilisi";
  investmentGoal?: "rental_income" | "capital_growth" | "residency";
}

export async function getAssistantReply(
  _messages: AssistantMessage[],
  _context?: AssistantContext,
): Promise<string> {
  return "AI Investment Assistant coming soon. Contact our advisors via WhatsApp for personalized recommendations.";
}
