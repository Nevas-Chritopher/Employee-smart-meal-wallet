import React, { useState, useMemo } from 'react';
import { 
  Scan, 
  ShieldCheck, 
  CheckCircle2, 
  AlertTriangle, 
  ListFilter, 
  Clock, 
  UtensilsCrossed, 
  Coffee, 
  TrendingUp, 
  Plus, 
  Minus, 
  Trash2, 
  Edit3, 
  EyeOff, 
  Eye, 
  RefreshCw, 
  Search, 
  Wifi, 
  WifiOff, 
  Database, 
  Activity, 
  FileText, 
  Check, 
  Coins, 
  Layers, 
  UserCheck, 
  ChevronRight, 
  DollarSign, 
  Package,
  Calendar
} from 'lucide-react';
import { Employee, MealTransaction, MealType } from '../types';
import { Language, translations } from '../translations';

interface CafeteriaPortalProps {
  employees: Employee[];
  transactions: MealTransaction[];
  language: Language;
  onVerifyAndDebit: (employeeId: string, mealType: MealType, price: number) => { success: boolean; errorMsg?: string };
}

// Menu Item internal interface
interface MenuItem {
  id: string;
  name: Record<Language, string>;
  description: Record<Language, string>;
  price: number;
  category: 'Breakfast' | 'Lunch' | 'Dinner' | 'Beverage';
  icon: string; // Emoji representing the dish
  color: string; // Gradient color theme for high polish
  disabled?: boolean;
}

// Active Kitchen/POS Order internal interface
interface ActiveOrder {
  orderId: string;
  employeeId: string;
  employeeName: string;
  department: string;
  items: { name: string; quantity: number; price: number }[];
  total: number;
  status: 'Pending' | 'Preparing' | 'Ready' | 'Completed';
  timestamp: string;
  mealType: MealType;
  mode: 'PRE_ORDER' | 'POS_ORDER';
  serviceDurationSec?: number; // to calculate average service time
}

// Activity Log entry
interface CafeteriaLog {
  id: string;
  timestamp: string;
  category: 'POS' | 'KITCHEN' | 'MENU' | 'SYSTEM';
  message: string;
  type: 'success' | 'info' | 'warning' | 'error';
}

