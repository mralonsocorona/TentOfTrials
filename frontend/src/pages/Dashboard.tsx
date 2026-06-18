import React from 'react';
import { useDashboardStats } from '../hooks';

interface StatCard {
  key: string;
  label: string;
  color: string;
  suffix?: string;
}

const statCards: StatCard[] = [
  { key: 'totalUsers',       label: 'Total Users',       color: '#6366f1' },
  { key: 'activeSessions',   label: 'Active Sessions',   color: '#10b981' },
  { key: 'trialsCompleted',  label: 'Trials Completed',  color: '#f59e0b' },
  { key: 'avgResponseTime',  label: 'Avg Response Time', color: '#ef4444', suffix: 'ms' },
  { key: 'errorRate',        label: 'Error Rate',        color: '#8b5cf6', suffix: '%' },
  { key: 'uptime',           label: 'Uptime',            color: '#06b6d4', suffix: '%' },
];

const Dashboard: React.FC = () => {
  const { data: stats, isLoading, error } = useDashboardStats();

  if (isLoading) {
    return (
      <div className="dashboard-loading">
        <div className="spinner spinner-lg" role="status" aria-label="Loading" />
        <span>Loading dashboard…</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-error" role="alert">
        <span>⚠ Failed to load dashboard: {(error as Error).message}</span>
      </div>
    );
  }

  return (
    <div className="dashboard slide-up">
      <div className="dashboard-header">
        <h2>Dashboard</h2>
        <p className="dashboard-subtitle">Tent of Trials — system overview</p>
      </div>

      <div className="stats-grid">
        {statCards.map((card) => {
          const raw = (stats as Record<string, unknown>)?.[card.key];
          const value = raw != null ? String(raw) : '—';
          return (
            <div key={card.key} className="stat-card">
              <div
                className="stat-card-indicator"
                style={{ backgroundColor: card.color }}
                aria-hidden="true"
              />
              <div className="stat-card-content">
                <span className="stat-card-label">{card.label}</span>
                <span className="stat-card-value" style={{ color: card.color }}>
                  {value}{card.suffix ?? ''}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="dashboard-panels">
        <div className="panel">
          <h3>Recent Activity</h3>
          <div className="panel-placeholder">Activity feed will appear here</div>
        </div>
        <div className="panel">
          <h3>System Health</h3>
          <div className="panel-placeholder">Health metrics will appear here</div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
