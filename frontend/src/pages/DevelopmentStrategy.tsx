import React, { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Plus, Search, Edit, Trash, Zap } from 'lucide-react';
import DrugDetail from './DrugDetail';

const DevelopmentStrategy = () => {
    const [activeTab, setActiveTab] = useState('pipeline');
    // @ts-ignore
    const { isEditMode } = useOutletContext();

    return (
        <div className="page-container animate-fade-in">
            {/* Header with Subtabs */}
            <div className="page-header" style={{ marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <div>
                        <h1 style={{ fontSize: '1.875rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.5rem' }}>Regulatory Strategy</h1>
                        <p style={{ color: 'var(--text-muted)' }}>Manage your development pipeline and strategic planning.</p>
                    </div>
                </div>

                <div className="tabs" style={{ display: 'flex', gap: '1rem', borderBottom: '1px solid var(--border-color)' }}>
                    <button
                        className={`tab-btn ${activeTab === 'pipeline' ? 'active' : ''}`}
                        onClick={() => setActiveTab('pipeline')}
                    >
                        Pipeline
                    </button>
                    <button
                        className={`tab-btn ${activeTab === 'details' ? 'active' : ''}`}
                        onClick={() => setActiveTab('details')}
                    >
                        Drug Details
                    </button>
                    <button
                        className={`tab-btn ${activeTab === 'optimization' ? 'active' : ''}`}
                        onClick={() => setActiveTab('optimization')}
                    >
                        Strategy Optimization
                    </button>
                </div>
            </div>

            {/* Tab Content */}
            <div className="tab-content">
                {activeTab === 'pipeline' && <PipelineView isEditMode={isEditMode} />}
                {activeTab === 'details' && <DrugDetail hideHeader={true} isEditMode={isEditMode} />}
                {activeTab === 'optimization' && <StrategyOptimizationView />}
            </div>

            <style>{`
                .tab-btn {
                    padding: 0.75rem 1rem;
                    color: var(--text-muted);
                    font-weight: 500;
                    border-bottom: 2px solid transparent;
                    transition: all 0.2s;
                }
                .tab-btn:hover {
                    color: var(--primary);
                }
                .tab-btn.active {
                    color: var(--primary);
                    border-bottom-color: var(--primary);
                }
            `}</style>
        </div>
    );
};

// Sub-components

const PipelineView = ({ isEditMode }: { isEditMode: boolean }) => {
    const [drugs, setDrugs] = useState([
        { id: 'PR01', name: 'Alzyper', ind: 'Alzheimers', mod: 'Small Molecule', sub: 'NDA', status: 80, phase: 'Phase 3' },
        { id: 'PR02', name: 'CardioX', ind: 'Hypertension', mod: 'Biologic', sub: 'BLA', status: 45, phase: 'Phase 2' },
        { id: 'PR03', name: 'NeuroZ', ind: 'Epilepsy', mod: 'Gene Therapy', sub: 'BLA', status: 15, phase: 'Pre-clinical' },
    ]);

    const [isAdding, setIsAdding] = useState(false);
    const [newDrug, setNewDrug] = useState({ id: '', name: '', ind: '', mod: 'Small Molecule', sub: 'IND', status: 0, phase: 'Discovery' });

    const handleDelete = (id: string) => {
        if (confirm('Are you sure you want to delete this drug from the pipeline?')) {
            setDrugs(prev => prev.filter(d => d.id !== id));
        }
    };

    const handleAdd = () => {
        if (!newDrug.id || !newDrug.name) return alert('Please enter ID and Name');
        setDrugs([...drugs, { ...newDrug, status: 0 }]); // Default status 0
        setIsAdding(false);
        setNewDrug({ id: '', name: '', ind: '', mod: 'Small Molecule', sub: 'IND', status: 0, phase: 'Discovery' });
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Pipeline Overview</h2>
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                    <button className="btn btn-secondary">Import Data</button>
                    {isEditMode && (
                        <button className="btn btn-primary" onClick={() => setIsAdding(true)}>
                            <Plus size={18} /> Add Drug
                        </button>
                    )}
                </div>
            </div>

            {isAdding && (
                <div className="card glass-panel animate-fade-in" style={{ marginBottom: '1.5rem', border: '1px solid var(--primary)' }}>
                    <h3 style={{ marginBottom: '1rem', fontSize: '1rem' }}>New Drug Candidate</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
                        <input className="input-field" placeholder="ID (e.g. PR04)" value={newDrug.id} onChange={e => setNewDrug({ ...newDrug, id: e.target.value })} />
                        <input className="input-field" placeholder="Name" value={newDrug.name} onChange={e => setNewDrug({ ...newDrug, name: e.target.value })} />
                        <input className="input-field" placeholder="Indication" value={newDrug.ind} onChange={e => setNewDrug({ ...newDrug, ind: e.target.value })} />
                        <select className="input-field" value={newDrug.mod} onChange={e => setNewDrug({ ...newDrug, mod: e.target.value })}>
                            <option>Small Molecule</option>
                            <option>Biologic</option>
                            <option>Gene Therapy</option>
                        </select>
                        <select className="input-field" value={newDrug.phase} onChange={e => setNewDrug({ ...newDrug, phase: e.target.value })}>
                            <option>Discovery</option>
                            <option>Pre-clinical</option>
                            <option>Phase 1</option>
                            <option>Phase 2</option>
                            <option>Phase 3</option>
                        </select>
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                        <button className="btn btn-secondary" onClick={() => setIsAdding(false)}>Cancel</button>
                        <button className="btn btn-primary" onClick={handleAdd}>Save Candidate</button>
                    </div>
                </div>
            )}

            <div className="card glass-panel" style={{ padding: 0, overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead style={{ background: 'rgba(241, 245, 249, 0.5)' }}>
                        <tr>
                            <th className="th">Drug ID</th>
                            <th className="th">Compound Name</th>
                            <th className="th">Indication</th>
                            <th className="th">Modality</th>
                            <th className="th">Sub. Type</th>
                            <th className="th" style={{ width: '200px' }}>Development Status</th>
                            {isEditMode && <th className="th">Actions</th>}
                        </tr>
                    </thead>
                    <tbody>
                        {drugs.map((drug) => (
                            <tr key={drug.id} className="tr">
                                <td className="td font-medium">{drug.id}</td>
                                <td className="td">{drug.name}</td>
                                <td className="td">{drug.ind}</td>
                                <td className="td">{drug.mod}</td>
                                <td className="td"><span className="badge">{drug.sub}</span></td>
                                <td className="td">
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <div style={{ flex: 1, height: '6px', background: '#e2e8f0', borderRadius: '4px', overflow: 'hidden' }}>
                                            <div style={{ width: `${drug.status}%`, height: '100%', background: 'var(--primary)', borderRadius: '4px' }}></div>
                                        </div>
                                        <span style={{ fontSize: '0.75rem', whiteSpace: 'nowrap', width: '60px' }}>{drug.phase}</span>
                                    </div>
                                </td>
                                {isEditMode && (
                                    <td className="td">
                                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                                            <button className="action-btn"><Edit size={16} /></button>
                                            <button className="action-btn text-red-500" onClick={() => handleDelete(drug.id)}>
                                                <Trash size={16} />
                                            </button>
                                        </div>
                                    </td>
                                )}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <style>{`
                .th { text-align: left; padding: 1rem; font-size: 0.875rem; color: var(--text-secondary); font-weight: 500; border-bottom: 1px solid var(--border-color); }
                .td { padding: 1rem; border-bottom: 1px solid var(--border-color); font-size: 0.95rem; }
                .tr:last-child .td { border-bottom: none; }
                .tr:hover { background: rgba(248, 250, 252, 0.5); }
                .badge { padding: 0.25rem 0.5rem; background: #e0f2fe; color: #0284c7; border-radius: 4px; font-size: 0.75rem; font-weight: 600; }
                .action-btn { padding: 4px; color: var(--text-muted); transition: color 0.2s; }
                .action-btn:hover { color: var(--primary); }
            `}</style>
        </div>
    );
};

const StrategyOptimizationView = () => {
    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <div className="input-group" style={{ marginBottom: 0, width: '300px' }}>
                    <select className="input-field">
                        <option>PR01 - Alzyper (Alzheimers)</option>
                        <option>PR02 - CardioX (Hypertension)</option>
                    </select>
                </div>
                <button className="btn btn-primary">
                    <Zap size={18} /> Run AI Strategy Analysis
                </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                <StrategyCard title="US Filing Strategy" content="Recommended: 505(b)(1) NDA. Fast Track eligibility due to unmet need." icon="🇺🇸" />
                <StrategyCard title="Global Filing Strategy" content="EMA: Centralized Procedure recommended. PMDA: Bridging study required." icon="🌍" />
                <StrategyCard title="Expedited Pathways" content="Breakthrough Therapy Designation fits clinical profile." icon="🚀" />
                <StrategyCard title="Additional Indications" content="Potential expansion into excessive daytime sleepiness." icon="➕" />
            </div>

            <div className="card glass-panel" style={{ background: 'linear-gradient(to right, #f8fafc, #f1f5f9)' }}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Search size={20} className="text-primary" />
                    AI Regulatory Query
                </h3>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <input
                        type="text"
                        className="input-field"
                        style={{ flex: 1 }}
                        placeholder="Ask a regulatory strategy question (e.g., 'What are the precedents for accelerated approval in this indication?')"
                    />
                    <button className="btn btn-primary">Ask AI</button>
                </div>
                <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem' }}>
                        <input type="checkbox" defaultChecked /> FDA Only
                    </label>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem' }}>
                        <input type="checkbox" /> Global Agencies
                    </label>
                </div>
            </div>
        </div>
    );
};

const StrategyCard = ({ title, content, icon }: { title: string, content: string, icon: string }) => (
    <div className="card" style={{ height: '100%', borderTop: '4px solid var(--primary)' }}>
        <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{icon}</div>
        <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '0.5rem' }}>{title}</h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{content}</p>
    </div>
);

export default DevelopmentStrategy;
