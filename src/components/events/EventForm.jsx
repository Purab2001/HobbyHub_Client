import React, { useState } from 'react';
import Button from '../../ui/Button';
import Field from '../../ui/Field';

const myZone = () => Intl.DateTimeFormat().resolvedOptions().timeZone;
const zones = (current) => [...new Set([current, ...(Intl.supportedValuesOf?.('timeZone') || [])])];

// Used for both creating and editing. onSubmit may reject with an ApiError.
const EventForm = ({ event, submitLabel, onSubmit, onCancel }) => {
    const [values, setValues] = useState(() => ({
        title: event?.title ?? '',
        description: event?.description ?? '',
        venue: event?.venue ?? '',
        startsAt: event?.localStart ?? '',
        endsAt: event?.localEnd ?? '',
        timezone: event?.timezone ?? myZone(),
        capacity: event?.capacity ?? 20,
    }));
    const [error, setError] = useState(null);
    const [saving, setSaving] = useState(false);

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
            setSaving(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-5">
            <Field label="Event title" name="title" className="md:col-span-2" error={fieldError('title')}>
                <input type="text" maxLength={100} required {...bind('title')} />
            </Field>
            <Field label="Venue or address" name="venue" className="md:col-span-2" error={fieldError('venue')}>
                <input type="text" maxLength={200} required placeholder="A full address shows on the map" {...bind('venue')} />
            </Field>
            <Field label="Starts" name="startsAt" error={fieldError('startsAt')}>
                <input type="datetime-local" required {...bind('startsAt')} />
            </Field>
            <Field label="Ends" name="endsAt" error={fieldError('endsAt')}>
                <input type="datetime-local" required {...bind('endsAt')} />
            </Field>
            <Field label="Timezone" name="timezone" error={fieldError('timezone')}>
                <select required {...bind('timezone')}>
                    {zones(values.timezone).map((zone) => <option key={zone} value={zone}>{zone.replace(/_/g, ' ')}</option>)}
                </select>
            </Field>
            <Field label="Places" name="capacity" error={fieldError('capacity')}>
                <input type="number" min="1" max="10000" step="1" required {...bind('capacity')} />
            </Field>
            <Field label="Details" name="description" className="md:col-span-2" error={fieldError('description')}>
                <textarea rows="4" maxLength={3000} {...bind('description')} />
            </Field>

            {error && <p role="alert" className="md:col-span-2 alert alert-error alert-soft">{error.message}</p>}

            <div className="md:col-span-2 flex justify-end gap-3">
                <Button variant="outline" onClick={onCancel} disabled={saving}>Cancel</Button>
                <Button type="submit" disabled={saving}>{saving ? 'Saving...' : submitLabel}</Button>
            </div>
        </form>
    );
};

export default EventForm;
