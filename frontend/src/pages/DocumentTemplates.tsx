import React, { useState } from 'react';
import { ShoppingCart, FileText, Search, CreditCard, Download, RefreshCw, Star, Filter } from 'lucide-react';

const DocumentTemplates = () => {
    const [activeTab, setActiveTab] = useState('marketplace');
    const [cart, setCart] = useState<any[]>([]);

    const addToCart = (template: any) => {
        setCart([...cart, template]);
    };

    return (
        <div className="page-container animate-fade-in">
            <div className="page-header" style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                    <h1 style={{ fontSize: '1.875rem', fontWeight: 700, marginBottom: '0.5rem' }}>Templates & Forms</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Premium regulatory templates and AI-powered updates.</p>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button
                        className={`btn ${activeTab === 'updates' ? 'btn-primary' : 'btn-secondary'}`}
                        onClick={() => setActiveTab('updates')}
                    >
                        <RefreshCw size={18} /> Update Request
                    </button>
                    <button
                        className={`btn ${activeTab === 'cart' ? 'btn-primary' : 'btn-secondary'}`}
                        onClick={() => setActiveTab('cart')}
                        style={{ position: 'relative' }}
                    >
                        <ShoppingCart size={18} />
                        {cart.length > 0 && <span className="cart-badge">{cart.length}</span>}
                    </button>
                </div>
            </div>

            {/* Sub-nav for Marketplace if active */}
            {activeTab === 'marketplace' && (
                <div style={{ marginBottom: '1.5rem', display: 'flex', gap: '1rem' }}>
                    <div className="input-group" style={{ marginBottom: 0, flex: 1 }}>
                        <div style={{ position: 'relative' }}>
                            <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                            <input type="text" className="input-field" placeholder="Search templates..." style={{ paddingLeft: '36px' }} />
                        </div>
                    </div>
                    <button className="btn btn-secondary"><Filter size={18} /> Filters</button>
                </div>
            )}

            <div className="content-wrapper">
                {activeTab === 'marketplace' && <MarketplaceView onAdd={addToCart} />}
                {activeTab === 'cart' && <CartView cart={cart} onCheckout={() => setActiveTab('checkout')} />}
                {activeTab === 'checkout' && <CheckoutView onComplete={() => setActiveTab('access')} />}
                {activeTab === 'access' && <AccessView />}
                {activeTab === 'updates' && <UpdateRequestsView />}
            </div>

            <style>{`
                .cart-badge { position: absolute; top: -5px; right: -5px; background: var(--error); color: white; border-radius: 50%; width: 20px; height: 20px; font-size: 0.75rem; display: flex; alignItems: center; justifyContent: center; font-weight: 700; }
            `}</style>
        </div>
    );
};

// --- Sub-components ---

const MarketplaceView = ({ onAdd }: { onAdd: (t: any) => void }) => {
    const templates = [
        { id: 1, name: 'FDA IND Core Template Suite', phase: 'Phase 1', price: 499, rating: 4.8 },
        { id: 2, name: 'EMA CTA Application Forms', phase: 'Phase 1-2', price: 399, rating: 4.5 },
        { id: 3, name: 'Orphan Drug Designation Request', phase: 'Pre-clinical', price: 299, rating: 4.9 },
        { id: 4, name: 'Breakthrough Therapy Request', phase: 'Phase 2', price: 599, rating: 5.0 },
        { id: 5, name: 'Briefing Book (Type B Meeting)', phase: 'All', price: 199, rating: 4.7 },
        { id: 6, name: 'Annual Report Template', phase: 'Post-Market', price: 149, rating: 4.2 },
    ];

    return (
        <div className="grid-cards">
            {templates.map(t => (
                <div key={t.id} className="card glass-panel template-card">
                    <div className="card-icon"><FileText size={24} /></div>
                    <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '0.25rem' }}>{t.name}</h3>
                            <span className="price-tag">${t.price}</span>
                        </div>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '1rem' }}>{t.phase}</p>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', marginBottom: '1rem', fontSize: '0.875rem', color: '#f59e0b' }}>
                            <Star size={14} fill="#f59e0b" /> {t.rating}
                        </div>
                        <button className="btn btn-secondary btn-block" onClick={() => onAdd(t)}>Add to Cart</button>
                    </div>
                </div>
            ))}
            <style>{`
                .grid-cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 1.5rem; }
                .template-card { display: flex; gap: 1rem; align-items: flex-start; transition: transform 0.2s; }
                .template-card:hover { transform: translateY(-4px); box-shadow: var(--shadow-md); }
                .card-icon { padding: 1rem; background: #e0f2fe; color: var(--primary); border-radius: 8px; }
                .price-tag { font-weight: 700; color: var(--text-main); }
            `}</style>
        </div>
    );
};

