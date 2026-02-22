import { User } from '../core/models/user.model';
export const MOCK_USERS : User[] = [
    {
        id: 1,
        email: 'john.doe@example.com',
        password: 'password123',
        role: 'Admin',
        fullName: 'John Doe',
    },  
    {
        id: 2,
        email: 'jane.smith@example.com',
        password: 'password456',
        role: 'Patient',
        fullName: 'Jane Smith',
    },
    {
        id: 3,
        email: 'bob.johnson@example.com',
        password: 'password789',
        role: 'Medecin',
        fullName: 'Bob Johnson',
    },
    {
        id: 4,
        email: 'alice.brown@example.com',
        password: 'password012',
        role: 'Admin',
        fullName: 'Alice Brown',
    }];