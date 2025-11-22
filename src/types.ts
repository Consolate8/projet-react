export interface SolutionData {
  problem: string;
  answer: string;
  steps: Array<{
    title: string;
    description: string;
    calculation: string;
  }>;
  imageUrl?: string;
}












