import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { checkApiKey, saveApiKey, testApiKey, getCustomOptions, addCustomOption } from '../../services/api';

export default function Settings() {
  const [apiKey, setApiKey] = useState('');
  const [hasKey, setHasKey] = useState(false);
  const [saving, setSaving] = useState(false);
  const [testing, setTesting] = useState(false);
  const [options, setOptions] = useState(null);

  const loadAll = async () => {
    try {
      const { data: keyStatus } = await checkApiKey();
      setHasKey(keyStatus.has_key);
      const { data: opts } = await getCustomOptions();
      setOptions(opts);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { loadAll(); }, []);

  const handleSaveKey = async () => {
    if (!apiKey.trim()) {
      toast.error('Please enter an API key');
      return;
    }
    setSaving(true);
    try {
      const { data } = await saveApiKey(apiKey);
      if (data.success) {
        toast.success('API key saved and verified!');
        setHasKey(true);
        setApiKey('');
      } else {
        toast.error(data.error || 'Failed to save key');
      }
    } catch (err) {
      toast.error('Error: ' + err.message);
    }
    setSaving(false);
  };

  const handleTestKey = async () => {
    setTesting(true);
    try {
      const { data } = await testApiKey();
      if (data.success) {
        toast.success('✅ Connection successful! ' + (data.test_response || ''));
      } else {
        toast.error(data.error || 'Connection test failed');
      }
    } catch (err) {
      toast.error('Error: ' + err.message);
    }
    setTesting(false);
  };

  const handleAddOption = async (category, inputId) => {
    const input = document.getElementById(inputId);
    const val = input?.value?.trim();
    if (!val) {
      toast.error('Please enter a value');
      return;
    }
    try {
      const { data } = await addCustomOption(category, val);
      if (data.success === false) {
        toast.error(data.error || 'Already exists');
      } else {
        toast.success(`Added "${val}" to ${category.replace(/_/g, ' ')}`);
        input.value = '';
        loadAll();
      }
    } catch (err) {
      toast.error(err.message);
    }
  };

  const categoryLabels = {
    equipment_types: { label: 'Equipment Types', icon: '🏥', desc: 'Add custom equipment types for your hospital' },
    brands: { label: 'Brands', icon: '🏢', desc: 'Add equipment manufacturer brands' },
    failure_types: { label: 'Failure Types', icon: '⚡', desc: 'Define custom failure categories' },
    actions_taken: { label: 'Actions Taken', icon: '🔧', desc: 'Add resolution action types' },
  };

  return (
    <div className="fade-in">
      <div className="section-header">
        <h2>Application Settings</h2>
      </div>

      {/* ── API Key Section ── */}
      <div className="settings-section">
        <h3>🔑 Gemini AI Configuration</h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
          <span className={`severity-badge ${hasKey ? 'normal' : 'critical'}`}>
            {hasKey ? '✅ Configured' : '❌ Not set'}
          </span>
          <span style={{ fontSize: '0.82em', color: '#6b7280' }}>
            Get a free key at{' '}
            <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noreferrer"
              style={{ color: '#818cf8', textDecoration: 'none' }}>
              Google AI Studio ↗
            </a>
          </span>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <input
            type="password"
            placeholder="Paste your Gemini API key..."
            value={apiKey}
            onChange={e => setApiKey(e.target.value)}
            style={{
              flex: 1, minWidth: 220, padding: '12px 16px', borderRadius: 14,
              border: '1px solid rgba(255,255,255,0.06)', background: 'rgba(12,12,20,0.6)',
              color: '#f0f0f5', fontFamily: 'inherit', fontSize: '0.88em',
            }}
          />
          <button className="btn btn-primary" onClick={handleSaveKey} disabled={saving}>
            {saving ? '⏳ Saving...' : '💾 Save Key'}
          </button>
          <button className="btn btn-success" onClick={handleTestKey} disabled={testing}>
            {testing ? '⏳ Testing...' : '🔌 Test Connection'}
          </button>
        </div>
      </div>

      {/* ── Custom Options ── */}
      {options && (
        <div className="settings-section" style={{ marginTop: 24 }}>
          <h3>📋 Custom Autocomplete Options</h3>
          <p style={{ color: '#6b7280', fontSize: '0.82em', marginBottom: 20 }}>
            Customize the autocomplete suggestions that appear when adding failure records.
          </p>
          {['equipment_types', 'brands', 'failure_types', 'actions_taken'].map(cat => {
            const meta = categoryLabels[cat];
            return (
              <div key={cat} style={{ marginTop: 24, paddingTop: 20, borderTop: '1px solid rgba(255,255,255,0.04)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  <span>{meta.icon}</span>
                  <h4 style={{ fontWeight: 600, fontSize: '0.9em', color: '#e0e0e5' }}>{meta.label}</h4>
                </div>
                <p style={{ fontSize: '0.78em', color: '#6b7280', marginBottom: 10 }}>{meta.desc}</p>
                <div className="custom-field-list">
                  {options[cat]?.map((v, i) => (
                    <span key={i} className="custom-field-item">{v}</span>
                  ))}
                </div>
                <div className="add-field-form">
                  <input
                    id={`add-${cat}`}
                    placeholder={`Add new ${meta.label.toLowerCase().slice(0, -1)}...`}
                    onKeyDown={e => e.key === 'Enter' && handleAddOption(cat, `add-${cat}`)}
                  />
                  <button className="btn btn-success btn-sm" onClick={() => handleAddOption(cat, `add-${cat}`)}>
                    Add
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
