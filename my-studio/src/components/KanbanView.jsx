import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Plus, Search, Calendar, CheckSquare, Layers, Filter, Trash2 } from 'lucide-react';
import { getProjects, saveProjects, addProject, getAssets } from '../db';

const COLUMNS = [
  { id: 'Idea', labelKey: 'status.idea', color: '#8B5CF6' },
  { id: 'Scripting', labelKey: 'status.scripting', color: '#3B82F6' },
  { id: 'Raw', labelKey: 'status.raw', color: '#F97316' },
  { id: 'Editing', labelKey: 'status.editing', color: '#EC4899' },
  { id: 'Coloring', labelKey: 'status.coloring', color: '#F59E0B' },
  { id: 'Uploaded', labelKey: 'status.uploaded', color: '#10B981' }
];

export default function KanbanView({ onSelectProject }) {
  const { t } = useTranslation();
  const [projects, setProjects] = useState([]);
  const [assets, setAssets] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('All');
  const [draggedProjectId, setDraggedProjectId] = useState(null);
  const [activeOverColumn, setActiveOverColumn] = useState(null);

  useEffect(() => {
    loadData();
    // Set up a custom event listener to reload data when drawer closes or saves
    window.addEventListener('momo_db_update', loadData);
    return () => window.removeEventListener('momo_db_update', loadData);
  }, []);

  const loadData = () => {
    setProjects(getProjects());
    setAssets(getAssets());
  };

  // Drag and Drop implementation
  const handleDragStart = (e, id) => {
    setDraggedProjectId(id);
    e.dataTransfer.setData('text/plain', id);
    e.currentTarget.classList.add('dragging');
  };

  const handleDragEnd = (e) => {
    e.currentTarget.classList.remove('dragging');
    setDraggedProjectId(null);
    setActiveOverColumn(null);
  };

  const handleDragOver = (e, columnId) => {
    e.preventDefault();
    if (activeOverColumn !== columnId) {
      setActiveOverColumn(columnId);
    }
  };

  const handleDrop = (e, targetStatus) => {
    e.preventDefault();
    const id = e.dataTransfer.getData('text/plain') || draggedProjectId;
    if (!id) return;

    const allProjects = getProjects();
    const updated = allProjects.map(proj => {
      if (proj.id === id) {
        return { ...proj, status: targetStatus };
      }
      return proj;
    });

    saveProjects(updated);
    setProjects(updated);
    setDraggedProjectId(null);
    setActiveOverColumn(null);

    // Dispatch global event for other views
    window.dispatchEvent(new Event('momo_db_update'));
  };

  const handleAddNewProject = (columnId) => {
    const title = prompt(t("kanban.addProjectTitle"));
    if (!title || !title.trim()) return;

    const newProj = addProject({
      title: title.trim(),
      status: columnId,
      tags: ['New']
    });

    loadData();
    onSelectProject(newProj);
    
    // Dispatch global event
    window.dispatchEvent(new Event('momo_db_update'));
  };

  // Get all unique tags
  const allTags = ['All', ...new Set(projects.flatMap(p => p.tags))];

  // Filtering projects
  const filteredProjects = projects.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTag = selectedTag === 'All' || p.tags.includes(selectedTag);
    return matchesSearch && matchesTag;
  });

  // Calculate project asset counts
  const getAssetCount = (projId) => {
    return assets.filter(a => a.projectId === projId).length;
  };

  return (
    <div className="kanban-view-container animated fade-in">
      <div className="view-header">
        <div>
          <h2>{t("nav.workflow")}</h2>
          <p className="subtext">{t("kanban.dragDropSubtitle")}</p>
        </div>

        {/* Filter bar */}
        <div className="kanban-filter-bar">
          <div className="search-box">
            <Search size={16} />
            <input
              type="text"
              placeholder={t("kanban.searchPlaceholder")}
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="tag-filter-box">
            <Filter size={16} />
            <select
              value={selectedTag}
              onChange={e => setSelectedTag(e.target.value)}
            >
              {allTags.map(tag => (
                <option key={tag} value={tag}>
                  {tag === 'All' ? t("kanban.typeAll") : tag}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Board Layout */}
      <div className="kanban-board-grid">
        {COLUMNS.map(col => {
          const colProjects = filteredProjects.filter(p => p.status === col.id);
          const isOver = activeOverColumn === col.id;

          return (
            <div 
              key={col.id} 
              className={`kanban-column ${isOver ? 'column-drag-hover' : ''}`}
              onDragOver={e => handleDragOver(e, col.id)}
              onDrop={e => handleDrop(e, col.id)}
              onDragLeave={() => setActiveOverColumn(null)}
            >
              {/* Column Header */}
              <div className="column-header" style={{ borderTop: `3px solid ${col.color}` }}>
                <div className="col-header-info">
                  <span className="col-dot" style={{ backgroundColor: col.color }}></span>
                  <span className="col-label">{t(col.labelKey)}</span>
                  <span className="col-count">{colProjects.length}</span>
                </div>
                <button 
                  className="add-card-btn" 
                  onClick={() => handleAddNewProject(col.id)}
                  title="Add project to this column"
                >
                  <Plus size={14} />
                </button>
              </div>

              {/* Column Body / Cards container */}
              <div className="column-cards-container">
                {colProjects.length === 0 ? (
                  <div className="empty-column-placeholder">
                    {t("kanban.emptyColumn")}
                  </div>
                ) : (
                  colProjects.map(proj => {
                    const checkedTasks = proj.checklist.filter(i => i.checked).length;
                    const totalTasks = proj.checklist.length;
                    const assetCount = getAssetCount(proj.id);
                    
                    return (
                      <div
                        key={proj.id}
                        className="kanban-card glass-panel hover-scale"
                        draggable="true"
                        onDragStart={e => handleDragStart(e, proj.id)}
                        onDragEnd={handleDragEnd}
                        onClick={() => onSelectProject(proj)}
                      >
                        <div className="card-top-row">
                          <div className="card-tags">
                            {proj.tags.slice(0, 2).map(t => (
                              <span key={t} className="card-tag">{t}</span>
                            ))}
                          </div>
                          {proj.youtubeId && proj.status === 'Uploaded' && (
                            <span className="card-yt-indicator">YT</span>
                          )}
                        </div>

                        <h5 className="card-title">{proj.title}</h5>
                        {proj.description && (
                          <p className="card-desc-snippet">{proj.description}</p>
                        )}

                        <div className="card-progress-bar-container">
                          <div className="card-progress-meta">
                            <span>{t("kanban.checklistProgress")}</span>
                            <span>{checkedTasks}/{totalTasks}</span>
                          </div>
                          <div className="card-progress-track">
                            <div 
                              className="card-progress-fill" 
                              style={{ width: `${(checkedTasks / totalTasks) * 100}%` }}
                            ></div>
                          </div>
                        </div>

                        <div className="card-footer">
                          <div className="card-footer-item" title="Due Date">
                            <Calendar size={12} />
                            <span>{proj.dueDate}</span>
                          </div>
                          <div className="card-footer-item" title="Linked Assets">
                            <Layers size={12} />
                            <span>{assetCount} {t("kanban.assetsCount")}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
