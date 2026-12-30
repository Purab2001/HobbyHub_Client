import React, { useState } from 'react';
import Button from '../../ui/Button';
import Field from '../../ui/Field';
import ImageInput from '../ImageInput';
import { CATEGORIES } from '../../constants/categories';

const EMPTY = {
    groupName: '',
    category: '',
    description: '',
    location: '',
    maxMembers: '',
    startDate: '',
    imageUrl: '',
};

// Used for both creating and editing. onSubmit may reject with an ApiError.
const GroupForm = ({ group, submitLabel, onSubmit, onCancel }) => {
    const [values, setValues] = useState(() =>
        Object.fromEntries(Object.entries(EMPTY).map(([key, empty]) => [key, group?.[key] ?? empty])),
    );
    const [error, setError] = useState(null);
    const [saving, setSaving] = useState(false);
    const [uploading, setUploading] = useState(false);

    const bind = (key) => ({
        value: values[key],
        onChange: (e) => setValues((current) => ({ ...current, [key]: e.target.value })),
    });
    const fieldError = (key) => error?.fields?.[key];

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError(null);
        try {
            await onSubmit(values);
        } catch (err) {
            setError(err);
        } finally {
            setSaving(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-5">
            <Field label="Group name" name="groupName" error={fieldError('groupName')}>
                <input type="text" maxLength={80} required {...bind('groupName')} />
            </Field>
            <Field label="Category" name="category" error={fieldError('category')}>
                <select required {...bind('category')}>
                    <option value="" disabled>Select a category</option>
                    {CATEGORIES.map((category) => (
                        <option key={category} value={category}>{category}</option>
                    ))}
                </select>
            </Field>
            <Field label="Description" name="description" className="md:col-span-2" error={fieldError('description')}>
                <textarea rows="4" maxLength={2000} required placeholder="Describe your group and its activities" {...bind('description')} />
            </Field>
            <Field label="Meeting location" name="location" className="md:col-span-2" error={fieldError('location')}>
                <input type="text" maxLength={120} required placeholder="e.g. Community Center, Park" {...bind('location')} />
            </Field>
            <Field label="Max members" name="maxMembers" error={fieldError('maxMembers')}>
                <input type="number" min="1" max="10000" step="1" required placeholder="e.g. 20" {...bind('maxMembers')} />
            </Field>
            <Field label="Start date" name="startDate" error={fieldError('startDate')}>
                <input type="date" required {...bind('startDate')} />
            </Field>
            <Field label="Image (optional)" name="imageUrl" className="md:col-span-2" error={fieldError('imageUrl')}>
                <ImageInput
                    kind="group"
                    value={values.imageUrl}
                    onChange={(imageUrl) => setValues((current) => ({ ...current, imageUrl }))}
                    onBusyChange={setUploading}
                />
            </Field>

            {error && <p role="alert" className="md:col-span-2 alert alert-error alert-soft">{error.message}</p>}

            <div className="md:col-span-2 flex justify-end gap-3 mt-2">
                {onCancel && <Button variant="outline" onClick={onCancel} disabled={saving}>Cancel</Button>}
                <Button type="submit" disabled={saving || uploading}>{saving ? 'Saving...' : submitLabel}</Button>
            </div>
        </form>
    );
};

export default GroupForm;
