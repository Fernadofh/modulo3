import { NewProposal, Proposal } from '../models/proposal';

export type ProposalAction =
  | { type: 'ADD_PROPOSAL'; proposal: Proposal }
  | { type: 'DELETE_PROPOSAL'; id: string }
  | { type: 'UPVOTE_PROPOSAL'; id: string }
  | { type: 'DOWNVOTE_PROPOSAL'; id: string };

export const initialProposals: Proposal[] = [
  {
    id: 'proposal-1',
    title: 'Más espacios verdes en los barrios',
    category: 'Espacio público',
    description: 'Recuperar terrenos sin uso para crear pequeños parques y zonas de encuentro.',
    upvotes: 24,
    downvotes: 2
  },
  {
    id: 'proposal-2',
    title: 'Carriles seguros para bicicletas',
    category: 'Movilidad',
    description: 'Conectar los principales barrios con ciclovías protegidas y bien señalizadas.',
    upvotes: 18,
    downvotes: 4
  },
  {
    id: 'proposal-3',
    title: 'Talleres gratuitos para jóvenes',
    category: 'Educación',
    description: 'Ofrecer actividades de tecnología, arte y oficios en los centros comunitarios.',
    upvotes: 15,
    downvotes: 1
  }
];

export function proposalReducer(
  state: Proposal[] = initialProposals,
  action: ProposalAction
): Proposal[] {
  switch (action.type) {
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

export function createProposal(proposal: NewProposal): Proposal {
  return {
    ...proposal,
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    upvotes: 0,
    downvotes: 0
  };
}
