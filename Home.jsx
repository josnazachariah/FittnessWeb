import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div>
            {/* Hero Section */}
            <section className="flex flex-col items-center justify-center text-center space-y-6 animate-fade-in"
                style={{ minHeight: '80vh', padding: '0 20px' }}>
                <h1 style={{ fontSize: '4rem', fontWeight: '800', lineHeight: 1.1, marginBottom: '20px' }}>
                    Your Daily <span style={{ color: 'var(--secondary)' }}>Fitness Companion</span>
                </h1>
                <p style={{ fontSize: '1.25rem', color: 'var(--text-dim)', maxWidth: '600px', marginBottom: '40px' }}>
                    Stay consistent with a simple daily workout plan and easy nutrition tracking. Built for you.
                </p>
                <div className="flex gap-4 justify-center">
                    <Link to="/dashboard" className="btn btn-primary" style={{ padding: '15px 40px', fontSize: '1.1rem' }}>
                        Get Started
                    </Link>
                    <button className="btn" style={{ border: '1px solid var(--text-dim)', padding: '15px 40px', fontSize: '1.1rem' }}>
                        Learn More
                    </button>
                </div>
            </section>

            {/* Features Preview */}
            <section className="container" style={{ paddingBottom: '100px' }}>
                <div className="flex gap-4" style={{ flexWrap: 'wrap', justifyContent: 'center' }}>
                    <div className="card" style={{ flex: '1 1 300px' }}>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '10px' }}>🏋️ Workout Tracking</h3>
                        <p style={{ color: 'var(--text-dim)' }}>Log every set and rep. Visualize your progress with stunning charts.</p>
                    </div>
                    <div className="card" style={{ flex: '1 1 300px' }}>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '10px' }}>🥗 Nutrition Plans</h3>
                        <p style={{ color: 'var(--text-dim)' }}>Custom meal plans tailored to your goals. Macro tracking made easy.</p>
                    </div>
                    <div className="card" style={{ flex: '1 1 300px' }}>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '10px' }}>🔥 Analytics</h3>
                        <p style={{ color: 'var(--text-dim)' }}>Deep dive into your performance metrics and consistency score.</p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
