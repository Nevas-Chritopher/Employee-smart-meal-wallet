import React, { useState, useMemo, useEffect } from 'react';
import { 
  Smartphone, Wallet, QrCode, ShoppingBag, Clock, History, Bell, 
  Settings, User, Plus, Minus, X, Info, ShieldCheck, Database, 
  Search, ArrowLeft, ChevronUp, ChevronRight, Check, Trash2, 
  Languages, Wifi, WifiOff, Sparkles, Menu, LogOut, Coffee, 
  BookOpen, HelpCircle, AlertOctagon, HelpCircle as HelpIcon, CreditCard
} from 'lucide-react';
import { Employee, MealTransaction, MealType } from '../types';
import { Language, translations } from '../translations';

// Modular child components
import { WalletCard } from './WalletCard';
import { MenuScreen, MenuItem } from './MenuScreen';
import { WalletQRScreen } from './WalletQRScreen';
import { TransactionHistoryScreen } from './TransactionHistoryScreen';
import { NotificationsScreen } from './NotificationsScreen';
import { EmployeeProfileScreen } from './EmployeeProfileScreen';
import { SystemSettingsScreen } from './SystemSettingsScreen';

interface ActiveOrder {
  orderId: string;
  items: { name: string; quantity: number; icon: string }[];
  total: number;
  status: 'PREPARING' | 'READY_FOR_PICKUP' | 'COMPLETED' | 'CANCELLED';
  estTime: string;
  timestamp: string;
}

interface EmployeeSelfServiceProps {
  currentEmployee: Employee;
  transactions: MealTransaction[];
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onVerifyAndDebit: (employeeId: string, mealType: MealType, price: number) => { success: boolean; errorMsg?: string };
}

