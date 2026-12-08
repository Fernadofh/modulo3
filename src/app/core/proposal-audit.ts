import { Injectable, InjectionToken } from '@angular/core';
import { Proposal } from '../models/proposal';

export interface ProposalAudit {
  recordCreated(proposal: Proposal): void;
}

export const PROPOSAL_AUDIT = new InjectionToken<ProposalAudit>('PROPOSAL_AUDIT');

@Injectable()
export class ConsoleProposalAudit implements ProposalAudit {
  recordCreated(proposal: Proposal): void {
    console.info(`Propuesta creada: ${proposal.id}`);
  }
}
