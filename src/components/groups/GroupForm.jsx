import React, { useId, useState } from 'react';
import Button from '../../ui/Button';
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

const inputStyle =
    'w-full px-3 py-2 bg-base-100 border border-base-content/20 rounded-md focus:outline-none focus:ring-2 focus:ring-primary';

const Field = ({ label, name, error, className = '', children }) => {
    const id = useId();
    return (
        <div className={className}>
            <label htmlFor={id} className="block text-sm font-medium mb-1">{label}</label>
            {React.cloneElement(children, {
                id,
                name,
                className: inputStyle,
                'aria-invalid': Boolean(error),
                'aria-describedby': error ? `${id}-error` : undefined,
            })}
            {error && <p id={`${id}-error`} className="text-error text-sm mt-1">{error}</p>}
        </div>
    );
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
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

            {error && <p role="alert" className="md:col-span-2 text-error">{error.message}</p>}

            <div className="md:col-span-2 flex justify-end gap-3 mt-2">
                {onCancel && <Button variant="outline" onClick={onCancel} disabled={saving}>Cancel</Button>}
                <Button type="submit" disabled={saving || uploading}>{saving ? 'Saving...' : submitLabel}</Button>
            </div>
        </form>
    );
};

export default GroupForm;
