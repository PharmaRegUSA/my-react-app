import React, { useState } from 'react';
import {
    ExternalLink, TrendingUp, AlertCircle, Search,
    BarChart2, Users, FileText, BookOpen, Cpu, Download, Copy
} from 'lucide-react';

const DrugIntelligence = () => {
    const [activeTab, setActiveTab] = useState('market');

    const renderContent = () => {
        switch (activeTab) {
            case 'market': return <MarketSizeView />;
            case 'benchmarking': return <CompetitorBenchmarkingView />;
            case 'news': return <RegulatoryNewsView />;
            case 'guidance': return <RegulatoryGuidanceView />;
            case 'deepdive': return <CompetitorDeepDiveView />;
            case 'advanced': return <AdvancedIntelligenceView />;
            default: return <MarketSizeView />;
        }
    };

    return (
        <div className="page-container animate-fade-in">
            <div className="page-header" style={{ marginBottom: '1.5rem' }}>
                <h1 style={{ fontSize: '1.875rem', fontWeight: 700, marginBottom: '0.5rem' }}>Regulatory Intelligence</h1>
                <p style={{ color: 'var(--text-muted)' }}>Market insights, competitor analysis, and regulatory updates.</p>

                <div className="tabs" style={{ display: 'flex', gap: '0.5rem', marginTop: '1.5rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
                    {[
                        { id: 'market', label: 'Market Size', icon: BarChart2 },
                        { id: 'benchmarking', label: 'Benchmarking', icon: Users },
                        { id: 'news', label: 'News', icon: AlertCircle },
                        { id: 'guidance', label: 'Guidance', icon: BookOpen },
                        { id: 'deepdive', label: 'Deep Dive', icon: FileText },
                        { id: 'advanced', label: 'Advanced AI', icon: Cpu },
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

            <div className="tab-content">
                {renderContent()}
            </div>

            <style>{`
                .tab-btn-pill {
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    padding: 0.5rem 1rem;
                    border-radius: 999px;
                    background: transparent;
                    border: 1px solid var(--border-color);
                    color: var(--text-secondary);
                    font-weight: 500;
                    white-space: nowrap;
                    transition: all 0.2s;
                }
                .tab-btn-pill:hover {
                    background: var(--bg-surface);
                    color: var(--primary);
                    border-color: var(--primary);
                }
                .tab-btn-pill.active {
                    background: var(--primary-gradient);
                    color: white;
                    border-color: transparent;
                    box-shadow: 0 2px 4px rgba(59, 130, 246, 0.3);
                }
            `}</style>
        </div>
    );
};

// Sub-components
const MarketSizeView = () => (
    <div className="grid-2-1">
        <div className="card glass-panel">
            <h3 className="card-title">Market Overview</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
                <div className="stat-box">
                    <span className="label">Total Market Size (2025)</span>
                    <span className="value">$14.5B</span>
                    <span className="trend positive">↑ 8.4% CAGR</span>
                </div>
                <div className="stat-box">
                    <span className="label">Patient Population</span>
                    <span className="value">2.4M</span>
                    <span className="trend">Global</span>
                </div>
            </div>
            <div style={{ height: '200px', background: '#f1f5f9', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                Chart Placeholder (Revenue vs Growth)
            </div>
        </div>
        <div className="card glass-panel">
            <h3 className="card-title">Regional Insights</h3>
            <ul className="list-none">
                <li className="list-item">
                    <span>North America</span>
                    <span className="font-bold">45%</span>
                </li>
                <li className="list-item">
                    <span>Europe</span>
                    <span className="font-bold">30%</span>
                </li>
                <li className="list-item">
                    <span>Asia Pacific</span>
                    <span className="font-bold">15%</span>
                </li>
            </ul>
        </div>
        <style>{`
            .grid-2-1 { display: grid; gridTemplateColumns: 2fr 1fr; gap: 1.5rem; }
            .card-title { font-size: 1.125rem; font-weight: 600; marginBottom: 1rem; }
            .stat-box { padding: 1rem; background: rgba(248, 250, 252, 0.8); borderRadius: 8px; display: flex; flexDirection: column; }
            .stat-box .label { font-size: 0.875rem; color: var(--text-muted); }
            .stat-box .value { font-size: 1.5rem; font-weight: 700; color: var(--text-main); margin: 0.25rem 0; }
            .stat-box .trend.positive { color: var(--success); font-size: 0.875rem; font-weight: 500; }
            .list-item { display: flex; justify-content: space-between; padding: 0.75rem 0; border-bottom: 1px solid var(--border-color); }
        `}</style>
    </div>
);

const CompetitorBenchmarkingView = () => (
    <div className="card glass-panel" style={{ padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead style={{ background: 'rgba(241, 245, 249, 0.5)' }}>
                <tr>
                    <th className="th">Drug Name</th>
                    <th className="th">Phase</th>
                    <th className="th">MoA</th>
                    <th className="th">Regulatory Status</th>
                    <th className="th">Patent Expiry</th>
                    <th className="th">Action</th>
                </tr>
            </thead>
            <tbody>
                <tr className="tr">
                    <td className="td font-medium">Zyloprim (Comp-A)</td>
                    <td className="td"><span className="badge-green">Marketed</span></td>
                    <td className="td">X-Inhibitor</td>
                    <td className="td">Approved (US, EU)</td>
                    <td className="td">2028</td>
                    <td className="td"><button className="link-btn">Deep Dive</button></td>
                </tr>
                <tr className="tr">
                    <td className="td font-medium">XF-202 (Comp-B)</td>
                    <td className="td"><span className="badge-blue">Phase 3</span></td>
                    <td className="td">Y-Agonist</td>
                    <td className="td">Recruiting</td>
                    <td className="td">2032</td>
                    <td className="td"><button className="link-btn">Deep Dive</button></td>
                </tr>
            </tbody>
        </table>
        <style>{`
            .badge-green { background: #dcfce7; color: #166534; padding: 2px 8px; borderRadius: 4px; font-size: 0.75rem; fontWeight: 600; }
            .badge-blue { background: #e0f2fe; color: #0284c7; padding: 2px 8px; borderRadius: 4px; font-size: 0.75rem; fontWeight: 600; }
            .link-btn { color: var(--primary); font-size: 0.875rem; font-weight: 500; }
            .link-btn:hover { text-decoration: underline; }
        `}</style>
    </div>
);

const RegulatoryNewsView = () => (
    <div className="grid-feed">
        {[1, 2, 3].map(i => (
            <div key={i} className="card hover-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <span className="source-tag">FDA News</span>
                    <span className="date-text">Oct 12, 2025</span>
                </div>
                <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '0.5rem' }}>FDA Updates Guidance on Real-World Evidence</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.5' }}>
                    New draft guidance clarifies how real-world data can be used to support regulatory decision-making...
                </p>
                <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between' }}>
                    <span className="rel-tag">Related: Clinical Ops</span>
                    <button className="link-btn">Read Full Story</button>
                </div>
            </div>
        ))}
        <style>{`
            .grid-feed { display: grid; gap: 1rem; }
            .source-tag { font-size: 0.75rem; font-weight: 600; color: var(--primary); text-transform: uppercase; letter-spacing: 0.5px; }
            .date-text { font-size: 0.75rem; color: var(--text-muted); }
            .rel-tag { font-size: 0.75rem; color: var(--text-muted); background: #f1f5f9; padding: 2px 6px; borderRadius: 4px; }
            .hover-card:hover { transform: translateY(-2px); box-shadow: var(--shadow-md); transition: all 0.2s; }
        `}</style>
    </div>
);

const RegulatoryGuidanceView = () => (
    <div style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: '1.5rem' }}>
        <div className="card glass-panel" style={{ height: 'fit-content' }}>
            <h3 className="card-title">Filters</h3>
            <div className="filter-group">
                <label>Agency</label>
                <div className="checkbox-group">
                    <label><input type="checkbox" checked /> FDA</label>
                    <label><input type="checkbox" /> EMA</label>
                    <label><input type="checkbox" /> PMDA</label>
                </div>
            </div>
        </div>
        <div className="card glass-panel">
            <h3 className="card-title">Guidance Documents</h3>
            <ul className="guidance-list">
                {[1, 2, 3, 4].map(i => (
                    <li key={i} className="guidance-item">
                        <div className="icon-box"><FileText size={20} /></div>
                        <div style={{ flex: 1 }}>
                            <h4 style={{ fontWeight: 600, fontSize: '1rem' }}>Clinical Lactation Studies: Considerations for Study Design</h4>
                            <div style={{ display: 'flex', gap: '1rem', fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                                <span>FDA</span>
                                <span>Draft Guidance</span>
                                <span>May 2023</span>
                            </div>
                        </div>
                        <button className="btn btn-secondary btn-sm">View</button>
                    </li>
                ))}
            </ul>
        </div>
        <style>{`
            .filter-group { margin-bottom: 1rem; }
            .filter-group label { display: block; font-weight: 500; margin-bottom: 0.5rem; }
            .checkbox-group { display: flex; flexDirection: column; gap: 0.5rem; }
            .guidance-list { list-style: none; display: flex; flexDirection: column; gap: 1rem; }
            .guidance-item { display: flex; gap: 1rem; alignItems: center; padding: 1rem; border: 1px solid var(--border-color); borderRadius: 8px; transition: background 0.2s; }
            .guidance-item:hover { background: #f8fafc; }
            .icon-box { width: 40px; height: 40px; background: #e0f2fe; color: var(--primary); borderRadius: 8px; display: flex; alignItems: center; justifyContent: center; }
            .btn-sm { padding: 0.25rem 0.75rem; font-size: 0.875rem; }
        `}</style>
    </div>
);

const CompetitorDeepDiveView = () => (
    <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <select className="input-field" style={{ width: '300px' }}>
                <option>Zyloprim (Comp-A)</option>
                <option>XF-202 (Comp-B)</option>
            </select>
            <button className="btn btn-primary">Generate Report</button>
        </div>
        <div className="card glass-panel" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
            Select a competitor to view detailed analysis...
        </div>
    </div>
);

const AdvancedIntelligenceView = () => (
    <div className="card glass-panel" style={{ display: 'flex', flexDirection: 'column', height: '600px' }}>
        <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)' }}>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Cpu className="text-primary" />
                AI Intelligence Analyst
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Ask complex questions across global regulatory databases.</p>
        </div>

        <div style={{ flex: 1, padding: '1.5rem', background: '#f8fafc', overflowY: 'auto' }}>
            <div className="chat-msg ai">
                <div className="msg-content">
                    Hello! I can help you find precedents for pediatric waivers in ontology, or summarize recent FDA interactions for competitors. What would you like to know?
                </div>
            </div>
            {/* User message placeholder */}
        </div>

        <div style={{ padding: '1rem', borderTop: '1px solid var(--border-color)', display: 'flex', gap: '1rem' }}>
            <input
                type="text"
                className="input-field"
                style={{ flex: 1 }}
                placeholder="Ask a question..."
            />
            <button className="btn btn-primary"><Search size={18} /></button>
        </div>
        <style>{`
            .chat-msg { margin-bottom: 1rem; display: flex; }
            .chat-msg.ai { justify-content: flex-start; }
            .msg-content { background: white; padding: 1rem; borderRadius: 12px; border: 1px solid var(--border-color); max-width: 80%; box-shadow: var(--shadow-sm); }
        `}</style>
    </div>
);

export default DrugIntelligence;
