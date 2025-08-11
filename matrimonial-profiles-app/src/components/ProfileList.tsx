import React, { useEffect, useState } from 'react';
import { getProfiles } from '../services/profileService';
import ProfileCard from './ProfileCard';

const ProfileList: React.FC = () => {
    const [profiles, setProfiles] = useState([]);

    useEffect(() => {
        const fetchProfiles = async () => {
            const fetchedProfiles = await getProfiles();
            setProfiles(fetchedProfiles);
        };

        fetchProfiles();
    }, []);

    return (
        <div>
            <h2>Matrimonial Profiles</h2>
            <div>
                {profiles.map(profile => (
                    <ProfileCard key={profile.id} profile={profile} />
                ))}
            </div>
        </div>
    );
};

export default ProfileList;