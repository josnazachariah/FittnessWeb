const Footer = () => {
    return (
        <footer style={{
            borderTop: '1px solid rgba(255,255,255,0.1)',
            marginTop: '80px',
            padding: '40px 0',
            textAlign: 'center',
            color: 'var(--text-dim)'
        }}>
            <div className="container">
                <p style={{ marginBottom: '10px' }}>&copy; 2026 Fitness Web. Built for Greatness.</p>
                <div className="flex justify-center gap-4" style={{ fontSize: '0.9rem' }}>
                    <span>Privacy Policy</span>
                    <span>Terms of Service</span>
                    <span>Contact Support</span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
