import { useState, useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import toast from 'react-hot-toast';
import { getFailures, createFailure, updateFailure, deleteFailure } from '../../services/api';
import FailureForm from './FailureForm';

function getSeverity(failure) {
  const dt = failure.downtime_hours || 0;
  const criticalTypes = ['Ventilator', 'Defibrillator', 'Anesthesia Machine'];
  if (dt > 24 || criticalTypes.includes(failure.equipment_type)) return 'critical';
  if (dt > 8) return 'warning';
  return 'normal';
}

const SEVERITY_LABELS = {
  critical: '🔴 Critical',
  warning: '🟡 Warning',
  normal: '🟢 Normal',
};

export default function Failures() {
  const [failures, setFailures] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editData, setEditData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('');
  const [filterSeverity, setFilterSeverity] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await getFailures();
      setFailures(data);
    } catch (err) {
      console.error(err);
      toast.error('Failed to load failure records');
    }
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const handleSave = async (formData) => {
    try {
      if (editData) {
        await updateFailure(editData.id, formData);
        toast.success('Record updated successfully');
      } else {
        await createFailure(formData);
        toast.success('Failure record added successfully');
      }
      setShowForm(false);
      setEditData(null);
      load();
    } catch (err) {
      toast.error('Error: ' + (err.response?.data?.detail || err.message));
    }
  };

  const handleDelete = async () => {
    if (!confirmDelete) return;
    try {
      await deleteFailure(confirmDelete);
      toast.success('Record deleted');
      setConfirmDelete(null);
      load();
    } catch (err) {
      toast.error('Error: ' + err.message);
    }
  };

  const handleEdit = (failure) => {
    setEditData(failure);
    setShowForm(true);
  };

  // Get unique equipment types for filter
  const equipmentTypes = useMemo(() => {
    return [...new Set(failures.map(f => f.equipment_type))].sort();
  }, [failures]);

  // Filter and search
  const filtered = useMemo(() => {
    return failures.filter(f => {
      const matchesSearch = !search || [
        f.equipment_id, f.equipment_type, f.brand, f.location, f.failure_type, f.action_taken
      ].some(val => val?.toLowerCase().includes(search.toLowerCase()));

      const matchesType = !filterType || f.equipment_type === filterType;
      const matchesSeverity = !filterSeverity || getSeverity(f) === filterSeverity;

      return matchesSearch && matchesType && matchesSeverity;
    });
  }, [failures, search, filterType, filterSeverity]);

  if (loading) {
    return (
      <div>
        <div className="section-header">
          <div className="skeleton" style={{ height: 28, width: 200 }} />
          <div className="skeleton" style={{ height: 40, width: 140, borderRadius: 14 }} />
        </div>
        <div className="skeleton" style={{ height: 44, marginBottom: 16 }} />
        {[1, 2, 3, 4].map(i => (
          <div key={i} className="skeleton" style={{ height: 56, marginBottom: 4 }} />
        ))}
      </div>
    );
  }

  return (
    <div className="fade-in">
      <div className="section-header">
        <h2>Equipment Failure Records</h2>
        <div className="section-header-actions">
          <span style={{ fontSize: '0.82em', color: '#6b7280' }}>
            {filtered.length} of {failures.length} records
          </span>
          <button className="btn btn-primary" onClick={() => { setEditData(null); setShowForm(true); }}>
            ➕ Add Failure
          </button>
        </div>
      </div>

      {/* ── Search & Filter Bar ── */}
      <div className="search-bar">
        <div className="search-input-wrapper">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            className="search-input"
            placeholder="Search by ID, type, brand, location..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <select className="filter-select" value={filterType} onChange={e => setFilterType(e.target.value)}>
          <option value="">All Equipment</option>
          {equipmentTypes.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
        <select className="filter-select" value={filterSeverity} onChange={e => setFilterSeverity(e.target.value)}>
          <option value="">All Severity</option>
          <option value="critical">🔴 Critical</option>
          <option value="warning">🟡 Warning</option>
          <option value="normal">🟢 Normal</option>
        </select>
        {(search || filterType || filterSeverity) && (
          <button className="btn btn-ghost btn-sm" onClick={() => { setSearch(''); setFilterType(''); setFilterSeverity(''); }}>
            ✕ Clear
          </button>
        )}
      </div>

      {/* ── Add/Edit Modal ── */}
      {showForm && createPortal(
        <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && setShowForm(false)}>
          <div className="modal-content">
            <div className="modal-header">
              <h2>{editData ? '✏️ Edit Failure' : '➕ Add Equipment Failure'}</h2>
              <button className="close-btn" onClick={() => setShowForm(false)}>✕</button>
            </div>
            <FailureForm
              initial={editData}
              onSave={handleSave}
              onCancel={() => setShowForm(false)}
            />
          </div>
        </div>,
        document.body
      )}

      {/* ── Confirm Delete Modal ── */}
      {confirmDelete && createPortal(
        <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && setConfirmDelete(null)}>
          <div className="modal-content" style={{ maxWidth: 420 }}>
            <div className="confirm-dialog">
              <div className="confirm-dialog-icon">🗑️</div>
              <h3>Delete this record?</h3>
              <p>This action cannot be undone. The failure record will be permanently removed from the database.</p>
              <div className="confirm-dialog-actions">
                <button className="btn btn-ghost" onClick={() => setConfirmDelete(null)}>Cancel</button>
                <button className="btn btn-danger" onClick={handleDelete}>Delete Record</button>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* ── Table ── */}
      {filtered.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">{failures.length === 0 ? '📋' : '🔍'}</div>
          <h3>{failures.length === 0 ? 'No Failures Recorded' : 'No Matching Records'}</h3>
          <p>
            {failures.length === 0
              ? 'Start tracking equipment failures by clicking "Add Failure" above.'
              : 'Try adjusting your search or filters to find what you\'re looking for.'}
          </p>
          {failures.length === 0 && (
            <button className="btn btn-primary" onClick={() => { setEditData(null); setShowForm(true); }}>
              ➕ Add First Failure
            </button>
          )}
        </div>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Equipment ID</th>
                <th>Type</th>
                <th>Brand</th>
                <th>Location</th>
                <th>Failure Date</th>
                <th>Failure Type</th>
                <th>Downtime</th>
                <th>Severity</th>
                <th>Action Taken</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(f => {
                const severity = getSeverity(f);
                return (
                  <tr key={f.id}>
                    <td style={{ fontWeight: 600, color: '#e0e0e5' }}>{f.equipment_id}</td>
                    <td>{f.equipment_type}</td>
                    <td>{f.brand}</td>
                    <td>{f.location}</td>
                    <td>{f.failure_date ? new Date(f.failure_date).toLocaleDateString() : '—'}</td>
                    <td>{f.failure_type}</td>
                    <td style={{ fontWeight: 500 }}>{f.downtime_hours}h</td>
                    <td>
                      <span className={`severity-badge ${severity}`}>
                        {SEVERITY_LABELS[severity]}
                      </span>
                    </td>
                    <td>{f.action_taken || '—'}</td>
                    <td>
                      <div className="action-buttons">
                        <button className="action-btn edit" onClick={() => handleEdit(f)}>Edit</button>
                        <button className="action-btn delete" onClick={() => setConfirmDelete(f.id)}>Delete</button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
