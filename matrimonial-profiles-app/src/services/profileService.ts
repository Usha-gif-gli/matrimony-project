import axios from 'axios';
import { Profile } from '../types';

const API_URL = 'http://localhost:5000/api/profiles';

export const getProfiles = async (): Promise<Profile[]> => {
    const response = await axios.get(API_URL);
    return response.data;
};

export const addProfile = async (profile: Profile): Promise<Profile> => {
    const response = await axios.post(API_URL, profile);
    return response.data;
};