import React, { useState, useEffect } from 'react';
import { getChannelProfile, getProjects, updateProject, deleteProject } from './db';
import Sidebar from './components/Sidebar';
import DashboardView from './components/DashboardView';
import KanbanView from './components/KanbanView';
import AssetsView from './components/AssetsView';
import SettingsView from './components/SettingsView';
import ProjectDrawer from './components/ProjectDrawer';
import LoginView from './components/LoginView';
import './App.css';

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('momo_theme') || 'dark');
  const [isAuthenticated, setIsAuthenticated] = useState(() => localStorage.getItem('momo_auth') === 'true');
  const [activeView, setActiveView] = useState('dashboard');
  const [selectedProject, setSelectedProject] = useState(null);
  const [channelProfile, setChannelProfile] = useState({});
  const [projectCount, setProjectCount] = useState(0);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('momo_theme', theme);
  }, [theme]);

  useEffect(() => {
    loadGlobalMeta();
    window.addEventListener('momo_db_update', loadGlobalMeta);
    return () => window.removeEventListener('momo_db_update', loadGlobalMeta);
  }, []);

  const loadGlobalMeta = () => {
    setChannelProfile(getChannelProfile());
    setProjectCount(getProjects().length);
  };

  const handleSaveProject = (updated) => {
    updateProject(updated);
    // Refresh selected project details state to match the saved database content
    if (selectedProject && selectedProject.id === updated.id) {
      setSelectedProject(updated);
    }
    // Dispatch event to notify nested components of database updates
    window.dispatchEvent(new Event('momo_db_update'));
  };

  const handleDeleteProject = (id) => {
    deleteProject(id);
    setSelectedProject(null);
    window.dispatchEvent(new Event('momo_db_update'));
  };

  // Helper to trigger drawer opening from child views
  const handleSelectProject = (project) => {
    setSelectedProject(project);
  };

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
    localStorage.setItem('momo_auth', 'true');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('momo_auth');
  };

  const renderActiveView = () => {
    switch (activeView) {
      case 'dashboard':
        return <DashboardView onSelectProject={handleSelectProject} />;
      case 'kanban':
        return <KanbanView onSelectProject={handleSelectProject} />;
      case 'assets':
        return <AssetsView onSelectProject={handleSelectProject} />;
      case 'settings':
        return <SettingsView theme={theme} setTheme={setTheme} />;
      default:
        return <DashboardView onSelectProject={handleSelectProject} />;
    }
  };

  if (!isAuthenticated) {
    return <LoginView onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="app-workspace">
      {/* Sidebar Navigation Component */}
      <Sidebar 
        activeView={activeView} 
        setActiveView={setActiveView} 
        channelProfile={channelProfile} 
        projectCount={projectCount} 
        onLogout={handleLogout}
      />

      {/* Main View Container */}
      <main className="app-main-content">
        {renderActiveView()}
      </main>

      {/* Slide-out details drawer / modal */}
      {selectedProject && (
        <ProjectDrawer 
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onSave={handleSaveProject}
          onDelete={handleDeleteProject}
        />
      )}
    </div>
  );
}

export default App;
