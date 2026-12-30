import React, { useState } from 'react';
import AuthPage from '../components/auth/AuthPage';
import PasswordField from '../components/auth/PasswordField';
import Field from '../ui/Field';
import { useAuth } from '../hooks/useAuth';
import image from '../assets/slider1.webp';
import { useTitle } from '../hooks/useTitle';

const Login = () => {
    useTitle('Log in');
    const { signIn } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    return (
        <AuthPage
            title="Welcome back"
            note="Sign in to join groups and reply to events."
            image={image}
            submitLabel="Log in"
            welcome="You're signed in"
            onSubmit={() => signIn(email, password)}
            other={{ text: 'New to HobbyHub?', to: '/register', label: 'Create an account' }}
        >
            <Field label="Email address" name="email">
                <input type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
            </Field>
            <PasswordField value={password} onChange={setPassword} autoComplete="current-password" />
        </AuthPage>
    );
};

export default Login;
