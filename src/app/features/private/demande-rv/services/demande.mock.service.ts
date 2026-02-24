import { Injectable } from '@angular/core';
import { MOCK_DEMANDES } from '@mocks';
import { DemandeListReponse, DemandeListRVModel, DemandeRVFilterModel } from '../../models/demande.model';
import { environment } from '../../../../../environments/environment.development';
import { DemandeService } from './demande.service';
import { delay, Observable, of } from 'rxjs';
import { DemandeServiceInterface } from './interfaces/demande.interface.service';

@Injectable({
  providedIn: 'root'
})
export class DemandeMockService implements DemandeServiceInterface {

  constructor() { }

  public getDemandesRV(filtreDemande: DemandeRVFilterModel): Observable<DemandeListReponse>{
    
    let demandes = [...MOCK_DEMANDES];

    if (filtreDemande.specialite) {
      demandes = demandes.filter(d => d.specialite === filtreDemande.specialite);
    }
    if (filtreDemande.statut) {
      demandes = demandes.filter(d => d.statut === filtreDemande.statut);
    }

    const page = filtreDemande.page || 1;
    const size = filtreDemande.size || environment.limit || 4;

    const startIndex = (page - 1) * size;
    const endIndex = startIndex + size;
    const totalPages = Math.ceil(demandes.length / size);
    const demandesByPage=demandes.slice(startIndex, endIndex);
    const pages: number[] = Array.from({ length: totalPages }, (_, i) => i + 1);
    return of({
      data: demandesByPage,
      totalPages: totalPages,
      currentPage: page,
      totalItems: demandes.length,
      pages: pages,
      size: demandes.length
    }).pipe(
      // Simuler un délai de 2 secondes pour imiter une requête réseau
      delay(5000)
    );
  }
}
