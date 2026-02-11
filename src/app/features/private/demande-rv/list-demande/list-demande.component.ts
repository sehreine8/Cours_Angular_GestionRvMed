import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { DemandeListRVModel, StatutDemandeModel,SpecialiteModel, DemandeRVFilterModel, DemandeListReponse } from '../../models/demande.model';
import { MOCK_DEMANDES } from '../../../../mocks/demande.mock';
import { DemandeService } from '../services/demande.service';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-list-demande',
  standalone: true,
  imports: [RouterLink, RouterOutlet, FormsModule],
  templateUrl: './list-demande.component.html',
  styleUrl: './list-demande.component.css'
})
export class ListDemandeComponent implements OnInit {
    title: string ='Mes demandes de rendez-vous';
    demandesResponse?:DemandeListReponse;
    filter:DemandeRVFilterModel={
      specialite:'',
      statut:'En attente'
    };

    constructor(private demandeService: DemandeService){
      
    }

    private loadDemandes(): void {
      this.demandesResponse = this.demandeService.getDemandesRV(this.filter);
    }

    ngOnInit(): void {
      this.loadDemandes();
    }

    onFilterStatusChange(): void {
      this.loadDemandes();
    }

    onFilterSpecialiteChange(): void {
      this.loadDemandes();
    }
    
}
