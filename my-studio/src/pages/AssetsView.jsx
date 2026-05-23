import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  Plus, Search, Layers, FileText, Download, Trash2, Tag, 
  ExternalLink, Video, Music, Image as ImageIcon, FileCode 
} from 'lucide-react';
import { getAssets, getProjects, addAsset, deleteAsset } from '../db';

export default function AssetsView({ onSelectProject }) {
  const { t } = useTranslation();
  const [assets, setAssets] = useState([]);
  const [projects, setProjects] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('All');
  const [selectedProjectId, setSelectedProjectId] = useState('All');

  // Form states
  const [newAssetName, setNewAssetName] = useState('');
  const [newAssetType, setNewAssetType] = useState('B-Roll');
  const [newAssetSize, setNewAssetSize] = useState('');
  const [targetProjectId, setTargetProjectId] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  useEffect(() => {
    loadData();
    window.addEventListener('momo_db_update', loadData);
    return () => window.removeEventListener('momo_db_update', loadData);
  }, []);

  const loadData = () => {
    setAssets(getAssets());
    const allProjects = getProjects();
    setProjects(allProjects);
    if (allProjects.length > 0 && !targetProjectId) {
      setTargetProjectId(allProjects[0].id);
    }
  };

  const handleCreateAsset = (e) => {
    e.preventDefault();
    if (!newAssetName.trim() || !targetProjectId) return;

    // Generate random size if empty
    const size = newAssetSize.trim() || `${(Math.random() * 150 + 1).toFixed(1)} MB`;

    addAsset({
      projectId: targetProjectId,
      name: newAssetName.trim(),
      type: newAssetType,
      size: size
    });

    setNewAssetName('');
    setNewAssetSize('');
    setShowAddForm(false);
    loadData();

    // Dispatch update
    window.dispatchEvent(new Event('momo_db_update'));
  };

  const handleDeleteAsset = (id) => {
    if (confirm(t("assets.deleteConfirm"))) {
      deleteAsset(id);
      loadData();
      window.dispatchEvent(new Event('momo_db_update'));
    }
  };

  // Find project title for asset
  const getProjectTitle = (projId) => {
    const proj = projects.find(p => p.id === projId);
    return proj ? proj.title : 'Orphaned Asset';
  };

  const getProjectObj = (projId) => {
    return projects.find(p => p.id === projId);
  };

  // Filtering
  const filteredAssets = assets.filter(asset => {
    const matchesSearch = asset.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === 'All' || asset.type === selectedType;
    const matchesProject = selectedProjectId === 'All' || asset.projectId === selectedProjectId;
    return matchesSearch && matchesType && matchesProject;
  });

  const getAssetIcon = (type) => {
    switch (type) {
      case 'B-Roll': return <Video size={18} className="asset-type-icon text-pink" />;
      case 'Sound Effect': return <Music size={18} className="asset-type-icon text-blue" />;
      case 'Thumbnail': return <ImageIcon size={18} className="asset-type-icon text-amber" />;
      default: return <FileCode size={18} className="asset-type-icon text-purple" />;
    }
  };

  return (
    <div className="assets-view-container animated fade-in">
      <div className="view-header">
        <div>
          <h2>{t("assets.title")}</h2>
          <p className="subtext">{t("assets.subtitle")}</p>
        </div>

        <button className="btn-primary" onClick={() => setShowAddForm(!showAddForm)}>
          <Plus size={16} /> {t("assets.linkNew")}
        </button>
      </div>

      {/* Add Asset Dialog Form */}
      {showAddForm && (
        <form onSubmit={handleCreateAsset} className="add-asset-full-form glass-panel animated slide-in">
          <h4>{t("assets.linkFormTitle")}</h4>
          <div className="form-grid-assets">
            <div className="form-group">
              <label>{t("assets.filename")}</label>
              <input
                type="text"
                placeholder="e.g. resolve_cyberpunk_lut.cube"
                value={newAssetName}
                onChange={e => setNewAssetName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>{t("assets.type")}</label>
              <select value={newAssetType} onChange={e => handleAssetTypeChange(e)}>
                <option value="B-Roll">{t("assets.broll")}</option>
                <option value="Sound Effect">{t("assets.sfx")}</option>
                <option value="Thumbnail">{t("assets.thumbnail")}</option>
                <option value="Asset">{t("assets.other")}</option>
              </select>
            </div>

            <div className="form-group">
              <label>{t("assets.targetProject")}</label>
              <select value={targetProjectId} onChange={e => setTargetProjectId(e.target.value)}>
                {projects.map(p => (
                  <option key={p.id} value={p.id}>{p.title}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>{t("assets.fileSize")}</label>
              <input
                type="text"
                placeholder="e.g. 15.4 MB"
                value={newAssetSize}
                onChange={e => setNewAssetSize(e.target.value)}
              />
            </div>
          </div>
          <div className="form-actions-row">
            <button type="button" className="btn-text" onClick={() => setShowAddForm(false)}>{t("assets.cancel")}</button>
            <button type="submit" className="btn-primary">{t("assets.linkBtn")}</button>
          </div>
        </form>
      )}

      {/* Asset Repository Filter Controls */}
      <div className="assets-filter-strip glass-panel">
        <div className="search-box">
          <Search size={16} />
          <input
            type="text"
            placeholder={t("assets.searchPlaceholder")}
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="filter-controls-row">
          <div className="select-wrapper">
            <label>{t("assets.typeLabel")}</label>
            <select value={selectedType} onChange={e => setSelectedType(e.target.value)}>
              <option value="All">{t("assets.allTypes")}</option>
              <option value="B-Roll">{t("assets.broll")}</option>
              <option value="Sound Effect">{t("assets.sfx")}</option>
              <option value="Thumbnail">{t("assets.thumbnail")}</option>
              <option value="Asset">{t("assets.other")}</option>
            </select>
          </div>

          <div className="select-wrapper">
            <label>{t("assets.projectLabel")}</label>
            <select value={selectedProjectId} onChange={e => setSelectedProjectId(e.target.value)}>
              <option value="All">{t("assets.allProjects")}</option>
              {projects.map(p => (
                <option key={p.id} value={p.id}>{p.title}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Grid of Assets */}
      <div className="assets-grid-display">
        {filteredAssets.length === 0 ? (
          <div className="empty-assets-state glass-panel">
            <FileText size={48} className="faded-icon" />
            <h3>{t("assets.noAssets")}</h3>
            <p>{t("assets.noAssetsDesc")}</p>
          </div>
        ) : (
          filteredAssets.map(asset => {
            const projectObj = getProjectObj(asset.projectId);
            
            return (
              <div key={asset.id} className="asset-card glass-panel hover-scale">
                {/* Visual Thumbnail representation for B-rolls or images */}
                <div className="asset-visual-header">
                  {asset.url ? (
                    <img src={asset.url} alt={asset.name} className="asset-card-img" />
                  ) : (
                    <div className="asset-card-placeholder">
                      {getAssetIcon(asset.type)}
                      <span className="type-lbl">{asset.type}</span>
                    </div>
                  )}
                  <span className="asset-size-badge">{asset.size}</span>
                </div>

                <div className="asset-card-body">
                  <h5 className="asset-card-name" title={asset.name}>{asset.name}</h5>
                  <div className="asset-project-link-row">
                    <span className="linked-proj-tag">{t("assets.linkedProj")}</span>
                    <button 
                      onClick={() => projectObj && onSelectProject(projectObj)}
                      className="project-link-btn"
                      title="Open project details"
                    >
                      {getProjectTitle(asset.projectId)}
                      <ExternalLink size={10} />
                    </button>
                  </div>
                </div>

                <div className="asset-card-footer">
                  <span className="asset-date">{asset.createdAt}</span>
                  <button 
                    onClick={() => handleDeleteAsset(asset.id)}
                    className="delete-asset-card-btn"
                    title="Remove asset connection"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );

  function handleAssetTypeChange(e) {
    const type = e.target.value;
    setNewAssetType(type);
    // Suggest appropriate default size for the type
    if (type === 'B-Roll') setNewAssetSize('120.4 MB');
    else if (type === 'Sound Effect') setNewAssetSize('4.2 MB');
    else if (type === 'Thumbnail') setNewAssetSize('8.1 MB');
    else setNewAssetSize('1.5 MB');
  }
}
