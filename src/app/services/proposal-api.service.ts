import { HttpClient } from '@angular/common/http';
import { Inject, Injectable } from '@angular/core';
import { concatMap, from, map, Observable, tap } from 'rxjs';
import { AppConfiguration, APP_CONFIGURATION } from '../core/app-configuration';
import { ProposalAudit, PROPOSAL_AUDIT } from '../core/proposal-audit';
import { NewProposal, Proposal } from '../models/proposal';
import { ProposalStore } from '../state/proposal-store.service';
import { ProposalCache } from '../state/proposal-database';

@Injectable({ providedIn: 'root' })
export class ProposalApiService {
  private readonly proposalsUrl: string;

  constructor(
    private readonly http: HttpClient,
    @Inject(APP_CONFIGURATION) configuration: AppConfiguration,
    private readonly store: ProposalStore,
    private readonly cache: ProposalCache,
    @Inject(PROPOSAL_AUDIT) private readonly audit: ProposalAudit
  ) {
    this.proposalsUrl = `${configuration.apiBaseUrl}/proposals`;
  }

  loadProposals(): Observable<Proposal[]> {
    return this.http.get<Proposal[]>(this.proposalsUrl).pipe(
      tap((proposals) => {
        this.store.dispatch({ type: 'SET_PROPOSALS', proposals });
      })
    );
  }

  addProposal(proposal: NewProposal): Observable<Proposal> {
    return this.http.post<Proposal>(this.proposalsUrl, proposal).pipe(
      tap((createdProposal) => {
        this.store.dispatch({ type: 'ADD_PROPOSAL', proposal: createdProposal });
        this.audit.recordCreated(createdProposal);
      }),
      concatMap((createdProposal) =>
        from(this.cache.save(createdProposal)).pipe(map(() => createdProposal))
      )
    );
  }

  deleteProposal(id: string): Observable<void> {
    return this.http.delete<void>(`${this.proposalsUrl}/${encodeURIComponent(id)}`).pipe(
      tap(() => this.store.dispatch({ type: 'DELETE_PROPOSAL', id })),
      concatMap(() => from(this.cache.remove(id))),
    );
  }
}
