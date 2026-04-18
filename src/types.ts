export interface Vulnerability {
  id: string;
  base: number;
  asset: string;
  intel: string;
  contextual_score: number;
  basic_reasoning: string;
  reasoning: string;
}

export type ViewType = 'triage' | 'intel' | 'assets' | 'ai' | 'exec' | 'integrations';