export const EmployeeSelfService: React.FC<EmployeeSelfServiceProps> = ({
  currentEmployee,
  transactions,
  language,
  onLanguageChange,
  onVerifyAndDebit
}) => {
  const t = translations[language];

  // Selected Hub View state
  const [activeTab, setActiveTab] = useState<'dashboard' | 'wallet' | 'menu' | 'orders' | 'history' | 'notifications' | 'profile' | 'settings'>('dashboard');

  // Network State
  const [isOffline, setIsOffline] = useState(false);

  // Cart Local state
  const [cart, setCart] = useState<Record<string, { item: MenuItem; quantity: number }>>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [tickerNotification, setTickerNotification] = useState<string | null>(null);

  // Active Placed Meal Orders Simulator
  const [activeOrders, setActiveOrders] = useState<ActiveOrder[]>([
    {
      orderId: "#A125",
      items: [
        { name: "Lunch Combo", quantity: 1, icon: "🥘" }
      ],
      total: 210,
      status: "PREPARING",
      estTime: "15 Minutes Remaining",
      timestamp: new Date(Date.now() - 4 * 60000).toISOString()
    }
  ]);

  // Reserved funds calculator state
  const reservedBalance = useMemo(() => {
    return activeOrders
      .filter(o => o.status === 'PREPARING' || o.status === 'READY_FOR_PICKUP')
      .reduce((sum, order) => sum + order.total, 0);
  }, [activeOrders]);

  // Demo Notification Unread count tracking
  const [alertUnreadCount, setAlertUnreadCount] = useState(2);

  // Dynamic status bar countdown timer simulation for prep times
  useEffect(() => {
    const clock = setInterval(() => {
      setActiveOrders(prev => prev.map(order => {
        if (order.status === 'PREPARING') {
          // Parse minutes
          const match = order.estTime.match(/(\d+)/);
          if (match) {
            const minutes = parseInt(match[1]);
            if (minutes <= 1) {
              return { ...order, estTime: "Ready", status: "READY_FOR_PICKUP" };
            } else {
              return { ...order, estTime: `${minutes - 1} Minutes Remaining` };
            }
          }
        }
        return order;
      }));
    }, 25000); // Decent delay for realistic countdowns

    return () => clearInterval(clock);
  }, []);

  // Cart Helper actions
  const handleAddToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev[item.id];
      if (existing) {
        return {
          ...prev,
          [item.id]: { ...existing, quantity: existing.quantity + 1 }
        };
      }
      return {
        ...prev,
        [item.id]: { item, quantity: 1 }
      };
    });
    
    setTickerNotification(`Successfully added ${item.name[language]} to current dining ticket!`);
    setTimeout(() => setTickerNotification(null), 3000);
  };

  const handleUpdateCartQty = (itemId: string, diff: number) => {
    setCart(prev => {
      const existing = prev[itemId];
      if (!existing) return prev;
      const newQty = existing.quantity + diff;
      if (newQty <= 0) {
        const copy = { ...prev };
        delete copy[itemId];
        return copy;
      }
      return {
        ...prev,
        [itemId]: { ...existing, quantity: newQty }
      };
    });
  };

  const cartItems = useMemo(() => {
    return Object.keys(cart).map(key => cart[key]);
  }, [cart]);

  const cartTotal = useMemo(() => {
    return cartItems.reduce((sum, data) => sum + (data.item.price * data.quantity), 0);
  }, [cartItems]);

  const cartItemsCount = useMemo(() => {
    return cartItems.reduce((sum, data) => sum + data.quantity, 0);
  }, [cartItems]);

  const cartStatusMap = useMemo(() => {
    const res: Record<string, number> = {};
    cartItems.forEach((c) => {
      res[c.item.id] = c.quantity;
    });
    return res;
  }, [cartItems]);

  // Handle Checkout Action matching types.ts
  const handleCheckout = () => {
    if (cartItemsCount === 0) return;

    // Determine target meal type based on first item
    const firstItem = cartItems[0].item;
    let targetType: MealType = 'Lunch';
    if (firstItem.category === 'Breakfast') targetType = 'Breakfast';
    if (firstItem.category === 'Dinner') targetType = 'Dinner';

    // Verify balances inside EmployeeSelfService
    const availableFunds = currentEmployee.currentBalance - reservedBalance;
    if (availableFunds < cartTotal) {
      alert(`Insufficient funds. Your available balance is ${availableFunds} ETB but this order requires ${cartTotal} ETB.`);
      return;
    }

    // Call shared onVerifyAndDebit for physical integrity logging
    const result = onVerifyAndDebit(currentEmployee.id, targetType, cartTotal);

    if (result.success) {
      // Setup simulated placed order
      const newOrderId = `ORD-${Math.floor(Math.random() * 9000 + 1000)}`;
      const newOrder: ActiveOrder = {
        orderId: newOrderId,
        items: cartItems.map(c => ({
          name: c.item.name[language],
          quantity: c.quantity,
          icon: c.item.icon
        })),
        total: cartTotal,
        status: 'PREPARING',
        estTime: '12 mins',
        timestamp: new Date().toISOString()
      };

      setActiveOrders(prev => [newOrder, ...prev]);
      setCart({});
      setCartOpen(false);
      setActiveTab('orders'); // Jump to ticket status page immediately
      setTickerNotification(`Success! Ticket ${newOrderId} has been logged to cafeteria queue.`);
    } else {
      alert(result.errorMsg || "Transaction rejected. Security protocol limits exceeded.");
    }
  };

  const activeTransactionsFiltered = useMemo(() => {
    return transactions.filter(tx => tx.employeeId === currentEmployee.id);
  }, [transactions, currentEmployee]);

  return (
    <div className="w-full flex flex-col md:flex-row gap-6 items-stretch justify-start min-h-[calc(100vh-120px)] relative text-left">
      
      {/* DESKTOP SIDEBAR NAVIGATION (hidden on mobile, shown on desktop) */}
      <aside className="hidden md:flex flex-col w-64 bg-white border border-slate-200 rounded-[28px] p-4.5 space-y-4.5 text-left shrink-0 shadow-xs h-fit sticky top-24">
        {/* Profile Identity display inside sidebar */}
        <button
          onClick={() => setActiveTab('profile')}
          className={`w-full flex items-center gap-3 border-b border-slate-105 pb-3.5 hover:bg-slate-50 p-2 -mx-2 rounded-2xl transition-all cursor-pointer group text-left active:scale-95 duration-100 ${
            activeTab === 'profile' ? 'bg-blue-50/60 border-b-blue-200' : ''
          }`}
          title="View Employee Profile"
        >
          <div className="relative shrink-0">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#134074] to-slate-900 border-2 border-amber-400 text-white flex items-center justify-center font-extrabold text-xs shadow overflow-hidden uppercase group-hover:scale-105 group-hover:border-[#134074] transition-all duration-150">
              {currentEmployee.name.split(' ')[0][0]}{currentEmployee.name.split(' ')[1]?.[0] || 'E'}
            </div>
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-white rounded-full" />
          </div>
          <div className="truncate max-w-[130px] flex-grow">
            <h4 className="text-xs font-black text-slate-800 tracking-tight leading-tight truncate font-sans group-hover:text-[#134074] transition-colors duration-150">
              {currentEmployee.name}
            </h4>
            <p className="text-[9px] text-slate-400 font-mono mt-1 leading-none truncate">
              {currentEmployee.id}
            </p>
            <div className="text-[8.5px] text-amber-600 font-black tracking-tight opacity-0 group-hover:opacity-100 transition-opacity duration-150 mt-1 leading-none">
              View Profile →
            </div>
          </div>
        </button>

        {/* Sidebar Nav anchors */}
        <nav className="flex-grow space-y-1">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: Smartphone },
            { id: 'wallet', label: 'My Wallet', icon: QrCode },
            { id: 'menu', label: 'Menu Catalog', icon: ShoppingBag, count: cartItemsCount },
            { id: 'orders', label: 'Active Orders', icon: Clock, count: activeOrders.filter(o => o.status !== 'COMPLETED').length },
            { id: 'history', label: 'Transactions', icon: History },
            { id: 'notifications', label: 'Notifications', icon: Bell, count: alertUnreadCount },
            { id: 'settings', label: 'System Settings', icon: Settings },
          ].map((item) => {
            const Icon = item.icon;
            const isSelected = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id as any);
                  if (item.id === 'notifications') setAlertUnreadCount(0);
                }}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  isSelected 
                    ? "bg-[#134074] text-white shadow-sm font-sans" 
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 font-sans font-semibold"
                }`}
              >
                <div className="flex items-center gap-2">
                  <Icon className={`w-4 h-4 ${isSelected ? 'text-amber-300' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </div>
                {item.count && item.count > 0 ? (
                  <span className={`text-[9px] font-black rounded-full px-2 py-0.5 ${
                    isSelected ? "bg-amber-400 text-slate-900 font-sans" : "bg-[#134074] text-white font-mono"
                  }`}>
                    {item.count}
                  </span>
                ) : null}
              </button>
            );
          })}
        </nav>

        {/* Quick helper badge */}
        <div className="bg-blue-50/50 border border-blue-100 p-3 rounded-2xl text-[9px] font-mono leading-relaxed text-slate-500 space-y-0.5 text-left">
          <div className="font-extrabold text-[#134074]">CIVIL SERVANT PROFILE</div>
          <div>Balance: {currentEmployee.currentBalance} ETB</div>
          <div>Daily Quota left: {currentEmployee.remainingDailyLimit} ETB</div>
        </div>
      </aside>

      {/* MAIN CONTAINER FIELD */}
      <div className="flex-grow bg-[#F8FAFC] border border-slate-200 rounded-[28px] p-4 md:p-6 shadow-xs relative flex flex-col justify-between">
        
        {/* toast message alerts optionally */}
        {tickerNotification && (
          <div className="mb-4 bg-[#134074] border border-blue-400 text-white p-3.5 rounded-2xl flex items-center gap-2 justify-between shadow-md text-[11px] font-bold text-left">
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
              <span>{tickerNotification}</span>
            </span>
            <button onClick={() => setTickerNotification(null)} className="p-0.5 hover:bg-white/10 rounded">
              <X className="w-3.5 h-3.5 text-slate-300 hover:text-white" />
            </button>
          </div>
        )}

        {/* Dynamic inner workspace view */}
        <div className="flex-grow overflow-y-auto pb-16 scrollbar-none">
          
          {/* Header identity bar: Always on dashboard tab */}
          {activeTab === 'dashboard' && (
            <div className="flex flex-col gap-3.5 mb-5 bg-white border border-slate-100 rounded-[24px] p-4 shadow-2xs">
              <div className="flex items-center justify-between">
                <button
                  onClick={() => setActiveTab('profile')}
                  className="flex items-center gap-3 text-left hover:bg-slate-50 p-2 -m-2 rounded-2xl transition cursor-pointer group active:scale-95"
                  title="View Profile"
                >
                  {/* Photo representer with high-contrast badge status */}
                  <div className="relative shrink-0">
                    <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#134074] to-slate-900 border-2 border-amber-400 group-hover:scale-105 group-hover:border-[#134074] transition-all duration-150 text-white flex items-center justify-center font-extrabold text-xs shadow overflow-hidden">
                      {currentEmployee.name.split(' ')[0][0]}{currentEmployee.name.split(' ')[1]?.[0] || 'E'}
                    </div>
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-white rounded-full animate-pulse" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1 text-[9px]">
                      <span className="font-extrabold text-[#134074] tracking-widest uppercase bg-blue-50 border border-blue-105 px-1.5 py-0.5 rounded leading-none">
                        CIVIL SERVANT
                      </span>
                      <span className="text-[8px] font-bold text-amber-600 tracking-tight opacity-0 group-hover:opacity-100 transition-opacity">
                        View Profile →
                      </span>
                    </div>
                    <h3 className="text-xs font-black text-slate-800 tracking-tight mt-1 leading-none font-sans group-hover:text-[#134074] transition-colors">
                      {currentEmployee.name}
                    </h3>
                    <p className="text-[9px] text-slate-400 font-mono mt-1 leading-none">
                      ID: {currentEmployee.id} • {currentEmployee.department}
                    </p>
                  </div>
                </button>

                {/* Notification icon trigger (mobile-only since desktop has header and sidebar) */}
                <button 
                  onClick={() => {
                    setActiveTab('notifications');
                    setAlertUnreadCount(0);
                  }}
                  className="p-2.5 bg-slate-50 border border-slate-200 hover:bg-slate-100 rounded-xl relative cursor-pointer md:hidden"
                  title="View System Notifications"
                >
                  <Bell className="w-4 h-4 text-[#134074]" />
                  {alertUnreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-rose-500 text-white rounded-full text-[8.5px] flex items-center justify-center font-extrabold">
                      {alertUnreadCount}
                    </span>
                  )}
                </button>
              </div>

              {/* Language switcher layout containing English, አማርኛ, Afaan Oromo */}
              <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Pref Language
                </span>
                <div className="flex gap-1 bg-slate-100 p-0.5 rounded-lg">
                  {[
                    { code: 'en', label: 'English' },
                    { code: 'am', label: 'አማርኛ' },
                    { code: 'om', label: 'Afaan Oromo' }
                  ].map((l) => (
                    <button
                      key={l.code}
                      onClick={() => onLanguageChange(l.code as Language)}
                      className={`px-2 py-0.5 text-[9.5px] font-bold rounded-md transition-all cursor-pointer ${
                        language === l.code
                          ? "bg-[#134074] text-white shadow-xs animate-none"
                          : "text-slate-650 hover:text-slate-900"
                      }`}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* DYNAMIC CHOSEN VIEWS */}

          {/* A. HOME DASHBOARD HUB */}
          {activeTab === 'dashboard' && (
              <div className="space-y-4.5">
                
                {/* Premium gold-contact physical metal-style credit card */}
                <WalletCard 
                  currentBalance={currentEmployee.currentBalance}
                  reservedBalance={reservedBalance}
                  employeeName={currentEmployee.name}
                  employeeId={currentEmployee.id}
                  department={currentEmployee.department}
                  isOffline={isOffline}
                />

                {/* FAST QUICK ACTIONS GRID */}
                <div>
                  <h4 className="text-[10px] font-black uppercase tracking-wider text-slate-400 mb-2.5 font-sans">
                    WALLET QUICK SERVICES
                  </h4>
                  <div className="grid grid-cols-4 gap-2 text-center">
                    {[
                      { key: 'menu', label: 'Order Meal', icon: ShoppingBag, color: 'text-[#134074]' },
                      { key: 'wallet', label: 'Wallet QR', icon: QrCode, color: 'text-[#134074]' },
                      { key: 'history', label: 'Transactions', icon: History, color: 'text-[#134074]' },
                      { key: 'notifications', label: 'Notifications', icon: Bell, color: 'text-[#134074]' },
                    ].map((act) => {
                      const Icon = act.icon;
                      return (
                        <button
                          key={act.key}
                          onClick={() => {
                            setActiveTab(act.key as any);
                            if (act.key === 'notifications') setAlertUnreadCount(0);
                          }}
                          className="bg-white border border-slate-205 hover:bg-blue-50/50 p-2.5 rounded-2xl flex flex-col items-center justify-center gap-1.5 cursor-pointer transition active:scale-95"
                        >
                          <div className="w-10 h-10 bg-blue-50/80 rounded-full flex items-center justify-center shrink-0 border border-blue-50">
                            <Icon className={`w-5 h-5 ${act.color}`} />
                          </div>
                          <span className="text-[9.5px] font-bold text-slate-700 font-sans tracking-tight leading-tight">
                            {act.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* CURRENT ACTIVE PREPARING DISH TICKETS (Prominent dynamic status card block) */}
                {activeOrders.length > 0 && (
                  <div className="bg-white border border-slate-205 rounded-3xl p-4.5 shadow-sm text-left">
                    <div className="flex justify-between items-center mb-3">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                        <span className="text-[9.5px] font-black uppercase text-[#134074] tracking-widest font-mono">
                          KITCHEN VERIFICATION ACTIVE
                        </span>
                      </div>
                      <span className="text-xs font-bold text-slate-800 font-mono">
                        {activeOrders[0].orderId}
                      </span>
                    </div>

                    <div className="bg-slate-50 border border-slate-100 rounded-2xl p-3 flex justify-between items-center mb-3 text-xs">
                      <div>
                        {activeOrders[0].items.map((item, idx) => (
                          <div key={idx} className="font-extrabold text-slate-800 flex items-center gap-1">
                            <span>{item.icon}</span>
                            <span>{item.quantity}x {item.name}</span>
                          </div>
                        ))}
                        <div className="text-[10px] text-slate-400 mt-1 font-medium">Estimated wait: <strong className="text-slate-750 font-mono">{activeOrders[0].estTime}</strong></div>
                      </div>
                      <div className="text-xs font-bold text-slate-800 font-mono">
                        {activeOrders[0].total} ETB
                      </div>
                    </div>

                    {/* Touch-friendly confirm pick-up or status badge */}
                    <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                      <span className="text-[10px] font-bold text-[#134074] uppercase tracking-wider font-mono">
                        Status: <strong className="text-amber-600 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded text-[9.5px]">{activeOrders[0].status}</strong>
                      </span>

                      {activeOrders[0].status !== 'COMPLETED' ? (
                        <button
                          onClick={() => {
                            // Locally sign picked up state
                            setActiveOrders(prev => prev.map(o => {
                              if (o.orderId === activeOrders[0].orderId) {
                                return { ...o, status: 'COMPLETED', estTime: '0 mins' };
                              }
                              return o;
                            }));
                            setTickerNotification("Dish Pick up confirmed! Subsidy transaction cleared successfully.");
                          }}
                          className="px-3.5 py-1.5 bg-[#134074] hover:bg-[#0B2545] text-white rounded-xl text-[10px] font-bold cursor-pointer transition active:scale-95 min-h-[34px]"
                        >
                          Confirm Pick Up
                        </button>
                      ) : (
                        <span className="text-[10px] font-bold text-emerald-600 uppercase flex items-center gap-1 font-mono">
                          ✔ CLAIMED PICKED UP
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {/* SPECIAL MEAL HIGHLIGHT CARD */}
                <div 
                  onClick={() => setActiveTab('menu')}
                  className="bg-gradient-to-r from-[#134074] to-slate-900 text-white rounded-3xl p-5 text-left relative overflow-hidden flex flex-col justify-between h-34 cursor-pointer hover:opacity-95 transition"
                >
                  <div className="absolute top-2 right-2 w-20 h-20 bg-white/5 rounded-full pointer-events-none" />
                  <div>
                    <span className="text-[9px] font-mono tracking-widest text-[#8DA9C4] font-bold uppercase block">Dining Operations</span>
                    <h3 className="text-base font-extrabold text-slate-150 mt-1">Explore Ministry Buffet</h3>
                    <p className="text-[10px] text-slate-300 leading-snug mt-1">Chef-prepared rich local meals certified for public workers. Instant cashless claim plates.</p>
                  </div>
                  <div className="text-[10px] font-bold text-amber-300 flex items-center gap-1 mt-2">
                    <span>Explore breakfast, lunch & coffees</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                </div>

                {/* MINI WALLET TRANSACTION HISTORY STATEMENT CARD */}
                <div className="bg-white border border-slate-205 rounded-3xl p-4 shadow-sm text-left">
                  <div className="flex justify-between items-center mb-3">
                    <h4 className="text-[10px] font-black uppercase tracking-wider text-slate-400 font-sans">
                      RECENT DEBITS STATEMENT
                    </h4>
                    <button 
                      onClick={() => setActiveTab('history')} 
                      className="text-[10.5px] font-bold text-[#134074] flex items-center gap-0.5 cursor-pointer inline-flex"
                    >
                      <span>View All</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="space-y-2">
                    {activeTransactionsFiltered.slice(0, 2).map((tx) => (
                      <div key={tx.id} className="flex justify-between items-center text-xs p-2.5 bg-slate-50 border border-slate-100 rounded-xl text-left">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-blue-50 border border-blue-105 flex items-center justify-center text-xs text-[#134074]">
                            {tx.mealType === 'Breakfast' ? '🍳' : tx.mealType === 'Lunch' ? '🥗' : '🍱'}
                          </div>
                          <div>
                            <div className="font-extrabold text-slate-800">{tx.mealType} Buffet Claim</div>
                            <span className="text-[9px] text-slate-400 font-mono block mt-0.5">
                              {new Date(tx.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})} • ID: {tx.id.slice(0, 8)}
                            </span>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="font-extrabold text-slate-900 font-mono">-{tx.amount} ETB</span>
                          <span className="text-[9.5px] text-success-green font-bold block uppercase font-mono mt-0.5">Completed</span>
                        </div>
                      </div>
                    ))}

                    {activeTransactionsFiltered.length === 0 && (
                      <div className="py-6 text-center text-slate-400 text-xs">No transactions in this active session yet.</div>
                    )}
                  </div>
                </div>

              </div>
            )}

            {/* B. MY SECURE WALLET QR CODE SCREEN */}
            {activeTab === 'wallet' && (
              <WalletQRScreen 
                employeeName={currentEmployee.name}
                employeeId={currentEmployee.id}
                language={language}
                onBackToHome={() => setActiveTab('dashboard')}
                isOffline={isOffline}
                onToggleOffline={() => setIsOffline(!isOffline)}
              />
            )}

            {/* C. FOOD MENU CATEGORIES AND BUFFER SCREEN */}
            {activeTab === 'menu' && (
              <MenuScreen 
                language={language}
                onAddToCart={handleAddToCart}
                cartCount={cartStatusMap}
              />
            )}

            {/* D. PLACED TICKETS STATUS */}
            {activeTab === 'orders' && (
              <div className="space-y-4">
                <div className="text-left">
                  <h2 className="text-lg font-extrabold text-slate-800 tracking-tight font-sans">
                    Active Placed Tickets
                  </h2>
                  <p className="text-xs text-slate-400 font-medium">
                    Present confirmed tickets at designated claiming points or wait for preparation countdowns.
                  </p>
                </div>

                <div className="space-y-4">
                  {activeOrders.map((order) => (
                    <div key={order.orderId} className="bg-white border border-slate-202 rounded-3xl p-4 shadow-xs text-left">
                      <div className="flex justify-between items-center mb-3">
                        <div>
                          <span className="text-[9px] uppercase tracking-wider font-bold text-slate-400">CAFET-NODE #4</span>
                          <h4 className="text-xs font-black text-slate-800 mt-0.5">Order Code: {order.orderId}</h4>
                        </div>
                        <span className="px-2.5 py-1 bg-amber-50 text-amber-700 border border-amber-200 rounded-lg text-xs font-mono font-bold">
                          {order.estTime}
                        </span>
                      </div>

                      <div className="divide-y divide-slate-100 text-xs text-slate-700 bg-slate-50/50 border border-slate-100 rounded-2xl p-3 space-y-2 mb-3">
                        {order.items.map((it, idx) => (
                          <div key={idx} className="flex justify-between pt-2 first:pt-0">
                            <span className="font-bold text-slate-800">{it.quantity}x {it.icon} {it.name}</span>
                            <span className="text-slate-405 font-mono">Subsidy Covered</span>
                          </div>
                        ))}
                        <div className="flex justify-between pt-2.5 border-t border-slate-200 text-xs font-extrabold text-[#134074]">
                          <span>TOTAL DEBIT VALUE</span>
                          <span className="font-mono">{order.total} ETB</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <span className={`w-2.5 h-2.5 rounded-full ${order.status === 'COMPLETED' ? 'bg-success-green' : 'bg-amber-500 animate-ping'}`} />
                          <span className={`text-[11px] font-black uppercase tracking-wider ${order.status === 'COMPLETED' ? 'text-emerald-700' : 'text-amber-700'}`}>
                            {order.status}
                          </span>
                        </div>

                        {order.status !== 'COMPLETED' && (
                          <button
                            onClick={() => {
                              setActiveOrders(prev => prev.map(o => {
                                if (o.orderId === order.orderId) {
                                  return { ...o, status: 'COMPLETED', estTime: '0 mins' };
                                }
                                return o;
                              }));
                              setTickerNotification("Dish Pick up confirmed! Subsidy transaction cleared successfully.");
                            }}
                            className="px-3.5 py-1.5 bg-[#134074] hover:bg-slate-900 text-white font-bold text-xs rounded-xl cursor-pointer min-h-[36px]"
                          >
                            Confirm Pick Up
                          </button>
                        )}
                      </div>
                    </div>
                  ))}

                  {activeOrders.length === 0 && (
                    <div className="py-16 text-center text-slate-400 text-xs bg-white border border-slate-205 rounded-3xl">
                      No active orders currently under preparation. Explore our buffet catalog keys!
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* E. TRANSACTION STATEMENTS HISTORICAL LEDGER */}
            {activeTab === 'history' && (
              <TransactionHistoryScreen 
                transactions={transactions}
                employeeId={currentEmployee.id}
                language={language}
                onBackToHome={() => setActiveTab('dashboard')}
              />
            )}

            {/* F. SYSTEM INBOX NOTIFICATIONS ALERTS */}
            {activeTab === 'notifications' && (
              <NotificationsScreen 
                language={language}
                onBackToHome={() => setActiveTab('dashboard')}
              />
            )}

            {/* G. ACCREDITED PROFILE WORKSPACE */}
            {activeTab === 'profile' && (
              <EmployeeProfileScreen 
                currentEmployee={currentEmployee}
                language={language}
                onBackToHome={() => setActiveTab('dashboard')}
              />
            )}

            {/* H. BIOMETRIC PRESET SYSTEM SETTINGS */}
            {activeTab === 'settings' && (
              <SystemSettingsScreen 
                language={language}
                onLanguageChange={onLanguageChange}
                onBackToHome={() => setActiveTab('dashboard')}
                isOffline={isOffline}
                onToggleOffline={() => setIsOffline(!isOffline)}
              />
            )}

          </div>

          {/* DYNAMIC CART FLOATING FOOTER PRESET IN MOBILE IF NO DRAWER OPEN */}
          {cartItemsCount > 0 && !cartOpen && (
            <div 
              onClick={() => setCartOpen(true)}
              className="absolute bottom-20 inset-x-3.5 z-40 bg-[#134074] hover:bg-[#0B2545] text-white py-3.5 px-4 rounded-2xl flex items-center justify-between shadow-2xl cursor-pointer transition animate-pulse"
            >
              <span className="flex items-center gap-2 text-xs font-extrabold">
                <ShoppingBag className="w-5 h-5 text-amber-300 shrink-0" />
                <span>{cartItemsCount} Delicious meals in checkout</span>
              </span>
              <div className="flex items-center gap-1 text-[11px] font-mono font-bold text-amber-300">
                <span>VIEW CART ({cartTotal} ETB)</span>
                <ChevronUp className="w-4 h-4" />
              </div>
            </div>
          )}

          {/* CART MODAL EXPANSIVE SLIDE-UP DRAWER INTERFACE */}
          {cartOpen && (
            <div className="absolute inset-x-0 bottom-0 bg-black/60 z-50 flex flex-col justify-end h-full">
              {/* Tap backdrop to abort */}
              <div className="flex-grow cursor-pointer" onClick={() => setCartOpen(false)} />
              
              {/* Drawer Body details */}
              <div className="bg-white border-t border-slate-200 rounded-t-[32px] p-5.5 text-left space-y-4 max-h-[85%] overflow-y-auto shadow-2xl animate-in fade-in slide-in-from-bottom duration-300">
                
                <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <ShoppingBag className="w-5 h-5 text-[#134074]" />
                    <h3 className="text-sm font-black text-slate-800 font-sans">
                      Secure Ticket Checkouts
                    </h3>
                  </div>
                  <button 
                    onClick={() => setCartOpen(false)}
                    className="p-1 px-3 bg-slate-100 hover:bg-slate-200 text-slate-500 rounded-xl text-xs font-bold transition flex items-center gap-1 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Items listings */}
                <div className="divide-y divide-slate-100 text-xs text-slate-700">
                  {cartItems.map(({ item, quantity }) => (
                    <div key={item.id} className="py-3.5 first:pt-0 flex justify-between items-center">
                      <div className="min-w-0 pr-3 text-left">
                        <strong className="text-slate-800 block text-xs tracking-tight truncate flex items-center gap-1">
                          <span>{item.icon}</span>
                          <span>{item.name[language]}</span>
                        </strong>
                        <span className="text-[10px] text-slate-400 font-mono block mt-1">Price: {item.price} ETB • Subtotal: {item.price * quantity} ETB</span>
                      </div>

                      {/* Tactile 44px matching touch controls */}
                      <div className="flex items-center gap-2.5 shrink-0 bg-slate-50 border border-slate-100 p-1.5 rounded-xl">
                        <button 
                          onClick={() => handleUpdateCartQty(item.id, -1)}
                          className="w-8 h-8 rounded-lg bg-white border border-slate-205 text-slate-650 hover:bg-slate-100 hover:text-[#134074] transition flex items-center justify-center font-bold text-xs cursor-pointer min-h-[32px]"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="font-extrabold font-mono text-slate-800 text-center w-4 text-xs">{quantity}</span>
                        <button 
                          onClick={() => handleUpdateCartQty(item.id, 1)}
                          className="w-8 h-8 rounded-lg bg-white border border-slate-205 text-slate-650 hover:bg-slate-100 hover:text-[#134074] transition flex items-center justify-center font-bold text-xs cursor-pointer min-h-[32px]"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Secure price statement details */}
                <div className="bg-slate-50 border border-slate-150 rounded-2xl p-4 space-y-2 text-xs font-sans">
                  <div className="flex justify-between items-center font-medium">
                    <span className="text-slate-400">Total Quantity</span>
                    <span className="text-slate-850 font-mono font-bold">{cartItemsCount} plates</span>
                  </div>
                  <div className="flex justify-between items-center font-medium">
                    <span className="text-slate-400">Institutional Subsidy Level</span>
                    <span className="text-success-green font-bold">100% Fully Covered</span>
                  </div>
                  <div className="flex justify-between items-center pt-2 border-t border-slate-200 text-xs font-black text-[#134074]">
                    <span>SECURE MEAL DEDUCTION</span>
                    <span className="font-mono text-sm">{cartTotal} ETB</span>
                  </div>
                </div>

                {/* Brief simple non-technical disclaimer hint */}
                <div className="flex gap-2 text-[10px] text-slate-450 bg-blue-50/20 border border-blue-100/50 p-3 rounded-xl leading-relaxed text-left">
                  <Info className="w-4.5 h-4.5 text-blue-800 shrink-0 mt-0.5" />
                  <p>
                    When clicking Authorize, funds will be calculated and subtracted from your daily balance quota. A security dining token ticket is instantly queued for kitchen prep.
                  </p>
                </div>

                {/* Big full touch checkout confirm trigger */}
                <button
                  onClick={handleCheckout}
                  className="w-full py-3.5 bg-[#134074] hover:bg-[#0B2545] text-white font-extrabold text-xs tracking-wider uppercase rounded-2xl shadow-md transition active:scale-95 cursor-pointer min-h-[46px]"
                >
                  Authorize Debit & Place Order ({cartTotal} ETB)
                </button>
              </div>
            </div>
          )}
        </div>

      {/* MOBILE BOTTOM NAVIGATION BAR FOR MOBILE TOUCH EXPERIENCES */}
      <nav className="md:hidden bg-white border-t border-slate-150 py-2 px-3 flex justify-around items-center select-none z-35 shrink-0 shadow-inner h-[72px] fixed bottom-0 inset-x-0">
        {[
          { id: 'dashboard', label: 'Home', icon: Smartphone },
          { id: 'menu', label: 'Menu', icon: ShoppingBag, count: cartItemsCount },
          { id: 'orders', label: 'Orders', icon: Clock, count: activeOrders.filter(o=>o.status!=='COMPLETED').length },
          { id: 'wallet', label: 'Wallet', icon: QrCode },
          { id: 'settings', label: 'Settings', icon: Settings },
        ].map((btn) => {
          const Icon = btn.icon;
          const isSelected = activeTab === btn.id;
          return (
            <button
              key={btn.id}
              type="button"
              onClick={() => {
                setActiveTab(btn.id as any);
                if (btn.id === 'notifications') setAlertUnreadCount(0);
              }}
              className={`flex flex-col items-center justify-center gap-1 cursor-pointer transition select-none w-14 min-h-[44px] ${
                isSelected ? 'text-[#134074] font-black font-sans' : 'text-slate-400 hover:text-slate-650'
              }`}
            >
              <div className="relative">
                <Icon className="w-5 h-5 shrink-0" />
                {btn.count && btn.count > 0 ? (
                  <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-[#134074] border border-white text-white rounded-full text-[9px] flex items-center justify-center font-bold">
                    {btn.count}
                  </span>
                ) : null}
              </div>
              <span className="text-[10px] font-bold font-sans tracking-tight">
                {btn.label}
              </span>
            </button>
          );
        })}
      </nav>

    </div>
  );
};