const CartView = ({ cart, onCheckout }: { cart: any[], onCheckout: () => void }) => {
    const total = cart.reduce((acc, item) => acc + item.price, 0);
    return (
        <div className="card glass-panel" style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h2 style={{ marginBottom: '1.5rem' }}>Your Cart</h2>
            {cart.length === 0 ? <p style={{ color: 'var(--text-muted)' }}>Cart is empty</p> : (
                <>
                    <table style={{ width: '100%', marginBottom: '2rem' }}>
                        <tbody>
                            {cart.map((item, i) => (
                                <tr key={i} style={{ borderBottom: '1px solid var(--border-color)' }}>
                                    <td style={{ padding: '1rem 0' }}>
                                        <div style={{ fontWeight: 600 }}>{item.name}</div>
                                        <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{item.phase}</div>
                                    </td>
                                    <td style={{ textAlign: 'right', fontWeight: 600 }}>${item.price}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '1rem', borderTop: '2px solid var(--border-color)' }}>
                        <span style={{ fontSize: '1.25rem', fontWeight: 600 }}>Total</span>
                        <span style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--primary)' }}>${total}</span>
                    </div>
                    <button className="btn btn-primary btn-block" style={{ marginTop: '2rem', width: '100%' }} onClick={onCheckout}>
                        Proceed to Checkout
                    </button>
                </>
            )}
        </div>
    );
};

const CheckoutView = ({ onComplete }: { onComplete: () => void }) => (
    <div className="card glass-panel" style={{ maxWidth: '600px', margin: '0 auto' }}>
        <h2 style={{ marginBottom: '1.5rem' }}>Checkout</h2>
        <form onSubmit={(e) => { e.preventDefault(); onComplete(); }}>
            <div className="input-group">
                <label className="input-label">Card Number</label>
                <div style={{ position: 'relative' }}>
                    <CreditCard style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} size={20} />
                    <input type="text" className="input-field" placeholder="0000 0000 0000 0000" style={{ paddingLeft: '40px' }} />
                </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="input-group">
                    <label className="input-label">Expiry</label>
                    <input type="text" className="input-field" placeholder="MM/YY" />
                </div>
                <div className="input-group">
                    <label className="input-label">CVC</label>
                    <input type="text" className="input-field" placeholder="123" />
                </div>
            </div>
            <button className="btn btn-primary btn-block" style={{ marginTop: '1.5rem', width: '100%' }}>
                Confirm Purchase
            </button>
        </form>
    </div>
);

const AccessView = () => (
    <div className="card glass-panel" style={{ textAlign: 'center', padding: '3rem', maxWidth: '600px', margin: '0 auto' }}>
        <div style={{ width: '64px', height: '64px', background: '#dcfce7', color: '#166534', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
            <CheckCircle size={32} />
        </div>
        <h2 style={{ marginBottom: '1rem' }}>Purchase Successful!</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>You now have access to the selected templates.</p>
        <button className="btn btn-primary">
            <Download size={18} /> Download All
        </button>
    </div>
);

const UpdateRequestsView = () => (
    <div className="card glass-panel" style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h2 style={{ marginBottom: '1.5rem' }}>Request Template Update</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
            Regulations change fast. Request an AI-assisted update for any of your existing templates based on the latest guidance.
        </p>
        <div className="input-group">
            <label className="input-label">Select Template</label>
            <select className="input-field">
                <option>Investigator Brochure (v2.1)</option>
                <option>Clinical Protocol (v1.0)</option>
            </select>
        </div>
        <div className="input-group">
            <label className="input-label">Update Context</label>
            <textarea className="input-field" rows={4} placeholder="e.g. Please update based on the Oct 2025 FDA Draft Guidance on Diversity Plans." style={{ resize: 'vertical' }}></textarea>
        </div>
        <button className="btn btn-primary">
            <Wand2 size={18} /> Submit AI Request
        </button>
    </div>
);

// Helper for access view icon
import { CheckCircle, Wand2 } from 'lucide-react';

export default DocumentTemplates;
