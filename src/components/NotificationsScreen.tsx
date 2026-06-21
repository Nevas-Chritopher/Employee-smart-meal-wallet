import React, { useState } from 'react';
import { ArrowLeft, Bell, Check, Trash2, Mail, MailOpen, ShieldAlert } from 'lucide-react';
import { Language } from '../translations';

interface NotificationsScreenProps {
  language: Language;
  onBackToHome: () => void;
}

interface NotificationItem {
  id: string;
  title: Record<Language, string>;
  body: Record<Language, string>;
  time: string;
  category: 'wallet' | 'dining' | 'system';
  isRead: boolean;
}

export const NotificationsScreen: React.FC<NotificationsScreenProps> = ({
  language,
  onBackToHome
}) => {
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: "N-1",
      title: {
        en: "Wallet Credited!",
        am: "ሂሳብዎ ገቢ ሆኗል!",
        om: "Walleetiin kee guuteera!"
      },
      body: {
        en: "FDRE Treasury completed your recurring 3,500 ETB meal allowance credit. Status: Cleared.",
        am: "የኢፌዴሪ ፋይናንስ ሚኒስቴር የ3,500 ብር የምግብ አበል ድጎማን ወደ ወለታዎ ገቢ አድርጓል።",
        om: "FDREn 3,500 ETB walleetii keetti dabaleera. Haalli: qulqullaa'eera."
      },
      time: "1 hour ago",
      category: "wallet",
      isRead: false
    },
    {
      id: "N-2",
      title: {
        en: "Subsidized Lunch Available",
        am: "የምሳ ሰዓት ድጎማ ቀርቧል",
        om: "Dihata kaffaltii xiqqaa"
      },
      body: {
        en: "HQ buffet is serving traditional Beyaynetu and Tibs. Present your secure QR code to Claim.",
        am: "ዛሬ በዕለቱ ምሳ በያይነቱና የበሬ ፍርፍር ቀርቧል። መለያዎን አሳይተው መመገብ ይችላሉ።",
        om: "Injera doro wat fi beyaaynetuu argachuu ni dandeessu."
      },
      time: "2 hours ago",
      category: "dining",
      isRead: false
    },
    {
      id: "N-3",
      title: {
        en: "Weekly Roster Audited",
        am: "የሳምንቱ ዝርዝር ታይቷል",
        om: "Rosterii torbanii mirkanaa'e"
      },
      body: {
        en: "HR Directorate audited and validated employee rosters. Balance integrity signed successfully.",
        am: "የሰው ኃይል አስተዳደር የሰራተኞችን ዝርዝር መዝገብ በመፈተሽ ደህንነቱን አረጋግጧል።",
        om: "HRn rosterii hojjettootaa mirkaneesseera. Sirna tasgabbaa'e."
      },
      time: "2 days ago",
      category: "system",
      isRead: true
    }
  ]);

  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const handleToggleRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: !n.isRead } : n));
  };

  const handleDeleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <div className="space-y-4">
      {/* Top action bar */}
      <div className="flex items-center justify-between pb-1">
        <button 
          onClick={onBackToHome} 
          className="p-1 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl flex items-center gap-1 cursor-pointer transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back
        </button>

        {unreadCount > 0 && (
          <button 
            onClick={handleMarkAllRead}
            className="text-xs font-bold text-[#134074] hover:underline flex items-center gap-1 cursor-pointer"
          >
            <Check className="w-3.5 h-3.5" /> Mark all read
          </button>
        )}
      </div>

      {/* Narrative */}
      <div className="text-left">
        <div className="flex items-center gap-2">
          <h2 className="text-xl font-extrabold text-slate-800 tracking-tight font-sans">
            Inbox Notifications
          </h2>
          {unreadCount > 0 && (
            <span className="bg-rose-500 text-white rounded-full text-[10px] font-bold px-2 py-0.5 animate-pulse shrink-0">
              {unreadCount} Unread
            </span>
          )}
        </div>
        <p className="text-xs text-slate-500 font-medium font-sans">
          Subsidy allocations, buffet announcements, and ledger checkpoints.
        </p>
      </div>

      {/* Inbox logs list */}
      <div className="space-y-3">
        {notifications.map((n) => (
          <div 
            key={n.id}
            className={`p-4 border rounded-3xl text-left transition-all relative overflow-hidden flex gap-3 ${
              n.isRead 
                ? "bg-white border-slate-200 opacity-80" 
                : "bg-blue-50/20 border-blue-200/60 shadow-xs"
            }`}
          >
            {/* Unread circle badge */}
            {!n.isRead && (
              <span className="absolute top-3.5 right-3.5 w-2 h-2 rounded-full bg-[#134074]" />
            )}

            {/* Category Icon */}
            <div className={`w-10 h-10 shrink-0 rounded-2xl flex items-center justify-center border ${
              n.category === 'wallet' 
                ? "bg-emerald-50 border-emerald-100 text-emerald-600" 
                : n.category === 'dining' 
                ? "bg-amber-50 border-amber-105 text-amber-500" 
                : "bg-blue-50 border-blue-105 text-[#134074]"
            }`}>
              <Bell className="w-5 h-5" />
            </div>

            {/* Notification content */}
            <div className="flex-grow min-w-0 pr-4 space-y-1">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className={`text-xs font-black truncate ${n.isRead ? 'text-slate-650' : 'text-slate-900'}`}>
                  {n.title[language]}
                </h3>
                <span className="text-[9.5px] font-medium text-slate-400 font-mono whitespace-nowrap shrink-0">
                  {n.time}
                </span>
              </div>
              
              <p className="text-[10.5px] text-slate-500 font-medium leading-relaxed font-sans">
                {n.body[language]}
              </p>

              {/* Individual quick icons */}
              <div className="flex gap-4 pt-2.5">
                <button 
                  onClick={() => handleToggleRead(n.id)}
                  className="text-[10px] font-bold text-[#134074] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  {n.isRead ? (
                    <>
                      <Mail className="w-3 h-3" /> Mark unread
                    </>
                  ) : (
                    <>
                      <MailOpen className="w-3 h-3" /> Mark read
                    </>
                  )}
                </button>

                <button 
                  onClick={() => handleDeleteNotification(n.id)}
                  className="text-[10px] font-bold text-rose-600 hover:underline flex items-center gap-1 cursor-pointer ml-auto"
                >
                  <Trash2 className="w-3 h-3" /> Dismiss
                </button>
              </div>
            </div>
          </div>
        ))}

        {notifications.length === 0 && (
          <div className="py-16 text-center text-slate-405 text-xs bg-white border border-slate-205 rounded-3xl">
            You're all caught up! Your notifications inbox is completely empty.
          </div>
        )}
      </div>
    </div>
  );
};
