import React, { useState } from 'react';
import { Save } from 'lucide-react';

const DrugDetail = ({ hideHeader = false, isEditMode = false }: { hideHeader?: boolean, isEditMode?: boolean }) => {
    const [formData, setFormData] = useState({
        drugName: 'Alzyper',
        indication: 'Alzheimers Disease',
        moleculeType: 'Small Molecule',
        moa: 'A novel gamma-secretase inhibitor targeting amyloid beta production.',
        targetPopulation: 'Adults aged 65+',
        phase: 'Phase 3'
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Saved:', formData);
        alert('Changes saved successfully!');
    };

    return (
        <div className="page-container" style={{ padding: hideHeader ? '0' : undefined }}>
            {!hideHeader && (
                <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-xl)' }}>
                    <div>
                        <h1 style={{ fontSize: '1.875rem', fontWeight: 700, color: 'var(--text-main)' }}>Drug Details</h1>
                        <p style={{ color: 'var(--text-muted)' }}>Manage core information for the drug candidate.</p>
                    </div>
                    {isEditMode && (
                        <button className="btn btn-primary" onClick={handleSubmit}>
                            <Save size={18} style={{ marginRight: '8px' }} />
                            Save Changes
                        </button>
                    )}
                </div>
            )}

            <div className="card glass-panel" style={{ maxWidth: '800px', margin: hideHeader ? '0' : '0 auto' }}>
                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label className="input-label" htmlFor="drugName">Drug Name / Code</label>
                        <input
                            type="text"
                            id="drugName"
                            name="drugName"
                            className="input-field"
                            value={formData.drugName}
                            onChange={handleChange}
                            placeholder="e.g., PR-101"
                            disabled={!isEditMode}
                        />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-md)' }}>
                        <div className="input-group">
                            <label className="input-label" htmlFor="moleculeType">Molecule Type</label>
                            <select
                                id="moleculeType"
                                name="moleculeType"
                                className="input-field"
                                value={formData.moleculeType}
                                onChange={handleChange}
                                disabled={!isEditMode}
                            >
                                <option value="Small Molecule">Small Molecule</option>
                                <option value="Biologic">Biologic</option>
                                <option value="Gene Therapy">Gene Therapy</option>
                                <option value="Vaccine">Vaccine</option>
                            </select>
                        </div>

                        <div className="input-group">
                            <label className="input-label" htmlFor="phase">Development Phase</label>
                            <select
                                id="phase"
                                name="phase"
                                className="input-field"
                                value={formData.phase}
                                onChange={handleChange}
                                disabled={!isEditMode}
                            >
                                <option value="Discovery">Discovery</option>
                                <option value="Pre-clinical">Pre-clinical</option>
                                <option value="Phase 1">Phase 1</option>
                                <option value="Phase 2">Phase 2</option>
                                <option value="Phase 3">Phase 3</option>
                            </select>
                        </div>
                    </div>

                    <div className="input-group">
                        <label className="input-label" htmlFor="indication">Indication</label>
                        <input
                            type="text"
                            id="indication"
                            name="indication"
                            className="input-field"
                            value={formData.indication}
                            onChange={handleChange}
                            placeholder="e.g., Non-Small Cell Lung Cancer"
                            disabled={!isEditMode}
                        />
                    </div>

                    <div className="input-group">
                        <label className="input-label" htmlFor="targetPopulation">Target Population</label>
                        <input
                            type="text"
                            id="targetPopulation"
                            name="targetPopulation"
                            className="input-field"
                            value={formData.targetPopulation}
                            onChange={handleChange}
                            placeholder="e.g., Adult patients with..."
                            disabled={!isEditMode}
                        />
                    </div>

                    <div className="input-group">
                        <label className="input-label" htmlFor="moa">Mechanism of Action (MOA)</label>
                        <textarea
                            id="moa"
                            name="moa"
                            className="input-field"
                            rows={4}
                            value={formData.moa}
                            onChange={handleChange}
                            placeholder="Describe the mechanism of action..."
                            style={{ resize: 'vertical' }}
                            disabled={!isEditMode}
                        />
                    </div>
                    {isEditMode && (
                        <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'flex-end' }}>
                            <button type="submit" className="btn btn-primary">
                                <Save size={18} /> Save Details
                            </button>
                        </div>
                    )}
                </form>
            </div>
        </div>
    );
};

export default DrugDetail;
