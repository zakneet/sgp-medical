import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Patient } from '../../models/patient.model';

@Component({
  selector: 'app-patient-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './patient-form.html',
  styleUrl: './patient-form.scss'
})
export class PatientFormComponent {
  @Output() patientAdded = new EventEmitter<Patient>();

  patientForm;

  constructor(private fb: FormBuilder) {
    this.patientForm = this.fb.group({
      nom: ['', Validators.required],
      prenom: ['', Validators.required],
      telephone: ['', Validators.required],
      ville: ['', Validators.required],
      statut: ['actif', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.patientForm.invalid) {
      this.patientForm.markAllAsTouched();
      return;
    }

    const formValue = this.patientForm.value;

    const newPatient: Patient = {
      id: Date.now().toString(),
      ins: 'TEMP' + Date.now().toString(),
      nom: formValue.nom ?? '',
      prenom: formValue.prenom ?? '',
      dateNaissance: new Date(1990, 0, 1),
      sexe: 'U',
      adresse: {
        ligne1: '',
        codePostal: '',
        ville: formValue.ville ?? '',
        pays: 'France'
      },
      telephone: formValue.telephone ?? '',
      medecinTraitantId: 'doc-temp',
      statut: (formValue.statut as 'actif' | 'inactif' | 'decede' | 'transfere') ?? 'actif',
      allergies: [],
      antecedents: [],
      traitementEnCours: [],
      dateCreation: new Date(),
      dateDerniereModification: new Date()
    };

    this.patientAdded.emit(newPatient);
    this.patientForm.reset({
      nom: '',
      prenom: '',
      telephone: '',
      ville: '',
      statut: 'actif'
    });
  }
}