import { Proposal } from '../models/proposal';

export type ProposalAction =
  | { type: 'SET_PROPOSALS'; proposals: Proposal[] }
  | { type: 'ADD_PROPOSAL'; proposal: Proposal }
  | { type: 'DELETE_PROPOSAL'; id: string }
  | { type: 'UPVOTE_PROPOSAL'; id: string }
  | { type: 'DOWNVOTE_PROPOSAL'; id: string };

export const initialProposals: Proposal[] = [];

export function proposalReducer(
  state: Proposal[] = initialProposals,
  action: ProposalAction
): Proposal[] {
  switch (action.type) {
    case 'SET_PROPOSALS':
      return [...action.proposals];
    case 'ADD_PROPOSAL':
      return [action.proposal, ...state];
    case 'DELETE_PROPOSAL':
      return state.filter((proposal) => proposal.id !== action.id);
    case 'UPVOTE_PROPOSAL':
      return state.map((proposal) =>
        proposal.id === action.id
          ? { ...proposal, upvotes: proposal.upvotes + 1 }
          : proposal
      );
    case 'DOWNVOTE_PROPOSAL':
      return state.map((proposal) =>
        proposal.id === action.id
          ? { ...proposal, downvotes: proposal.downvotes + 1 }
          : proposal
      );
    default:
      return state;
  }
}
