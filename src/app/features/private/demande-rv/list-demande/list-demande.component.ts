import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { DemandeListRVModel, StatutDemandeModel,SpecialiteModel } from '../../models/demande.model';


@Component({
  selector: 'app-list-demande',
  standalone: true,
  imports: [RouterLink, RouterOutlet],
  templateUrl: './list-demande.component.html',
  styleUrl: './list-demande.component.css'
})
export class ListDemandeComponent {
    title: string ='Mes demandes de rendez-vous';
    demandes:DemandeListRVModel[] = [
        {
            id: 1, dateDemande: '2025-07-01', heure:'10:00', statut: StatutDemandeModel.EN_ATTENTE, specialite: SpecialiteModel.CARDIOLOGIE},
        {
            id: 2, dateDemande: '2025-07-02', heure:'14:00', statut: StatutDemandeModel.ACCEPTEE, specialite: SpecialiteModel.DERMATOLOGIE},
        {
            id: 3, dateDemande: '2025-07-03', heure:'09:00', statut: StatutDemandeModel.REFUSEE, specialite: SpecialiteModel.ORTHOPEDIE},
    ];
    StatutDemandeModel = StatutDemandeModel;
    SpecialiteModel = SpecialiteModel;
}
