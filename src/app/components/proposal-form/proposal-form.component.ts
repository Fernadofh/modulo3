import { Component, EventEmitter, Output } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { NewProposal } from '../../models/proposal';

export function minimumLengthValidator(minimum: number) {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = typeof control.value === 'string' ? control.value.trim() : '';
    if (!value || value.length >= minimum) {
      return null;
    }

    return { minimumLength: { requiredLength: minimum, actualLength: value.length } };
  };
}

@Component({
  selector: 'app-proposal-form',
  standalone: false,
  templateUrl: './proposal-form.component.html',
  styleUrl: './proposal-form.component.css'
})
export class ProposalFormComponent {
  @Output() readonly proposalCreated = new EventEmitter<NewProposal>();

  readonly proposalForm: FormGroup;

  constructor(private readonly formBuilder: FormBuilder) {
    this.proposalForm = this.formBuilder.group({
      title: ['', [Validators.required, minimumLengthValidator(12)]],
      category: ['', Validators.required],
      description: ['', [Validators.required, Validators.maxLength(180)]]
    });
  }

  hasError(controlName: string, errorName: string): boolean {
    const control = this.proposalForm.get(controlName);
    return Boolean(control?.hasError(errorName) && (control.dirty || control.touched));
  }

  submitProposal(): void {
    if (this.proposalForm.invalid) {
      this.proposalForm.markAllAsTouched();
      return;
    }

    const { title, category, description } = this.proposalForm.getRawValue();
    this.proposalCreated.emit({
      title: title!.trim(),
      category: category!.trim(),
      description: description!.trim()
    });
    this.proposalForm.reset();
  }
}
