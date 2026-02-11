

export type SpecialiteModel=
'Cardiologie' | 'Dermatologie' | 'Orthopédie' | 'Pédiatrie' | 'Psychiatrie';

export type StatutDemandeModel=
'En attente' | 'Acceptée' | 'Refusée';


export interface DemandeListRVModel{
    id: number;
    dateDemande:string;
    statut: StatutDemandeModel;
    heure: string;
    specialite: SpecialiteModel;
}

export interface DemandeRVFilterModel{
    specialite?: SpecialiteModel|'';
    statut?: StatutDemandeModel;
    page?: number;
    size?: number;
}

export interface DemandeListReponse{
    data: DemandeListRVModel[];
    totalPages: number;
    currentPage: number;
    totalItems: number;
    pages: number[];
    size: number;
}

