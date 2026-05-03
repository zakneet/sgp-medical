import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Patient } from '../../models/patient.model';

@Component({
  selector: 'app-patient-card',
  standalone: true,
  templateUrl: './patient-card.html',
  styleUrl: './patient-card.scss'
})
export class PatientCardComponent {
  @Input() patient!: Patient;
  @Input() showSensitiveData = false;

  @Output() patientSelected = new EventEmitter<Patient>();
  @Output() urgenceSignalee = new EventEmitter<Patient>();

  get age(): number {
    const today = new Date();
    const birthDate = new Date(this.patient.dateNaissance);
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();

    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }

    return age;
  }

  get maskedINS(): string {
    if (!this.patient.ins) {
      return '';
    }

    return this.showSensitiveData
      ? this.patient.ins
      : this.patient.ins.substring(0, 5) + '******';
  }

  onSelect(): void {
    this.patientSelected.emit(this.patient);
  }

  signalUrgence(): void {
    this.urgenceSignalee.emit(this.patient);
  }
}