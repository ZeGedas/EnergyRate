import { Link } from 'react-router-dom';
import { Zap } from 'lucide-react';
import useAuth from '../../context/useAuth';

function Footer() {
    const { isAuthenticated } = useAuth();

    return (
        <footer className="footer">
            <div className="container footer-container">

                <div className="footer-brand">
                    <Link to="/" className="footer-logo">
                        <Zap size={22} />
                        <span>EnergyRate</span>
                    </Link>

                    <p>Discover. Taste. Rate.</p>
                </div>

                <div className="footer-links">
                    <Link to="/">Home</Link>
                    <Link to="/brands">Brands</Link>

                    {!isAuthenticated && (
                        <>
                            <Link to="/login">Log in</Link>
                            <Link to="/register">Sign up</Link>
                        </>
                    )}
                </div>

            </div>

            <div className="container footer-bottom">
                <p>
                    &copy; {new Date().getFullYear()} EnergyRate.
                    All rights reserved.
                </p>
            </div>
        </footer>
    );
}

export default Footer;