export enum SpecialiteModel {
    CARDIOLOGIE = 'CARDIOLOGIE',
    DERMATOLOGIE = 'DERMATOLOGIE',
    PEDIATRIE = 'PEDIATRIE',
    ORTHOPEDIE = 'ORTHOPEDIE',
    GYNECOLOGIE = 'GYNECOLOGIE'
}

export enum StatutDemandeModel {
    EN_ATTENTE = 'EN_ATTENTE',
    ACCEPTEE = 'ACCEPTEE',
    REFUSEE = 'REFUSEE'
}

export interface DemandeListRVModel{
    id: number;
    dateDemande:string;
    statut: StatutDemandeModel;
    heure: string;
    specialite: SpecialiteModel;
}