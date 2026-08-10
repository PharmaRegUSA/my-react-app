import React, { useState } from 'react';
import { Save, Layers, Users, CheckCircle, Download, FileJson } from 'lucide-react';

const FilingDocumentation = () => {
    const [activeTab, setActiveTab] = useState('pyramid');

    return (
        <div className="page-container animate-fade-in" style={{ height: 'calc(100vh - 100px)', display: 'flex', flexDirection: 'column' }}>
            <div className="page-header" style={{ flexShrink: 0, marginBottom: '1rem' }}>
                <h1 style={{ fontSize: '1.875rem', fontWeight: 700, marginBottom: '0.5rem' }}>Regulatory Submissions</h1>
                <p style={{ color: 'var(--text-muted)' }}>Manage eCTD modules, collaborative editing, and submission readiness.</p>

                <div className="tabs" style={{ display: 'flex', gap: '0.5rem', marginTop: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                    {[
                        { id: 'pyramid', label: 'eCTD Pyramid', icon: Layers },
                        { id: 'editor', label: 'Collaborative Editor', icon: Users },
                        { id: 'readiness', label: 'Readiness Dashboard', icon: CheckCircle },
                        { id: 'generate', label: 'Generate eCTD', icon: Download },
                    ].map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`tab-btn-pill ${activeTab === tab.id ? 'active' : ''}`}
                        >
                            <tab.icon size={16} />
                            {tab.label}
                        </button>
                    ))}
                </div>
            </div>

            <div className="tab-content" style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                {activeTab === 'pyramid' && <PyramidView />}
                {activeTab === 'editor' && <CollaborativeEditorView />}
                {activeTab === 'readiness' && <SubmissionReadinessView />}
                {activeTab === 'generate' && <GenerateView />}
            </div>

            <style>{`
                .tab-btn-pill {
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    padding: 0.5rem 1rem;
                    border-radius: 999px;
                    background: transparent;
                    border: 1px solid transparent;
                    color: var(--text-secondary);
                    font-weight: 500;
                    transition: all 0.2s;
                }
                .tab-btn-pill:hover {
                    background: var(--bg-surface);
                    color: var(--primary);
                }
                .tab-btn-pill.active {
                    background: var(--bg-surface);
                    color: var(--primary);
                    border-color: var(--border-color);
                    box-shadow: var(--shadow-sm);
                }
            `}</style>
        </div>
    );
};

// --- Sub-components ---

const PyramidView = () => (
    <div style={{ flex: 1, overflowY: 'auto', padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <h2 style={{ marginBottom: '2rem' }}>eCTD Structure</h2>
        <div className="pyramid-container">
            <PyramidLevel title="Module 1: Administrative Information" color="#3b82f6" width="300px" />
            <PyramidLevel title="Module 2: CTD Summaries" color="#6366f1" width="400px" />
            <PyramidLevel title="Module 3: Quality" color="#8b5cf6" width="500px" />
            <PyramidLevel title="Module 4: Nonclinical Study Reports" color="#ec4899" width="600px" />
            <PyramidLevel title="Module 5: Clinical Study Reports" color="#f43f5e" width="700px" />
        </div>
    </div>
);

const PyramidLevel = ({ title, color, width }: { title: string, color: string, width: string }) => (
    <div style={{
        width,
        padding: '1.5rem',
        background: `linear-gradient(135deg, ${color}cc, ${color})`,
        margin: '0.5rem',
        borderRadius: '8px',
        color: 'white',
        textAlign: 'center',
        fontWeight: 600,
        boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
        cursor: 'pointer',
        transition: 'transform 0.2s'
    }} className="pyramid-level">
        {title}
    </div>
);

const CollaborativeEditorView = () => {
    const [selectedDoc, setSelectedDoc] = useState('2.2 Introduction');
    const [content, setContent] = useState('## Introduction\n\nThe drug candidate PR-101 is a novel small molecule inhibitor...');

    return (
        <div style={{ display: 'flex', gap: '1.5rem', flex: 1, overflow: 'hidden' }}>
            {/* Sidebar */}
            <div className="card glass-panel" style={{ width: '280px', display: 'flex', flexDirection: 'column', padding: 0 }}>
                <div style={{ padding: '1rem', borderBottom: '1px solid var(--border-color)' }}>
                    <input type="text" className="input-field" placeholder="Search sections..." style={{ fontSize: '0.875rem', padding: '0.5rem' }} />
                </div>
                <div style={{ flex: 1, overflowY: 'auto', padding: '0.5rem' }}>
                    {['1.1 Forms', '2.2 Introduction', '2.3 QOS', '2.4 Nonclinical', '2.5 Clinical'].map(item => (
                        <div
                            key={item}
                            onClick={() => setSelectedDoc(item)}
                            style={{
                                padding: '0.75rem',
                                borderRadius: '6px',
                                cursor: 'pointer',
                                background: selectedDoc === item ? 'var(--primary-gradient)' : 'transparent',
                                color: selectedDoc === item ? 'white' : 'var(--text-main)',
                                marginBottom: '0.25rem',
                                fontSize: '0.9rem'
                            }}
                        >
                            {item}
                        </div>
                    ))}
                </div>
            </div>

            {/* Editor */}
            <div className="card glass-panel" style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: 0 }}>
                <div style={{ padding: '0.75rem 1.5rem', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>{selectedDoc}</h3>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button className="btn btn-secondary btn-sm"><Users size={14} /> Comments (3)</button>
                        <button className="btn btn-primary btn-sm"><Save size={14} /> Save</button>
                    </div>
                </div>
                <div style={{ flex: 1, padding: '1.5rem' }}>
                    <textarea
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        style={{ width: '100%', height: '100%', border: 'none', resize: 'none', background: 'transparent', outline: 'none', fontSize: '1rem', lineHeight: '1.6' }}
                    />
                </div>
            </div>

            {/* Right Panel (Review Info) */}
            <div className="card glass-panel" style={{ width: '240px', padding: '1rem' }}>
                <h4 style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: '1rem', color: 'var(--text-muted)' }}>DOCUMENT STATUS</h4>
                <div style={{ marginBottom: '1.5rem' }}>
                    <span className="badge-yellow">In Review</span>
                    <p style={{ fontSize: '0.8rem', marginTop: '0.5rem' }}>Assigned to: <strong>Dr. Smith</strong></p>
                </div>
                <h4 style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: '1rem', color: 'var(--text-muted)' }}>VERSION HISTORY</h4>
                <ul style={{ listStyle: 'none', fontSize: '0.8rem' }}>
                    <li style={{ marginBottom: '0.5rem', color: 'var(--text-muted)' }}>v1.2 - 2h ago (You)</li>
                    <li style={{ marginBottom: '0.5rem', color: 'var(--text-muted)' }}>v1.1 - Yesterday (Jane)</li>
                </ul>
            </div>
            <style>{`
                .badge-yellow { background: #fef9c3; color: #854d0e; padding: 2px 8px; border-radius: 4px; font-size: 0.75rem; font-weight: 600; }
                .btn-sm { padding: 0.4rem 0.8rem; font-size: 0.85rem; }
            `}</style>
        </div>
    );
};

