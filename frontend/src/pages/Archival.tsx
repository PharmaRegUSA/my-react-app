import React from 'react';
import { Package, Search, Filter, Clock } from 'lucide-react';

const Archival = () => {
    return (
        <div className="animate-fade-in">
            <div style={{ marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '1.875rem', marginBottom: '0.5rem' }}>Regulatory Archival</h1>
                <p style={{ color: 'var(--text-secondary)' }}>manage and track all regulatory submissions, correspondence, and queries.</p>
            </div>

            <div className="grid-container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
                <div className="card">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                        <div style={{ padding: '0.75rem', background: '#ecfdf5', borderRadius: '0.5rem', color: '#059669' }}>
                            <Package size={24} />
                        </div>
                        <div>
                            <h3 style={{ fontSize: '1.125rem', fontWeight: 600 }}>Health Authority Submissions</h3>
                            <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>12 Active Records</span>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                        <div style={{ padding: '0.75rem', background: '#eff6ff', borderRadius: '0.5rem', color: '#2563eb' }}>
                            <Clock size={24} />
                        </div>
                        <div>
                            <h3 style={{ fontSize: '1.125rem', fontWeight: 600 }}>Recent Correspondence</h3>
                            <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>5 New Items</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="card" style={{ marginTop: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <h3>Regulatory Log & Tracker</h3>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button className="btn btn-secondary">
                            <Filter size={16} />
                            <span>Filter</span>
                        </button>
                        <button className="btn btn-secondary">
                            <Search size={16} />
                            <span>Search</span>
                        </button>
                    </div>
                </div>

                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ borderBottom: '1px solid var(--border-color)', textAlign: 'left' }}>
                            <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Date</th>
                            <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Type</th>
                            <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Summary</th>
                            <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Owner</th>
                            <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                            <td style={{ padding: '1rem' }}>Oct 24, 2025</td>
                            <td style={{ padding: '1rem' }}>FDA Meeting</td>
                            <td style={{ padding: '1rem' }}>Pre-IND Meeting Minutes</td>
                            <td style={{ padding: '1rem' }}>Jane Doe</td>
                            <td style={{ padding: '1rem' }}><span style={{ padding: '0.25rem 0.75rem', background: '#dcfce7', color: '#166534', borderRadius: '999px', fontSize: '0.875rem' }}>Completed</span></td>
                        </tr>
                        <tr>
                            <td style={{ padding: '1rem' }}>Oct 20, 2025</td>
                            <td style={{ padding: '1rem' }}>Email</td>
                            <td style={{ padding: '1rem' }}>Response to IR #442</td>
                            <td style={{ padding: '1rem' }}>John Smith</td>
                            <td style={{ padding: '1rem' }}><span style={{ padding: '0.25rem 0.75rem', background: '#fef9c3', color: '#854d0e', borderRadius: '999px', fontSize: '0.875rem' }}>Pending</span></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Archival;
