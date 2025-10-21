export type ChallengeStatus = 'draft' | 'published' | 'archived';
export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export class Challenge {
  constructor(
    public readonly id: string,
    public title: string,
    public description: string,
    public difficulty: Difficulty,
    public tags: string[],
    public timeLimit: number,
    public memoryLimit: number,
    public status: ChallengeStatus,
  ) {}
}
