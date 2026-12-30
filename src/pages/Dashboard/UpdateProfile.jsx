import React, { useState } from 'react';
import { Link } from 'react-router';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import Button from '../../ui/Button';
import ErrorMessage from '../../ui/ErrorMessage';
import Field from '../../ui/Field';
import LoadingSpinner from '../../ui/LoadingSpinner';
import PageHeading from '../../ui/PageHeading';
import ImageInput from '../../components/ImageInput';
import { CATEGORIES } from '../../constants/categories';
import { useAuth } from '../../hooks/useAuth';
import { useOwnProfile } from '../../hooks/useProfile';
import { api } from '../../lib/api';
import { useTitle } from '../../hooks/useTitle';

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
            <Field label="Name" name="name">
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} maxLength={60} required />
            </Field>
            <Field label="Profile picture" name="photo">
                <ImageInput kind="avatar" value={photo} onChange={setPhoto} onBusyChange={setUploading} />
            </Field>
            <Field label="City" name="city">
                <input type="text" value={city} onChange={(e) => setCity(e.target.value)} maxLength={80} />
            </Field>
            <Field label="Bio" name="bio">
                <textarea rows={4} value={bio} onChange={(e) => setBio(e.target.value)} maxLength={500} />
            </Field>
            <fieldset>
                <legend className="text-sm font-semibold mb-2">Interests (up to 6)</legend>
                <div className="flex flex-wrap gap-2">
                    {CATEGORIES.map((interest) => (
                        <input
                            key={interest}
                            type="checkbox"
                            aria-label={interest}
                            className="btn btn-sm"
                            checked={interests.includes(interest)}
                            disabled={!interests.includes(interest) && interests.length >= 6}
                            onChange={() => toggle(interest)}
                        />
                    ))}
                </div>
            </fieldset>
            {error && <p role="alert" className="alert alert-error alert-soft">{error}</p>}
            <div className="flex flex-wrap items-center gap-3 border-t border-base-300 pt-6">
                <Button type="submit" disabled={saving || uploading}>{saving ? 'Saving...' : 'Save changes'}</Button>
                <Link to={`/u/${user.uid}`} className="btn btn-ghost">View public profile</Link>
            </div>
        </form>
    );
};

const UpdateProfile = () => {
    useTitle('Edit profile');
    const { data, isPending, error, refetch } = useOwnProfile();

    if (isPending) return <LoadingSpinner />;
    if (error) return <ErrorMessage error={error} onRetry={refetch} />;

    return (
        <>
            <PageHeading title="Edit profile" note="Other members see this on your profile. Your email stays private." />
            <ProfileForm profile={data} />
        </>
    );
};

export default UpdateProfile;
