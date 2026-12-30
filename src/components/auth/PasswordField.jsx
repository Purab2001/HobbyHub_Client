import React, { useId, useState } from 'react';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

const PasswordField = ({ value, onChange, autoComplete, hint }) => {
    const id = useId();
    const [visible, setVisible] = useState(false);
    const Icon = visible ? FaEyeSlash : FaEye;

    return (
        <div>
            <label htmlFor={id} className="block text-sm font-semibold mb-1.5">Password</label>
            <div className="join w-full">
                <input
                    id={id}
                    type={visible ? 'text' : 'password'}
                    className="input join-item w-full"
                    autoComplete={autoComplete}
                    aria-describedby={hint ? `${id}-hint` : undefined}
                    required
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                />
                <button
                    type="button"
                    className="btn btn-square join-item"
                    aria-label={visible ? 'Hide password' : 'Show password'}
                    onClick={() => setVisible(!visible)}
                >
                    <Icon aria-hidden="true" />
                </button>
            </div>
            {hint && <p id={`${id}-hint`} className="text-sm text-base-content/70 mt-1">{hint}</p>}
        </div>
    );
};

export default PasswordField;
