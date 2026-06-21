import React, { useState } from 'react';
import { ArrowLeft, User, ShieldCheck, Mail, Briefcase, Building, Save } from 'lucide-react';
import { Employee } from '../types';
import { Language, translations } from '../translations';

interface EmployeeProfileScreenProps {
  currentEmployee: Employee;
  language: Language;
  onBackToHome: () => void;
}

export const EmployeeProfileScreen: React.FC<EmployeeProfileScreenProps> = ({
  currentEmployee,
  language,
  onBackToHome
}) => {
  const [profileName, setProfileName] = useState(currentEmployee.name);
  const [profileEmail, setProfileEmail] = useState(currentEmployee.email);
  const [profilePosition, setProfilePosition] = useState(currentEmployee.position);
  
  const [isEditing, setIsEditing] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const t = translations[language];

  const handleSaveChanges = (e: React.FormEvent) => {
    e.preventDefault();
    setIsEditing(false);
    setSaveSuccess(true);
    setTimeout(() => {
      setSaveSuccess(false);
    }, 2500);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'ACTIVE':
        return 'bg-emerald-50 border-emerald-150 text-emerald-800';
      case 'FROZEN':
        return 'bg-amber-100 border-amber-250 text-amber-900';
      case 'INACTIVE':
        return 'bg-slate-100 border-slate-200 text-slate-600';
      default:
        return 'bg-blue-50 border-blue-200 text-blue-800';
    }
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
          {t.profileTitle}
        </span>
      </div>

      {saveSuccess && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-3.5 rounded-3xl flex items-center gap-2 text-xs font-bold shadow-xs">
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{t.profileSaveSuccess}</span>
        </div>
      )}

      {/* Main card covering Personal information layout */}
      <div className="bg-white border border-slate-205 rounded-[28px] overflow-hidden shadow-xs">
        {/* Banner with high design rhythm */}
        <div className="h-28 bg-[#134074] relative flex items-end px-6 pb-4">
          <div className="absolute inset-0 bg-black/40" />
          <p className="text-[10px] font-mono tracking-widest text-[#8DA9C4] font-extrabold uppercase relative z-10">
            {t.profileBannerTag}
          </p>
        </div>

        {/* Profile Identity display block */}
        <div className="px-6 pb-6 relative">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-10 mb-6">
            <div className="flex items-end gap-3.5">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#134074] to-slate-900 border-4 border-white text-white flex items-center justify-center font-extrabold text-2xl shadow-md relative overflow-hidden shrink-0">
                {profileName.split(' ')[0][0]}{profileName.split(' ')[1]?.[0] || 'E'}
                <div className="absolute inset-x-0 bottom-0 py-0.5 bg-black/40 text-[8px] font-mono tracking-wider font-bold text-center">
                  SECURE
                </div>
              </div>

              <div>
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-[9.5px] font-black tracking-wider text-[#134074] bg-blue-50 border border-blue-150 px-2 py-0.5 rounded uppercase">
                    ID: {currentEmployee.id}
                  </span>
                  <span className={`text-[9px] font-black border px-2 py-0.5 rounded uppercase ${getStatusBadge(currentEmployee.status)}`}>
                    {currentEmployee.status === 'ACTIVE' ? t.activeStatus : t.inactiveStatus}
                  </span>
                </div>
                <h2 className="text-base font-black text-slate-805 tracking-tight font-sans mt-1.5">
                  {profileName}
                </h2>
                <p className="text-xs text-slate-450 font-medium">
                  {profilePosition} • {currentEmployee.department}
                </p>
              </div>
            </div>

            <button 
              onClick={() => setIsEditing(!isEditing)}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-705 font-extrabold text-xs rounded-xl cursor-pointer transition select-none flex items-center gap-1.5 self-start sm:self-end shadow-2xs"
            >
              <span>{isEditing ? t.profileCancelBtn : t.profileEditBtn}</span>
            </button>
          </div>

          <hr className="border-slate-100 mb-5" />

          {/* Form details section */}
          <form onSubmit={handleSaveChanges} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Profile Photo representation details */}
              <div className="bg-slate-50 border border-slate-150 p-3.5 rounded-2xl space-y-1">
                <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold block">Biometric Reference</span>
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-lg">📷</span>
                  <div className="font-sans">
                    <span className="text-slate-800 font-extrabold block">Hardware Token Image Linked</span>
                    <span className="text-[10px] text-slate-450">Resolution validated by Ethiopian NIS Council.</span>
                  </div>
                </div>
              </div>

              {/* Status information details */}
              <div className="bg-slate-50 border border-slate-150 p-3.5 rounded-2xl space-y-1">
                <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold block">Employment Status</span>
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-lg">⚖</span>
                  <div className="font-sans">
                    <span className="text-slate-805 font-extrabold block">{currentEmployee.status === 'ACTIVE' ? 'Duly Appointed Public Officer' : 'Status Restricted'}</span>
                    <span className="text-[10px] text-slate-455 font-normal">Linked with Smart Subsidy Payroll.</span>
                  </div>
                </div>
              </div>

              {/* Full Name */}
              <div className="space-y-1.5 text-left">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-wider block">
                  {t.profileName}
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-4 w-4 text-slate-400" />
                  </span>
                  <input
                    type="text"
                    disabled={!isEditing}
                    value={profileName}
                    onChange={(e) => setProfileName(e.target.value)}
                    className="w-full pl-9 pr-3.5 py-2.5 bg-slate-50 disabled:text-slate-500 disabled:bg-slate-50 text-xs font-semibold rounded-xl border border-slate-205 focus:border-[#134074] focus:outline-none transition"
                  />
                </div>
              </div>

              {/* Official Email */}
              <div className="space-y-1.5 text-left">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-wider block">
                  {t.profileEmail}
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-4 w-4 text-slate-400" />
                  </span>
                  <input
                    type="email"
                    disabled={!isEditing}
                    value={profileEmail}
                    onChange={(e) => setProfileEmail(e.target.value)}
                    className="w-full pl-9 pr-3.5 py-2.5 bg-slate-50 disabled:text-slate-500 disabled:bg-slate-50 text-xs font-semibold rounded-xl border border-slate-205 focus:border-[#134074] focus:outline-none transition"
                  />
                </div>
              </div>

              {/* Position */}
              <div className="space-y-1.5 text-left">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-wider block">
                  {t.profilePosition}
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Briefcase className="h-4 w-4 text-slate-400" />
                  </span>
                  <input
                    type="text"
                    disabled={!isEditing}
                    value={profilePosition}
                    onChange={(e) => setProfilePosition(e.target.value)}
                    className="w-full pl-9 pr-3.5 py-2.5 bg-slate-50 disabled:text-slate-500 disabled:bg-slate-50 text-xs font-semibold rounded-xl border border-slate-205 focus:border-[#134074] focus:outline-none transition"
                  />
                </div>
              </div>

              {/* Department */}
              <div className="space-y-1.5 text-left">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-wider block">
                  {t.profileDept}
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Building className="h-4 w-4 text-slate-400" />
                  </span>
                  <input
                    type="text"
                    disabled={true}
                    value={currentEmployee.department}
                    className="w-full pl-9 pr-3.5 py-2.5 bg-[#FAFBFD] text-slate-450 border border-slate-200 text-xs font-semibold rounded-xl focus:outline-none"
                  />
                </div>
              </div>

              {/* Directorate Field */}
              <div className="space-y-1.5 text-left">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-wider block">
                  Directorate / Bureau
                </label>
                <input
                  type="text"
                  disabled={true}
                  value="Civil Servants Directorate of Public Administration"
                  className="w-full px-3 py-2.5 bg-[#FAFBFD] text-slate-450 border border-slate-205 text-xs font-semibold rounded-xl"
                />
              </div>

              {/* Employee ID (Read only) */}
              <div className="space-y-1.5 text-left">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-wider block">
                  Ministry Employee ID number
                </label>
                <input
                  type="text"
                  disabled={true}
                  value={currentEmployee.id}
                  className="w-full px-3 py-2.5 bg-[#FAFBFD] text-slate-450 border border-slate-205 text-xs font-semibold rounded-xl font-mono"
                />
              </div>

            </div>

            {isEditing && (
              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#134074] hover:bg-[#0B2545] text-white font-extrabold text-xs uppercase tracking-wider rounded-xl cursor-pointer transition select-none flex items-center gap-1.5 shadow-sm"
                >
                  <Save className="w-4 h-4 text-blue-200" />
                  <span>Save Profile Changes</span>
                </button>
              </div>
            )}
          </form>

        </div>
      </div>

      {/* Optional Administrative Metadata Grid Panel */}
      <div className="bg-white border border-slate-205 rounded-[28px] p-5 shadow-xs space-y-4">
        <div>
          <h3 className="text-xs font-black uppercase text-slate-800 tracking-tight font-sans">
            Administrative Wallet Logistics (Optional & Security)
          </h3>
          <p className="text-[10px] text-slate-400 font-medium">
            Additional transactional indices linked with your digital self-service profile account.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-1 text-left">
          
          <div className="bg-slate-50 border border-slate-150 rounded-2xl p-3.5 space-y-1 flex flex-col justify-between">
            <div>
              <span className="text-[9px] font-mono font-bold tracking-wider text-slate-450 uppercase block">MEAL WALLET INDEX</span>
              <strong className="text-xs text-slate-800 block mt-1.5 font-mono">{currentEmployee.qrCodeToken || `TOKEN_SEC_MOLS_${currentEmployee.id.split('-')[1]}`}</strong>
            </div>
            <span className="text-[9.5px] text-emerald-600 font-bold uppercase mt-1 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" /> Signed Verified
            </span>
          </div>

          <div className="bg-slate-50 border border-slate-150 rounded-2xl p-3.5 space-y-1 flex flex-col justify-between">
            <div>
              <span className="text-[9px] font-mono font-bold tracking-wider text-slate-450 uppercase block">REGISTRATION DATE</span>
              <strong className="text-xs text-slate-800 block mt-1.5 font-sans">Jan 12, 2026</strong>
            </div>
            <span className="text-[9.5px] text-slate-400 font-medium font-sans">Federal Record #33A-19</span>
          </div>

          <div className="bg-slate-50 border border-slate-150 rounded-2xl p-3.5 space-y-1 flex flex-col justify-between">
            <div>
              <span className="text-[9px] font-mono font-bold tracking-wider text-slate-450 uppercase block">LAST COMPLIANCE ACCESS</span>
              <strong className="text-xs text-slate-800 block mt-1.5 font-sans">Today, 09:34 AM</strong>
            </div>
            <span className="text-[9.5px] text-[#134074] font-bold font-mono uppercase">Cryptographic Authed</span>
          </div>

        </div>
      </div>
    </div>
  );
};
