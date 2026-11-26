import { useState } from 'react';
import {
    Link,
    NavLink,
    useNavigate
} from 'react-router-dom';

import {
    Zap,
    Menu,
    X,
    UserCircle,
    LogOut
} from 'lucide-react';

import toast from 'react-hot-toast';

import useAuth from '../../context/useAuth';

function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [loggingOut, setLoggingOut] = useState(false);

    const { user, isAuthenticated, logout } = useAuth();

    const navigate = useNavigate();

    function closeMenu() {
        setMenuOpen(false);
    }

    async function handleLogout() {
        setLoggingOut(true);

        try {
            await logout();

            toast.success('Successfully logged out.');
        } catch {
            toast.error(
                'Local session cleared, but server logout failed.'
            );
        } finally {
            setLoggingOut(false);
            closeMenu();

            navigate('/', { replace: true });
        }
    }

    return (
        <header className="header">
            <div className="container header-container">

                <Link
                    to="/"
                    className="header-logo"
                    onClick={closeMenu}
                >
                    <Zap size={28} />
                    <span>EnergyRate</span>
                </Link>

                <nav className={`header-nav ${menuOpen ? 'open' : ''}`}>

                    <div className="nav-links">
                        <NavLink to="/" end onClick={closeMenu}>
                            Home
                        </NavLink>

                        <NavLink to="/brands" onClick={closeMenu}>
                            Brands
                        </NavLink>
                    </div>

                    <div className="nav-auth">

                        {isAuthenticated ? (
                            <>
                                <div className="nav-user">
                                    <UserCircle size={24} />

                                    <div className="nav-user-info">
                                        <span className="nav-user-email">
                                            {user.email}
                                        </span>

                                        <span
                                            className={`user-role role-${user.role.toLowerCase()}`}
                                        >
                                            {user.role}
                                        </span>
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    className="btn btn-outline"
                                    onClick={handleLogout}
                                    disabled={loggingOut}
                                >
                                    <LogOut size={16} />

                                    {loggingOut
                                        ? 'Logging out...'
                                        : 'Log out'}
                                </button>
                            </>
                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    className="btn btn-outline"
                                    onClick={closeMenu}
                                >
                                    Log in
                                </Link>

                                <Link
                                    to="/register"
                                    className="btn btn-primary"
                                    onClick={closeMenu}
                                >
                                    Sign up
                                </Link>
                            </>
                        )}

                    </div>

                </nav>

                <button
                    className="menu-toggle"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={menuOpen}
                    type="button"
                >
                    {menuOpen ? <X size={26} /> : <Menu size={26} />}
                </button>

            </div>
        </header>
    );
}

export default Header;