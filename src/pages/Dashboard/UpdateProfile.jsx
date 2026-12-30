import React, { useState } from 'react';
import { Link } from 'react-router';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import Button from '../../ui/Button';
import ErrorMessage from '../../ui/ErrorMessage';
import LoadingSpinner from '../../ui/LoadingSpinner';
import ImageInput from '../../components/ImageInput';
import { CATEGORIES } from '../../constants/categories';
import { useAuth } from '../../hooks/useAuth';
import { useOwnProfile } from '../../hooks/useProfile';
import { api } from '../../lib/api';

const inputStyle = 'w-full px-3 py-2 bg-base-100 border border-base-content/20 rounded-md';

const ProfileForm = ({ profile }) => {
    const { user, updateUserProfile } = useAuth();
    const queryClient = useQueryClient();
    const [name, setName] = useState(user.displayName || '');
    const [photo, setPhoto] = useState(user.photoURL || '');
    const [bio, setBio] = useState(profile.bio);
    const [city, setCity] = useState(profile.city);
    const [interests, setInterests] = useState(profile.interests);
    const [saving, setSaving] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState('');

    const toggle = (interest) =>
        setInterests((list) => (list.includes(interest) ? list.filter((i) => i !== interest) : [...list, interest]));

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError('');
        try {
            await updateUserProfile(name.trim(), photo);
            await api('/me/profile', { method: 'PUT', body: { bio, city, interests } });
            await queryClient.invalidateQueries();
            toast.success('Profile saved');
        } catch (err) {
            console.error('Error updating profile:', err);
            setError(err.name === 'ApiError' ? err.message : "Your profile couldn't be saved. Please try again.");
        } finally {
            setSaving(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
            <label className="block">
                <span className="block mb-1 text-sm font-medium">Name</span>
                <input className={inputStyle} value={name} onChange={(e) => setName(e.target.value)} maxLength={60} required />
            </label>
            <div>
                <label htmlFor="photo" className="block mb-1 text-sm font-medium">Profile picture</label>
                <ImageInput id="photo" kind="avatar" className={inputStyle} value={photo} onChange={setPhoto} onBusyChange={setUploading} />
            </div>
            <label className="block">
                <span className="block mb-1 text-sm font-medium">City</span>
                <input className={inputStyle} value={city} onChange={(e) => setCity(e.target.value)} maxLength={80} />
            </label>
            <label className="block">
                <span className="block mb-1 text-sm font-medium">Bio</span>
                <textarea className={inputStyle} rows={4} value={bio} onChange={(e) => setBio(e.target.value)} maxLength={500} />
            </label>
            <fieldset>
                <legend className="mb-2 text-sm font-medium">Interests (up to 6)</legend>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {CATEGORIES.map((interest) => (
                        <label key={interest} className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                className="checkbox checkbox-sm"
                                checked={interests.includes(interest)}
                                disabled={!interests.includes(interest) && interests.length >= 6}
                                onChange={() => toggle(interest)}
                            />
                            {interest}
                        </label>
                    ))}
                </div>
            </fieldset>
            {error && <p role="alert" className="text-error">{error}</p>}
            <div className="flex justify-between items-center">
                <Link to={`/u/${user.uid}`} className="link">View public profile</Link>
                <Button type="submit" disabled={saving || uploading}>{saving ? 'Saving...' : 'Save'}</Button>
            </div>
        </form>
    );
};

const UpdateProfile = () => {
    const { data, isPending, error, refetch } = useOwnProfile();

    if (isPending) return <LoadingSpinner />;
    if (error) return <ErrorMessage error={error} onRetry={refetch} />;

    return (
        <div className="px-6 md:px-12 py-16">
            <h1 className="text-3xl font-bold mb-8">Update Profile</h1>
            <ProfileForm profile={data} />
        </div>
    );
};

export default UpdateProfile;
