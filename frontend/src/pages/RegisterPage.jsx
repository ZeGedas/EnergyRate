import { useState } from 'react';
import {
    Link,
    Navigate,
    useNavigate
} from 'react-router-dom';

import { Zap, UserPlus, LoaderCircle } from 'lucide-react';
import toast from 'react-hot-toast';

import useAuth from '../context/useAuth';
import PasswordInput from '../components/common/PasswordInput';
import { getApiError } from '../api/apiErrors';

function RegisterPage() {
    const { register, isAuthenticated } = useAuth();

    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    async function handleSubmit(event) {
        event.preventDefault();

        setError('');

        if (password !== confirmPassword) {
            setError('Passwords do not match.');
            return;
        }

        setLoading(true);

        try {
            await register(email.trim(), password);

            toast.success('Your account has been created.');

            navigate('/brands', { replace: true });
        } catch (err) {
            setError(
                getApiError(err, 'Unable to create an account.')
            );
        } finally {
            setLoading(false);
        }
    }

    if (isAuthenticated) {
        return <Navigate to="/brands" replace />;
    }

    return (
        <section className="auth-page">
            <div className="auth-card">

                <div className="auth-heading">
                    <div className="auth-icon">
                        <Zap size={30} />
                    </div>

                    <h1>Create an account</h1>
                    <p>Join the EnergyRate community.</p>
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
                            placeholder="Create a password"
                            autoComplete="new-password"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="confirmPassword">
                            Confirm password
                        </label>

                        <PasswordInput
                            id="confirmPassword"
                            value={confirmPassword}
                            onChange={e =>
                                setConfirmPassword(e.target.value)
                            }
                            placeholder="Repeat your password"
                            autoComplete="new-password"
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
                                Creating account...
                            </>
                        ) : (
                            <>
                                <UserPlus size={18} />
                                Create account
                            </>
                        )}
                    </button>
                </form>

                <p className="auth-switch">
                    Already have an account?{' '}
                    <Link to="/login">Log in</Link>
                </p>

            </div>
        </section>
    );
}

export default RegisterPage;