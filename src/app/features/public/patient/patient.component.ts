import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { PatientRequest } from '../../../core/models/patient.model';
import { CommonModule} from '@angular/common';
import { PatientService } from '../../../core/services/patient.service';

@Component({
  selector: 'app-patient',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './patient.component.html',
  styleUrl: './patient.component.css'
})
export class PatientComponent {
  patientForm:FormGroup;
  messageSucces:string='';

   constructor(private fb: FormBuilder, private patientService: PatientService) {
    this.patientForm=this.fb.group({
      numero:new FormControl('',[Validators.required,Validators.minLength(5)]),
      nom:['',Validators.required],
      prenom:['',Validators.required],
      telephone:['',Validators.required],
      adresse:['',Validators.required],
      antecedents:['']
    });
  } 

  get f(){
    return this.patientForm.controls;
  }

  onSubmit():void{
    if (this.patientForm.valid){
      
      const patientData:PatientRequest=this.patientForm.value;
      this.patientService.createPatient(patientData);
      this.messageSucces='Patient créé avec succès !';
    }
  }

  isFieldInvalid(fieldName: string): boolean {
    const fieldCtrl = this.f[fieldName];
    return !!(fieldCtrl && fieldCtrl.invalid && (fieldCtrl.dirty || fieldCtrl.touched));
  }

  onReset(): void {
    this.messageSucces='';
    this.patientForm.reset();
  }
}
