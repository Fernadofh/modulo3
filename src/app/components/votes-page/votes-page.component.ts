import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { NewProposal, Proposal } from '../../models/proposal';
import { ProposalStore } from '../../state/proposal-store.service';
import { createProposal } from '../../state/proposal.reducer';

@Component({
  selector: 'app-votes-page',
  standalone: false,
  templateUrl: './votes-page.component.html',
})
export class VotesPageComponent {
  readonly proposals$: Observable<Proposal[]>;

  constructor(private readonly proposalStore: ProposalStore) {
    this.proposals$ = this.proposalStore.proposals$;
  }

  addProposal(proposal: NewProposal): void {
    this.proposalStore.dispatch({
      type: 'ADD_PROPOSAL',
      proposal: createProposal(proposal)
    });
  }

  voteFor(id: string): void {
    this.proposalStore.dispatch({ type: 'UPVOTE_PROPOSAL', id });
  }

  voteAgainst(id: string): void {
    this.proposalStore.dispatch({ type: 'DOWNVOTE_PROPOSAL', id });
  }

  deleteProposal(proposal: Proposal): void {
    this.proposalStore.dispatch({ type: 'DELETE_PROPOSAL', id: proposal.id });
  }

  score(proposal: Proposal): number {
    return proposal.upvotes - proposal.downvotes;
  }
}
