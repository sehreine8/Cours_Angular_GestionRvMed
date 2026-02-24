import { PatientModel } from "../core/models/patient.model";

export const MOCK_PATIENTS: PatientModel[] = [
    {
        id: 1,
        numero: 'P001',
        nom: 'Doe',
        prenom: 'John',
        telephone: '+221 77 123 45 67',
        adresse: '123 Rue Principale, Dakar',
        antecedents: 'Diabète, Hypertension'
    },
    {
        id: 2,
        numero: 'P002',
        nom: 'Smith',
        prenom: 'Jane',
        telephone: '+221 77 987 65 43',
        adresse: '456 Avenue des Fleurs, Dakar',
        antecedents: 'Asthme, Allergies saisonnières'
    }, 
    {
        id: 3,
        numero: 'P003',
        nom: 'Johnson',
        prenom: 'Bob',
        telephone: '+221 77 555 55 55',
        adresse: '789 Boulevard de la Paix, Dakar',
        antecedents: 'Aucun antécédent médical connu'
    },
    {
        id: 4,
        numero: 'P004',
        nom: 'Brown',
        prenom: 'Alice',
        telephone: '+221 77 444 44 44',
        adresse: '321 Rue de la Liberté, Dakar',
        antecedents: 'Maladie cardiaque, Chirurgie récente'
    }
];

