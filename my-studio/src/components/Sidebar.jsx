import { Flame, FolderOpen, Kanban, LayoutDashboard, Settings, LogOut } from "lucide-react";
import { Card } from "../theme/components";
import { useTranslation } from "react-i18next";

export default function Sidebar({ activeView, setActiveView, channelProfile, projectCount, onLogout }) {
  const { t, i18n } = useTranslation();

  return (
    <aside className="app-sidebar">
      {/* Brand logo */}
      <div className="sidebar-brand-row">
        <div className="brand-logo-bg">
          <Flame size={20} className="brand-icon-neon" />
        </div>
        <div>
          <h1 className="brand-title">Momo Studio</h1>
          <p className="brand-subtitle">Asset Manager v1.0</p>
        </div>
      </div>

      {/* Navigation Sections */}
      <div className="sidebar-nav-section">
        <span className="sidebar-nav-title">{t("nav.navigation")}</span>
        <nav className="sidebar-nav-list">
          <button className={`sidebar-nav-item ${activeView === "dashboard" ? "active" : ""}`} onClick={() => setActiveView("dashboard")}>
            <LayoutDashboard size={18} />
            <span>{t("nav.dashboard")}</span>
          </button>
          <button className={`sidebar-nav-item ${activeView === "kanban" ? "active" : ""}`} onClick={() => setActiveView("kanban")}>
            <Kanban size={18} />
            <span>{t("nav.workflow")}</span>
          </button>
          <button className={`sidebar-nav-item ${activeView === "assets" ? "active" : ""}`} onClick={() => setActiveView("assets")}>
            <FolderOpen size={18} />
            <span>{t("nav.assets")}</span>
          </button>
        </nav>
      </div>

      <div className="sidebar-nav-section">
        <span className="sidebar-nav-title">{t("nav.system")}</span>
        <nav className="sidebar-nav-list">
          <button className={`sidebar-nav-item ${activeView === "settings" ? "active" : ""}`} onClick={() => setActiveView("settings")}>
            <Settings size={18} />
            <span>{t("nav.settings")}</span>
          </button>
          <button className="sidebar-nav-item logout-btn" onClick={() => {
            if (confirm(t("sidebar.confirmLogout"))) {
              onLogout();
            }
          }}>
            <LogOut size={18} />
            <span>{t("sidebar.logout")}</span>
          </button>
        </nav>
      </div>

      {/* Sidebar Channel Status Widget using Card theme component */}
      <Card className="sidebar-channel-card">
        <div className="channel-info-row">
          <img src={channelProfile.avatarUrl || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80"} alt={channelProfile.channelName} className="channel-avatar" />
          <div className="channel-text">
            <span className="channel-name">{channelProfile.channelName || "MomoZ01"}</span>
            <span className="channel-handle">{channelProfile.handle || "@momoz01"}</span>
          </div>
        </div>
        <div className="channel-sub-count-row">
          <span className="sub-count-label">{t("sidebar.subscribers")}</span>
          <span className="sub-count-val">{channelProfile.subscribers ? channelProfile.subscribers.toLocaleString() : "—"}</span>
        </div>
        <div className="channel-meta-indicators">
          <div className="meta-indicator">
            <span className="indicator-dot green"></span>
            <span>{t("sidebar.online")}</span>
          </div>
          <div className="meta-indicator">
            <span className="indicator-count">{projectCount}</span>
            <span>{t("sidebar.projects")}</span>
          </div>
        </div>
      </Card>
    </aside>
  );
}
