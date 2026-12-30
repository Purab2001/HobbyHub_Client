import React, { useState } from 'react';
import { IMAGE_TYPES, uploadImage } from '../lib/upload';

// Upload a file or paste a link. Either way the value is an image address.
const ImageInput = ({ kind, value, onChange, onBusyChange, disabled, className, ...props }) => {
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');

    const handleFile = async (e) => {
        const input = e.target;
        const file = input.files[0];
        if (!file) return;
        setBusy(true);
        onBusyChange?.(true);
        setError('');
        try {
            onChange(await uploadImage(file, kind));
        } catch (err) {
            setError(err.message);
        } finally {
            input.value = '';
            setBusy(false);
            onBusyChange?.(false);
        }
    };

    return (
        <div className="space-y-2">
            <input
                {...props}
                type="url"
                className={className}
                value={value}
                disabled={disabled || busy}
                placeholder="Paste an image link, or upload a file below"
                onChange={(e) => onChange(e.target.value)}
            />
            <input
                type="file"
                accept={IMAGE_TYPES.join(',')}
                aria-label="Upload an image file"
                className="file-input file-input-sm w-full max-w-sm"
                disabled={disabled || busy}
                onChange={handleFile}
            />
            {busy && <p role="status" className="text-sm text-base-content/70">Uploading...</p>}
            {error && <p role="alert" className="text-sm text-error">{error}</p>}
            {value && <img src={value} alt="Selected" className="h-24 rounded-box border border-base-300 object-cover" />}
        </div>
    );
};

export default ImageInput;
