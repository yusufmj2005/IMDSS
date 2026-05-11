import { useState } from 'react';

const FIELDS = [
  { key: 'equipment_id', label: 'Equipment ID', type: 'text', required: true, placeholder: 'e.g. VNT-001' },
  { key: 'equipment_type', label: 'Equipment Type', type: 'text', required: true, placeholder: 'e.g. Ventilator, MRI Scanner' },
  { key: 'brand', label: 'Brand', type: 'text', required: true, placeholder: 'e.g. Philips, GE Healthcare' },
  { key: 'location', label: 'Location', type: 'text', required: true, placeholder: 'e.g. ICU, Radiology Dept' },
  { key: 'install_date', label: 'Install Date', type: 'date' },
  { key: 'last_maintenance_date', label: 'Last Maintenance', type: 'date' },
  { key: 'failure_date', label: 'Failure Date', type: 'date', required: true },
  { key: 'failure_type', label: 'Failure Type', type: 'text', required: true, placeholder: 'e.g. Power Failure, Sensor Issue' },
  { key: 'downtime_hours', label: 'Downtime (hours)', type: 'number', required: true, placeholder: 'e.g. 4.5' },
  { key: 'action_taken', label: 'Action Taken', type: 'text', placeholder: 'e.g. Repaired, Replaced Part' },
  { key: 'usage_hours_per_day', label: 'Usage (hrs/day)', type: 'number', placeholder: 'e.g. 12' },
];

export default function FailureForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(() => {
    const defaults = {};
    FIELDS.forEach(f => {
      defaults[f.key] = initial?.[f.key] || (f.type === 'number' ? '' : '');
    });
    return defaults;
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await onSave({
        ...form,
        downtime_hours: parseFloat(form.downtime_hours) || 0,
        usage_hours_per_day: parseFloat(form.usage_hours_per_day) || 0,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-grid">
        {FIELDS.map(f => (
          <div className="form-group" key={f.key}>
            <label>
              {f.label}
              {f.required && <span className="required"> *</span>}
            </label>
            <input
              type={f.type}
              value={form[f.key]}
              onChange={e => setForm(prev => ({ ...prev, [f.key]: e.target.value }))}
              required={f.required}
              step={f.type === 'number' ? '0.1' : undefined}
              placeholder={f.placeholder}
              disabled={submitting}
            />
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 12, marginTop: 28, justifyContent: 'flex-end' }}>
        <button type="button" className="btn btn-ghost" onClick={onCancel} disabled={submitting}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? '⏳ Saving...' : (initial ? '✏️ Update Record' : '💾 Save Record')}
        </button>
      </div>
    </form>
  );
}
