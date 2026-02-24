import { ChangeDetectionStrategy, Component, OnDestroy, OnInit } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { DemandeRVFilterModel, DemandeListReponse } from '../../models/demande.model';
import { MOCK_DEMANDES } from '../../../../mocks/demande.mock';
import { DemandeService } from '../services/demande.service';
import { FormsModule } from '@angular/forms';
import { DemandeMockService } from '../services/demande.mock.service';


@Component({
  selector: 'app-list-demande',
  standalone: true,
  imports: [RouterLink, RouterOutlet, FormsModule],
  templateUrl: './list-demande.component.html',
  styleUrl: './list-demande.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ListDemandeComponent implements OnInit, OnDestroy {
    title: string ='Mes demandes de rendez-vous';
    demandesResponse?:DemandeListReponse;
    filter:DemandeRVFilterModel={
      specialite:'',
      statut:'En attente'
    };

    constructor(private demandeService: DemandeMockService){
      
    }
  ngOnDestroy(): void {
    alert('ListDemandeComponent détruit');
  }

    private loadDemandes(): void {
      this.demandesResponse = this.demandeService.getDemandesRV(this.filter);
    }

    ngOnInit(): void {
      this.loadDemandes();
    }

    onFilterStatusAndSpecialiteChange(): void {
      this.loadDemandes();
    }
    
    onPageChange(page: number): void {
      this.filter.page = page;
      this.loadDemandes();
    }

    get desactivePredecent(): boolean {
      return this.demandesResponse != undefined && this.demandesResponse.currentPage > 1;
    }

    get desactiveSuivant(): boolean {
      return this.demandesResponse != undefined && this.demandesResponse.currentPage < this.demandesResponse.totalPages;
    }

}
