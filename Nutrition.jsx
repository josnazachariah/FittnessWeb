import { useState } from 'react';

const Nutrition = () => {
    const [macros, setMacros] = useState({
        protein: { current: 120, target: 180, unit: 'g', color: '#3b82f6' },
        carbs: { current: 150, target: 250, unit: 'g', color: '#f97316' },
        fats: { current: 45, target: 70, unit: 'g', color: '#10b981' },
        calories: { current: 1850, target: 2400, unit: 'kcal', color: '#8b5cf6' }
    });

    const addMacro = (type, amount) => {
        setMacros(prev => ({
            ...prev,
            [type]: { ...prev[type], current: Math.min(prev[type].current + amount, prev[type].target) }
        }));
    };

    return (
        <div className="container animate-fade-in" style={{ paddingTop: '50px' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '10px' }}>Daily Nutrition</h2>
            <p style={{ color: 'var(--text-dim)', marginBottom: '40px' }}>Track your fuel for the day.</p>

            {/* Main Calories Card */}
            <div className="card" style={{ marginBottom: '30px', textAlign: 'center' }}>
                <h3 style={{ color: 'var(--text-dim)', marginBottom: '10px' }}>Calories Remaining</h3>
                <p style={{ fontSize: '3rem', fontWeight: 'bold' }}>
                    {macros.calories.target - macros.calories.current}
                    <span style={{ fontSize: '1rem', color: 'var(--text-dim)', fontWeight: 'normal' }}> kcal</span>
                </p>
                <div style={{ width: '100%', height: '12px', background: 'rgba(255,255,255,0.1)', borderRadius: '6px', overflow: 'hidden', marginTop: '15px' }}>
                    <div style={{
                        width: `${(macros.calories.current / macros.calories.target) * 100}%`,
                        height: '100%',
                        background: macros.calories.color,
                        borderRadius: '6px',
                        transition: 'width 0.5s ease'
                    }}></div>
                </div>
            </div>

            {/* Macros Grid */}
            <div className="flex gap-4" style={{ flexWrap: 'wrap' }}>
                {Object.entries(macros).map(([key, data]) => (
                    key !== 'calories' && (
                        <div key={key} className="card" style={{ flex: '1 1 250px' }}>
                            <div className="flex justify-between items-center" style={{ marginBottom: '15px' }}>
                                <h3 style={{ textTransform: 'capitalize' }}>{key}</h3>
                                <span style={{ color: data.color, fontWeight: 'bold' }}>{data.current} / {data.target}{data.unit}</span>
                            </div>

                            <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden', marginBottom: '20px' }}>
                                <div style={{
                                    width: `${(data.current / data.target) * 100}%`,
                                    height: '100%',
                                    background: data.color,
                                    borderRadius: '4px',
                                    transition: 'width 0.5s ease'
                                }}></div>
                            </div>

                            <div className="flex gap-2">
                                <button onClick={() => addMacro(key, 10)} className="btn" style={{ flex: 1, padding: '5px', fontSize: '0.9rem', background: 'rgba(255,255,255,0.05)' }}>+10g</button>
                                <button onClick={() => addMacro(key, 25)} className="btn" style={{ flex: 1, padding: '5px', fontSize: '0.9rem', background: 'rgba(255,255,255,0.05)' }}>+25g</button>
                            </div>
                        </div>
                    )
                ))}
            </div>
        </div>
    );
};

export default Nutrition;
