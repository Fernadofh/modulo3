import { Injectable } from '@angular/core';
import Dexie, { Table } from 'dexie';
import { Proposal } from '../models/proposal';

export abstract class ProposalCache {
  abstract save(proposal: Proposal): Promise<void>;
  abstract saveAll(proposals: Proposal[]): Promise<void>;
  abstract remove(id: string): Promise<void>;
}

@Injectable()
export class ProposalDatabase extends Dexie {
  readonly proposals!: Table<Proposal, string>;

  constructor() {
    super('VozPublicaDatabase');
    this.version(1).stores({
      proposals: 'id, category'
    });
    this.proposals = this.table('proposals');
  }
}

@Injectable()
export class DexieProposalCache implements ProposalCache {
  constructor(private readonly database: ProposalDatabase) {}

  async save(proposal: Proposal): Promise<void> {
    await this.database.proposals.put(proposal);
  }

  async saveAll(proposals: Proposal[]): Promise<void> {
    await this.database.proposals.bulkPut(proposals);
  }

  async remove(id: string): Promise<void> {
    await this.database.proposals.delete(id);
  }
}
