import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { X, Plus, Trash2, Calendar, FileText, Link, CheckSquare, Layers, Sparkles } from 'lucide-react';
import { getAssets, addAsset, deleteAsset } from '../db';

export default function ProjectDrawer({ project, onClose, onSave, onDelete }) {
  const { t } = useTranslation();
  const [editedProject, setEditedProject] = useState({ ...project });
  const [assets, setAssets] = useState([]);
  const [newAssetName, setNewAssetName] = useState('');
  const [newAssetType, setNewAssetType] = useState('B-Roll');
  const [newAssetSize, setNewAssetSize] = useState('15.4 MB');
  const [newChecklistItem, setNewChecklistItem] = useState('');

  useEffect(() => {
    setEditedProject({ ...project });
    loadAssets();
  }, [project]);

  const loadAssets = () => {
    const allAssets = getAssets();
    const projectAssets = allAssets.filter(a => a.projectId === project.id);
    setAssets(projectAssets);
  };

  const handleFieldChange = (field, value) => {
    const updated = { ...editedProject, [field]: value };
    setEditedProject(updated);
    onSave(updated);
  };

  const handleChecklistChange = (itemId, checked) => {
    const updatedChecklist = editedProject.checklist.map(item => 
      item.id === itemId ? { ...item, checked } : item
    );
    const updated = { ...editedProject, checklist: updatedChecklist };
    setEditedProject(updated);
    onSave(updated);
  };

  const handleAddChecklistItem = (e) => {
    if (e.key === 'Enter' && newChecklistItem.trim()) {
      const newItem = {
        id: `c-${Date.now()}`,
        text: newChecklistItem.trim(),
        checked: false
      };
      const updatedChecklist = [...editedProject.checklist, newItem];
      const updated = { ...editedProject, checklist: updatedChecklist };
      setEditedProject(updated);
      onSave(updated);
      setNewChecklistItem('');
    }
  };

  const handleRemoveChecklistItem = (itemId) => {
    const updatedChecklist = editedProject.checklist.filter(item => item.id !== itemId);
    const updated = { ...editedProject, checklist: updatedChecklist };
    setEditedProject(updated);
    onSave(updated);
  };

  const handleAddAsset = (e) => {
    e.preventDefault();
    if (!newAssetName.trim()) return;

    addAsset({
      projectId: project.id,
      name: newAssetName,
      type: newAssetType,
      size: newAssetSize
    });

    setNewAssetName('');
    loadAssets();
  };

  const handleDeleteAsset = (id) => {
    deleteAsset(id);
    loadAssets();
  };

  const handleAddTag = (e) => {
    if (e.key === 'Enter' && e.target.value.trim()) {
      const tag = e.target.value.trim();
      if (!editedProject.tags.includes(tag)) {
        const updatedTags = [...editedProject.tags, tag];
        handleFieldChange('tags', updatedTags);
      }
      e.target.value = '';
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    const updatedTags = editedProject.tags.filter(t => t !== tagToRemove);
    handleFieldChange('tags', updatedTags);
  };

  const checkedCount = editedProject.checklist.filter(item => item.checked).length;
  const progressPercent = Math.round((checkedCount / editedProject.checklist.length) * 100) || 0;

  // Translate status labels helper
  const getStatusLabel = (status) => {
    switch (status) {
      case 'Idea': return t("status.idea");
      case 'Scripting': return t("status.scripting");
      case 'Raw': return t("status.raw");
      case 'Editing': return t("status.editing");
      case 'Coloring': return t("status.coloring");
      case 'Uploaded': return t("status.uploaded");
      default: return status;
    }
  };

  return (
    <div className="drawer-overlay" onClick={onClose}>
      <div className="drawer-content" onClick={e => e.stopPropagation()}>
        <div className="drawer-header">
          <div className="header-meta">
            <span className="project-id-badge">{editedProject.id}</span>
            <span className={`status-badge status-${editedProject.status.toLowerCase().replace(' ', '-')}`}>
              {getStatusLabel(editedProject.status)}
            </span>
          </div>
          <button className="close-btn" onClick={onClose} aria-label="Close details">
            <X size={20} />
          </button>
        </div>

        <div className="drawer-body">
          {/* Title */}
          <div className="drawer-section">
            <input
              type="text"
              className="drawer-title-input"
              value={editedProject.title}
              onChange={e => handleFieldChange('title', e.target.value)}
              placeholder="Project Title"
            />
          </div>

          {/* Details Row */}
          <div className="drawer-grid">
            <div className="form-group">
              <label><Calendar size={14} /> {t("drawer.dueDate")}</label>
              <input
                type="date"
                value={editedProject.dueDate}
                onChange={e => handleFieldChange('dueDate', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label><Layers size={14} /> {t("drawer.workflowStatus")}</label>
              <select
                value={editedProject.status}
                onChange={e => handleFieldChange('status', e.target.value)}
              >
                <option value="Idea">{t("status.idea")}</option>
                <option value="Scripting">{t("status.scripting")}</option>
                <option value="Raw">{t("status.raw")}</option>
                <option value="Editing">{t("status.editing")}</option>
                <option value="Coloring">{t("status.coloring")}</option>
                <option value="Uploaded">{t("status.uploaded")}</option>
              </select>
            </div>
          </div>

          {/* YouTube Video URL if Uploaded */}
          {editedProject.status === 'Uploaded' && (
            <div className="drawer-section youtube-section animated glow-border">
              <label><Link size={14} /> {t("drawer.ytLink")}</label>
              <div className="input-with-button">
                <span className="youtube-prefix">youtube.com/watch?v=</span>
                <input
                  type="text"
                  placeholder="dQw4w9WgXcQ"
                  value={editedProject.youtubeId}
                  onChange={e => handleFieldChange('youtubeId', e.target.value)}
                />
              </div>
              {editedProject.youtubeId && (
                <a
                  href={`https://youtube.com/watch?v=${editedProject.youtubeId}`}
                  target="_blank"
                  rel="noreferrer"
                  className="youtube-preview-link"
                >
                  {t("drawer.viewLive")} &rarr;
                </a>
              )}
            </div>
          )}

          {/* Description */}
          <div className="drawer-section">
            <label><FileText size={14} /> {t("drawer.description")}</label>
            <textarea
              placeholder={t("drawer.descriptionPlaceholder")}
              value={editedProject.description}
              onChange={e => handleFieldChange('description', e.target.value)}
              rows={4}
            />
          </div>

          {/* Tags */}
          <div className="drawer-section">
            <label><Sparkles size={14} /> {t("drawer.tags")}</label>
            <div className="tags-manager">
              <div className="tags-list">
                {editedProject.tags.map(tag => (
                  <span key={tag} className="tag-pill">
                    {tag}
                    <button type="button" onClick={() => handleRemoveTag(tag)}>&times;</button>
                  </span>
                ))}
              </div>
              <input
                type="text"
                placeholder={t("drawer.tagsPlaceholder")}
                onKeyDown={handleAddTag}
                className="add-tag-input"
              />
            </div>
          </div>

          {/* Checklist (Video Six-Pack Progress) */}
          <div className="drawer-section checklist-section">
            <div className="section-title-row">
              <label><CheckSquare size={14} /> {t("drawer.checklistTitle")}</label>
              <span className="checklist-percentage">{progressPercent}%</span>
            </div>
            <div className="progress-bar-bg">
              <div className="progress-bar-fill" style={{ width: `${progressPercent}%` }}></div>
            </div>
            <div className="checklist-items">
              {editedProject.checklist.map(item => (
                <div key={item.id} className="checklist-item-row">
                  <label className="checklist-item">
                    <input
                      type="checkbox"
                      checked={item.checked}
                      onChange={e => handleChecklistChange(item.id, e.target.checked)}
                    />
                    <span className={item.checked ? 'checked-text' : ''}>{item.text}</span>
                  </label>
                  <button
                    type="button"
                    className="delete-checklist-item-btn"
                    onClick={() => handleRemoveChecklistItem(item.id)}
                    title="Remove task"
                  >
                    &times;
                  </button>
                </div>
              ))}
            </div>
            <input
              type="text"
              placeholder={t("drawer.checklistPlaceholder")}
              value={newChecklistItem}
              onChange={e => setNewChecklistItem(e.target.value)}
              onKeyDown={handleAddChecklistItem}
              className="add-checklist-input"
            />
          </div>

          {/* Asset Section */}
          <div className="drawer-section assets-section">
            <label><Layers size={14} /> {t("drawer.linkedAssets")} ({assets.length})</label>
            <div className="assets-list-container">
              {assets.length === 0 ? (
                <div className="no-assets-state">
                  {t("drawer.noAssets")}
                </div>
              ) : (
                <div className="drawer-assets-list">
                  {assets.map(asset => (
                    <div key={asset.id} className="drawer-asset-item">
                      <div className="asset-details">
                        <span className="asset-name" title={asset.name}>{asset.name}</span>
                        <div className="asset-sub-meta">
                          <span className="asset-type-badge">{asset.type}</span>
                          <span className="asset-size-label">{asset.size}</span>
                        </div>
                      </div>
                      <button 
                        className="delete-asset-btn" 
                        onClick={() => handleDeleteAsset(asset.id)}
                        title="Delete asset"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Add Asset Form */}
            <form onSubmit={handleAddAsset} className="add-asset-form">
              <div className="form-row-compact">
                <input
                  type="text"
                  placeholder={t("drawer.assetPlaceholder")}
                  value={newAssetName}
                  onChange={e => setNewAssetName(e.target.value)}
                  className="asset-name-input"
                />
              </div>
              <div className="form-row-compact flex-row">
                <select 
                  value={newAssetType} 
                  onChange={e => setNewAssetType(e.target.value)}
                  className="asset-type-select"
                >
                  <option value="B-Roll">{t("assets.broll")}</option>
                  <option value="Sound Effect">{t("assets.sfx")}</option>
                  <option value="Thumbnail">{t("assets.thumbnail")}</option>
                  <option value="Asset">{t("assets.other")}</option>
                </select>
                <input
                  type="text"
                  placeholder="12.5 MB"
                  value={newAssetSize}
                  onChange={e => setNewAssetSize(e.target.value)}
                  className="asset-size-input"
                />
                <button type="submit" className="add-asset-btn">
                  <Plus size={16} /> {t("drawer.add")}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Footer actions */}
        <div className="drawer-footer">
          <button 
            type="button" 
            className="btn-danger" 
            onClick={() => {
              if (confirm(t("drawer.deleteProjConfirm"))) {
                onDelete(editedProject.id);
                onClose();
              }
            }}
          >
            <Trash2 size={16} /> {t("drawer.deleteProj")}
          </button>
          <button type="button" className="btn-primary" onClick={onClose}>
            {t("drawer.closeSave")}
          </button>
        </div>
      </div>
    </div>
  );
}
