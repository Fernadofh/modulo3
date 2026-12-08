import { minimumLengthValidator } from './components/proposal-form/proposal-form.component';
import { Proposal } from './models/proposal';
import { proposalReducer } from './state/proposal.reducer';
import { FormControl } from '@angular/forms';

describe('proposalReducer', () => {
  const startingProposal: Proposal = {
    id: 'existing-proposal',
    title: 'Más espacios públicos seguros',
    category: 'Comunidad',
    description: 'Mejorar el acceso a los espacios comunes.',
    upvotes: 4,
    downvotes: 1
  };
  const proposal: Proposal = {
    id: 'new-proposal',
    title: 'Un barrio más accesible',
    category: 'Comunidad',
    description: 'Mejorar el acceso a los espacios comunes.',
    upvotes: 0,
    downvotes: 0
  };

  it('adds and deletes proposals without mutating the previous collection', () => {
    const stateWithProposal = proposalReducer([startingProposal], {
      type: 'ADD_PROPOSAL',
      proposal
    });
    const nextState = proposalReducer(stateWithProposal, {
      type: 'DELETE_PROPOSAL',
      id: proposal.id
    });

    expect(stateWithProposal).toEqual([proposal, startingProposal]);
    expect(nextState).toEqual([startingProposal]);
    expect(stateWithProposal).toHaveLength(2);
  });

  it('replaces proposals with the API response', () => {
    expect(
      proposalReducer([startingProposal], {
        type: 'SET_PROPOSALS',
        proposals: [proposal]
      })
    ).toEqual([proposal]);
  });

  it('updates only the selected proposal when voting for or against it', () => {
    const second = { ...startingProposal, id: 'another-proposal' };
    const state = [startingProposal, second];
    const afterUpvote = proposalReducer(state, {
      type: 'UPVOTE_PROPOSAL',
      id: startingProposal.id
    });
    const afterDownvote = proposalReducer(afterUpvote, {
      type: 'DOWNVOTE_PROPOSAL',
      id: second.id
    });

    expect(afterDownvote[0].upvotes).toBe(startingProposal.upvotes + 1);
    expect(afterDownvote[0].downvotes).toBe(startingProposal.downvotes);
    expect(afterDownvote[1].downvotes).toBe(second.downvotes + 1);
    expect(state[0].upvotes).toBe(startingProposal.upvotes);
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
