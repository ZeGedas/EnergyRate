import { Link } from 'react-router-dom';
import { ArrowRight, Layers, Zap, Star } from 'lucide-react';
import useAuth from '../context/useAuth';

function HomePage() {
    const { isAuthenticated } = useAuth();

    return (
        <div className="home-page">

            {/* Hero section */}
            <section className="hero">
                <div className="container hero-container">

                    <div className="hero-content">

                        <span className="hero-label">
                            The energy drink community
                        </span>

                        <h1>
                            Discover your next{' '}
                            <span>favorite energy drink.</span>
                        </h1>

                        <p>
                            Explore brands, discover new flavors and
                            share your experience with the community.
                        </p>

                        <div className="hero-actions">
                            <Link
                                to="/brands"
                                className="btn btn-primary"
                            >
                                Explore brands
                                <ArrowRight size={18} />
                            </Link>

                            {!isAuthenticated && (
                                <Link
                                    to="/register"
                                    className="btn btn-outline"
                                >
                                    Join now
                                </Link>
                            )}
                        </div>

                    </div>

                    <div className="hero-image">
                        <img
                            src="/images/hero.webp"
                            alt="A collection of energy drink cans"
                        />
                    </div>

                </div>
            </section>

            {/* Features section */}
            <section className="features">
                <div className="container">

                    <div className="section-heading">
                        <h2>Why EnergyRate?</h2>

                        <p>
                            Everything you need to discover
                            your next favorite drink.
                        </p>
                    </div>

                    <div className="features-grid">

                        <article className="feature-card">
                            <div className="feature-icon">
                                <Layers size={28} />
                            </div>

                            <h3>Discover brands</h3>

                            <p>
                                Explore energy drink manufacturers
                                from around the world.
                            </p>
                        </article>

                        <article className="feature-card">
                            <div className="feature-icon">
                                <Zap size={28} />
                            </div>

                            <h3>Explore drinks</h3>

                            <p>
                                Compare flavors, caffeine content,
                                volume.
                            </p>
                        </article>

                        <article className="feature-card">
                            <div className="feature-icon">
                                <Star size={28} />
                            </div>

                            <h3>Share reviews</h3>

                            <p>
                                Rate your favorite drinks and share
                                your experience with the community.
                            </p>
                        </article>

                    </div>
                </div>
            </section>

            {/* Call to action section */}
            {!isAuthenticated && (
                <section className="home-cta">
                    <div className="container">

                        <div className="cta-card">

                            <h2>Ready to find your favorite?</h2>

                            <p>
                                Join the EnergyRate community today.
                            </p>

                            <Link
                                to="/register"
                                className="btn btn-primary"
                            >
                                Create an account
                                <ArrowRight size={18} />
                            </Link>

                        </div>

                    </div>
                </section>
            )}

        </div>
    );
}

export default HomePage;