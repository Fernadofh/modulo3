import { minimumLengthValidator } from './components/proposal-form/proposal-form.component';
import { Proposal } from './models/proposal';
import { initialProposals, proposalReducer } from './state/proposal.reducer';
import { FormControl } from '@angular/forms';

describe('proposalReducer', () => {
  const proposal: Proposal = {
    id: 'new-proposal',
    title: 'Un barrio más accesible',
    category: 'Comunidad',
    description: 'Mejorar el acceso a los espacios comunes.',
    upvotes: 0,
    downvotes: 0
  };

  it('adds and deletes proposals without mutating the previous collection', () => {
    const stateWithProposal = proposalReducer(initialProposals, {
      type: 'ADD_PROPOSAL',
      proposal
    });
    const nextState = proposalReducer(stateWithProposal, {
      type: 'DELETE_PROPOSAL',
      id: proposal.id
    });

    expect(stateWithProposal).toHaveLength(initialProposals.length + 1);
    expect(nextState).toHaveLength(initialProposals.length);
    expect(initialProposals).not.toContain(proposal);
  });

  it('updates only the selected proposal when voting for or against it', () => {
    const first = initialProposals[0];
    const second = initialProposals[1];
    const afterUpvote = proposalReducer(initialProposals, {
      type: 'UPVOTE_PROPOSAL',
      id: first.id
    });
    const afterDownvote = proposalReducer(afterUpvote, {
      type: 'DOWNVOTE_PROPOSAL',
      id: second.id
    });

    expect(afterDownvote[0].upvotes).toBe(first.upvotes + 1);
    expect(afterDownvote[0].downvotes).toBe(first.downvotes);
    expect(afterDownvote[1].downvotes).toBe(second.downvotes + 1);
    expect(initialProposals[0].upvotes).toBe(first.upvotes);
  });
});

describe('minimumLengthValidator', () => {
  it('applies its configured minimum and ignores empty values for required to handle', () => {
    const validate = minimumLengthValidator(12);

    expect(validate(new FormControl('short'))).toEqual({
      minimumLength: { requiredLength: 12, actualLength: 5 }
    });
    expect(validate(new FormControl('long enough title'))).toBeNull();
    expect(validate(new FormControl(''))).toBeNull();
  });
});
