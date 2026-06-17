import Groq from 'groq-sdk';
import { AIProvider, MacroTargets, OnboardingState, ScanResult } from '../types';

let _client: Groq | null = null;
let _provider: AIProvider = 'groq';
let _model = 'llama3-70b-8192';
let _customKey: string | null = null;

export function configureAI(provider: AIProvider, apiKey: string, model?: string) {
  _provider = provider;
  _customKey = apiKey;
  _model = model ?? 'llama3-70b-8192';
  _client = null; // reset so it's rebuilt
}

function getClient(): Groq {
  if (!_client) {
    const key = _customKey ?? process.env.EXPO_PUBLIC_GROQ_API_KEY ?? '';
    _client = new Groq({ apiKey: key, dangerouslyAllowBrowser: true });
  }
  return _client;
}

async function chat(systemPrompt: string, userMessage: string): Promise<string> {
  try {
    const client = getClient();
    const resp = await client.chat.completions.create({
      model: _model,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userMessage },
      ],
      temperature: 0.7,
      max_tokens: 1024,
    });
    return resp.choices[0]?.message?.content ?? '';
  } catch (err) {
    console.error('[Groq] Error:', err);
    throw err;
  }
}

export async function estimateMealCalories(description: string): Promise<MacroTargets> {
  const system = `You are a nutrition expert. Given a meal description, return ONLY valid JSON with exact keys: calories (number), protein_g (number), carbs_g (number), fat_g (number). No markdown, no explanation.`;
  const text = await chat(system, description);
  try {
    const json = JSON.parse(text.replace(/```json?/g, '').replace(/```/g, '').trim());
    return {
      calories: json.calories ?? 0,
      protein_g: json.protein_g ?? 0,
      carbs_g: json.carbs_g ?? 0,
      fat_g: json.fat_g ?? 0,
    };
  } catch {
    return { calories: 350, protein_g: 25, carbs_g: 35, fat_g: 10 };
  }
}

export async function generateWorkoutPlan(profile: Partial<OnboardingState>): Promise<string> {
  const system = `You are an expert personal trainer. Generate a 7-day weekly workout plan as JSON.
Return a JSON array of 7 objects with shape: { day: string, focus: string, exercises: [{ name, sets, reps, rest_sec, muscle_groups: string[] }] }.
Rest days should have exercises: []. Keep it realistic for the user's level. Return ONLY valid JSON array.`;
  const user = `Profile: goal=${profile.goals?.[0]}, experience=${profile.experience}, weight=${profile.weight_kg}kg, height=${profile.height_cm}cm, activity=${profile.activity_level}`;
  return chat(system, user);
}

export async function generateScanTips(scores: Pick<ScanResult, 'jawline' | 'leanness' | 'symmetry' | 'vibe'>): Promise<string[]> {
  const system = `You are a positive, motivational wellness coach. Given face-scan sub-scores, return ONLY a JSON array of exactly 3 short, kind, actionable tips to improve charisma and attractiveness through healthy habits. Never mention crash diets or negative body image. Return ONLY valid JSON array of 3 strings.`;
  const user = `Scores — Jawline: ${scores.jawline}/250, Leanness: ${scores.leanness}/250, Symmetry: ${scores.symmetry}/250, Vibe: ${scores.vibe}/250`;
  const text = await chat(system, user);
  try {
    const arr = JSON.parse(text.replace(/```json?/g, '').replace(/```/g, '').trim());
    return Array.isArray(arr) ? arr.slice(0, 3) : defaultTips();
  } catch {
    return defaultTips();
  }
}

export async function chatWithCoach(
  messages: { role: 'user' | 'assistant'; content: string }[]
): Promise<string> {
  const client = getClient();
  const resp = await client.chat.completions.create({
    model: _model,
    messages: [
      { role: 'system', content: 'You are CharismaXT Coach — a positive, expert fitness and self-improvement coach. Keep responses concise and motivating.' },
      ...messages,
    ],
    temperature: 0.8,
    max_tokens: 512,
  });
  return resp.choices[0]?.message?.content ?? "Let's crush it today!";
}

function defaultTips(): string[] {
  return [
    'Lowering body fat through consistent training sharpens jaw definition naturally.',
    'Good posture and a genuine smile dramatically increase perceived charisma and presence.',
    'Quality sleep and hydration improve skin texture and facial symmetry over time.',
  ];
}
