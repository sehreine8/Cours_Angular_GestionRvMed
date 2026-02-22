import { Injectable } from '@angular/core';
import { MOCK_DEMANDES } from '@mocks';
import { DemandeListReponse, DemandeListRVModel, DemandeRVFilterModel } from '../../models/demande.model';
import { environment } from '../../../../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class DemandeService {

  constructor() { }

  public getDemandesRV(filtreDemande: DemandeRVFilterModel): DemandeListReponse{
    setTimeout(() => {
      console.log('appel du back end -----');'appel du back end -----'
    }, 5000);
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
    return {
      data: demandesByPage,
      totalPages: totalPages,
      currentPage: page,
      totalItems: demandes.length,
      pages: [1],
      size: demandes.length
    };
  }
}
