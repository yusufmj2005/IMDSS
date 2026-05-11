import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { getStats, runAnalysis } from '../../services/api';

const BAR_COLORS = ['#6366f1', '#818cf8', '#a78bfa', '#c084fc', '#e879f9', '#f472b6'];
const PIE_COLORS = ['#6366f1', '#22d3ee', '#34d399', '#fbbf24', '#f87171', '#a78bfa'];

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);
  const [analysisLoading, setAnalysisLoading] = useState(false);

  const loadStats = async () => {
    try {
      const { data } = await getStats();
      setStats(data);
    } catch (err) { console.error(err); }
    setLoading(false);
  };

  useEffect(() => {
    loadStats();
    // Auto-refresh every 30s for real-time feel
    const interval = setInterval(loadStats, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleAnalysis = async () => {
    setAnalysisLoading(true);
    try {
      const { data } = await runAnalysis();
      setAnalysis(data);
    } catch (err) { setAnalysis({ success: false, error: err.message }); }
    setAnalysisLoading(false);
  };

  if (loading) {
    return (
      <div>
        <div className="stats-grid">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="stat-card">
              <div className="skeleton" style={{ height: 16, width: '50%', marginBottom: 16 }} />
              <div className="skeleton" style={{ height: 40, width: '60%' }} />
            </div>
          ))}
        </div>
        <div className="skeleton" style={{ height: 320, borderRadius: 20 }} />
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">📊</div>
        <h3>No Data Available</h3>
        <p>Start by adding equipment failure records to see your dashboard analytics.</p>
      </div>
    );
  }

  const failureChartData = Object.entries(stats.failure_types || {}).map(([name, count]) => ({ name, count }));
  const equipmentChartData = Object.entries(stats.equipment_types || {}).slice(0, 6).map(([name, count]) => ({ name, count }));

  return (
    <div className="fade-in">
      {/* ── Section Header ── */}
      <div className="section-header">
        <h2>Performance Overview</h2>
        <div className="section-header-actions">
          <button className="btn btn-primary" onClick={handleAnalysis} disabled={analysisLoading}>
            {analysisLoading ? (
              <><span className="spinner" style={{ width: 16, height: 16, borderWidth: 2, margin: 0 }} /> Analyzing...</>
            ) : (
              <>🤖 Get AI Analysis</>
            )}
          </button>
        </div>
      </div>

      {/* ── Stat Cards ── */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-card-header">
            <h3>Total Failures</h3>
            <div className="stat-card-icon">📋</div>
          </div>
          <div className="value">{stats.total_failures}</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-header">
            <h3>Avg Downtime</h3>
            <div className="stat-card-icon">⏱️</div>
          </div>
          <div className="value">
            {stats.avg_downtime.toFixed(1)}
            <span className="value-suffix">hrs</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-card-header">
            <h3>Total Downtime</h3>
            <div className="stat-card-icon">⏳</div>
          </div>
          <div className="value">
            {stats.total_downtime}
            <span className="value-suffix">hrs</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-card-header">
            <h3>Critical Issues</h3>
            <div className="stat-card-icon">🚨</div>
          </div>
          <div className="value" style={{ color: stats.critical_count > 0 ? '#f87171' : undefined }}>
            {stats.critical_count}
          </div>
        </div>
      </div>

      {/* ── Charts ── */}
      <div style={{ display: 'grid', gridTemplateColumns: failureChartData.length > 0 && equipmentChartData.length > 0 ? '1.5fr 1fr' : '1fr', gap: 20 }}>
        {failureChartData.length > 0 && (
          <div className="chart-container">
            <h3 style={{ marginBottom: 20 }}>Failures by Type</h3>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={failureChartData} barCategoryGap="20%">
                <XAxis
                  dataKey="name"
                  tick={{ fill: '#6b7280', fontSize: 11 }}
                  axisLine={{ stroke: 'rgba(255,255,255,0.06)' }}
                  tickLine={false}
                />
                <YAxis
                  allowDecimals={false}
                  tick={{ fill: '#6b7280', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: 'rgba(255, 255, 255, 0.03)' }}
                  contentStyle={{
                    backgroundColor: 'rgba(16, 16, 24, 0.96)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '0.85em',
                    boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
                  }}
                  itemStyle={{ color: '#fff' }}
                />
                <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                  {failureChartData.map((_, i) => <Cell key={i} fill={BAR_COLORS[i % BAR_COLORS.length]} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {equipmentChartData.length > 0 && (
          <div className="chart-container">
            <h3 style={{ marginBottom: 20 }}>Equipment Distribution</h3>
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={equipmentChartData}
                  dataKey="count"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  innerRadius={55}
                  paddingAngle={3}
                  stroke="rgba(10,10,15,0.8)"
                  strokeWidth={2}
                >
                  {equipmentChartData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(16, 16, 24, 0.96)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '0.85em',
                    boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
                  }}
                  itemStyle={{ color: '#fff' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center', marginTop: 8 }}>
              {equipmentChartData.map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.75em', color: '#9ca3af' }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: PIE_COLORS[i % PIE_COLORS.length] }} />
                  {item.name}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ── AI Analysis Result ── */}
      {analysis && (
        <div className="analysis-box fade-in">
          <h3 style={{ marginBottom: 12 }}>
            {analysis.success ? '🤖 AI-Powered Analysis' : '⚠️ Analysis Error'}
          </h3>
          {analysis.success ? (
            <div style={{ lineHeight: 1.8 }} dangerouslySetInnerHTML={{
              __html: analysis.analysis
                .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                .replace(/\n/g, '<br/>')
            }} />
          ) : (
            <p style={{ color: '#fca5a5' }}>⚠️ {analysis.error}</p>
          )}
        </div>
      )}
    </div>
  );
}
