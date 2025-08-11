import React from 'react';

interface ProfileCardProps {
    name: string;
    age: number;
    location: string;
    bio: string;
    onEdit: () => void;
}

const ProfileCard: React.FC<ProfileCardProps> = ({ name, age, location, bio, onEdit }) => {
    return (
        <div className="profile-card">
            <h2>{name}</h2>
            <p>Age: {age}</p>
            <p>Location: {location}</p>
            <p>Bio: {bio}</p>
            <button onClick={onEdit}>Edit Profile</button>
        </div>
    );
};

export default ProfileCard;