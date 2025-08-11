import React, { useState } from 'react';
import { addProfile } from '../services/profileService';

const AddProfileForm: React.FC = () => {
    const [name, setName] = useState('');
    const [age, setAge] = useState('');
    const [gender, setGender] = useState('');
    const [bio, setBio] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (!name || !age || !gender || !bio) {
            setError('All fields are required.');
            return;
        }

        const profileData = { name, age, gender, bio };

        try {
            await addProfile(profileData);
            // Clear the form after successful submission
            setName('');
            setAge('');
            setGender('');
            setBio('');
        } catch (err) {
            setError('Failed to add profile. Please try again.');
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>Add Matrimonial Profile</h2>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <div>
                <label>Name:</label>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />
            </div>
            <div>
                <label>Age:</label>
                <input
                    type="number"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    required
                />
            </div>
            <div>
                <label>Gender:</label>
                <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    required
                >
                    <option value="">Select</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                </select>
            </div>
            <div>
                <label>Bio:</label>
                <textarea
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    required
                />
            </div>
            <button type="submit">Add Profile</button>
        </form>
    );
};

export default AddProfileForm;