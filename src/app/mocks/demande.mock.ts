import { DemandeListRVModel } from "../features/private/models/demande.model";

export const MOCK_DEMANDES :DemandeListRVModel[] = [
    {
        id: 1,
        dateDemande: '2025-07-01',
        heure: '10:00',
        statut: 'En attente',
        specialite: 'Pédiatrie'
    },
    {  id: 2,
        dateDemande: '2025-07-02',
        heure: '14:00',
        statut: "Acceptée",
        specialite: 'Dermatologie'
    },
    {
        id: 3,
        dateDemande: '2025-07-03',
        heure: '09:00',
        statut: 'Refusée',
        specialite: 'Cardiologie'
    },
    {
        id: 4,
        dateDemande: '2025-07-04',
        heure: '11:00',
        statut: 'En attente',
        specialite: 'Pédiatrie'
    },
    {
        id: 5,
        dateDemande: '2025-07-05',
        heure: '15:00',
        statut: 'Acceptée',
        specialite: 'Dermatologie'
    }
];