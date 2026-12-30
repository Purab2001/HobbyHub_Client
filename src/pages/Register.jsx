import React, { useState } from 'react';
import AuthPage from '../components/auth/AuthPage';
import PasswordField from '../components/auth/PasswordField';
import Field from '../ui/Field';
import { useAuth } from '../hooks/useAuth';
import image from '../assets/slider2.webp';
import { useTitle } from '../hooks/useTitle';

const RULES = 'At least 6 characters, with an uppercase and a lowercase letter.';
const isStrong = (password) => password.length >= 6 && /[A-Z]/.test(password) && /[a-z]/.test(password);

const Register = () => {
    useTitle('Create an account');
    const { createUser, updateUserProfile } = useAuth();
    const [values, setValues] = useState({ name: '', email: '', photo: '' });
    const [password, setPassword] = useState('');

    const bind = (key) => ({
        value: values[key],
        onChange: (e) => setValues((current) => ({ ...current, [key]: e.target.value })),
    });

    const handleSubmit = async () => {
        if (!isStrong(password)) throw Object.assign(new Error(RULES), { code: 'auth/weak-password' });
        await createUser(values.email, password);
        try {
            await updateUserProfile(values.name.trim(), values.photo);
        } catch (error) {
            // The account exists by now. The name can be set later in the dashboard.
            console.error('Error updating profile:', error);
        }
    };

    return (
        <AuthPage
            title="Create your account"
            note="Join local groups and see who is going to events."
            image={image}
            submitLabel="Create account"
            welcome="Welcome to HobbyHub"
            onSubmit={handleSubmit}
            other={{ text: 'Already have an account?', to: '/login', label: 'Log in' }}
        >
            <Field label="Name" name="name">
                <input type="text" autoComplete="name" maxLength={60} required {...bind('name')} />
            </Field>
            <Field label="Email address" name="email">
                <input type="email" autoComplete="email" required {...bind('email')} />
            </Field>
            <PasswordField value={password} onChange={setPassword} autoComplete="new-password" hint={RULES} />
            <Field label="Photo link (optional)" name="photo">
                <input type="url" placeholder="https://" {...bind('photo')} />
            </Field>
        </AuthPage>
    );
};

export default Register;
