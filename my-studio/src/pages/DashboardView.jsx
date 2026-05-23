import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  Users, Eye, Clock, DollarSign, RefreshCw, AlertCircle, 
  Calendar, CheckCircle2, ChevronRight, Activity, Award
} from 'lucide-react';

const Youtube = ({ size = 24, className = '', ...props }) => (
  <svg 
    viewBox="0 0 24 24" 
    width={size} 
    height={size} 
    stroke="currentColor" 
    strokeWidth="2" 
    fill="none" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
    {...props}
  >
    <path 
      d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" 
    />
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="currentColor" />
  </svg>
);
import { 
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, 
  BarChart, Bar, CartesianGrid 
} from 'recharts';
import { 
  getChannelProfile, getChannelStats, getProjects, 
  isYouTubeConnected, setYouTubeConnected, saveChannelStats 
} from '../db';

export default function DashboardView({ onSelectProject }) {
  const { t } = useTranslation();
  const [profile, setProfile] = useState({});
  const [stats, setStats] = useState({ summary: {}, history: [] });
  const [projects, setProjects] = useState([]);
  const [connected, setConnected] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [lastSyncTime, setLastSyncTime] = useState('2 hours ago');
  const [showAuthModal, setShowAuthModal] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setProfile(getChannelProfile());
    setStats(getChannelStats());
    setProjects(getProjects());
    setConnected(isYouTubeConnected());
  };

  const handleSync = () => {
    setSyncing(true);
    // Simulate API fetch delay
    setTimeout(() => {
      setSyncing(false);
      setLastSyncTime('Just now');
      // Mock slight bump in metrics to show sync works
      const currentStats = getChannelStats();
      const updatedStats = {
        summary: {
          viewsLast30Days: currentStats.summary.viewsLast30Days + Math.floor(Math.random() * 1200) + 300,
          subscribersGainLast30Days: currentStats.summary.subscribersGainLast30Days + Math.floor(Math.random() * 40) + 10,
          watchTimeHoursLast30Days: currentStats.summary.watchTimeHoursLast30Days + Math.floor(Math.random() * 50) + 5,
          estimatedRevenue: parseFloat((currentStats.summary.estimatedRevenue + Math.random() * 15).toFixed(2))
        },
        history: currentStats.history.map(day => ({
          ...day,
          views: day.views + Math.floor(Math.random() * 200)
        }))
      };
      saveChannelStats(updatedStats);
      setStats(updatedStats);
    }, 1200);
  };

  const handleConnectYoutube = () => {
    setShowAuthModal(true);
  };

  const confirmOAuth = () => {
    setYouTubeConnected(true);
    setConnected(true);
    setShowAuthModal(false);
    loadData();
  };

  // Stats calculation
  const statusCounts = projects.reduce((acc, curr) => {
    acc[curr.status] = (acc[curr.status] || 0) + 1;
    return acc;
  }, { Idea: 0, Scripting: 0, Raw: 0, Editing: 0, Coloring: 0, Uploaded: 0 });

  const nextDeadlines = projects
    .filter(p => p.status !== 'Uploaded')
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
    .slice(0, 3);

  // Custom tooltips for Recharts
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="custom-tooltip">
          <p className="tooltip-label">{label}</p>
          <p className="tooltip-value">Views: <span className="highlight">{payload[0].value.toLocaleString()}</span></p>
          {payload[1] && (
            <p className="tooltip-subvalue">Subscribers: <span className="highlight-sub">+{payload[1].value}</span></p>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="dashboard-container animated fade-in">
      {/* Upper Sync Header */}
      <div className="view-header">
        <div>
          <h2>{t("dashboard.title")}</h2>
          <p className="subtext">{t("dashboard.subtitle")}</p>
        </div>

        <div className="header-actions">
          {connected ? (
            <div className="sync-status">
              <span className="sync-dot animate-pulse"></span>
              <span className="sync-time">{t("dashboard.linked")}: {profile.handle} ({t("dashboard.cacheUpdated")} {lastSyncTime})</span>
              <button 
                onClick={handleSync} 
                className={`sync-btn ${syncing ? 'loading' : ''}`}
                disabled={syncing}
                title="Sync from YouTube API"
              >
                <RefreshCw size={14} className={syncing ? 'spin-anim' : ''} />
                {t("dashboard.syncAnalytics")}
              </button>
            </div>
          ) : (
            <button className="connect-youtube-header-btn" onClick={handleConnectYoutube}>
              <Youtube size={16} /> {t("dashboard.linkYoutube")}
            </button>
          )}
        </div>
      </div>

      {/* Non-Connected Alert Overlay */}
      {!connected && (
        <div className="connection-banner animated slide-in">
          <div className="banner-icon-bg">
            <Youtube size={24} className="youtube-red" />
          </div>
          <div className="banner-content">
            <h4>{t("dashboard.integrationPending")}</h4>
            <p>{t("dashboard.integrationPendingDesc")}</p>
          </div>
          <button className="btn-primary" onClick={handleConnectYoutube}>
            {t("dashboard.connectChannel")}
          </button>
        </div>
      )}

      {/* Numerical Stats Widgets Grid */}
      <div className="stats-grid">
        <div className="stat-card glass-panel hover-scale">
          <div className="stat-header">
            <div className="stat-icon-wrapper views-icon">
              <Eye size={20} />
            </div>
            <span className="stat-trend trend-up">+14.2%</span>
          </div>
          <div className="stat-body">
            <span className="stat-label">{t("dashboard.viewsLast30Days")}</span>
            <h3 className="stat-number">{stats.summary.viewsLast30Days?.toLocaleString() || '—'}</h3>
          </div>
        </div>

        <div className="stat-card glass-panel hover-scale">
          <div className="stat-header">
            <div className="stat-icon-wrapper subs-icon">
              <Users size={20} />
            </div>
            <span className="stat-trend trend-up">+8.5%</span>
          </div>
          <div className="stat-body">
            <span className="stat-label">{t("dashboard.newSubscribers")}</span>
            <h3 className="stat-number">+{stats.summary.subscribersGainLast30Days?.toLocaleString() || '—'}</h3>
          </div>
        </div>

        <div className="stat-card glass-panel hover-scale">
          <div className="stat-header">
            <div className="stat-icon-wrapper hours-icon">
              <Clock size={20} />
            </div>
            <span className="stat-trend trend-up">+5.1%</span>
          </div>
          <div className="stat-body">
            <span className="stat-label">{t("dashboard.watchTime")}</span>
            <h3 className="stat-number">{stats.summary.watchTimeHoursLast30Days?.toLocaleString() || '—'}</h3>
          </div>
        </div>

        <div className="stat-card glass-panel hover-scale">
          <div className="stat-header">
            <div className="stat-icon-wrapper revenue-icon">
              <DollarSign size={20} />
            </div>
            <span className="stat-trend trend-up">+22.4%</span>
          </div>
          <div className="stat-body">
            <span className="stat-label">{t("dashboard.estimatedRevenue")}</span>
            <h3 className="stat-number">${stats.summary.estimatedRevenue?.toFixed(2) || '—'}</h3>
          </div>
        </div>
      </div>

      {/* Main Charts & Side Columns */}
      <div className="dashboard-layout-row">
        {/* Chart Column */}
        <div className="chart-column glass-panel">
          <div className="panel-title-row">
            <h4>{t("dashboard.channelGrowth")}</h4>
            <span className="badge-purple">{t("dashboard.last30Days")}</span>
          </div>
          <div className="chart-wrapper">
            {stats.history.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={stats.history} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="viewsGlow" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="date" stroke="#6b7280" fontSize={11} tickLine={false} />
                  <YAxis stroke="#6b7280" fontSize={11} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <CartesianGrid strokeDasharray="3 3" stroke="#2e303a" opacity={0.3} />
                  <Area 
                    type="monotone" 
                    dataKey="views" 
                    stroke="#8B5CF6" 
                    strokeWidth={2}
                    fillOpacity={1} 
                    fill="url(#viewsGlow)" 
                    />
                  {connected && (
                    <Area 
                      type="monotone" 
                      dataKey="subs" 
                      stroke="#10B981" 
                      strokeWidth={1}
                      fillOpacity={0.05} 
                      fill="#10B981" 
                    />
                  )}
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="chart-placeholder">{t("dashboard.noData")}</div>
            )}
          </div>
        </div>

        {/* Project Pipeline Summary Column */}
        <div className="pipeline-column glass-panel">
          <h4>{t("dashboard.workflowDistribution")}</h4>
          <div className="pipeline-stats">
            {Object.entries(statusCounts).map(([status, count]) => {
              const total = projects.length || 1;
              const percent = Math.round((count / total) * 100);
              // Translate status labels
              const translatedStatus = (() => {
                switch (status) {
                  case 'Idea': return t("status.idea");
                  case 'Scripting': return t("status.scripting");
                  case 'Raw': return t("status.raw");
                  case 'Editing': return t("status.editing");
                  case 'Coloring': return t("status.coloring");
                  case 'Uploaded': return t("status.uploaded");
                  default: return status;
                }
              })();
              return (
                <div key={status} className="pipeline-progress-item">
                  <div className="pipeline-progress-meta">
                    <span className="pipeline-label">
                      <span className={`status-dot status-${status.toLowerCase().replace(' ', '-')}`}></span>
                      {translatedStatus}
                    </span>
                    <span className="pipeline-count">{count} {count === 1 ? t("dashboard.proj") : t("dashboard.projs")}</span>
                  </div>
                  <div className="mini-progress-bg">
                    <div 
                      className={`mini-progress-fill status-fill-${status.toLowerCase().replace(' ', '-')}`} 
                      style={{ width: `${percent}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Deadlines & Creator Channel Section */}
      <div className="dashboard-layout-row">
        {/* Deadlines Card */}
        <div className="deadlines-card glass-panel">
          <div className="panel-title-row">
            <h4><Calendar size={18} className="icon-purple" /> {t("dashboard.upcomingDeadlines")}</h4>
            <span className="subtext-small">{t("dashboard.sortedByDueDate")}</span>
          </div>
          <div className="deadlines-list">
            {nextDeadlines.length === 0 ? (
              <div className="no-deadlines">
                <CheckCircle2 size={32} className="success-icon" />
                <p>{t("dashboard.noDeadlines")}</p>
              </div>
            ) : (
              nextDeadlines.map(proj => {
                const daysLeft = Math.ceil((new Date(proj.dueDate) - new Date()) / (1000 * 60 * 60 * 24));
                const isOverdue = daysLeft < 0;
                // Translate status labels
                const translatedStatus = (() => {
                  switch (proj.status) {
                    case 'Idea': return t("status.idea");
                    case 'Scripting': return t("status.scripting");
                    case 'Raw': return t("status.raw");
                    case 'Editing': return t("status.editing");
                    case 'Coloring': return t("status.coloring");
                    case 'Uploaded': return t("status.uploaded");
                    default: return proj.status;
                  }
                })();
                
                return (
                  <div 
                    key={proj.id} 
                    className="deadline-item hover-scale"
                    onClick={() => onSelectProject(proj)}
                  >
                    <div className="deadline-left">
                      <span className={`status-tag status-${proj.status.toLowerCase().replace(' ', '-')}`}>
                        {translatedStatus}
                      </span>
                      <span className="deadline-title">{proj.title}</span>
                    </div>
                    <div className="deadline-right">
                      <span className={`deadline-time ${isOverdue ? 'overdue' : ''}`}>
                        {isOverdue ? t("dashboard.overdue") : `${daysLeft} ${t("dashboard.daysLeft")}`}
                      </span>
                      <ChevronRight size={16} />
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Creator Channel Stats Details */}
        <div className="channel-detail-card glass-panel">
          <div className="panel-title-row">
            <h4><Award size={18} className="icon-purple" /> {t("dashboard.youtubeStats")}</h4>
            {connected && <span className="status-pill connected">{t("dashboard.verified")}</span>}
          </div>
          {connected ? (
            <div className="channel-stats-expanded">
              <div className="channel-avatar-info">
                <img src={profile.avatarUrl} alt="MomoZ01 Profile" className="channel-avatar-large animate-pulse-slow" />
                <div>
                  <h4 className="profile-large-name">{profile.channelName}</h4>
                  <p className="profile-large-handle">{profile.handle}</p>
                </div>
              </div>
              <div className="extended-stats-row">
                <div className="ext-stat-box">
                  <span className="ext-label">{t("dashboard.lifetimeSubscribers")}</span>
                  <span className="ext-val">{profile.subscribers.toLocaleString()}</span>
                </div>
                <div className="ext-stat-box">
                  <span className="ext-label">{t("dashboard.lifetimeViews")}</span>
                  <span className="ext-val">{profile.totalViews.toLocaleString()}</span>
                </div>
                <div className="ext-stat-box">
                  <span className="ext-label">{t("dashboard.totalVideos")}</span>
                  <span className="ext-val">{profile.videoCount}</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="channel-oauth-cta">
              <Activity size={32} className="faded-icon" />
              <p>{t("dashboard.linkYoutubeCta")}</p>
              <button className="btn-secondary" onClick={handleConnectYoutube}>
                {t("dashboard.oauthConnect")}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* YouTube Mock OAuth Modal */}
      {showAuthModal && (
        <div className="modal-overlay" onClick={() => setShowAuthModal(false)}>
          <div className="oauth-modal glass-panel animated scale-up" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div className="brand-header">
                <div className="g-logo">G</div>
                <h5>{t("oauth.signIn")}</h5>
              </div>
              <button className="close-btn" onClick={() => setShowAuthModal(false)}>&times;</button>
            </div>
            <div className="oauth-body">
              <p className="app-request-text">{t("oauth.requestAccess")}</p>
              
              <div className="oauth-scopes-list">
                <div className="scope-item">
                  <input type="checkbox" checked disabled />
                  <div>
                    <h6>{t("oauth.scope1Title")}</h6>
                    <p className="scope-link">https://www.googleapis.com/auth/yt-analytics.readonly</p>
                  </div>
                </div>
                <div className="scope-item">
                  <input type="checkbox" checked disabled />
                  <div>
                    <h6>{t("oauth.scope2Title")}</h6>
                    <p className="scope-link">https://www.googleapis.com/auth/youtube.readonly</p>
                  </div>
                </div>
              </div>

              <div className="oauth-channel-select">
                <p className="choose-acc-text">{t("oauth.selectChannel")}</p>
                <div className="oauth-channel-option" onClick={confirmOAuth}>
                  <img src={profile.avatarUrl || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80'} alt="MomoZ01" />
                  <div>
                    <strong>{profile.channelName || 'MomoZ01'}</strong>
                    <span>{profile.handle || '@momoz01'} (124K subscribers)</span>
                  </div>
                </div>
              </div>

              <p className="terms-privacy-text">
                {t("oauth.termsText")}
              </p>
            </div>
            <div className="modal-footer">
              <button className="btn-text" onClick={() => setShowAuthModal(false)}>{t("oauth.cancel")}</button>
              <button className="btn-primary" onClick={confirmOAuth}>{t("oauth.authorize")}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
