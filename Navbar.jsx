import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <nav style={{
            background: 'rgba(30, 41, 59, 0.8)',
            backdropFilter: 'blur(10px)',
            position: 'sticky',
            top: 0,
            zIndex: 100,
            borderBottom: '1px solid rgba(255,255,255,0.1)'
        }}>
            <div className="container flex justify-between items-center" style={{ height: '70px' }}>
                <Link to="/" style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'white' }}>
                    FIT<span style={{ color: 'var(--accent)' }}>PULSE</span>
                </Link>
                <div className="flex gap-4">
                    <Link to="/" className="btn" style={{ color: 'var(--text-light)' }}>Home</Link>
                    <Link to="/dashboard" className="btn" style={{ color: 'var(--text-light)' }}>Dashboard</Link>
                    <Link to="/workouts" className="btn" style={{ color: 'var(--text-light)' }}>Workouts</Link>
                    <Link to="/nutrition" className="btn" style={{ color: 'var(--text-light)' }}>Nutrition</Link>
                    <button className="btn btn-primary">Sign In</button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
