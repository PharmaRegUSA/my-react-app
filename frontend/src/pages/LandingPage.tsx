import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Activity, Shield, Zap, FileText, ArrowRight, CheckCircle } from 'lucide-react';

const LandingPage = () => {
    const navigate = useNavigate();

    return (
        <div style={{ fontFamily: 'var(--font-heading)' }}>
            {/* Header */}
            <header style={{
                position: 'fixed',
                top: 0,
                width: '100%',
                zIndex: 50,
                background: 'rgba(255, 255, 255, 0.8)',
                backdropFilter: 'blur(12px)',
                borderBottom: '1px solid var(--border-glass)'
            }}>
                <div style={{
                    maxWidth: '1280px',
                    margin: '0 auto',
                    padding: '1rem 2rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{
                            width: '40px',
                            height: '40px',
                            background: 'var(--primary-gradient)',
                            borderRadius: '8px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 4px 6px -1px rgba(59, 130, 246, 0.3)'
                        }}>
                            <Activity size={24} color="white" />
                        </div>
                        <span style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-main)' }}>PharmaReg EZ</span>
                    </div>

                    <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                        <a href="#features" style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>Features</a>
                        <a href="#pricing" style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>Pricing</a>
                        <a href="#about" style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>About</a>
                        <button
                            className="btn btn-primary"
                            onClick={() => navigate('/login')}
                        >
                            Sign In
                        </button>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <section style={{
                paddingTop: '160px',
                paddingBottom: '100px',
                background: 'radial-gradient(ellipse at top, #e0f2fe, transparent 70%)',
                textAlign: 'center'
            }}>
                <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 2rem' }}>
                    <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        padding: '0.5rem 1rem',
                        background: 'rgba(59, 130, 246, 0.1)',
                        color: 'var(--primary)',
                        borderRadius: '2rem',
                        fontSize: '0.875rem',
                        fontWeight: 600,
                        marginBottom: '1.5rem',
                        animation: 'fadeIn 0.5s ease-out'
                    }}>
                        <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'currentColor' }}></span>
                        Next-Gen Regulatory Intelligence
                    </div>
                    <h1 style={{
                        fontSize: '4rem',
                        lineHeight: '1.1',
                        background: 'linear-gradient(to right, #1e293b, #3b82f6)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        marginBottom: '1.5rem',
                        fontWeight: 800
                    }}>
                        Accelerate Your Drug Development Journey
                    </h1>
                    <p style={{
                        fontSize: '1.25rem',
                        color: 'var(--text-secondary)',
                        maxWidth: '700px',
                        margin: '0 auto 3rem',
                        lineHeight: '1.6'
                    }}>
                        Streamline regulatory affairs with AI-powered intelligence, automated submission drafting, and strategic timeline management.
                    </p>
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                        <button
                            className="btn btn-primary"
                            style={{
                                padding: '1rem 2rem',
                                fontSize: '1.125rem'
                            }}
                            onClick={() => navigate('/app')}
                        >
                            Launch App <ArrowRight size={20} />
                        </button>
                        <button
                            className="btn btn-secondary"
                            style={{
                                padding: '1rem 2rem',
                                fontSize: '1.125rem'
                            }}
                        >
                            Book Demo
                        </button>
                    </div>
                </div>
            </section>

            {/* Feature Grid */}
            <section id="features" style={{ padding: '6rem 2rem', background: 'var(--bg-app)' }}>
                <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
                    <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Everything you need to file faster</h2>
                        <p style={{ fontSize: '1.125rem', color: 'var(--text-secondary)' }}>Comprehensive tools for the modern regulatory professional.</p>
                    </div>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                        gap: '2rem'
                    }}>
                        {[
                            { icon: <Shield size={32} color="#3b82f6" />, title: "Risk Mitigation", desc: "Identify regulatory hurdles early with predictive analytics and competitor tracking." },
                            { icon: <FileText size={32} color="#8b5cf6" />, title: "Automated Drafting", desc: "Generate IND/NDA modules instantly using our AI-driven template engine." },
                            { icon: <Zap size={32} color="#f59e0b" />, title: "Strategy Acceleration", desc: "Dynamic timelines that adapt to changes in your development program." }
                        ].map((feature, idx) => (
                            <div key={idx} className="glass-panel" style={{
                                padding: '2rem',
                                borderRadius: 'var(--radius-lg)',
                                background: 'white'
                            }}>
                                <div style={{
                                    width: '64px',
                                    height: '64px',
                                    background: 'var(--bg-app)',
                                    borderRadius: '16px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    marginBottom: '1.5rem'
                                }}>
                                    {feature.icon}
                                </div>
                                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{feature.title}</h3>
                                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer style={{ background: '#1e293b', color: 'white', padding: '4rem 2rem' }}>
                <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <Activity size={24} className="text-blue-400" />
                        <span style={{ fontSize: '1.25rem', fontWeight: 700 }}>PharmaReg EZ</span>
                    </div>
                    <div style={{ color: '#94a3b8' }}>
                        &copy; 2025 PharmaReg EZ. All rights reserved.
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
