import { Injectable } from '@angular/core';
import { Patient } from '../models/patient.model';

@Injectable({
  providedIn: 'root'
})
export class PatientService {
  private patients: Patient[] = [
    {
      id: '1',
      ins: '123456789012345',
      nom: 'Dupont',
      prenom: 'Jean',
      dateNaissance: new Date(1990, 5, 15),
      sexe: 'M',
      adresse: {
        ligne1: '123 rue test',
        codePostal: '75000',
        ville: 'Paris',
        pays: 'France'
      },
      telephone: '0600000000',
      medecinTraitantId: 'doc1',
      statut: 'actif',
      allergies: [],
      antecedents: [],
      traitementEnCours: [],
      dateCreation: new Date(),
      dateDerniereModification: new Date()
    },
    {
      id: '2',
      ins: '987654321098765',
      nom: 'Martin',
      prenom: 'Sophie',
      dateNaissance: new Date(1985, 2, 20),
      sexe: 'F',
      adresse: {
        ligne1: '45 avenue centrale',
        codePostal: '69000',
        ville: 'Lyon',
        pays: 'France'
      },
      telephone: '0611111111',
      medecinTraitantId: 'doc2',
      statut: 'actif',
      allergies: [],
      antecedents: ['Asthme'],
      traitementEnCours: ['Ventoline'],
      dateCreation: new Date(),
      dateDerniereModification: new Date()
    },
    {
      id: '3',
      ins: '456789123456789',
      nom: 'Benali',
      prenom: 'Karim',
      dateNaissance: new Date(1978, 10, 8),
      sexe: 'M',
      adresse: {
        ligne1: '8 rue des fleurs',
        codePostal: '31000',
        ville: 'Toulouse',
        pays: 'France'
      },
      telephone: '0622222222',
      medecinTraitantId: 'doc3',
      statut: 'inactif',
      allergies: [],
      antecedents: ['Diabète'],
      traitementEnCours: ['Metformine'],
      dateCreation: new Date(),
      dateDerniereModification: new Date()
    }
  ];

  getPatients(): Patient[] {
    return this.patients;
  }

  getPatientById(id: string): Patient | undefined {
    return this.patients.find((p) => p.id === id);
  }

  addPatient(patient: Patient): void {
    this.patients.push(patient);
  }
}