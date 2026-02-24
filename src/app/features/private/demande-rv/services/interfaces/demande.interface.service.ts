import { Observable } from "rxjs";
import { DemandeListReponse, DemandeRVFilterModel } from "../../../models/demande.model";

export interface DemandeServiceInterface{
    getDemandesRV(filtreDemande: DemandeRVFilterModel):Observable<DemandeListReponse>;
}