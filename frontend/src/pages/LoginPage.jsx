import { useState } from 'react';
import {
    Link,
    Navigate,
    useNavigate,
    useLocation
} from 'react-router-dom';

import { Zap, LogIn, LoaderCircle } from 'lucide-react';
import toast from 'react-hot-toast';

import useAuth from '../context/useAuth';
import PasswordInput from '../components/common/PasswordInput';
import { getApiError } from '../api/apiErrors';

function LoginPage() {
    const { login, isAuthenticated } = useAuth();

    const navigate = useNavigate();
    const location = useLocation();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const from = location.state?.from;

    const destination = from
        ? `${from.pathname}${from.search || ''}${from.hash || ''}`
        : '/brands';

    async function handleSubmit(event) {
        event.preventDefault();

        setError('');
        setLoading(true);

        try {
            await login(email.trim(), password);

            toast.success('Successfully logged in.');

            navigate(destination, { replace: true });
        } catch (err) {
            setError(
                getApiError(err, 'Invalid email or password.')
            );
        } finally {
            setLoading(false);
        }
    }

    if (isAuthenticated) {
        return <Navigate to={destination} replace />;
    }

    return (
        <section className="auth-page">
            <div className="auth-card">

                <div className="auth-heading">
                    <div className="auth-icon">
                        <Zap size={30} />
                    </div>

                    <h1>Welcome back</h1>
                    <p>Log in to your EnergyRate account.</p>
                </div>

                <form
                    className="auth-form"
                    onSubmit={handleSubmit}
                >
                    {error && (
                        <div className="form-error" role="alert">
                            {error}
                        </div>
                    )}

                    <div className="form-group">
                        <label htmlFor="email">
                            Email address
                        </label>

                        <input
                            id="email"
                            type="email"
                            placeholder="you@example.com"
                            autoComplete="email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">
                            Password
                        </label>

                        <PasswordInput
                            id="password"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            placeholder="Enter your password"
                            autoComplete="current-password"
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary auth-submit"
                        disabled={loading}
                    >
                        {loading ? (
                            <>
                                <LoaderCircle
                                    size={18}
                                    className="spinner"
                                />
                                Logging in...
                            </>
                        ) : (
                            <>
                                <LogIn size={18} />
                                Log in
                            </>
                        )}
                    </button>
                </form>

                <p className="auth-switch">
                    Don't have an account?{' '}
                    <Link to="/register">Sign up</Link>
                </p>

            </div>
        </section>
    );
}

export default LoginPage;