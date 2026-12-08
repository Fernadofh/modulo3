import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Proposal } from '../models/proposal';
import { initialProposals, proposalReducer, ProposalAction } from './proposal.reducer';

@Injectable({ providedIn: 'root' })
export class ProposalStore {
  private readonly proposalsSubject = new BehaviorSubject<Proposal[]>(initialProposals);
  readonly proposals$ = this.proposalsSubject.asObservable();

  dispatch(action: ProposalAction): void {
    const nextState = proposalReducer(this.proposalsSubject.value, action);
    this.proposalsSubject.next(nextState);
  }
}
