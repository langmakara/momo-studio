import { AlertTriangle, CheckCircle2, Database, Info, RotateCcw, Save, User, Sun, Moon, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { Button, Card, Input } from "../theme/components";
import { useTranslation } from "react-i18next";

const Youtube = ({ size = 20, className = "", ...props }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="currentColor" />
  </svg>
);

const Github = ({ size = 14, className = "", ...props }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

import { getChannelProfile, isYouTubeConnected, saveChannelProfile, setYouTubeConnected } from "../db";

export default function SettingsView({ theme, setTheme }) {
  const { t, i18n } = useTranslation();
  const [profile, setProfile] = useState({});
  const [connected, setConnected] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [resetSuccess, setResetSuccess] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setProfile(getChannelProfile());
    setConnected(isYouTubeConnected());
  };

  const handleProfileSave = (e) => {
    e.preventDefault();
    saveChannelProfile(profile);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
    window.dispatchEvent(new Event("momo_db_update"));
  };

  const handleFieldChange = (field, value) => {
    setProfile({
      ...profile,
      [field]: value,
    });
  };

  const handleToggleConnection = () => {
    const nextState = !connected;
    setYouTubeConnected(nextState);
    setConnected(nextState);
    window.dispatchEvent(new Event("momo_db_update"));
  };

  const handleLanguageChange = (lang) => {
    i18n.changeLanguage(lang);
    window.dispatchEvent(new Event("momo_db_update"));
  };

  const handleResetDatabase = () => {
    if (confirm(t("settings.dbResetConfirm"))) {
      localStorage.clear();
      loadData();
      setResetSuccess(true);
      setTimeout(() => setResetSuccess(false), 3000);
      window.dispatchEvent(new Event("momo_db_update"));
    }
  };

  return (
    <div className="settings-view-container animated fade-in">
      <div className="view-header">
        <div>
          <h2>{t("settings.title")}</h2>
          <p className="subtext">{t("settings.subtitle")}</p>
        </div>
      </div>

      <div className="settings-grid">
        {/* Left Column: Config Panel */}
        <div className="settings-main-col">
          {/* YouTube Connection Status Card using Card and Button theme components */}
          <Card className="settings-card">
            <div className="settings-card-header">
              <Youtube size={20} className="icon-red" />
              <div>
                <h4>{t("settings.ytConnection")}</h4>
                <p>{t("settings.ytConnectionDesc")}</p>
              </div>
            </div>

            <div className="oauth-status-box">
              <div className="oauth-status-info">
                <div className={`status-indicator-light ${connected ? "connected" : "disconnected"}`}></div>
                <div>
                  <strong>
                    {t("settings.ytApiScope")}: <code>youtube.readonly</code>
                  </strong>
                  <p>{connected ? t("settings.connectedMsg") : t("settings.disconnectedMsg")}</p>
                </div>
              </div>
              <Button variant={connected ? "danger" : "primary"} onClick={handleToggleConnection}>
                {connected ? t("settings.disconnectBtn") : t("settings.connectBtn")}
              </Button>
            </div>
          </Card>

          {/* Preferences Card (Language & Theme Mode switcher) */}
          <Card className="settings-card">
            <div className="settings-card-header">
              <Sparkles size={20} className="icon-purple" />
              <div>
                <h4>{t("settings.preferences")}</h4>
                <p>{t("settings.preferencesDesc")}</p>
              </div>
            </div>

            <div className="preferences-form" style={{ padding: "8px 0" }}>
              <div className="form-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                <div className="form-group">
                  <label style={{ display: "block", marginBottom: "8px", fontSize: "13px", fontWeight: "500", color: "var(--text-secondary)" }}>
                    {t("settings.language")}
                  </label>
                  <select 
                    value={i18n.language ? i18n.language.substring(0, 2) : "en"} 
                    onChange={(e) => handleLanguageChange(e.target.value)}
                    style={{ width: "100%" }}
                  >
                    <option value="en">🇺🇸 English</option>
                    <option value="km">🇰🇭 ភាសាខ្មែរ (Khmer)</option>
                  </select>
                </div>

                <div className="form-group">
                  <label style={{ display: "block", marginBottom: "8px", fontSize: "13px", fontWeight: "500", color: "var(--text-secondary)" }}>
                    {t("settings.themeMode")}
                  </label>
                  <div className="theme-toggle-group">
                    <button 
                      type="button" 
                      className={`theme-toggle-btn ${theme === "dark" ? "active" : ""}`}
                      onClick={() => setTheme("dark")}
                    >
                      <Moon size={14} />
                      <span>{t("settings.themeDark")}</span>
                    </button>
                    <button 
                      type="button" 
                      className={`theme-toggle-btn ${theme === "light" ? "active" : ""}`}
                      onClick={() => setTheme("light")}
                    >
                      <Sun size={14} />
                      <span>{t("settings.themeLight")}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Channel Info Editor using Card, Input, and Button theme components */}
          <Card className="settings-card">
            <div className="settings-card-header">
              <User size={20} className="icon-purple" />
              <div>
                <h4>{t("settings.portfolioCustomization")}</h4>
                <p>{t("settings.portfolioCustomizationDesc")}</p>
              </div>
            </div>

            <form onSubmit={handleProfileSave} className="profile-edit-form">
              <div className="form-grid">
                <Input label={t("settings.channelName")} type="text" value={profile.channelName || ""} onChange={(e) => handleFieldChange("channelName", e.target.value)} required />
                <Input label={t("settings.ytHandle")} type="text" value={profile.handle || ""} onChange={(e) => handleFieldChange("handle", e.target.value)} required />
                <Input label={t("settings.avatarUrl")} type="text" value={profile.avatarUrl || ""} onChange={(e) => handleFieldChange("avatarUrl", e.target.value)} />
                <Input label={t("settings.subCount")} type="number" value={profile.subscribers || 0} onChange={(e) => handleFieldChange("subscribers", parseInt(e.target.value))} />
                <Input label={t("settings.lifetimeViews")} type="number" value={profile.totalViews || 0} onChange={(e) => handleFieldChange("totalViews", parseInt(e.target.value))} />
                <Input label={t("settings.videoCount")} type="number" value={profile.videoCount || 0} onChange={(e) => handleFieldChange("videoCount", parseInt(e.target.value))} />
              </div>

              <div className="form-actions-row">
                {saveSuccess && (
                  <span className="success-toast animated fade-in">
                    <CheckCircle2 size={14} /> {t("settings.profileUpdated")}
                  </span>
                )}
                <Button type="submit" variant="primary">
                  <Save size={16} /> {t("settings.saveChanges")}
                </Button>
              </div>
            </form>
          </Card>

          {/* Database Admin Card using Card and Button theme components */}
          <Card className="settings-card">
            <div className="settings-card-header">
              <Database size={20} className="icon-purple" />
              <div>
                <h4>{t("settings.dbAdmin")}</h4>
                <p>{t("settings.dbAdminDesc")}</p>
              </div>
            </div>

            <div className="db-danger-zone">
              <div className="danger-text">
                <AlertTriangle size={18} className="icon-amber animate-pulse" />
                <div>
                  <strong>{t("settings.resetCache")}</strong>
                  <p>{t("settings.resetCacheDesc")}</p>
                </div>
              </div>
              <Button variant="secondary" className="btn-db-reset" onClick={handleResetDatabase}>
                <RotateCcw size={16} /> {t("settings.resetBtn")}
              </Button>
            </div>
            {resetSuccess && <div className="db-reset-toast animated slide-in">{t("settings.dbResetToast")}</div>}
          </Card>
        </div>

        {/* Right Column: Developer Info / Readme using Card theme component */}
        <div className="settings-side-col">
          <Card className="dev-portfolio-card">
            <h4>
              <Info size={16} className="icon-purple" /> {t("settings.architecture")}
            </h4>

            <div className="tech-badge-container">
              <span className="tech-badge">Next.js Framework</span>
              <span className="tech-badge">Prisma ORM</span>
              <span className="tech-badge">PostgreSQL DB</span>
              <span className="tech-badge">OAuth 2.0 Flow</span>
              <span className="tech-badge">Vanilla CSS</span>
              <span className="tech-badge">Recharts APIs</span>
            </div>

            <div className="dev-doc-section">
              <h5>{t("settings.tsTypes")}</h5>
              <p>{t("settings.tsTypesDesc")}</p>
              <pre className="code-snippet">
                {`type ContentStatus = 
  | 'Idea' 
  | 'Scripting' 
  | 'Raw' 
  | 'Editing' 
  | 'Coloring' 
  | 'Uploaded';

interface ContentProject {
  id: string;
  title: string;
  status: ContentStatus;
  dueDate: string;
  tags: string[];
  youtubeId?: string;
  description: string;
  checklist: ChecklistItem[];
}`}
              </pre>
            </div>

            <div className="dev-doc-section">
              <h5>{t("settings.rateLimit")}</h5>
              <p>
                {t("settings.rateLimitDesc")}
              </p>
            </div>

            <div className="dev-doc-section">
              <h5>{t("settings.utility")}</h5>
              <p>
                {t("settings.utilityDesc")}
              </p>
            </div>

            <div className="portfolio-link-footer">
              <a href="https://github.com" target="_blank" rel="noreferrer" className="git-link">
                <Github size={14} /> {t("settings.viewSource")} &rarr;
              </a>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
