import React, { useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
    Activity,
    Compass,
    Globe,
    Send,
    FileText,
    Archive,
    ChevronDown,
    LogOut,
    Share2,
    PenTool
} from 'lucide-react';
import './Layout.css';

const Layout = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [isEditMode, setIsEditMode] = useState(false);
    const [showShareTooltip, setShowShareTooltip] = useState(false);

    const getPageTitle = (pathname: string) => {
        if (pathname.includes('strategy')) return 'Regulatory Strategy';
        if (pathname.includes('intelligence')) return 'Regulatory Intelligence';
        if (pathname.includes('submissions')) return 'Regulatory Submissions';
        if (pathname.includes('templates')) return 'Templates & Forms';
        if (pathname.includes('archival')) return 'Regulatory Archival';
        return 'Dashboard';
    };

    const handleShare = () => {
        const url = window.location.href;
        navigator.clipboard.writeText(url);
        setShowShareTooltip(true);
        setTimeout(() => setShowShareTooltip(false), 2000);
    };

    return (
        <div className="layout-container">
            <aside className="sidebar">
                <div className="sidebar-header">
                    <div className="logo-icon">
                        <Activity size={28} className="text-blue-400" />
                    </div>
                    <span className="logo-text">PharmaReg EZ</span>
                </div>

                <nav className="sidebar-nav">
                    <NavLink to="/app/strategy" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                        <Compass size={20} />
                        <span>Strategy</span>
                    </NavLink>
                    <NavLink to="/app/intelligence" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                        <Globe size={20} />
                        <span>Intelligence</span>
                    </NavLink>
                    <NavLink to="/app/submissions" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                        <Send size={20} />
                        <span>Submissions</span>
                    </NavLink>
                    <NavLink to="/app/templates" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                        <FileText size={20} />
                        <span>Templates</span>
                    </NavLink>
                    <NavLink to="/app/archival" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                        <Archive size={20} />
                        <span>Archival</span>
                    </NavLink>
                </nav>

                <div style={{ marginTop: 'auto', padding: '1rem' }}>
                    <div className="nav-item" style={{ cursor: 'pointer' }} onClick={() => navigate('/')}>
                        <LogOut size={20} />
                        <span>Logout</span>
                    </div>
                </div>
            </aside>

            <main className="main-content">
                <header className="top-bar">
                    <h2 className="page-title">{getPageTitle(location.pathname)}</h2>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginLeft: 'auto', marginRight: '2rem' }}>
                        <button
                            className={`btn ${isEditMode ? 'btn-primary' : 'btn-secondary'}`}
                            onClick={() => setIsEditMode(!isEditMode)}
                            style={{ height: '40px', padding: '0 1rem' }}
                        >
                            <PenTool size={16} />
                            {isEditMode ? 'Editing On' : 'Edit Mode'}
                        </button>

                        <div style={{ position: 'relative' }}>
                            <button
                                className="btn btn-secondary"
                                onClick={handleShare}
                                style={{ height: '40px', padding: '0 1rem' }}
                            >
                                <Share2 size={16} />
                                Share
                            </button>
                            {showShareTooltip && (
                                <div style={{
                                    position: 'absolute',
                                    top: '50px',
                                    right: '0',
                                    background: 'var(--text-main)',
                                    color: 'white',
                                    padding: '0.5rem 1rem',
                                    borderRadius: '4px',
                                    fontSize: '0.75rem',
                                    whiteSpace: 'nowrap',
                                    animation: 'fadeIn 0.2s',
                                    zIndex: 50
                                }}>
                                    Link copied!
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="user-profile">
                        <div className="avatar">JD</div>
                        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: '1.2' }}>
                            <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>Jane Doe</span>
                            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Reg. Manager</span>
                        </div>
                        <ChevronDown size={16} color="var(--text-muted)" />
                    </div>
                </header>
                <div className="content-area">
                    <Outlet context={{ isEditMode }} />
                </div>
            </main>
        </div>
    );
};

export default Layout;
