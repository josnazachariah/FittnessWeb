import { useState } from 'react';

const Workouts = () => {
    const [exercises, setExercises] = useState([
        { id: 1, name: 'Barbell Squats', sets: '4 sets', reps: '8-10 reps', completed: true },
        { id: 2, name: 'Leg Press', sets: '3 sets', reps: '12 reps', completed: true },
        { id: 3, name: 'Romanian Deadlifts', sets: '4 sets', reps: '10 reps', completed: false },
        { id: 4, name: 'Leg Extensions', sets: '3 sets', reps: '15 reps', completed: false },
        { id: 5, name: 'Calf Raises', sets: '4 sets', reps: '20 reps', completed: false },
    ]);

    const toggleExercise = (id) => {
        setExercises(exercises.map(ex =>
            ex.id === id ? { ...ex, completed: !ex.completed } : ex
        ));
    };

    return (
        <div className="container animate-fade-in" style={{ paddingTop: '50px' }}>
            <div className="flex justify-between items-center" style={{ marginBottom: '30px' }}>
                <h2 style={{ fontSize: '2.5rem', fontWeight: '800' }}>Today's Plan: Legs</h2>
                <span style={{ color: 'var(--text-dim)' }}>45 mins • Intermediate</span>
            </div>

            <div className="flex flex-col gap-4">
                {exercises.map((item) => (
                    <div key={item.id}
                        onClick={() => toggleExercise(item.id)}
                        className="card flex justify-between items-center"
                        style={{
                            cursor: 'pointer',
                            borderLeft: item.completed ? '4px solid var(--secondary)' : '4px solid transparent',
                            opacity: item.completed ? 0.6 : 1,
                            background: item.completed ? 'rgba(30, 41, 59, 0.5)' : 'var(--card-bg)'
                        }}>
                        <div className="flex items-center gap-4">
                            <div style={{
                                width: '24px', height: '24px', borderRadius: '50%', border: '2px solid var(--text-dim)',
                                background: item.completed ? 'var(--secondary)' : 'transparent',
                                borderColor: item.completed ? 'var(--secondary)' : 'var(--text-dim)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                transition: 'all 0.2s ease'
                            }}>
                                {item.completed && <span style={{ color: 'white', fontSize: '0.8rem' }}>✓</span>}
                            </div>
                            <div>
                                <h3 style={{ fontSize: '1.25rem', textDecoration: item.completed ? 'line-through' : 'none' }}>{item.name}</h3>
                                <p style={{ color: 'var(--text-dim)' }}>{item.sets} x {item.reps}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="flex justify-center" style={{ marginTop: '40px' }}>
                <button className="btn btn-primary" style={{ width: '100%', maxWidth: '300px' }}>Complete Workout</button>
            </div>
        </div>
    );
};

export default Workouts;
