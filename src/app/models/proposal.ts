export interface Proposal {
  id: string;
  title: string;
  category: string;
  description: string;
  upvotes: number;
  downvotes: number;
}

export type NewProposal = Pick<Proposal, 'title' | 'category' | 'description'>;
