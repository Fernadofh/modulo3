import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { APP_CONFIGURATION } from '../core/app-configuration';
import { PROPOSAL_AUDIT } from '../core/proposal-audit';
import { Proposal } from '../models/proposal';
import { ProposalCache } from '../state/proposal-database';
import { ProposalStore } from '../state/proposal-store.service';
import { ProposalApiService } from './proposal-api.service';

describe('ProposalApiService', () => {
  let service: ProposalApiService;
  let httpTestingController: HttpTestingController;
  let store: ProposalStore;
  let cache: {
    save: ReturnType<typeof vi.fn>;
    saveAll: ReturnType<typeof vi.fn>;
    remove: ReturnType<typeof vi.fn>;
  };
  let audit: { recordCreated: ReturnType<typeof vi.fn> };

  beforeEach(() => {
    cache = {
      save: vi.fn(() => Promise.resolve()),
      saveAll: vi.fn(() => Promise.resolve()),
      remove: vi.fn(() => Promise.resolve())
    };
    audit = { recordCreated: vi.fn() };

    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        ProposalApiService,
        ProposalStore,
        { provide: APP_CONFIGURATION, useValue: { apiBaseUrl: 'http://api.test/api' } },
        { provide: ProposalCache, useValue: cache },
        { provide: PROPOSAL_AUDIT, useValue: audit }
      ]
    });

    service = TestBed.inject(ProposalApiService);
    httpTestingController = TestBed.inject(HttpTestingController);
    store = TestBed.inject(ProposalStore);
  });

  afterEach(() => {
    httpTestingController.verify();
  });

  it('dispatches the API-created proposal and caches it in Dexie', async () => {
    const proposal: Proposal = {
      id: 'api-created-proposal',
      title: 'Un barrio con más árboles',
      category: 'Medio ambiente',
      description: 'Plantar árboles en las calles con menos sombra.',
      upvotes: 0,
      downvotes: 0
    };
    const states: Proposal[][] = [];
    store.proposals$.subscribe((state) => states.push(state));

    const completion = firstValueFrom(
      service.addProposal({
        title: proposal.title,
        category: proposal.category,
        description: proposal.description
      })
    );
    const request = httpTestingController.expectOne('http://api.test/api/proposals');
    expect(request.request.method).toBe('POST');
    request.flush(proposal);

    await expect(completion).resolves.toEqual(proposal);
    expect(states[states.length - 1]).toEqual([proposal]);
    expect(cache.save).toHaveBeenCalledWith(proposal);
    expect(audit.recordCreated).toHaveBeenCalledWith(proposal);
  });
});
