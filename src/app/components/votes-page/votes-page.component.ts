import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { NewProposal, Proposal } from '../../models/proposal';
import { ProposalStore } from '../../state/proposal-store.service';
import { ProposalApiService } from '../../services/proposal-api.service';

@Component({
  selector: 'app-votes-page',
  standalone: false,
  templateUrl: './votes-page.component.html',
})
export class VotesPageComponent implements OnInit {
  readonly proposals$: Observable<Proposal[]>;
  readonly loading = signal(true);
  readonly loadError = signal('');
  readonly createError = signal('');
  readonly createNotice = signal('');
  readonly deleteError = signal('');

  constructor(
    private readonly proposalStore: ProposalStore,
    private readonly proposalApi: ProposalApiService
  ) {
    this.proposals$ = this.proposalStore.proposals$;
  }

  ngOnInit(): void {
    this.loadProposals();
  }

  loadProposals(): void {
    this.loading.set(true);
    this.loadError.set('');
    this.proposalApi.loadProposals().subscribe({
      next: () => {
        this.loading.set(false);
      },
      error: (error: unknown) => {
        this.loading.set(false);
        this.loadError.set(
          'No se pudo conectar con la API. Inicia el servidor e inténtalo de nuevo.'
        );
        console.error('Error al cargar propuestas:', error);
      }
    });
  }

  addProposal(proposal: NewProposal): void {
    this.createError.set('');
    this.createNotice.set('');
    this.proposalApi.addProposal(proposal).subscribe({
      next: () => {
        this.createNotice.set('Propuesta publicada y guardada en este navegador.');
      },
      error: (error: unknown) => {
        this.createError.set(
          error instanceof HttpErrorResponse
            ? 'No se pudo enviar la propuesta. Verifica que la API esté en ejecución.'
            : 'La API aceptó la propuesta, pero no se pudo guardar en Dexie.'
        );
        console.error('Error al crear propuesta:', error);
      }
    });
  }

  voteFor(id: string): void {
    this.proposalStore.dispatch({ type: 'UPVOTE_PROPOSAL', id });
  }

  voteAgainst(id: string): void {
    this.proposalStore.dispatch({ type: 'DOWNVOTE_PROPOSAL', id });
  }

  deleteProposal(proposal: Proposal): void {
    this.deleteError.set('');
    this.proposalApi.deleteProposal(proposal.id).subscribe({
      error: (error: unknown) => {
        this.deleteError.set(
          'No se pudo completar la eliminación en el servidor o en Dexie.'
        );
        console.error('Error al eliminar propuesta:', error);
      }
    });
  }

  score(proposal: Proposal): number {
    return proposal.upvotes - proposal.downvotes;
  }
}
