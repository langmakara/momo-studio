import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, Input, Button } from '../theme/components';
import { Flame, Eye, EyeOff } from 'lucide-react';

export default function LoginView({ onLoginSuccess }) {
  const { t, i18n } = useTranslation();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) return;

    setIsLoading(true);
    setErrorMsg('');

    // Mock authentication with credentials: admin / admin
    setTimeout(() => {
      if (username.toLowerCase() === 'admin' && password === 'admin') {
        onLoginSuccess();
      } else {
        setErrorMsg(t('login.error'));
        setIsLoading(false);
      }
    }, 800);
  };

  const handleLanguageChange = (lang) => {
    i18n.changeLanguage(lang);
  };

  const currentLang = i18n.resolvedLanguage || i18n.language || 'en';

  return (
    <div className="login-page-container">
      {/* Top right language selector */}
      <div className="login-lang-header">
        <button 
          className={`login-lang-btn ${currentLang.startsWith('en') ? 'active' : ''}`}
          onClick={() => handleLanguageChange('en')}
        >
          🇺🇸 EN
        </button>
        <button 
          className={`login-lang-btn ${currentLang.startsWith('km') ? 'active' : ''}`}
          onClick={() => handleLanguageChange('km')}
        >
          🇰🇭 KM
        </button>
      </div>

      <div className="login-card-wrapper animated scale-up">
        <Card className="login-card">
          <div className="login-logo-section">
            <div className="brand-logo-bg animate-pulse-slow">
              <Flame size={28} className="brand-icon-neon" />
            </div>
            <h2>Momo Studio</h2>
            <p className="subtitle">{t('login.subtitle')}</p>
          </div>

          <form onSubmit={handleSubmit} className="login-form-body">
            <Input
              label={t('login.username')}
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder={t('login.placeholderUsername')}
              required
              autoFocus
            />

            <div className="login-password-group" style={{ position: 'relative' }}>
              <Input
                label={t('login.password')}
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={t('login.placeholderPassword')}
                required
                style={{ paddingRight: '45px' }}
              />
              <button
                type="button"
                className="password-toggle-btn"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {errorMsg && (
              <div className="login-error-alert animated shake">
                <span>{errorMsg}</span>
              </div>
            )}

            <Button 
              type="submit" 
              variant="primary" 
              className="login-submit-btn"
              disabled={isLoading}
              style={{ width: '100%', justifyContent: 'center', marginTop: '10px' }}
            >
              {isLoading ? (
                <div className="loading-spinner-small"></div>
              ) : (
                t('login.button')
              )}
            </Button>

            <div className="login-demo-helper">
              <p>{t('login.demoCredentials')}</p>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}
