import React, { useState } from 'react';
import { 
  ArrowLeft, Languages, Bell, Shield, Smartphone, Paintbrush, 
  Key, Check 
} from 'lucide-react';
import { Language, translations } from '../translations';

interface SystemSettingsScreenProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onBackToHome: () => void;
  isOffline: boolean;
  onToggleOffline: () => void;
}

export const SystemSettingsScreen: React.FC<SystemSettingsScreenProps> = ({
  language,
  onLanguageChange,
  onBackToHome,
  isOffline,
  onToggleOffline
}) => {
  const t = translations[language];

  // Notification States
  const [orderNotifs, setOrderNotifs] = useState(true);
  const [walletNotifs, setWalletNotifs] = useState(true);
  const [systemNotifs, setSystemNotifs] = useState(false);

  // Security States
  const [biometrics, setBiometrics] = useState(true);
  const [twoFactor, setTwoFactor] = useState(false);
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [passwordFeedback, setPasswordFeedback] = useState('');

  // Application / Cache States
  const [syncPreferences, setSyncPreferences] = useState('IMMEDIATE');
  const [isClearingCache, setIsClearingCache] = useState(false);
  const [cacheStatus, setCacheStatus] = useState('1.24 MB occupied');

  // Appearance States
  const [appearanceTheme, setAppearanceTheme] = useState<'LIGHT' | 'DARK'>('LIGHT');

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    if (!oldPassword || !newPassword) {
      setPasswordFeedback(t.settingsPasswordFeedbackError);
      return;
    }
    setPasswordFeedback(t.settingsPasswordFeedbackSuccess);
    setOldPassword('');
    setNewPassword('');
    setTimeout(() => {
      setPasswordFeedback('');
    }, 3050);
  };

  const handleClearCache = () => {
    setIsClearingCache(true);
    setTimeout(() => {
      setCacheStatus('0.00 KB occupied');
      setIsClearingCache(false);
    }, 1500);
  };

  return (
    <div className="space-y-5 animate-fade-in text-left">
      {/* Navigation Header */}
      <div className="flex items-center justify-between pb-1">
        <button 
          onClick={onBackToHome} 
          className="p-1 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl flex items-center gap-1 cursor-pointer transition shadow-2xs"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> {t.settingsBackToDashboard}
        </button>
        <span className="text-xs font-black uppercase text-slate-400 tracking-wider font-mono">
          {t.settingsUnifiedPrefs}
        </span>
      </div>

      {/* 1. Language Settings */}
      <div className="bg-white border border-slate-205 rounded-[28px] p-5 shadow-xs space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-50 pb-2.5">
          <div className="p-1.5 bg-blue-50 text-[#134074] rounded-lg">
            <Languages className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-xs font-black uppercase text-slate-800 tracking-wider font-mono leading-none">
              {t.settingsGovLang}
            </h3>
            <p className="text-[10px] text-slate-400 font-medium font-sans mt-1">
              {t.settingsGovLangDesc}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {[
            { key: 'en', label: 'English', desc: 'Standard Administrative' },
            { key: 'am', label: 'አማርኛ (Amharic)', desc: 'የፌደራል የሥራ ቋንቋ' },
            { key: 'om', label: 'Afaan Oromo', desc: 'Hojii Mootummaa' }
          ].map((lang) => (
            <button
              key={lang.key}
              type="button"
              onClick={() => onLanguageChange(lang.key as Language)}
              className={`p-3 pb-3.5 rounded-2xl border-2 transition-all cursor-pointer text-left flex flex-col justify-between h-20 ${
                language === lang.key
                  ? "bg-gradient-to-br from-[#134074] to-[#0d2a4d] text-white border-[#134074] shadow-sm"
                  : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <span className="text-xs font-extrabold">{lang.label}</span>
                {language === lang.key && <span className="w-1.5 h-1.5 bg-amber-400 rounded-full" />}
              </div>
              <span className={`text-[9px] font-medium leading-none block ${language === lang.key ? 'text-[#8DA9C4]' : 'text-slate-400'}`}>
                {lang.desc}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* 2. Notification Preferences */}
      <div className="bg-white border border-slate-205 rounded-[28px] p-5 shadow-xs space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-50 pb-2.5">
          <div className="p-1.5 bg-blue-50 text-[#134074] rounded-lg">
            <Bell className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-xs font-black uppercase text-slate-800 tracking-wider font-mono leading-none">
              {t.settingsCommBroadcasts}
            </h3>
            <p className="text-[10px] text-slate-400 font-medium font-sans mt-1">
              {t.settingsCommBroadcastsDesc}
            </p>
          </div>
        </div>

        <div className="space-y-4 text-xs font-sans">
          
          <div className="flex justify-between items-center">
            <div className="space-y-0.5">
              <strong className="text-slate-800 block">{t.settingsOrderNotifs}</strong>
              <span className="text-[10px] text-slate-400">{t.settingsOrderNotifsDesc}</span>
            </div>
            <label className="relative inline-flex items-center cursor-pointer select-none">
              <input 
                type="checkbox" 
                checked={orderNotifs} 
                onChange={() => setOrderNotifs(!orderNotifs)}
                className="sr-only peer" 
              />
              <div className="w-10 h-5.5 bg-slate-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:height-4.5 after:width-4.5 after:transition-all peer-checked:bg-emerald-500"></div>
            </label>
          </div>

          <hr className="border-slate-50" />

          <div className="flex justify-between items-center">
            <div className="space-y-0.5">
              <strong className="text-slate-800 block">{t.settingsCashlessNotifs}</strong>
              <span className="text-[10px] text-slate-400">{t.settingsCashlessNotifsDesc}</span>
            </div>
            <label className="relative inline-flex items-center cursor-pointer select-none">
              <input 
                type="checkbox" 
                checked={walletNotifs} 
                onChange={() => setWalletNotifs(!walletNotifs)}
                className="sr-only peer" 
              />
              <div className="w-10 h-5.5 bg-slate-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:height-4.5 after:width-4.5 after:transition-all peer-checked:bg-emerald-500"></div>
            </label>
          </div>

          <hr className="border-slate-50" />

          <div className="flex justify-between items-center">
            <div className="space-y-0.5">
              <strong className="text-slate-800 block">{t.settingsMinistrySecurity}</strong>
              <span className="text-[10px] text-slate-400">{t.settingsMinistrySecurityDesc}</span>
            </div>
            <label className="relative inline-flex items-center cursor-pointer select-none">
              <input 
                type="checkbox" 
                checked={systemNotifs} 
                onChange={() => setSystemNotifs(!systemNotifs)}
                className="sr-only peer" 
              />
              <div className="w-10 h-5.5 bg-slate-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:height-4.5 after:width-4.5 after:transition-all peer-checked:bg-emerald-500"></div>
            </label>
          </div>

        </div>
      </div>

      {/* 3. Security Settings */}
      <div className="bg-white border border-slate-205 rounded-[28px] p-5 shadow-xs space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-50 pb-2.5">
          <div className="p-1.5 bg-blue-50 text-[#134074] rounded-lg">
            <Shield className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-xs font-black uppercase text-slate-800 tracking-wider font-mono leading-none">
              {t.settingsIdentityPassphrase}
            </h3>
            <p className="text-[10px] text-slate-400 font-medium font-sans mt-1">
              {t.settingsIdentityPassphraseDesc}
            </p>
          </div>
        </div>

        <div className="space-y-4 text-xs font-sans">
          
          <div className="flex justify-between items-center">
            <div className="space-y-0.5">
              <strong className="text-slate-800 block">{t.settingsBiometricAuth}</strong>
              <span className="text-[10px] text-slate-400">{t.settingsBiometricAuthDesc}</span>
            </div>
            <label className="relative inline-flex items-center cursor-pointer select-none">
              <input 
                type="checkbox" 
                checked={biometrics} 
                onChange={() => setBiometrics(!biometrics)}
                className="sr-only peer" 
              />
              <div className="w-10 h-5.5 bg-slate-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:height-4.5 after:width-4.5 after:transition-all peer-checked:bg-emerald-500"></div>
            </label>
          </div>

          <hr className="border-slate-50" />

          <div className="flex justify-between items-center">
            <div className="space-y-0.5">
              <strong className="text-slate-800 block">{t.settingsTwoFactor}</strong>
              <span className="text-[10px] text-slate-400">{t.settingsTwoFactorDesc}</span>
            </div>
            <label className="relative inline-flex items-center cursor-pointer select-none">
              <input 
                type="checkbox" 
                checked={twoFactor} 
                onChange={() => setTwoFactor(!twoFactor)}
                className="sr-only peer" 
              />
              <div className="w-10 h-5.5 bg-slate-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:height-4.5 after:width-4.5 after:transition-all peer-checked:bg-emerald-500"></div>
            </label>
          </div>

          <hr className="border-slate-100 my-2" />

          {/* Password Change Field Block */}
          <form onSubmit={handlePasswordChange} className="space-y-3.5 pt-1.5 text-left">
            <strong className="text-slate-755 font-bold block text-xs">{t.settingsUpdatePassword}</strong>
            
            {passwordFeedback && (
              <div className={`p-2.5 rounded-xl border mb-2 text-[10.5px] font-bold ${
                passwordFeedback.includes('Success') || passwordFeedback.includes('ስኬት') || passwordFeedback.includes('Milkaa')
                  ? 'bg-emerald-50 border-emerald-250 text-emerald-800' 
                  : 'bg-rose-50 border-rose-250 text-rose-800'
              }`}>
                {passwordFeedback}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[9.5px] font-extrabold text-[#134074] uppercase block">{t.settingsCurrentPassword}</label>
                <input
                  type="password"
                  placeholder="••••••••••••••••"
                  value={oldPassword}
                  onChange={(e) => setOldPassword(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-205 focus:border-[#134074] text-xs font-semibold rounded-xl focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9.5px] font-extrabold text-[#134074] uppercase block">{t.settingsNewPassword}</label>
                <input
                  type="password"
                  placeholder="Insert secure passcode"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-205 focus:border-[#134074] text-xs font-semibold rounded-xl focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="py-2.5 px-4 bg-[#134074] hover:bg-[#0B2545] text-white text-xs font-extrabold uppercase tracking-wider rounded-xl cursor-pointer transition select-none flex items-center gap-1.5 shadow-2xs"
            >
              <Key className="w-3.5 h-3.5 text-blue-200" />
              <span>{t.settingsSubmitPasswordUpdate}</span>
            </button>
          </form>

        </div>
      </div>

      {/* 4. Application Settings */}
      <div className="bg-white border border-slate-205 rounded-[28px] p-5 shadow-xs space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-50 pb-2.5">
          <div className="p-1.5 bg-blue-50 text-[#134074] rounded-lg">
            <Smartphone className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-xs font-black uppercase text-slate-800 tracking-wider font-mono leading-none">
              {t.settingsAppPerformance}
            </h3>
            <p className="text-[10px] text-slate-400 font-medium font-sans mt-1">
              {t.settingsAppPerformanceDesc}
            </p>
          </div>
        </div>

        <div className="space-y-4 text-xs font-sans">
          
          <div className="flex justify-between items-center">
            <div className="space-y-0.5">
              <strong className="text-slate-800 block">{t.settingsOfflineSandbox}</strong>
              <span className="text-[10px] text-slate-400">{t.settingsOfflineSandboxDesc}</span>
            </div>
            <label className="relative inline-flex items-center cursor-pointer select-none">
              <input 
                type="checkbox" 
                checked={isOffline} 
                onChange={onToggleOffline}
                className="sr-only peer" 
              />
              <div className="w-10 h-5.5 bg-slate-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:height-4.5 after:width-4.5 after:transition-all peer-checked:bg-emerald-500"></div>
            </label>
          </div>

          <hr className="border-slate-50" />

          {/* Sync Preferences dropdown Selection */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
            <div className="space-y-0.5">
              <strong className="text-slate-800 block">{t.settingsSyncPolicy}</strong>
              <span className="text-[10px] text-slate-400">{t.settingsSyncPolicyDesc}</span>
            </div>
            
            <select
              value={syncPreferences}
              onChange={(e) => setSyncPreferences(e.target.value)}
              className="bg-slate-50 border border-slate-205 text-xs text-slate-700 font-bold rounded-xl px-2.5 py-1.5 focus:outline-none"
            >
              <option value="IMMEDIATE">{t.settingsSyncImmediate}</option>
              <option value="HOURLY">{t.settingsSyncHourly}</option>
              <option value="DAILY">{t.settingsSyncDaily}</option>
            </select>
          </div>

          <hr className="border-slate-50" />

          {/* Local cache storage management */}
          <div className="flex justify-between items-center text-xs">
            <div className="space-y-0.5">
              <strong className="text-slate-800 block">{t.settingsLocalCache}</strong>
              <span className="text-[10px] text-[#134074] font-bold font-mono block mt-0.5">{t.settingsLocalCache} {cacheStatus}</span>
            </div>

            <button
              onClick={handleClearCache}
              disabled={isClearingCache}
              className="py-1.5 px-3 bg-red-50 hover:bg-red-100 disabled:opacity-40 text-red-700 font-bold border border-red-100 rounded-lg text-[10px] transition cursor-pointer"
            >
              {isClearingCache ? t.settingsClearingCache : t.settingsClearCache}
            </button>
          </div>

        </div>
      </div>

      {/* 5. Appearance Selection */}
      <div className="bg-white border border-slate-205 rounded-[28px] p-5 shadow-xs space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-50 pb-2.5">
          <div className="p-1.5 bg-blue-50 text-[#134074] rounded-lg">
            <Paintbrush className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-xs font-black uppercase text-slate-800 tracking-wider font-mono leading-none">
              {t.settingsAppearance}
            </h3>
            <p className="text-[10px] text-slate-400 font-medium font-sans mt-1">
              {t.settingsAppearanceDesc}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 max-w-xs text-xs font-sans">
          <button
            onClick={() => setAppearanceTheme('LIGHT')}
            className={`p-3 rounded-2xl border flex flex-col justify-between items-start gap-3 text-left transition cursor-pointer ${
              appearanceTheme === 'LIGHT' 
                ? 'bg-[#134074] border-[#134074] text-white shadow-xs' 
                : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
          >
            <div className="flex items-center justify-between w-full">
              <strong>{t.settingsLightMode}</strong>
              <span className={`w-2 h-2 rounded-full ${appearanceTheme === 'LIGHT' ? 'bg-amber-400' : 'bg-slate-300'}`} />
            </div>
            <span className={`text-[9px] ${appearanceTheme === 'LIGHT' ? 'text-blue-100 font-medium' : 'text-slate-400 font-normal'}`}>{t.settingsLightModeDesc}</span>
          </button>

          <button
            onClick={() => setAppearanceTheme('DARK')}
            className={`p-3 rounded-2xl border flex flex-col justify-between items-start gap-3 text-left transition cursor-pointer ${
              appearanceTheme === 'DARK' 
                ? 'bg-[#134074] border-[#134074] text-white shadow-xs' 
                : 'bg-slate-50 border-slate-200 text-slate-705 hover:bg-slate-100'
            }`}
          >
            <div className="flex items-center justify-between w-full">
              <strong>{t.settingsDarkMode}</strong>
              <span className={`w-2 h-2 rounded-full ${appearanceTheme === 'DARK' ? 'bg-amber-400' : 'bg-slate-300'}`} />
            </div>
            <span className="text-[9px] text-slate-400 leading-none">{t.settingsDarkModeDesc}</span>
          </button>
        </div>
      </div>

    </div>
  );
};