const SubmissionReadinessView = () => (
    <div style={{ padding: '1rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '2rem' }}>
            <StatCard label="Completed Documents" value="45/80" color="var(--success)" />
            <StatCard label="In Progress" value="12" color="var(--warning)" />
            <StatCard label="Pending Approval" value="8" color="var(--primary)" />
        </div>

        <div className="card glass-panel">
            <h3 className="card-title">Document Status Tracker</h3>
            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
                <thead>
                    <tr style={{ borderBottom: '1px solid var(--border-color)', textAlign: 'left' }}>
                        <th style={{ padding: '0.75rem' }}>Document Name</th>
                        <th style={{ padding: '0.75rem' }}>Module</th>
                        <th style={{ padding: '0.75rem' }}>Owner</th>
                        <th style={{ padding: '0.75rem' }}>Status</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td style={{ padding: '0.75rem' }}>2.3 Quality Overall Summary</td>
                        <td style={{ padding: '0.75rem' }}>M2</td>
                        <td style={{ padding: '0.75rem' }}>Jane Doe</td>
                        <td style={{ padding: '0.75rem' }}><span className="badge-green">Complete</span></td>
                    </tr>
                    <tr>
                        <td style={{ padding: '0.75rem' }}>2.4 Nonclinical Overview</td>
                        <td style={{ padding: '0.75rem' }}>M2</td>
                        <td style={{ padding: '0.75rem' }}>John Smith</td>
                        <td style={{ padding: '0.75rem' }}><span className="badge-yellow">Review</span></td>
                    </tr>
                </tbody>
            </table>
        </div>
        <style>{`
            .badge-green { background: #dcfce7; color: #166534; padding: 2px 8px; border-radius: 4px; font-size: 0.75rem; font-weight: 600; }
            .badge-yellow { background: #fef9c3; color: #854d0e; padding: 2px 8px; border-radius: 4px; font-size: 0.75rem; font-weight: 600; }
         `}</style>
    </div>
);

const StatCard = ({ label, value, color }: { label: string, value: string, color: string }) => (
    <div className="card glass-panel" style={{ textAlign: 'center' }}>
        <h4 style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>{label}</h4>
        <span style={{ fontSize: '2rem', fontWeight: 700, color: color, display: 'block', marginTop: '0.5rem' }}>{value}</span>
    </div>
);

const GenerateView = () => (
    <div style={{ maxWidth: '600px', margin: '0 auto', paddingTop: '2rem' }}>
        <div className="card glass-panel">
            <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Generate eCTD Sequence</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <div className="step-num">1</div>
                    <div style={{ flex: 1 }}>
                        <h4 style={{ fontWeight: 600 }}>Select Documents</h4>
                        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>45 documents ready for compilation</p>
                    </div>
                    <CheckCircle className="text-success" size={20} color="var(--success)" />
                </div>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <div className="step-num">2</div>
                    <div style={{ flex: 1 }}>
                        <h4 style={{ fontWeight: 600 }}>Validate Completeness</h4>
                        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Checking XML backbone and hyperlinks...</p>
                    </div>
                    <CheckCircle className="text-success" size={20} color="var(--success)" />
                </div>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <div className="step-num active">3</div>
                    <div style={{ flex: 1 }}>
                        <h4 style={{ fontWeight: 600 }}>Generate Package</h4>
                        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Create final .zip for FDA gateway</p>
                    </div>
                </div>
            </div>

            <button className="btn btn-primary btn-block" style={{ marginTop: '2rem', width: '100%' }}>
                <Download size={18} /> Download eCTD Package (v1.0)
            </button>
            <button className="btn btn-secondary btn-block" style={{ marginTop: '1rem', width: '100%' }}>
                <FileJson size={18} /> Export Validation Report
            </button>
        </div>
        <style>{`
            .step-num { width: 32px; height: 32px; borderRadius: 50%; background: #e2e8f0; color: #64748b; display: flex; alignItems: center; justifyContent: center; fontWeight: 600; }
            .step-num.active { background: var(--primary); color: white; }
        `}</style>
    </div>
);

export default FilingDocumentation;
