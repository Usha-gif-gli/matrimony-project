export interface Profile {
    id: number;
    name: string;
    age: number;
    gender: 'male' | 'female';
    religion: string;
    caste: string;
    location: string;
    bio: string;
    interests: string[];
}