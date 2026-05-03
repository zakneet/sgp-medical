import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Patient } from '../../models/patient.model';
import { PatientCardComponent } from '../patient-card/patient-card';

@Component({
  selector: 'app-patient-list',
  standalone: true,
  imports: [PatientCardComponent],
  templateUrl: './patient-list.html',
  styleUrl: './patient-list.scss'
})
export class PatientListComponent {
  @Input() patients: Patient[] = [];

  @Output() patientSelected = new EventEmitter<Patient>();
  @Output() urgenceSignalee = new EventEmitter<Patient>();

  onPatientSelected(patient: Patient): void {
    this.patientSelected.emit(patient);
  }

  onUrgence(patient: Patient): void {
    this.urgenceSignalee.emit(patient);
  }
}