import { Link } from 'react-router-dom';

const Dashboard = () => {
    return (
        <div className="container animate-fade-in" style={{ paddingTop: '50px' }}>
            <header className="flex justify-between items-center" style={{ marginBottom: '40px' }}>
                <div>
                    <h2 style={{ fontSize: '2.5rem', fontWeight: '800' }}>Hello, Alex 👋</h2>
                    <p style={{ color: 'var(--text-dim)' }}>Ready to crush your goals today?</p>
                </div>
                <div className="text-center">
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-dim)' }}>Daily Streak</p>
                    <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--accent)' }}>🔥 12 Days</p>
                </div>
            </header>

            {/* Daily Progress */}
            <section style={{ marginBottom: '50px' }}>
                <div className="card" style={{ background: 'linear-gradient(to right, #1e293b, #0f172a)' }}>
                    <div className="flex justify-between items-center" style={{ marginBottom: '20px' }}>
                        <h3 style={{ fontSize: '1.25rem' }}>Today's Status: <span style={{ color: 'var(--secondary)' }}>Leg Day</span></h3>
                        <span style={{ background: 'rgba(59, 130, 246, 0.2)', color: '#3b82f6', padding: '5px 12px', borderRadius: '20px', fontSize: '0.8rem' }}>60% Complete</span>
                    </div>

                    <div style={{ width: '100%', height: '10px', background: 'rgba(255,255,255,0.1)', borderRadius: '5px', overflow: 'hidden', marginBottom: '20px' }}>
                        <div style={{ width: '60%', height: '100%', background: 'var(--secondary)', borderRadius: '5px', transition: 'width 1s ease' }}></div>
                    </div>

                    <div className="flex gap-4">
                        <Link to="/workouts" className="btn btn-primary">Resume Workout</Link>
                        <Link to="/workouts" className="btn" style={{ border: '1px solid rgba(255,255,255,0.1)' }}>View Plan detail</Link>
                    </div>
                </div>
            </section>

            {/* Quick Stats Grid */}
            <div className="flex gap-4" style={{ flexWrap: 'wrap' }}>
                <div className="card" style={{ flex: '1 1 200px' }}>
                    <h4 style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>Calories Left</h4>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>850 <span style={{ fontSize: '1rem', color: 'var(--text-dim)', fontWeight: 'normal' }}>kcal</span></p>
                </div>
                <div className="card" style={{ flex: '1 1 200px' }}>
                    <h4 style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>Water Intake</h4>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#0ea5e9' }}>1.5L <span style={{ fontSize: '1rem', color: 'var(--text-dim)', fontWeight: 'normal' }}>/ 3L</span></p>
                </div>
                <div className="card" style={{ flex: '1 1 200px' }}>
                    <h4 style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>Weight</h4>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>78.5 <span style={{ fontSize: '1rem', color: 'var(--text-dim)', fontWeight: 'normal' }}>kg</span></p>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