export const CafeteriaPortal: React.FC<CafeteriaPortalProps> = ({
  employees,
  transactions,
  language,
  onVerifyAndDebit
}) => {
  const t = translations[language];

  // Active Tab state for Cafeteria operations
  const [activeTab, setActiveTab] = useState<'dashboard' | 'pos' | 'orders' | 'menu' | 'reports' | 'logs'>('pos');
  
  // Offline State Setup
  const [isOffline, setIsOffline] = useState(false);
  const [offlineQueue, setOfflineQueue] = useState<{ employeeId: string; mealType: MealType; amount: number; timestamp: string }[]>([]);
  const [isSyncing, setIsSyncing] = useState(false);

  // Menu items state
  const [menuItems, setMenuItems] = useState<MenuItem[]>([
    {
      id: "BT-101",
      name: { en: "Special Firfir", am: "ልዩ ፍርፍር", om: "Special Firfir" },
      description: { 
        en: "Hand-shredded fresh beef firfir stew infused with spices and fresh chili peppers.", 
        am: "በመካከለኛ ቅመም የተሰራ ልዩ የበሬ ስጋ ፍርፍር ከቃሪያ ጋር።", 
        om: "Firfir foon loonii kan qorichaan midhaagfame." 
      },
      price: 120,
      category: "Breakfast",
      icon: "🥘",
      color: "from-amber-500 to-orange-600"
    },
    {
      id: "BT-102",
      name: { en: "Chechebsa & Honey", am: "ጨጨብሳ በንብ ማር", om: "Caccabsaa fi Damma" },
      description: { 
        en: "Fine traditional flatbread shredded and pan-fried with direct clarified butter and raw organic honey.", 
        am: "በባህል ቂቤ የተጨፈለቀ ጣፋጭ ጨጨብሳ ከጥሩ ንብ ማር ጋር።", 
        om: "Caccabsaa qoricha qulqulluun mi'aaye damma waliin." 
      },
      price: 110,
      category: "Breakfast",
      icon: "🥞",
      color: "from-amber-400 to-yellow-600"
    },
    {
      id: "BT-103",
      name: { en: "Shahan Ful", am: "ሻሃን ፉል", om: "Fuuli" },
      description: { 
        en: "Hot fava bean purée loaded with organic chopped onions, green peppers, oil, and premium feta cheese.", 
        am: "ባቄላ፣ ሽንኩርትና ቲማቲም በባለሙያ የተደቆሰ ፉል ከዘይትና አይብ ጋር።", 
        om: "Fuulii dhangala'aa gaarii foonii fi bilbila waliin." 
      },
      price: 100,
      category: "Breakfast",
      icon: "🥣",
      color: "from-yellow-400 to-amber-500"
    },
    {
      id: "LH-201",
      name: { en: "Beyaynetu Platter", am: "ቅልቅል በያይነቱ", om: "Beyaynetu Platter" },
      description: { 
        en: "An assortment of colorful, flavor-packed vegan stews layered gracefully onto a giant, fresh teff injera.", 
        am: "የምስር፣ የአተር እሸትና የተለያዩ የአትክልት ወጦች ጥምረት በንጹህ የመሶብ እንጀራ።", 
        om: "Gosa tajaajila nyaata Beyaaynetuu adda addaa." 
      },
      price: 180,
      category: "Lunch",
      icon: "🥗",
      color: "from-emerald-500 to-teal-600"
    },
    {
      id: "LH-202",
      name: { en: "Sizzling Beef Tibs", am: "የበሬ ስጋ ጥብስ", om: "Tibs Injera" },
      description: { 
        en: "Prime lean beef cubes seared perfectly with sliced purple onions, hot green peppers, and aromatic field rosemary.", 
        am: "መካከለኛ የበሬ ስጋ ጥብስ በነጭ ሽንኩርትና ቃሪያ ተቁላልቶ የቀረበ።", 
        om: "Foorii foon loonii madaalawaa fi sassaasii ta'e." 
      },
      price: 220,
      category: "Lunch",
      icon: "🥩",
      color: "from-red-500 to-rose-600"
    },
    {
      id: "LH-203",
      name: { en: "Shiro Tegabino", am: "ሽሮ ተጋቢኖ", om: "Shiro Tegabino" },
      description: { 
        en: "Flavorsome ground chickpea flour cooked bubbling hot and seasoned in an authentic organic clay pot.", 
        am: "በባህል ድስት ተንተክትኮ የሚበስል ጣፋጭ የሽሮ ወጥ።", 
        om: "Shifoo Tegabinoo gaarii kan teessuma dhoqqeetiin bilcheeffame." 
      },
      price: 150,
      category: "Lunch",
      icon: "🍲",
      color: "from-amber-600 to-red-600"
    },
    {
      id: "DR-301",
      name: { en: "Doro Wat Premium", am: "ልዩ ዶሮ ወጥ", om: "Doro Wat" },
      description: { 
        en: "Slow-simmered rich chicken stew, spiced with authentic local berbere, boiled egg, and prime chicken drumstick.", 
        am: "በባህል ቅመም የተሰራ ምርጥ ዶሮ ወጥ ከአንድ ሙሉ እንቁላል ጋር።", 
        om: "Doro Wat qoricha gaariin bilcheeffame killee waliin." 
      },
      price: 260,
      category: "Dinner",
      icon: "🍗",
      color: "from-[#8B0000] to-orange-950"
    },
    {
      id: "B-001",
      name: { en: "Macchiato", am: "ማኪያቶ", om: "Maakiyaatoo" },
      description: { en: "Traditional rich espresso layer with frothy hot local milk.", am: "ጥራት ካለው የኢትዮጵያ ቡና የተሰራ ምርጥ ማኪያቶ።", om: "Espresso mi'aaye aanan faayame waliin." },
      price: 45,
      category: "Beverage",
      icon: "☕",
      color: "from-amber-700 to-amber-900"
    },
    {
      id: "B-002",
      name: { en: "Fresh Avocado", am: "አቮካዶ ጁስ", om: "Kuduraa" },
      description: { en: "Pureed field avocado served with a optional fresh lime drizzle.", am: "ልዩ ትኩስ አቮካዶ ጭማቂ ከሎሚ ጋር።", om: "Juusii avokaadoo ququlluu lemons waliin." },
      price: 65,
      category: "Beverage",
      icon: "🍹",
      color: "from-green-500 to-emerald-700"
    }
  ]);

  // Active Kitchen Kanban Orders
  const [activeOrders, setActiveOrders] = useState<ActiveOrder[]>([
    {
      orderId: "ORD-9201",
      employeeId: "EMP-102",
      employeeName: "Hilina Alene",
      department: "Engineering",
      items: [{ name: "Beyaynetu Platter (🥗)", quantity: 1, price: 180 }],
      total: 180,
      status: "Preparing",
      timestamp: new Date(Date.now() - 360000).toISOString(),
      mealType: "Lunch",
      mode: "PRE_ORDER"
    },
    {
      orderId: "ORD-4029",
      employeeId: "EMP-104",
      employeeName: "Yohannes Mitiku",
      department: "Finance",
      items: [{ name: "Special Firfir (🥘)", quantity: 1, price: 120 }, { name: "Macchiato (☕)", quantity: 1, price: 45 }],
      total: 165,
      status: "Pending",
      timestamp: new Date(Date.now() - 60000).toISOString(),
      mealType: "Breakfast",
      mode: "POS_ORDER"
    },
    {
      orderId: "ORD-2104",
      employeeId: "EMP-101",
      employeeName: "Meron Desalegn",
      department: "HR",
      items: [{ name: "Sizzling Beef Tibs (🥩)", quantity: 1, price: 220 }],
      total: 220,
      status: "Ready",
      timestamp: new Date(Date.now() - 900000).toISOString(),
      mealType: "Lunch",
      mode: "POS_ORDER"
    },
    {
      orderId: "ORD-8821",
      employeeId: "EMP-103",
      employeeName: "Bekele Kassa",
      department: "Operations",
      items: [{ name: "Shiro Tegabino (🍲)", quantity: 1, price: 150 }],
      total: 150,
      status: "Completed",
      timestamp: new Date(Date.now() - 1800000).toISOString(),
      mealType: "Lunch",
      mode: "POS_ORDER",
      serviceDurationSec: 420
    },
    {
      orderId: "ORD-5192",
      employeeId: "EMP-105",
      employeeName: "Simeneh Ayele",
      department: "Executive Strategy",
      items: [{ name: "Doro Wat Premium (🍗)", quantity: 1, price: 260 }],
      total: 260,
      status: "Completed",
      timestamp: new Date(Date.now() - 2500000).toISOString(),
      mealType: "Dinner",
      mode: "PRE_ORDER",
      serviceDurationSec: 510
    }
  ]);

  // Activity logs internal
  const [logs, setLogs] = useState<CafeteriaLog[]>([
    {
      id: "LOG-001",
      timestamp: new Date(Date.now() - 120000).toISOString(),
      category: "POS",
      message: "Scanned QR code for Meron Desalegn (ID: EMP-101) - Balance verified.",
      type: "success"
    },
    {
      id: "LOG-002",
      timestamp: new Date(Date.now() - 300000).toISOString(),
      category: "KITCHEN",
      message: "Order #ORD-2104 marked as READY FOR PICKUP.",
      type: "info"
    },
    {
      id: "LOG-003",
      timestamp: new Date(Date.now() - 600000).toISOString(),
      category: "MENU",
      message: "Price of Special Firfir updated from 110 to 120 ETB by Manager.",
      type: "warning"
    },
    {
      id: "LOG-004",
      timestamp: new Date(Date.now() - 1500000).toISOString(),
      category: "SYSTEM",
      message: "Database heartbeat synchronized successfully with Main Office Ledger.",
      type: "success"
    }
  ]);

  const addLog = (category: 'POS' | 'KITCHEN' | 'MENU' | 'SYSTEM', message: string, type: 'success' | 'info' | 'warning' | 'error' = 'info') => {
    const newLog: CafeteriaLog = {
      id: `LOG-${Math.floor(Math.random() * 90000 + 10000)}`,
      timestamp: new Date().toISOString(),
      category,
      message,
      type
    };
    setLogs(prev => [newLog, ...prev]);
  };

  // Cashier Workflow / POS Scanner State
  const [selectedOrderingMode, setSelectedOrderingMode] = useState<'mode1' | 'mode2'>('mode2');
  const [scannedEmployee, setScannedEmployee] = useState<Employee | null>(null);
  const [posMealType, setPosMealType] = useState<MealType>('Lunch');
  const [posSearchTerm, setPosSearchTerm] = useState('');
  const [posCategory, setPosCategory] = useState<'All' | 'Breakfast' | 'Lunch' | 'Dinner' | 'Beverage'>('Lunch');
  const [cart, setCart] = useState<Record<string, { item: MenuItem; quantity: number }>>({});
  const [feedback, setFeedback] = useState<{ status: 'IDLE' | 'SUCCESS' | 'ERROR'; msg: string }>({ status: 'IDLE', msg: '' });
  const [manualCodeInput, setManualCodeInput] = useState('');

  // Menu Management Edit State
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [isAddingItem, setIsAddingItem] = useState(false);
  const [newItemNameEn, setNewItemNameEn] = useState('');
  const [newItemNameAm, setNewItemNameAm] = useState('');
  const [newItemPrice, setNewItemPrice] = useState(150);
  const [newItemCategory, setNewItemCategory] = useState<'Breakfast' | 'Lunch' | 'Dinner' | 'Beverage'>('Lunch');
  const [newItemIcon, setNewItemIcon] = useState('🍲');
  const [newItemGradient, setNewItemGradient] = useState('from-indigo-500 to-purple-600');

  // Trigger Local Sync Simulation
  const handleToggleOffline = () => {
    if (isOffline) {
      // Transitioning to online: Sync items
      setIsSyncing(true);
      addLog("SYSTEM", "Reconnecting to primary Cloud Network... Initiating cryptographic sync.", "info");
      
      setTimeout(() => {
        setIsOffline(false);
        setIsSyncing(false);
        if (offlineQueue.length > 0) {
          addLog("SYSTEM", `Successfully pushed and synced ${offlineQueue.length} queued offline transactions to server blockchain ledger.`, "success");
          setOfflineQueue([]);
        } else {
          addLog("SYSTEM", "Cloud database synced. No offline records required merging.", "success");
        }
      }, 1500);
    } else {
      setIsOffline(true);
      addLog("SYSTEM", "Disconnected from main server. Entering autonomous Offline Cache mode.", "warning");
    }
  };

  // Helper menu presets for icon & gradients
  const visualPresets = [
    { icon: '🥘', gradient: 'from-amber-500 to-orange-600', label: 'Spicy/Firfir' },
    { icon: '🥗', gradient: 'from-emerald-500 to-teal-600', label: 'Vegan/Beyaynet' },
    { icon: '🥩', gradient: 'from-red-500 to-rose-600', label: 'Sizzling Tibs' },
    { icon: '🥞', gradient: 'from-amber-400 to-yellow-600', label: 'Fluffy Pancakes' },
    { icon: '🍲', gradient: 'from-yellow-600 to-amber-700', label: 'Clay pot Shiro' },
    { icon: '☕', gradient: 'from-amber-700 to-amber-900', label: 'Dark Coffee' },
    { icon: '🍹', gradient: 'from-green-500 to-emerald-700', label: 'Fresh Juice' },
    { icon: '🍗', gradient: 'from-orange-700 to-red-800', label: 'Doro Drumstick' }
  ];

  // Dynamic Dashboard Metrics
  const metrics = useMemo(() => {
    const todayStr = new Date().toDateString();
    
    // Filter orders placed today
    const ordersToday = activeOrders.filter(o => new Date(o.timestamp).toDateString() === todayStr);
    const completedOrders = ordersToday.filter(o => o.status === 'Completed');
    const pendingOrders = ordersToday.filter(o => o.status === 'Pending' || o.status === 'Preparing');
    
    // Calculate Today's Revenue from Completed Active Orders AND verified transactions of today
    const revenueActiveOrders = completedOrders.reduce((sum, o) => sum + o.total, 0);
    const revenueTxToday = transactions
      .filter(tx => tx.status === 'VERIFIED' && new Date(tx.timestamp).toDateString() === todayStr)
      .reduce((sum, tx) => sum + tx.amount, 0);
    
    const todayRevenue = Math.max(revenueActiveOrders, revenueTxToday) + (isOffline ? offlineQueue.reduce((s, o) => s + o.amount, 0) : 0);

    // Calculate Average Service Time in minutes
    const timedOrders = activeOrders.filter(o => o.status === 'Completed' && o.serviceDurationSec);
    const avgSec = timedOrders.length > 0 
      ? timedOrders.reduce((sum, o) => sum + (o.serviceDurationSec || 0), 0) / timedOrders.length
      : 450; // default 7.5 mins

    const avgMinutesStr = `${(avgSec / 60).toFixed(1)} mins`;

    return {
      todayOrdersCount: ordersToday.length,
      todayRevenue,
      pendingCount: pendingOrders.length,
      completedCount: completedOrders.length,
      avgServiceTime: avgMinutesStr
    };
  }, [activeOrders, transactions, isOffline, offlineQueue]);

  // Handle Scan Simulation (selecting physical employee card)
  const handleSimulateQRScan = (employee: Employee) => {
    setScannedEmployee(employee);
    setCart({});
    setFeedback({ status: 'IDLE', msg: '' });
    addLog("POS", `QR scanned successfully for ${employee.name} (Department: ${employee.department}).`, "success");
  };

  // Handle Manual Code input submission
  const handleManualCodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualCodeInput.trim()) return;

    const matchedEmp = employees.find(emp => 
      emp.id.toLowerCase() === manualCodeInput.trim().toLowerCase() ||
      emp.name.toLowerCase().includes(manualCodeInput.trim().toLowerCase()) ||
      emp.qrCodeToken === manualCodeInput.trim()
    );

    if (matchedEmp) {
      handleSimulateQRScan(matchedEmp);
      setManualCodeInput('');
    } else {
      setFeedback({ status: 'ERROR', msg: "Card scan returned: INVALID OR EXPIRED QR CODE TOKEN." });
      addLog("POS", `Security scan failed for manual token "${manualCodeInput}". Token rejected.`, "error");
    }
  };

  // Mode 1: Handle checking out an existing online pre-order
  const handleClaimPreOrder = (order: ActiveOrder) => {
    if (!scannedEmployee) return;

    // Call verify and debit
    if (isOffline) {
      // Queue locally
      setOfflineQueue(prev => [...prev, {
        employeeId: scannedEmployee.id,
        mealType: order.mealType,
        amount: order.total,
        timestamp: new Date().toISOString()
      }]);
      
      // Update local order to Completed
      setActiveOrders(prev => prev.map(o => 
        o.orderId === order.orderId ? { ...o, status: 'Completed', serviceDurationSec: 320 } : o
      ));

      setFeedback({ 
        status: 'SUCCESS', 
        msg: `OFFLINE DEBIT SUCCESS! Verified pre-ordered ${order.mealType} for ${scannedEmployee.name}. Ticket marked for cooking.` 
      });
      addLog("POS", `[Offline State] Cached pre-order #${order.orderId} receipt claim for ${scannedEmployee.name}.`, "warning");
      return;
    }

    // ONLINE MODE
    const result = onVerifyAndDebit(scannedEmployee.id, order.mealType, order.total);
    if (result.success) {
      setActiveOrders(prev => prev.map(o => 
        o.orderId === order.orderId ? { ...o, status: 'Completed', serviceDurationSec: 300 } : o
      ));
      setFeedback({ 
        status: 'SUCCESS', 
        msg: `Transaction verified! ${order.total} ETB debited from ${scannedEmployee.name}'s wallet.` 
      });
      addLog("POS", `Successfully processed pre-order #${order.orderId} for ${scannedEmployee.name} (${order.total} ETB).`, "success");
    } else {
      setFeedback({ status: 'ERROR', msg: result.errorMsg || "Transaction declined: Insufficient wallet allowance or balance." });
      addLog("POS", `Pre-order claim failed for ${scannedEmployee.name}: ${result.errorMsg}`, "error");
    }
  };

  // Find pre-orders for the selected/scanned employee
  const employeePreOrders = useMemo(() => {
    if (!scannedEmployee) return [];
    return activeOrders.filter(o => o.employeeId === scannedEmployee.id && o.mode === 'PRE_ORDER' && o.status !== 'Completed');
  }, [scannedEmployee, activeOrders]);

  // Cart operations
  const addToCart = (item: MenuItem) => {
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
  };

  const removeFromCart = (itemId: string) => {
    setCart(prev => {
      const existing = prev[itemId];
      if (!existing) return prev;
      if (existing.quantity <= 1) {
        const updated = { ...prev };
        delete updated[itemId];
        return updated;
      }
      return {
        ...prev,
        [itemId]: { ...existing, quantity: existing.quantity - 1 }
      };
    });
  };

  const cartTotal = useMemo(() => {
    return (Object.values(cart) as { item: MenuItem; quantity: number }[]).reduce((sum, item) => sum + (item.item.price * item.quantity), 0);
  }, [cart]);

  // Mode 2: Handle checkout / completing custom cashier-created order 
  const handleCompleteCashierOrder = () => {
    if (!scannedEmployee || Object.keys(cart).length === 0) return;

    const totalToDebit = cartTotal;

    if (isOffline) {
      // Local caching in offline mode
      setOfflineQueue(prev => [...prev, {
        employeeId: scannedEmployee.id,
        amount: totalToDebit,
        mealType: posMealType,
        timestamp: new Date().toISOString()
      }]);

      // Add as active preparing order 
      const newOrderId = `ORD-${Math.floor(Math.random() * 9000 + 1000)}`;
      const activeItems = (Object.values(cart) as { item: MenuItem; quantity: number }[]).map(c => ({
        name: `${c.item.name[language]} ${c.item.icon}`,
        quantity: c.quantity,
        price: c.item.price
      }));

      const newOrder: ActiveOrder = {
        orderId: newOrderId,
        employeeId: scannedEmployee.id,
        employeeName: scannedEmployee.name,
        department: scannedEmployee.department,
        items: activeItems,
        total: totalToDebit,
        status: 'Preparing',
        timestamp: new Date().toISOString(),
        mealType: posMealType,
        mode: 'POS_ORDER'
      };

      setActiveOrders(prev => [newOrder, ...prev]);
      setFeedback({ 
        status: 'SUCCESS', 
        msg: `OFFLINE TRANSACTION CREATED! Order #${newOrderId} sent to kitchen queue. Total: ${totalToDebit} ETB.` 
      });
      addLog("POS", `[Offline State] Logged cashier-created lunch order #${newOrderId} for ${scannedEmployee.name}.`, "warning");
      setCart({});
      return;
    }

    // Standard high-reliability Online Transaction
    const result = onVerifyAndDebit(scannedEmployee.id, posMealType, totalToDebit);

    if (result.success) {
      // Add order to Kanban queue with status 'Preparing'
      const newOrderId = `ORD-${Math.floor(Math.random() * 9000 + 1000)}`;
      const activeItems = (Object.values(cart) as { item: MenuItem; quantity: number }[]).map(c => ({
        name: `${c.item.name[language]} ${c.item.icon}`,
        quantity: c.quantity,
        price: c.item.price
      }));

      const newOrder: ActiveOrder = {
        orderId: newOrderId,
        employeeId: scannedEmployee.id,
        employeeName: scannedEmployee.name,
        department: scannedEmployee.department,
        items: activeItems,
        total: totalToDebit,
        status: 'Preparing',
        timestamp: new Date().toISOString(),
        mealType: posMealType,
        mode: 'POS_ORDER'
      };

      setActiveOrders(prev => [newOrder, ...prev]);
      setFeedback({ 
        status: 'SUCCESS', 
        msg: `Transaction Completed! Order #${newOrderId} has been sent directly to the kitchen. Debited ${totalToDebit} ETB.` 
      });
      addLog("POS", `Successfully charged ${scannedEmployee.name} ID: ${scannedEmployee.id} total of ${totalToDebit} ETB via Cashier Terminal.`, "success");
      setCart({});
    } else {
      setFeedback({ 
        status: 'ERROR', 
        msg: result.errorMsg || `Transaction Declined: Employee balance too low or exceeding maximum meal limit policy.` 
      });
      addLog("POS", `Declined order request of ${totalToDebit} ETB for ${scannedEmployee.name}: ${result.errorMsg}`, "error");
    }
  };

  // Kitchen Order Board transition flow handler 
  const handleUpdateOrderStatus = (orderId: string, nextStatus: 'Pending' | 'Preparing' | 'Ready' | 'Completed' | 'Cancelled') => {
    setActiveOrders(prev => prev.map(o => {
      if (o.orderId === orderId) {
        let durationSec = o.serviceDurationSec;
        if (nextStatus === 'Completed') {
          // Calculate elapsed seconds since creation
          const start = new Date(o.timestamp).getTime();
          durationSec = Math.floor((Date.now() - start) / 1000);
        }
        return { ...o, status: nextStatus, serviceDurationSec: durationSec };
      }
      return o;
    }));

    addLog("KITCHEN", `Order #${orderId} status updated to ${nextStatus.toUpperCase()}.`, "info");
  };

  // Menu Management CRUD operations
  const handleSaveNewItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemNameEn || !newItemNameAm || newItemPrice <= 0) return;

    const newId = `${newItemCategory.substring(0,2).toUpperCase()}-${Math.floor(Math.random() * 900 + 100)}`;
    const addedItem: MenuItem = {
      id: newId,
      name: { en: newItemNameEn, am: newItemNameAm, om: newItemNameEn },
      description: { en: `Fresh premium cafeteria standard ${newItemCategory} item.`, am: `ትኩስ ጥራት ያለው የምግብ ምርጫ።`, om: `Nyaata bilchaate gaarii.` },
      price: newItemPrice,
      category: newItemCategory,
      icon: newItemIcon,
      color: newItemGradient
    };

    setMenuItems(prev => [addedItem, ...prev]);
    setIsAddingItem(false);
    
    // Reset forms
    setNewItemNameEn('');
    setNewItemNameAm('');
    setNewItemPrice(150);

    addLog("MENU", `Added new menu item "${newItemNameEn}" (${newId}) priced at ${newItemPrice} ETB.`, "success");
  };

  const handleToggleDisableItem = (itemId: string) => {
    setMenuItems(prev => prev.map(item => {
      if (item.id === itemId) {
        const nextState = !item.disabled;
        addLog("MENU", `Menu item ${item.name.en} is now ${nextState ? 'DISABLED' : 'ENABLED'}.`, nextState ? 'warning' : 'success');
        return { ...item, disabled: nextState };
      }
      return item;
    }));
  };

  const handleQuickPriceUpdate = (itemId: string, newPrice: number) => {
    if (newPrice < 10) return;
    setMenuItems(prev => prev.map(item => {
      if (item.id === itemId) {
        addLog("MENU", `Adjusted price of ${item.name.en} from ${item.price} to ${newPrice} ETB.`, "info");
        return { ...item, price: newPrice };
      }
      return item;
    }));
  };

  // Filtered menus for POS display
  const posFilteredMenuItems = useMemo(() => {
    return menuItems.filter(item => {
      if (item.disabled) return false;
      if (posCategory !== 'All' && item.category !== posCategory) return false;
      if (posSearchTerm.trim()) {
        const query = posSearchTerm.toLowerCase();
        return item.name[language].toLowerCase().includes(query) || 
               item.name.en.toLowerCase().includes(query) ||
               item.id.toLowerCase().includes(query);
      }
      return true;
    });
  }, [menuItems, posCategory, posSearchTerm, language]);

  return (
    <div className="space-y-6 fade-in max-w-full font-sans antialiased text-slate-800">
      
      {/* ONLINE / OFFLINE GLOBAL BANNER AND CONTROLLERS */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-900 text-white px-6 py-4 rounded-2xl shadow-md border border-slate-800">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-xl ${isOffline ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'}`}>
            {isOffline ? <WifiOff className="w-5 h-5 animate-pulse" /> : <Wifi className="w-5 h-5" />}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold tracking-widest text-slate-400 uppercase">Cafeteria Terminal Ingress</span>
              <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase font-mono ${isOffline ? 'bg-amber-500/20 text-amber-300' : 'bg-emerald-500/20 text-emerald-300'}`}>
                {isOffline ? 'Offline Cache Active' : 'Online Cloud Live'}
              </span>
            </div>
            <h2 className="text-lg font-extrabold font-display tracking-tight text-white mt-0.5 text-left">
              Cafeteria Operations & POS Dashboard
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          {offlineQueue.length > 0 && (
            <div className="px-3 py-1.5 bg-amber-500/10 text-amber-300 text-xs font-bold font-mono rounded-lg flex items-center gap-1 border border-amber-500/20">
              <Database className="w-3.5 h-3.5 animate-bounce" />
              {offlineQueue.length} Queue Out of Sync
            </div>
          )}
          <button
            onClick={handleToggleOffline}
            disabled={isSyncing}
            className={`w-full md:w-auto px-4 py-2 rounded-xl text-xs font-bold transition duration-200 cursor-pointer flex items-center justify-center gap-1.5 border min-w-[150px] ${
              isOffline
                ? 'bg-amber-500 hover:bg-amber-600 text-slate-950 border-amber-400'
                : 'bg-slate-800 hover:bg-slate-700 text-white border-slate-700'
            }`}
          >
            {isSyncing ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                Synchronizing...
              </>
            ) : isOffline ? (
              <>
                <Wifi className="w-3.5 h-3.5" />
                Switch to Online
              </>
            ) : (
              <>
                <WifiOff className="w-3.5 h-3.5" />
                Go Offline (Demo)
              </>
            )}
          </button>
        </div>
      </div>

      {/* COMPACT ROLE / TAB NAVIGATOR */}
      <div className="bg-white border border-slate-200 p-2 rounded-2xl flex flex-wrap gap-1.5 shadow-sm">
        <button
          onClick={() => setActiveTab('pos')}
          className={`flex-1 min-w-[120px] py-3 px-4 rounded-xl font-bold text-xs transition flex items-center justify-center gap-2 cursor-pointer ${
            activeTab === 'pos' 
              ? 'bg-[#0F4C81] text-white shadow' 
              : 'hover:bg-slate-50 text-slate-600 font-semibold'
          }`}
        >
          <Scan className="w-4 h-4" />
          Scanner & POS
        </button>
        <button
          onClick={() => setActiveTab('orders')}
          className={`flex-1 min-w-[120px] py-3 px-4 rounded-xl font-bold text-xs transition flex items-center justify-center gap-2 cursor-pointer relative ${
            activeTab === 'orders' 
              ? 'bg-[#0F4C81] text-white shadow' 
              : 'hover:bg-slate-50 text-slate-600 font-semibold'
          }`}
        >
          <Clock className="w-4 h-4" />
          Kitchen Kanban
          {activeOrders.filter(o => o.status !== 'Completed').length > 0 && (
            <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-extrabold text-white">
              {activeOrders.filter(o => o.status !== 'Completed').length}
            </span>
          )}
        </button>
        <button
          onClick={() => setActiveTab('dashboard')}
          className={`flex-1 min-w-[120px] py-3 px-4 rounded-xl font-bold text-xs transition flex items-center justify-center gap-2 cursor-pointer ${
            activeTab === 'dashboard' 
              ? 'bg-[#0F4C81] text-white shadow' 
              : 'hover:bg-slate-50 text-slate-600 font-semibold'
          }`}
        >
          <TrendingUp className="w-4 h-4" />
          Dashboard Metrics
        </button>
        <button
          onClick={() => setActiveTab('menu')}
          className={`flex-1 min-w-[120px] py-3 px-4 rounded-xl font-bold text-xs transition flex items-center justify-center gap-2 cursor-pointer ${
            activeTab === 'menu' 
              ? 'bg-[#0F4C81] text-white shadow' 
              : 'hover:bg-slate-50 text-slate-600 font-semibold'
          }`}
        >
          <UtensilsCrossed className="w-4 h-4" />
          Manage Menu
        </button>
        <button
          onClick={() => setActiveTab('reports')}
          className={`flex-1 min-w-[120px] py-3 px-4 rounded-xl font-bold text-xs transition flex items-center justify-center gap-2 cursor-pointer ${
            activeTab === 'reports' 
              ? 'bg-[#0F4C81] text-white shadow' 
              : 'hover:bg-slate-50 text-slate-600 font-semibold'
          }`}
        >
          <FileText className="w-4 h-4" />
          Revenue Reports
        </button>
        <button
          onClick={() => setActiveTab('logs')}
          className={`flex-1 min-w-[120px] py-3 px-4 rounded-xl font-bold text-xs transition flex items-center justify-center gap-2 cursor-pointer ${
            activeTab === 'logs' 
              ? 'bg-[#0F4C81] text-white shadow' 
              : 'hover:bg-slate-50 text-slate-600 font-semibold'
          }`}
        >
          <Activity className="w-4 h-4" />
          Terminal Logs
        </button>
      </div>

      {/* TAB CONTENT: 1. DASHBOARD METRICS */}
      {activeTab === 'dashboard' && (
        <div className="space-y-6 fade-in">
          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-5 text-left shadow-sm">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Today's Total Orders</span>
              <div className="text-3xl font-extrabold font-display text-slate-900 mt-1">{metrics.todayOrdersCount}</div>
              <p className="text-[10px] text-slate-400 font-semibold mt-1 flex items-center gap-1">
                <span className="text-emerald-500 font-bold">↑ Active Load</span> today
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-2xl p-5 text-left shadow-sm">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Est. Today's Revenue</span>
              <div className="text-3xl font-extrabold font-display text-slate-900 mt-1">{metrics.todayRevenue} ETB</div>
              <p className="text-[10px] text-slate-400 font-semibold mt-1 flex items-center gap-1">
                <span className="text-success-green font-bold">● Combined Ledger</span>
              </p>
            </div>
            <div className="bg-white border border-[#0F4C81]/20 rounded-2xl p-5 text-left shadow-sm bg-[#0F4C81]/5">
              <span className="text-[10px] font-bold text-[#0F4C81] uppercase tracking-wider font-mono">Active In Kitchen</span>
              <div className="text-3xl font-extrabold font-display text-[#0F4C81] mt-1">{metrics.pendingCount}</div>
              <p className="text-[10px] text-slate-500 font-semibold mt-1">Pending/Preparing states</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-2xl p-5 text-left shadow-sm">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Completed Orders</span>
              <div className="text-3xl font-extrabold font-display text-emerald-800 mt-1">{metrics.completedCount}</div>
              <p className="text-[10px] text-slate-400 font-semibold mt-1">Successfully claimed</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-2xl p-5 text-left shadow-sm col-span-2 lg:col-span-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Avg Service Duration</span>
              <div className="text-3xl font-extrabold font-display text-slate-950 mt-1">{metrics.avgServiceTime}</div>
              <p className="text-[10px] text-slate-400 font-semibold mt-1">Ticket start to final handoff</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Live Kitchen load indicator card */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="font-extrabold font-display text-slate-900 text-base text-left">Kitchen Queue Status & Performance</h3>
                  <p className="text-xs text-slate-400 text-left">Current terminal loads and active bottleneck metrics</p>
                </div>
                <span className={`px-2.5 py-1 text-[10px] font-extrabold rounded-lg font-mono uppercase ${
                  metrics.pendingCount > 4 ? 'bg-red-100 text-red-800' : metrics.pendingCount > 1 ? 'bg-amber-100 text-amber-800' : 'bg-green-100 text-green-800'
                }`}>
                  {metrics.pendingCount > 4 ? '⚠️ HIGH CONGESTION' : metrics.pendingCount > 1 ? '⚡ MODERATE LOAD' : '✓ OPTIMAL FLOW'}
                </span>
              </div>

              <div className="space-y-4">
                {/* Visual bar loaders */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-slate-600">Pending Orders (Awaiting Prep)</span>
                    <span className="text-slate-900 font-bold">{activeOrders.filter(o => o.status === 'Pending').length}</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-lg overflow-hidden">
                    <div 
                      className="h-full bg-amber-500 transition-all duration-550" 
                      style={{ width: `${Math.min((activeOrders.filter(o => o.status === 'Pending').length / 10) * 100, 100)}%` }} 
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-slate-600">Preparing Orders (On Fire/Stoves)</span>
                    <span className="text-slate-900 font-bold">{activeOrders.filter(o => o.status === 'Preparing').length}</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-lg overflow-hidden">
                    <div 
                      className="h-full bg-blue-600 transition-all duration-550" 
                      style={{ width: `${Math.min((activeOrders.filter(o => o.status === 'Preparing').length / 10) * 100, 100)}%` }} 
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-slate-600">Ready Orders (Awaiting Counter pickup)</span>
                    <span className="text-slate-900 font-bold">{activeOrders.filter(o => o.status === 'Ready').length}</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-lg overflow-hidden">
                    <div 
                      className="h-full bg-emerald-500 transition-all duration-550" 
                      style={{ width: `${Math.min((activeOrders.filter(o => o.status === 'Ready').length / 10) * 100, 100)}%` }} 
                    />
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-100 grid grid-cols-2 gap-4 text-center">
                <div className="p-3 bg-slate-50 rounded-xl">
                  <div className="text-xs font-bold text-slate-400 font-mono">CHIEF BAKER</div>
                  <div className="text-sm font-extrabold text-slate-800 mt-1">Est. Wait: 4-8m</div>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl">
                  <div className="text-xs font-bold text-slate-400 font-mono">STAFF MORALE</div>
                  <div className="text-sm font-extrabold text-slate-800 mt-1">Excellent (98%)</div>
                </div>
              </div>
            </div>

            {/* Quick claim activity metrics summary */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
              <div className="text-left">
                <h3 className="font-extrabold font-display text-slate-900 text-base">Terminal Quick Commands & Status</h3>
                <p className="text-xs text-slate-400">High contrast touchscreen actions for cafeteria staff</p>
                
                <div className="mt-4 space-y-3">
                  <div className="p-4 bg-blue-50/50 border border-blue-100 rounded-xl flex items-center justify-between">
                    <span className="text-xs font-bold text-blue-900">1-Touch Emergency Local Database Backup</span>
                    <button 
                      onClick={() => {
                        addLog("SYSTEM", "Created offline backup file: LDB_BACKUP_SNAPSHOT.db in fallback memory card.", "success");
                        alert("Offline snapshot successfully backed up to browser local database cache!");
                      }}
                      className="px-3 py-1.5 bg-[#0F4C81] hover:bg-[#12355B] text-white rounded-lg text-[10px] font-bold transition whitespace-nowrap cursor-pointer"
                    >
                      Safe Snapshot
                    </button>
                  </div>

                  <div className="p-4 bg-orange-50/50 border border-orange-100 rounded-xl flex items-center justify-between">
                    <span className="text-xs font-bold text-amber-900">Simulate Kitchen Bell (Alert all display screens)</span>
                    <button 
                      onClick={() => {
                        addLog("KITCHEN", "Kitchen sound bell triggered. Counters notified of immediate ready-to-deliver foods.", "info");
                        alert("Bell rang! Counter alerts pushed to active TV displays.");
                      }}
                      className="px-3 py-1.5 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-[10px] font-bold transition whitespace-nowrap cursor-pointer"
                    >
                      🔔 Ring Bell
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 bg-slate-50 border border-slate-150 rounded-xl text-left">
                <span className="text-[10px] font-bold font-mono tracking-wide text-slate-400 block uppercase">Policy limits</span>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Employees enjoy direct subsidies. Once their individual daily allowance limit is exceeded, any remaining balances should be backed by standard bank codes, salary-advance claims, or out-of-pocket payroll debits.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT: 2. QR VERIFICATION & CASHIER TERMINAL */}
      {activeTab === 'pos' && (
        <div className="space-y-6 fade-in">
          {/* Main POS Split Layout: Scanner and Menu Selector side-by-side */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* LEFT COLUMN: Scan QR & Employee Details (5 columns) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-md transition-all">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-extrabold font-display tracking-tight text-slate-950 text-base text-left">
                    Employee Authenticator QR Scanner
                  </h3>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 bg-blue-50 border border-blue-100 rounded-lg text-[#0F4C81] text-[10px] font-extrabold font-mono uppercase">
                    <Scan className="w-3 h-3 animate-pulse" />
                    Touch Camera Engine
                  </div>
                </div>

                {/* Big QR Simulated Scan Frame */}
                <div className="bg-slate-950 rounded-2xl p-5 border-2 border-slate-800 relative flex flex-col items-center justify-center text-center overflow-hidden aspect-[4/3] max-h-64 shadow-inner">
                  
                  {/* Neon scan scanning horizontal overlay line */}
                  <div className="absolute left-0 right-0 top-1/2 h-1 bg-red-500 shadow-[0_0_12px_2px_rgba(239,68,68,0.85)] animate-pulse pointer-events-none" />

                  {/* Corners visual design overlays */}
                  <div className="absolute top-4 left-4 w-6 h-6 border-t-4 border-l-4 border-blue-500 rounded-tl" />
                  <div className="absolute top-4 right-4 w-6 h-6 border-t-4 border-r-4 border-blue-500 rounded-tr" />
                  <div className="absolute bottom-4 left-4 w-6 h-6 border-b-4 border-l-4 border-blue-500 rounded-bl" />
                  <div className="absolute bottom-4 right-4 w-6 h-6 border-b-4 border-r-4 border-blue-500 rounded-br" />

                  {/* QR feedback status */}
                  {scannedEmployee ? (
                    <div className="space-y-3 z-10 text-white fade-in">
                      <div className="w-14 h-14 bg-emerald-500/20 border-2 border-emerald-500 rounded-full flex items-center justify-center mx-auto text-emerald-400">
                        <Check className="w-7 h-7" />
                      </div>
                      <div>
                        <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest font-mono">Employee Token Identified</span>
                        <h4 className="text-xl font-extrabold tracking-tight mt-1">{scannedEmployee.name}</h4>
                        <p className="text-xs text-slate-400 mt-1 font-mono">ID: {scannedEmployee.id} • {scannedEmployee.department}</p>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-2 text-slate-400 max-w-xs pointer-events-none z-10">
                      <Scan className="w-10 h-10 text-slate-600 mx-auto animate-pulse" />
                      <p className="text-xs font-bold tracking-wider text-slate-300 uppercase font-mono">
                        Awaiting Smart QR / Card NFC
                      </p>
                      <p className="text-[11px] text-slate-500 leading-normal">
                        Provide a physical biometric card, smartphone QR code, or select an employee from the list downstairs
                      </p>
                    </div>
                  )}

                  {/* Inner neon status glow based on scan state */}
                  <div className={`absolute inset-0 bg-radial transition-all duration-300 pointer-events-none ${
                    scannedEmployee ? 'from-emerald-500/10' : 'from-transparent'
                  }`} />
                </div>

                {/* MODE CHANGER & MANUAL FIELD */}
                <div className="mt-5 space-y-4">
                  <div>
                    <span className="block text-[10px] text-left font-bold text-slate-400 uppercase tracking-widest mb-2 font-mono">
                      1. Select Operating Mode
                    </span>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        onClick={() => {
                          setSelectedOrderingMode('mode1');
                          setFeedback({ status: 'IDLE', msg: '' });
                        }}
                        className={`p-3.5 rounded-xl border text-center font-bold text-xs transition uppercase ${
                          selectedOrderingMode === 'mode1'
                            ? 'bg-[#0F4C81] text-white border-[#0F4C81] shadow-sm'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        ⚡ Mode 1: Pre-Ordered
                      </button>
                      <button
                        onClick={() => {
                          setSelectedOrderingMode('mode2');
                          setFeedback({ status: 'IDLE', msg: '' });
                        }}
                        className={`p-3.5 rounded-xl border text-center font-bold text-xs transition uppercase ${
                          selectedOrderingMode === 'mode2'
                            ? 'bg-[#0F4C81] text-white border-[#0F4C81] shadow-sm'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        🛒 Mode 2: Cashier POS
                      </button>
                    </div>
                  </div>

                  {/* Manual Key-in option */}
                  <form onSubmit={handleManualCodeSubmit} className="flex gap-2">
                    <input
                      type="text"
                      value={manualCodeInput}
                      onChange={e => setManualCodeInput(e.target.value)}
                      placeholder="Type Name, ID, or Token Code manually..."
                      className="flex-grow bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-blue-700 focus:bg-white text-slate-700 font-semibold transition"
                    />
                    <button
                      type="submit"
                      className="px-4 py-3 bg-slate-250 hover:bg-slate-300 text-slate-800 border border-slate-200 font-bold text-xs rounded-xl flex items-center gap-1 cursor-pointer transition"
                    >
                      Verify
                    </button>
                  </form>
                </div>
              </div>

              {/* DEMO EMPLOYEE SCAN TRIGGERS - ESSENTIAL FOR TABLET TOUCHSCREEN TESTING */}
              <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm text-left">
                <span className="text-[10px] font-bold text-slate-400 uppercase font-mono tracking-widest block mb-3">
                  Quick Touch: Simulated Scanner NFC Signals
                </span>
                <div className="grid grid-cols-2 gap-2 max-h-56 overflow-y-auto pr-1">
                  {employees.map(emp => (
                    <button
                      key={emp.id}
                      onClick={() => handleSimulateQRScan(emp)}
                      className={`p-3 text-left border rounded-2xl transition cursor-pointer flex flex-col justify-between h-20 group ${
                        scannedEmployee?.id === emp.id 
                          ? 'border-[#0F4C81] bg-blue-50 text-blue-900 shadow-sm' 
                          : 'border-slate-150 bg-slate-50/50 hover:bg-blue-50/30'
                      }`}
                    >
                      <div className="min-w-0">
                        <span className="font-extrabold text-xs block truncate text-slate-800 group-hover:text-blue-900 transition-colors">
                          {emp.name}
                        </span>
                        <span className="text-[9px] font-mono text-slate-400 block mt-0.5">
                          ID: {emp.id}
                        </span>
                      </div>
                      <div className="flex justify-between items-center w-full mt-1 pt-1 border-t border-slate-100">
                        <span className="text-[9px] font-extrabold text-[#0F4C81]">
                          {emp.currentBalance} ETB
                        </span>
                        <span className={`w-1.5 h-1.5 rounded-full ${emp.status === 'ACTIVE' ? 'bg-emerald-500' : 'bg-red-500'}`} />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: ACTION FLOWS (7 columns) */}
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-6 shadow-md min-h-[500px] flex flex-col justify-between">
              
              {/* TOP: Employee info card block and Selected mode workspace */}
              <div className="space-y-6">
                
                {/* Employee Wallet Balance Check View */}
                {scannedEmployee ? (
                  <div className="p-5 bg-slate-50 border border-slate-150 rounded-2xl text-left grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <span className="text-[9px] font-bold font-mono tracking-widest uppercase text-slate-400">Authenticated Profile</span>
                      <h4 className="text-base font-extrabold text-slate-900">{scannedEmployee.name}</h4>
                      <p className="text-xs text-slate-600">{scannedEmployee.position} — <span className="font-bold">{scannedEmployee.department}</span></p>
                      
                      <div className="pt-2">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          scannedEmployee.status === 'ACTIVE' ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
                        }`}>
                          <UserCheck className="w-3 h-3" />
                          {scannedEmployee.status}
                        </span>
                      </div>
                    </div>

                    <div className="bg-white border border-slate-200 p-3 rounded-xl flex flex-col justify-between space-y-3">
                      <div>
                        <span className="text-[9px] font-bold font-mono text-slate-400 uppercase tracking-widest block">Wallet Balance Metrics</span>
                        <div className="text-lg font-black text-slate-900 mt-1">
                          {scannedEmployee.currentBalance} <span className="text-xs font-bold text-slate-400">ETB</span>
                        </div>
                      </div>

                      <div className="border-t border-slate-100 pt-2 grid grid-cols-2 gap-2 text-[10px]">
                        <div>
                          <div className="text-slate-400 font-medium font-mono uppercase text-[8px] tracking-wider">Daily Limit</div>
                          <div className="text-slate-800 font-extrabold font-mono">{scannedEmployee.dailyLimit} ETB</div>
                        </div>
                        <div>
                          <div className="text-slate-400 font-medium font-mono uppercase text-[8px] tracking-wider">Remaining</div>
                          <div className="text-emerald-800 font-extrabold font-mono">{scannedEmployee.remainingDailyLimit} ETB</div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-8 border-2 border-dashed border-slate-200 rounded-2xl text-center space-y-2 text-slate-400 bg-slate-50/50">
                    <Scan className="w-8 h-8 mx-auto text-slate-300" />
                    <p className="text-xs font-bold uppercase tracking-wider">No Scanned Profile</p>
                    <p className="text-[11px] leading-relaxed max-w-xs mx-auto text-slate-400">
                      Scan an employee QR code or select one from the quick touch card board to open the checkout flow
                    </p>
                  </div>
                )}

                {/* FEEDBACK STATUS BANNER */}
                {feedback.status !== 'IDLE' && (
                  <div className={`p-4 rounded-xl flex items-start gap-3 border text-left text-xs ${
                    feedback.status === 'SUCCESS' 
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-900' 
                      : 'bg-red-50 border-red-200 text-red-900 animate-pulse'
                  }`}>
                    {feedback.status === 'SUCCESS' ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                    ) : (
                      <AlertTriangle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <span className="font-extrabold uppercase block tracking-wider mb-0.5 text-[10px]">
                        {feedback.status === 'SUCCESS' ? 'Transaction Completed' : 'Operation Refused'}
                      </span>
                      <p className="font-semibold">{feedback.msg}</p>
                    </div>
                  </div>
                )}

                {/* WORKING PANE: MODE 1 PRE-ORDER VIEW */}
                {selectedOrderingMode === 'mode1' && scannedEmployee && (
                  <div className="space-y-4 text-left">
                    <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                      <h4 className="text-xs font-extrabold text-slate-500 uppercase font-mono tracking-widest">
                        Online Pre-Orders Available
                      </h4>
                      <span className="text-[10px] font-extrabold text-blue-900 bg-blue-50 px-2 py-0.5 rounded">
                        {employeePreOrders.length} Pending Pre-orders
                      </span>
                    </div>

                    {employeePreOrders.length > 0 ? (
                      <div className="space-y-3">
                        {employeePreOrders.map(order => (
                          <div key={order.orderId} className="border border-slate-200 rounded-2xl p-4 bg-white hover:border-slate-350 shadow-sm flex flex-col justify-between gap-3">
                            <div className="flex justify-between items-start">
                              <div>
                                <span className="text-[10px] font-bold font-mono text-slate-400 uppercase">Order ID: {order.orderId}</span>
                                <div className="text-xs font-extrabold text-slate-800 mt-1">
                                  {order.items.map(i => `${i.name} (x${i.quantity})`).join(', ')}
                                </div>
                                <span className="text-[9px] text-slate-400 font-mono block mt-1">
                                  Ordered: {new Date(order.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • Type: <span className="font-extrabold text-slate-700">{order.mealType}</span>
                                </span>
                              </div>
                              <div className="text-right">
                                <span className="text-xs font-mono font-black text-slate-900 block">{order.total} ETB</span>
                                <span className="inline-block px-1.5 py-0.5 text-[8px] font-bold font-mono uppercase tracking-widest bg-amber-100 text-amber-800 rounded mt-1.5">
                                  {order.status}
                                </span>
                              </div>
                            </div>

                            <button
                              onClick={() => handleClaimPreOrder(order)}
                              className="w-full py-3 bg-[#0F4C81] hover:bg-[#12355B] text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
                            >
                              <ShieldCheck className="w-4 h-4" />
                              Claim & Deduct {order.total} ETB
                            </button>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="py-10 border border-slate-150 bg-slate-50/50 rounded-2xl text-center space-y-2">
                        <p className="text-xs font-bold text-slate-400">No Pending Pre-orders Located</p>
                        <p className="text-[10px] text-slate-400 max-w-xs mx-auto">
                          Choose cashier POS mode to create a custom order on behalf of the employee.
                        </p>
                        <button
                          onClick={() => {
                            // Inject a demo preorder to let them test it!
                            const demoPreOrder: ActiveOrder = {
                              orderId: `ORD-${Math.floor(Math.random() * 900 + 9000).toString()}`,
                              employeeId: scannedEmployee!.id,
                              employeeName: scannedEmployee!.name,
                              department: scannedEmployee!.department,
                              items: [{ name: "Sizzling Beef Tibs (🥩)", quantity: 1, price: 220 }],
                              total: 220,
                              status: "Pending",
                              timestamp: new Date().toISOString(),
                              mealType: "Lunch",
                              mode: "PRE_ORDER"
                            };
                            setActiveOrders(prev => [demoPreOrder, ...prev]);
                            addLog("POS", `Demo pre-order uploaded for ${scannedEmployee!.name}.`, "info");
                          }}
                          className="px-3 py-1.5 mt-2 bg-slate-200 hover:bg-slate-300 rounded-lg text-[10px] text-slate-700 font-extrabold transition cursor-pointer inline-block"
                        >
                          + Create Simulator Pre-Order
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {/* WORKING PANE: MODE 2 POS CUSTOM WORKSPACE */}
                {selectedOrderingMode === 'mode2' && scannedEmployee && (
                  <div className="space-y-4">
                    {/* Meal category mapping and meal type selection for debit policy */}
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 border-b border-slate-100 pb-3 text-left">
                      <div>
                        <span className="text-[9px] font-bold font-mono tracking-widest text-slate-400 block uppercase">
                          2. Food Item Selector - {posCategory}
                        </span>
                        <div className="flex gap-1.5 mt-2 bg-slate-100 p-1 rounded-xl">
                          {(['Breakfast', 'Lunch', 'Dinner', 'Beverage'] as const).map(cat => (
                            <button
                              key={cat}
                              onClick={() => {
                                setPosCategory(cat);
                                if (cat !== 'Beverage') {
                                  setPosMealType(cat);
                                }
                              }}
                              className={`px-3 py-1.5 rounded-lg text-[10px] font-extrabold transition cursor-pointer ${
                                posCategory === cat 
                                  ? 'bg-[#0F4C81] text-white shadow-xs' 
                                  : 'text-slate-600 hover:bg-slate-200'
                              }`}
                            >
                              {cat}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Policy Target Meal type */}
                      <div className="w-full md:w-auto">
                        <label className="text-[9px] font-bold font-mono tracking-widest text-slate-400 uppercase block mb-1">
                          Apply Wallet Category Policy
                        </label>
                        <select
                          value={posMealType}
                          onChange={(e) => setPosMealType(e.target.value as MealType)}
                          className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs text-slate-700 font-bold focus:outline-none"
                        >
                          <option value="Breakfast">Breakfast Allowance Policy</option>
                          <option value="Lunch">Lunch Allowance Policy</option>
                          <option value="Dinner">Dinner Allowance Policy</option>
                        </select>
                      </div>
                    </div>

                    {/* Quick Search inside selected categories */}
                    <div className="relative">
                      <Search className="absolute left-3 top-3.5 w-3.5 h-3.5 text-slate-400" />
                      <input
                        type="text"
                        value={posSearchTerm}
                        onChange={e => setPosSearchTerm(e.target.value)}
                        placeholder="Filter foods..."
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-3 text-xs focus:outline-none focus:border-blue-700 font-semibold"
                      />
                    </div>

                    {/* Multi-grid food picker optimized for touchscreen finger sizing */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-56 overflow-y-auto pr-1 text-left">
                      {posFilteredMenuItems.map(item => (
                        <button
                          key={item.id}
                          onClick={() => addToCart(item)}
                          className="bg-white border hover:border-blue-300 rounded-2xl p-3 flex flex-col justify-between gap-2 shadow-xs group transition cursor-pointer relative h-24"
                        >
                          {/* Inner gradient indicator accent edge */}
                          <div className={`absolute top-0 left-0 bottom-0 w-1.5 bg-gradient-to-b ${item.color} rounded-l-2xl`} />
                          
                          <div className="pl-2 flex justify-between items-start min-w-0">
                            <div className="truncate">
                              <span className="font-extrabold text-xs block text-slate-800 group-hover:text-blue-900 transition-colors truncate">
                                {item.name[language]}
                              </span>
                              <span className="text-[9px] font-mono text-slate-400 block mt-0.5">
                                {item.price} ETB
                              </span>
                            </div>
                            <span className="text-xl leading-none">{item.icon}</span>
                          </div>

                          <div className="pl-2 flex justify-between items-center w-full">
                            <span className="text-[8px] font-mono uppercase bg-slate-50 px-1.5 py-0.5 rounded font-bold text-slate-400">
                              {item.category}
                            </span>
                            <span className="p-1 rounded-lg bg-blue-50 text-blue-700 group-hover:bg-blue-700 group-hover:text-white transition">
                              <Plus className="w-3.5 h-3.5" />
                            </span>
                          </div>
                        </button>
                      ))}
                      {posFilteredMenuItems.length === 0 && (
                        <div className="col-span-3 text-center py-6 text-slate-400 text-xs">
                          No matching active items.
                        </div>
                      )}
                    </div>

                    {/* CART SUMMARY DISPLAY */}
                    {Object.keys(cart).length > 0 && (
                      <div className="mt-4 p-4 border border-blue-100 bg-blue-50/20 rounded-2xl text-left">
                        <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                          <span className="text-[10px] font-bold font-mono text-[#0F4C81] uppercase tracking-wider flex items-center gap-1">
                            <Package className="w-3.5 h-3.5" />
                            3. Draft Shopping Basket Invoice
                          </span>
                          <button 
                            onClick={() => setCart({})}
                            className="text-[9px] font-extrabold font-mono text-red-500 hover:underline hover:cursor-pointer"
                          >
                            Clear Cart
                          </button>
                        </div>

                        <div className="space-y-1.5 max-h-32 overflow-y-auto py-2">
                          {Object.values(cart).map(({ item, quantity }) => (
                            <div key={item.id} className="flex justify-between items-center text-xs">
                              <div className="min-w-0 flex items-center gap-1.5">
                                <span className="text-sm">{item.icon}</span>
                                <span className="font-bold text-slate-800 truncate">{item.name[language]}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <button 
                                  onClick={() => removeFromCart(item.id)}
                                  className="p-1 hover:bg-slate-200 rounded-lg text-slate-500 cursor-pointer"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="font-mono font-bold text-slate-700 text-xs">{quantity}</span>
                                <button 
                                  onClick={() => addToCart(item)}
                                  className="p-1 hover:bg-slate-200 rounded-lg text-slate-500 cursor-pointer"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                                <span className="font-mono font-extrabold text-slate-800 ml-2 w-14 text-right">
                                  {item.price * quantity} ETB
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="border-t border-slate-150 pt-2 flex justify-between items-center text-xs font-mono font-extrabold">
                          <span className="text-slate-500 uppercase">Grand Total to charge:</span>
                          <span className="text-slate-950 text-base font-black">{cartTotal} ETB</span>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* BOTTOM: TOUCHSCREEN ORDER ACTIONS OR RESET */}
              {scannedEmployee ? (
                <div className="pt-4 border-t border-slate-100 mt-6 flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => {
                      setScannedEmployee(null);
                      setCart({});
                      setFeedback({ status: 'IDLE', msg: '' });
                    }}
                    className="flex-1 py-3 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-2xl transition cursor-pointer"
                  >
                    Reset Terminal Scan
                  </button>

                  {selectedOrderingMode === 'mode2' && Object.keys(cart).length > 0 && (
                    <button
                      onClick={handleCompleteCashierOrder}
                      className="flex-grow sm:flex-3 py-3 px-6 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-2xl shadow-sm tracking-wide uppercase transition flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <CheckCircle2 className="w-4.5 h-4.5" />
                      Employee Confirms: Debit {cartTotal} ETB
                    </button>
                  )}
                </div>
              ) : (
                <div className="text-center text-xs font-medium text-slate-400 py-4 font-mono border-t border-slate-100 mt-6">
                  OFFLINE TRANSACTIONS CACHE: WILL BE SAVED LOCALLY
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT: 3. KITCHEN KANBAN ORDER BOARD */}
      {activeTab === 'orders' && (
        <div className="space-y-6 fade-in text-left">
          
          <div className="flex justify-between items-center">
            <div>
              <h3 className="font-extrabold font-display tracking-tight text-slate-900 text-base">
                Kitchen Expediter Kanban Board
              </h3>
              <p className="text-xs text-slate-400">Order management board for cooks and food runners</p>
            </div>
            
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-slate-400">BOARD SPEED:</span>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md">
                HIGH EFFICIENCY / STABLE
              </span>
            </div>
          </div>

          {/* Kanban Board Columns Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-start">
            
            {/* COLUMN 1: Pending (Awaiting confirmation) */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col gap-3 min-h-[450px]">
              <div className="flex justify-between items-center border-b border-slate-200 pb-2">
                <span className="text-xs font-black uppercase text-slate-500 font-mono tracking-wider">
                  ⏱ Pending
                </span>
                <span className="px-2 py-0.5 rounded-full bg-slate-200 text-slate-700 text-[10px] font-bold font-mono">
                  {activeOrders.filter(o => o.status === 'Pending').length}
                </span>
              </div>

              <div className="space-y-2 max-h-[500px] overflow-y-auto">
                {activeOrders.filter(o => o.status === 'Pending').map(order => (
                  <div key={order.orderId} className="bg-white border border-slate-200 rounded-xl p-3.5 shadow-xs flex flex-col justify-between gap-3 text-xs">
                    <div>
                      <div className="flex justify-between text-[10px] font-mono text-slate-400">
                        <span className="font-bold">{order.orderId}</span>
                        <span>{order.mode === 'PRE_ORDER' ? '📱 Pre-order' : '💼 Cashier'}</span>
                      </div>
                      <span className="font-extrabold text-slate-900 block mt-1">{order.employeeName}</span>
                      <span className="text-[10px] text-slate-500 font-medium block mt-0.5">{order.department}</span>
                      
                      <div className="mt-2.5 pt-2 border-t border-slate-100 flex flex-col gap-1 text-slate-700">
                        {order.items.map((i, k) => (
                          <div key={k} className="flex justify-between font-bold">
                            <span>{i.name}</span>
                            <span className="text-slate-400">x{i.quantity}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-1.5 pt-2 border-t border-slate-100">
                      <button
                        onClick={() => handleUpdateOrderStatus(order.orderId, 'Cancelled')}
                        className="p-2 hover:bg-red-50 text-red-600 rounded-lg cursor-pointer"
                        title="Void/Cancel Ticket"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleUpdateOrderStatus(order.orderId, 'Preparing')}
                        className="flex-grow py-1.5 bg-[#0F4C81] hover:bg-[#12355B] text-white rounded-lg text-[10px] font-bold transition flex items-center justify-center gap-1 cursor-pointer"
                      >
                        Start Cook
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}

                {activeOrders.filter(o => o.status === 'Pending').length === 0 && (
                  <div className="text-center py-10 text-slate-400 text-xs font-medium font-mono">
                    No tickets awaiting prep
                  </div>
                )}
              </div>
            </div>

            {/* COLUMN 2: Preparing */}
            <div className="bg-blue-50/20 border border-blue-105 rounded-2xl p-4 flex flex-col gap-3 min-h-[450px]">
              <div className="flex justify-between items-center border-b border-blue-100 pb-2">
                <span className="text-xs font-black uppercase text-blue-800 font-mono tracking-wider">
                  🔥 Preparing
                </span>
                <span className="px-2 py-0.5 rounded-full bg-blue-100 text-[#0F4C81] text-[10px] font-bold font-mono">
                  {activeOrders.filter(o => o.status === 'Preparing').length}
                </span>
              </div>

              <div className="space-y-2 max-h-[500px] overflow-y-auto">
                {activeOrders.filter(o => o.status === 'Preparing').map(order => (
                  <div key={order.orderId} className="bg-white border border-blue-100 rounded-xl p-3.5 shadow-xs flex flex-col justify-between gap-3 text-xs">
                    <div>
                      <div className="flex justify-between text-[10px] font-mono text-slate-400">
                        <span className="font-bold">{order.orderId}</span>
                        <span className="flex items-center gap-0.5 text-blue-600 font-bold">
                          <Clock className="w-2.5 h-2.5 animate-spin" /> Live Cooking
                        </span>
                      </div>
                      <span className="font-extrabold text-slate-900 block mt-1">{order.employeeName}</span>
                      <span className="text-[10px] text-slate-500 font-medium block mt-0.5">{order.department}</span>
                      
                      <div className="mt-2.5 pt-2 border-t border-slate-100 flex flex-col gap-1 text-slate-700">
                        {order.items.map((i, k) => (
                          <div key={k} className="flex justify-between font-bold">
                            <span>{i.name}</span>
                            <span className="text-slate-400 font-mono">x{i.quantity}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-1.5 pt-2 border-t border-slate-100">
                      <button
                        onClick={() => handleUpdateOrderStatus(order.orderId, 'Pending')}
                        className="p-2 hover:bg-slate-150 text-slate-500 rounded-lg cursor-pointer"
                        title="Return back to Pending"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleUpdateOrderStatus(order.orderId, 'Ready')}
                        className="flex-grow py-1.5 bg-amber-500 hover:bg-amber-600 text-slate-950 rounded-lg text-[10px] font-extrabold transition flex items-center justify-center gap-1 cursor-pointer"
                      >
                        Mark Ready
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}

                {activeOrders.filter(o => o.status === 'Preparing').length === 0 && (
                  <div className="text-center py-10 text-slate-400 text-xs font-medium font-mono">
                    No Active Pots cooking
                  </div>
                )}
              </div>
            </div>

            {/* COLUMN 3: Ready for pickup */}
            <div className="bg-emerald-50/20 border border-emerald-100 rounded-2xl p-4 flex flex-col gap-3 min-h-[450px]">
              <div className="flex justify-between items-center border-b border-emerald-100 pb-2">
                <span className="text-xs font-black uppercase text-emerald-800 font-mono tracking-wider">
                  🔔 Ready / Claimable
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold font-mono">
                  {activeOrders.filter(o => o.status === 'Ready').length}
                </span>
              </div>

              <div className="space-y-2 max-h-[500px] overflow-y-auto">
                {activeOrders.filter(o => o.status === 'Ready').map(order => (
                  <div key={order.orderId} className="bg-white border-2 border-emerald-300 rounded-xl p-3.5 shadow-sm flex flex-col justify-between gap-3 text-xs">
                    <div>
                      <div className="flex justify-between text-[10px] font-mono text-slate-400">
                        <span className="font-extrabold text-emerald-800 uppercase tracking-widest bg-emerald-50 px-1.5 py-0.5 rounded">COUNTER #1</span>
                        <span className="font-bold">{order.orderId}</span>
                      </div>
                      <span className="font-black text-slate-950 block mt-2">{order.employeeName}</span>
                      <span className="text-[10px] text-slate-500 font-semibold block mt-0.5">{order.department}</span>
                      
                      <div className="mt-2.5 pt-2 border-t border-slate-100 flex flex-col gap-1 text-slate-700">
                        {order.items.map((i, k) => (
                          <div key={k} className="flex justify-between font-bold">
                            <span>{i.name}</span>
                            <span className="text-slate-400 font-mono">x{i.quantity}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => handleUpdateOrderStatus(order.orderId, 'Completed')}
                      className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-[10px] font-black tracking-wide uppercase transition flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Check className="w-3.5 h-3.5 font-bold" />
                      Handover Complete
                    </button>
                  </div>
                ))}

                {activeOrders.filter(o => o.status === 'Ready').length === 0 && (
                  <div className="text-center py-10 text-slate-400 text-xs font-medium font-mono">
                    No plates ready at counter
                  </div>
                )}
              </div>
            </div>

            {/* COLUMN 4: Completed (Handed over) */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col gap-3 min-h-[450px]">
              <div className="flex justify-between items-center border-b border-slate-200 pb-2">
                <span className="text-xs font-black uppercase text-slate-500 font-mono tracking-wider">
                  ✓ Done Today
                </span>
                <span className="px-2 py-0.5 rounded-full bg-slate-200 text-slate-700 text-[10px] font-bold font-mono">
                  {activeOrders.filter(o => o.status === 'Completed').length}
                </span>
              </div>

              <div className="space-y-2 max-h-[500px] overflow-y-auto">
                {activeOrders.filter(o => o.status === 'Completed').slice(0, 5).map(order => (
                  <div key={order.orderId} className="bg-white/70 border border-slate-150 rounded-xl p-3 shadow-xs text-xs opacity-80">
                    <div className="flex justify-between text-[9px] font-mono text-slate-400">
                      <span>{order.orderId}</span>
                      <span>{order.serviceDurationSec ? `${Math.floor(order.serviceDurationSec / 60)}m ${order.serviceDurationSec % 60}s` : 'Archived'}</span>
                    </div>
                    <span className="font-extrabold text-slate-700 block mt-1">{order.employeeName}</span>
                    
                    <div className="mt-1.5 text-[10px] text-slate-500 font-medium">
                      {order.items.map(i => `${i.name} (x${i.quantity})`).join(', ')}
                    </div>
                    <div className="text-right text-[10px] font-bold text-slate-500 mt-1 border-t border-dashed border-slate-100 pt-1">
                      {order.total} ETB
                    </div>
                  </div>
                ))}

                {activeOrders.filter(o => o.status === 'Completed').length === 0 && (
                  <div className="text-center py-10 text-slate-400 text-xs font-medium font-mono">
                    No handed over plates yet 
                  </div>
                )}

                {activeOrders.filter(o => o.status === 'Completed').length > 5 && (
                  <div className="text-slate-400 text-[9px] text-center font-semibold pt-1">
                    + {activeOrders.filter(o => o.status === 'Completed').length - 5} older completed orders archived
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* TAB CONTENT: 4. MENU MANAGEMENT */}
      {activeTab === 'menu' && (
        <div className="space-y-6 fade-in text-left">
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h3 className="font-extrabold font-display tracking-tight text-slate-900 text-base">
                Cafeteria Food Menu Logistics
              </h3>
              <p className="text-xs text-slate-400">Add, edit, change pricing structures or disable redundant items immediately</p>
            </div>

            <button
              onClick={() => setIsAddingItem(!isAddingItem)}
              className="px-4.5 py-2.5 bg-[#0F4C81] hover:bg-[#12355B] text-white text-xs font-extrabold rounded-xl transition shadow-xs flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              {isAddingItem ? 'Minimize Panel' : 'Inject New Dish'}
            </button>
          </div>

          {/* ADD ITEM DROPDOWN COLLAPSIBLE WORKSPACE */}
          {isAddingItem && (
            <form onSubmit={handleSaveNewItem} className="bg-slate-50 border border-slate-150 p-6 rounded-3xl space-y-4 max-w-2xl fade-in text-xs">
              <h4 className="text-xs font-black uppercase text-[#0F4C81] font-mono tracking-widest flex items-center gap-1.5 mb-2">
                <UtensilsCrossed className="w-4 h-4" /> Add Food to active POS boards
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase font-mono tracking-wide">
                    Dish Name (English)
                  </label>
                  <input
                    type="text"
                    required
                    value={newItemNameEn}
                    onChange={e => setNewItemNameEn(e.target.value)}
                    placeholder="e.g. Sizzling Rib tibs"
                    className="w-full bg-white border border-slate-200 rounded-xl p-3 font-semibold focus:outline-none focus:border-blue-700"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase font-mono tracking-wide">
                    Dish Name (Amharic - አማርኛ)
                  </label>
                  <input
                    type="text"
                    required
                    value={newItemNameAm}
                    onChange={e => setNewItemNameAm(e.target.value)}
                    placeholder="e.g. ስጋ ጥብስ"
                    className="w-full bg-white border border-slate-200 rounded-xl p-3 font-semibold focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase font-mono tracking-wide">
                    Category Type
                  </label>
                  <select
                    value={newItemCategory}
                    onChange={e => setNewItemCategory(e.target.value as any)}
                    className="w-full bg-white border border-slate-200 rounded-xl p-3 font-semibold focus:outline-none"
                  >
                    <option value="Breakfast">Breakfast Allowance Group</option>
                    <option value="Lunch">Lunch Allowance Group</option>
                    <option value="Dinner">Dinner Allowance Group</option>
                    <option value="Beverage">Beverages / Drinks</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase font-mono tracking-wide">
                    Price in ETB
                  </label>
                  <input
                    type="number"
                    min="10"
                    required
                    value={newItemPrice}
                    onChange={e => setNewItemPrice(parseInt(e.target.value) || 150)}
                    className="w-full bg-white border border-slate-200 rounded-xl p-3 font-semibold font-mono focus:outline-none focus:border-blue-700"
                  />
                </div>
              </div>

              {/* Emoji Icon & Gradient Background Selection Picker */}
              <div className="space-y-2">
                <span className="block text-[10px] font-bold text-slate-400 uppercase font-mono tracking-wide">
                  Visual Launch Brand & Emoji (Touch optimized)
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {visualPresets.map((preset, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => {
                        setNewItemIcon(preset.icon);
                        setNewItemGradient(preset.gradient);
                      }}
                      className={`p-3 border rounded-xl font-bold flex items-center gap-2 transition cursor-pointer text-[11px] ${
                        newItemIcon === preset.icon && newItemGradient === preset.gradient
                          ? 'border-[#0F4C81] bg-blue-50 text-blue-900 font-black ring-1'
                          : 'bg-white hover:bg-slate-100 text-slate-650'
                      }`}
                    >
                      <span className="text-lg">{preset.icon}</span>
                      <span className="truncate">{preset.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddingItem(false)}
                  className="px-4 py-2.5 bg-slate-200 hover:bg-slate-350 rounded-xl text-slate-700 font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-extrabold cursor-pointer transition shadow-xs"
                >
                  Confirm & Sync Menu Item
                </button>
              </div>
            </form>
          )}

          {/* DYNAMIC LIST OF DISHES */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {menuItems.map(item => (
              <div 
                key={item.id} 
                className={`bg-white border rounded-3xl p-5 shadow-sm transition relative overflow-hidden flex flex-col justify-between min-h-[170px] ${
                  item.disabled ? 'border-dashed border-slate-200 bg-slate-50/50' : 'border-slate-200 hover:border-slate-350'
                }`}
              >
                {/* Visual Header gradient bar */}
                <div className={`absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r ${item.disabled ? 'from-slate-200 to-slate-300' : item.color}`} />

                <div className="space-y-2 pt-2 text-left">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[9px] font-bold font-mono text-slate-400 block uppercase">
                        {item.id} • {item.category}
                      </span>
                      <h4 className="text-sm font-black text-slate-900 mt-1 flex items-center gap-2">
                        {item.name[language]}
                        {item.disabled && (
                          <span className="px-1.5 py-0.5 rounded bg-slate-200 text-slate-600 text-[8px] font-extrabold uppercase font-mono">
                            Disabled Output
                          </span>
                        )}
                      </h4>
                    </div>
                    <span className="text-2xl leading-none">{item.icon}</span>
                  </div>
                  
                  <p className="text-[10px] text-slate-500 font-medium line-clamp-2 leading-relaxed">
                    {item.description[language]}
                  </p>
                </div>

                {/* Pricing / Enable Adjustment panel */}
                <div className="pt-4 mt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <div>
                    <span className="text-[8px] block font-mono uppercase text-slate-400">POS PRICE UNIT</span>
                    <div className="text-sm font-extrabold font-mono text-slate-950 mt-0.5">
                      {item.price} ETB
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {/* Quick Price Adjust buttons */}
                    <button
                      onClick={() => handleQuickPriceUpdate(item.id, item.price - 10)}
                      className="p-1 px-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-bold font-mono text-[10px]"
                      title="Quick decrease 10 ETB"
                    >
                      -10
                    </button>
                    <button
                      onClick={() => handleQuickPriceUpdate(item.id, item.price + 10)}
                      className="p-1 px-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-bold font-mono text-[10px]"
                      title="Quick increase 10 ETB"
                    >
                      +10
                    </button>

                    {/* Disable Eye toggle button */}
                    <button
                      onClick={() => handleToggleDisableItem(item.id)}
                      className={`p-2 rounded-lg transition-colors cursor-pointer ${
                        item.disabled 
                          ? 'bg-amber-100 text-amber-800 hover:bg-amber-200' 
                          : 'bg-slate-100 text-slate-500 hover:bg-slate-250'
                      }`}
                      title={item.disabled ? 'Enable Food Item' : 'Disable Food Item'}
                    >
                      {item.disabled ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      )}

      {/* TAB CONTENT: 5. REVENUE REPORTS */}
      {activeTab === 'reports' && (
        <div className="space-y-6 fade-in text-left">
          
          <div className="flex justify-between items-center">
            <div>
              <h3 className="font-extrabold font-display tracking-tight text-slate-900 text-base">
                Operational Meal Ledger Ledger
              </h3>
              <p className="text-xs text-slate-400">Institutional transaction audits, peaks, and demand metrics</p>
            </div>
            
            <button
              onClick={() => {
                addLog("SYSTEM", "Triggered hardcoded data export: LEDGER_SHEET.csv created.", "success");
                alert("Successfully compiled statistics into Excel format for Financial controller!");
              }}
              className="px-3.5 py-1.5 border border-slate-200 text-slate-700 rounded-lg text-xs font-bold transition hover:bg-slate-100 flex items-center gap-1 cursor-pointer"
            >
              Export CSV Ledger
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* LEFT BAR CHART METRIC CARD (7 Columns) */}
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h4 className="font-extrabold text-slate-900 text-sm">Aggregated Cashier & Preorder Revenue</h4>
                  <p className="text-[10px] text-slate-400">Past 7 Operational Business Days (ETB)</p>
                </div>
                <div className="flex gap-1 bg-slate-100 p-1 rounded-lg">
                  <span className="px-2 py-1 text-[9px] font-black bg-white rounded-md text-slate-950 uppercase shadow-xs">Daily</span>
                  <span className="px-2 py-1 text-[9px] font-bold text-slate-400 uppercase">Weekly</span>
                  <span className="px-2 py-1 text-[9px] font-bold text-slate-400 uppercase">Monthly</span>
                </div>
              </div>

              {/* STRIKING CUSTOM SVG BAR CHART */}
              <div className="h-64 flex flex-col justify-between pt-2">
                <div className="relative flex-grow flex items-end justify-between px-2">
                  
                  {/* Grid background horizontal dashed lines */}
                  <div className="absolute inset-x-0 top-0 border-t border-dashed border-slate-100 text-[8px] font-mono text-slate-400 flex justify-between pr-2">
                    <span>3,000 ETB</span>
                  </div>
                  <div className="absolute inset-x-0 top-1/3 border-t border-dashed border-slate-100 text-[8px] font-mono text-slate-400 flex justify-between pr-2">
                    <span>2,000 ETB</span>
                  </div>
                  <div className="absolute inset-x-0 top-2/3 border-t border-dashed border-slate-100 text-[8px] font-mono text-slate-400 flex justify-between pr-2">
                    <span>1,000 ETB</span>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 border-b border-slate-250" />

                  {/* Operational Bars */}
                  {[
                    { day: 'Mon', revenue: 1650, height: '55%' },
                    { day: 'Tue', revenue: 2100, height: '70%' },
                    { day: 'Wed', revenue: 1450, height: '48%' },
                    { day: 'Thu', revenue: 2800, height: '93%' },
                    { day: 'Fri', revenue: 2400, height: '80%' },
                    { day: 'Sat', revenue: 950, height: '31%' },
                    { day: 'Sun (Today)', revenue: metrics.todayRevenue, height: '62%' }
                  ].map((barState, index) => (
                    <div key={index} className="flex flex-col items-center group relative w-1/8 z-10 cursor-pointer">
                      
                      {/* Interactive hover tooltip value */}
                      <div className="absolute -top-10 opacity-0 group-hover:opacity-100 bg-slate-900 text-white text-[9px] font-extrabold font-mono rounded px-2 py-1 transition-opacity whitespace-nowrap z-20 shadow">
                        {barState.revenue} ETB
                      </div>

                      {/* Vector Cylinder gradient */}
                      <div 
                        className="w-8 bg-gradient-to-t from-blue-700 to-blue-500 hover:from-blue-600 hover:to-blue-400 rounded-lg transition-all shadow-xs"
                        style={{ height: barState.height }} 
                      />
                      
                      <span className="text-[9px] font-extrabold text-slate-500 mt-2 font-mono">
                        {barState.day}
                      </span>
                    </div>
                  ))}

                </div>
              </div>

              <div className="flex justify-between items-center text-[10px] text-slate-400 font-mono mt-4 pt-4 border-t border-slate-100">
                <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /> Business Period: June 14 - June 20</span>
                <span>Audit Sync: Cryptographically Chained</span>
              </div>
            </div>

            {/* RIGHT STATISTICS DEMAND LIST (5 Columns) */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Peak demand hours indicator */}
              <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm text-left">
                <h4 className="font-extrabold text-slate-900 text-sm mb-4">Hourly Demand Peaks</h4>
                
                <div className="space-y-3 font-mono text-xs">
                  <div className="p-3 bg-red-50/50 border border-red-100 rounded-xl">
                    <div className="flex justify-between font-extrabold text-red-950">
                      <span>🌞 Lunch Counter Surge</span>
                      <span className="bg-red-200 text-red-900 px-1.5 py-0.5 rounded text-[8px] tracking-widest uppercase">Overwhelmed</span>
                    </div>
                    <p className="text-[10px] text-slate-500 font-sans mt-1">12:15 PM - 01:45 PM • Average ticket throughput speed: 18/min</p>
                  </div>

                  <div className="p-3 bg-amber-50/50 border border-amber-100 rounded-xl">
                    <div className="flex justify-between font-extrabold text-amber-950">
                      <span>🍳 Breakfast Coffee rush</span>
                      <span className="bg-amber-100 text-amber-900 px-1.5 py-0.5 rounded text-[8px] tracking-widest uppercase">High Load</span>
                    </div>
                    <p className="text-[10px] text-slate-500 font-sans mt-1">07:45 AM - 09:15 AM • Special Firfir is the #1 item searched.</p>
                  </div>

                  <div className="p-3 bg-slate-50 border border-slate-205 rounded-xl">
                    <div className="flex justify-between font-bold text-slate-850">
                      <span>🌙 Evening Dinners</span>
                      <span className="bg-slate-200 text-slate-700 px-1.5 py-0.5 rounded text-[8px] tracking-widest uppercase font-extrabold font-mono">Moderate</span>
                    </div>
                    <p className="text-[10px] text-slate-500 font-sans mt-1">06:00 PM - 08:20 PM • Pre-oders take care of 75% of operations.</p>
                  </div>
                </div>
              </div>

              {/* Best sellers panel */}
              <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm text-left">
                <h4 className="font-extrabold text-slate-900 text-sm mb-4">Most Ordered Dishes</h4>
                
                <div className="space-y-3.5">
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-slate-800 font-bold">1. Traditional Beyaynet Platter (🥗)</span>
                      <span className="font-mono text-slate-900">46 Purchased (42%)</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-100 rounded">
                      <div className="h-full bg-emerald-500 rounded" style={{ width: '42%' }} />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-slate-800 font-bold">2. Special Beef Firfir (🥘)</span>
                      <span className="font-mono text-slate-900">28 Purchased (25%)</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-100 rounded">
                      <div className="h-full bg-amber-500 rounded" style={{ width: '25%' }} />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-slate-800 font-bold">3. Sizzling Beef Tibs (🥩)</span>
                      <span className="font-mono text-slate-900">20 Purchased (18%)</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-100 rounded">
                      <div className="h-full bg-red-500 rounded" style={{ width: '18%' }} />
                    </div>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* TAB CONTENT: 6. TERMINAL LOGS */}
      {activeTab === 'logs' && (
        <div className="space-y-6 fade-in text-left">
          
          <div className="flex justify-between items-center">
            <div>
              <h3 className="font-extrabold font-display tracking-tight text-slate-900 text-base">
                Audit Trail & POS Syslogs
              </h3>
              <p className="text-xs text-slate-400">Cryptographically signed logs of cafeteria actions</p>
            </div>
            
            <button
              onClick={() => {
                setLogs([]);
                addLog("SYSTEM", "Syslog buffer cleared by operator.", "info");
              }}
              className="text-xs font-semibold text-red-500 hover:text-red-700 underline"
            >
              Clear Buffer Log
            </button>
          </div>

          <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm">
            <div className="space-y-3 max-h-[500px] overflow-y-auto">
              {logs.map(log => (
                <div key={log.id} className="p-3.5 border border-slate-100 rounded-2xl bg-slate-50/50 flex justify-between items-start text-xs font-mono gap-3 leading-normal">
                  <div className="flex gap-2.5 items-start">
                    <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase ${
                      log.category === 'POS' ? 'bg-blue-100 text-blue-700' :
                      log.category === 'KITCHEN' ? 'bg-amber-100 text-amber-700' :
                      log.category === 'MENU' ? 'bg-indigo-150 text-indigo-750' : 'bg-slate-150 text-slate-700'
                    }`}>
                      {log.category}
                    </span>
                    <p className="text-slate-700 font-medium">{log.message}</p>
                  </div>
                  <div className="text-right whitespace-nowrap text-[9px] text-slate-400">
                    {new Date(log.timestamp).toLocaleTimeString()}
                  </div>
                </div>
              ))}

              {logs.length === 0 && (
                <div className="text-center py-10 text-slate-400 text-xs">
                  No active system logs recorded.
                </div>
              )}
            </div>
          </div>

        </div>
      )}

    </div>
  );
};
