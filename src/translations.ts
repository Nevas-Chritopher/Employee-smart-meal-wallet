export type Language = 'en' | 'am' | 'om';

export interface TranslationSet {
  // Navigation & General
  title: string;
  subtitle: string;
  language: string;
  selectLanguage: string;
  switchRole: string;
  roleEmployee: string;
  roleCafeteria: string;
  roleHR: string;
  roleFinance: string;
  roleAdmin: string;
  logout: string;
  activeStatus: string;
  inactiveStatus: string;
  notifications: string;

  // General Actions
  save: string;
  cancel: string;
  submit: string;
  edit: string;
  delete: string;
  search: string;
  filter: string;
  export: string;
  print: string;
  success: string;
  warning: string;
  error: string;
  action: string;
  status: string;
  date: string;
  amount: string;

  // Employee Portal
  empWalletBalance: string;
  empDailyLimit: string;
  empRemainingLimit: string;
  empMealsRedeemed: string;
  empActiveQR: string;
  empQRDesc: string;
  empQRRefresh: string;
  empRequestCoupon: string;
  empCouponReason: string;
  empCouponType: string;
  empCouponReasonPlaceholder: string;
  empHistory: string;
  empHistoryDesc: string;
  empWalletStatus: string;
  empID: string;
  empRequestSuccess: string;
  empWalletFrozen: string;

  // Cafeteria Operations
  cafTerminalTitle: string;
  cafTerminalStatus: string;
  cafScanPlaceholder: string;
  cafQrScannerMock: string;
  cafSelectMealType: string;
  cafMealBreakfast: string;
  cafMealLunch: string;
  cafMealDinner: string;
  cafMealPrice: string;
  cafVerifyCode: string;
  cafVerifySuccess: string;
  cafVerifyFailed: string;
  cafDeducted: string;
  cafDailyServed: string;
  cafRecentClaims: string;
  cafAuthorizedTerminal: string;

  // HR Portal
  hrEmpManagement: string;
  hrAddEmployee: string;
  hrFormName: string;
  hrFormPosition: string;
  hrFormDept: string;
  hrFormAllowance: string;
  hrRosterUpload: string;
  hrBulkUploadDesc: string;
  hrRosterList: string;
  hrCreditWallet: string;
  hrDebitWallet: string;
  hrActionSuccess: string;
  hrSearchEmployeePlaceholder: string;

  // Finance & Audit Portal
  finInstitutionBudget: string;
  finSpentInstitutional: string;
  finFundRemaining: string;
  finAuditLedger: string;
  finAuditLedgerDesc: string;
  finSecurityHash: string;
  finRunAiAudit: string;
  finAiAuditing: string;
  finAiAuditDone: string;
  finAuditReports: string;
  finDownloadReport: string;
  finReconciliation: string;
  finCashOutLogs: string;
  finAnomaliesDetected: string;

  // System Administration Portal
  adminConfigTitle: string;
  adminWalletLimits: string;
  adminLimitPerMeal: string;
  adminDailyMax: string;
  adminTerminalAuth: string;
  adminTerminalName: string;
  adminAuthCode: string;
  adminSystemStatus: string;
  adminHealthCheck: string;
  adminLogs: string;
  adminLogsDesc: string;

  // Shared elements / Badges / ERP
  secLabel: string;
  verifiedLabel: string;
  auditedLabel: string;
  governmentTitle: string;
  currencySymbol: string;

  // EXTRA ADDED FOR ENTERPRISE-GRADE FULL TRANSLATION UNIFICATION
  // Authentication & Login
  authTitle: string;
  authSubtitle: string;
  authIdentLabel: string;
  authPassLabel: string;
  authLoginBtn: string;
  authWarning: string;
  authSystemTitle: string;
  authSystemSub: string;
  authSandboxTitle: string;
  authSandboxDesc: string;
  authErrNoUser: string;
  authErrNoPass: string;
  authErrWrongPass: string;
  authErrInvalid: string;
  authLegalWarning: string;

  // Settings Screen
  settingsBackToDashboard: string;
  settingsUnifiedPrefs: string;
  settingsGovLang: string;
  settingsGovLangDesc: string;
  settingsCommBroadcasts: string;
  settingsCommBroadcastsDesc: string;
  settingsOrderNotifs: string;
  settingsOrderNotifsDesc: string;
  settingsCashlessNotifs: string;
  settingsCashlessNotifsDesc: string;
  settingsMinistrySecurity: string;
  settingsMinistrySecurityDesc: string;
  settingsIdentityPassphrase: string;
  settingsIdentityPassphraseDesc: string;
  settingsBiometricAuth: string;
  settingsBiometricAuthDesc: string;
  settingsTwoFactor: string;
  settingsTwoFactorDesc: string;
  settingsUpdatePassword: string;
  settingsCurrentPassword: string;
  settingsNewPassword: string;
  settingsPasswordFeedbackError: string;
  settingsPasswordFeedbackSuccess: string;
  settingsSubmitPasswordUpdate: string;
  settingsAppPerformance: string;
  settingsAppPerformanceDesc: string;
  settingsOfflineSandbox: string;
  settingsOfflineSandboxDesc: string;
  settingsSyncPolicy: string;
  settingsSyncPolicyDesc: string;
  settingsSyncImmediate: string;
  settingsSyncHourly: string;
  settingsSyncDaily: string;
  settingsLocalCache: string;
  settingsCacheStatus: string;
  settingsClearCache: string;
  settingsClearingCache: string;
  settingsAppearance: string;
  settingsAppearanceDesc: string;
  settingsLightMode: string;
  settingsLightModeDesc: string;
  settingsDarkMode: string;
  settingsDarkModeDesc: string;

  // Profile Screen
  profileTitle: string;
  profileDesc: string;
  profileName: string;
  profileEmail: string;
  profilePosition: string;
  profileDept: string;
  profileAllowance: string;
  profileRemaining: string;
  profileStatus: string;
  profileRole: string;
  profileSaveSuccess: string;
  profileLastActivity: string;
  profileBannerTag: string;
  profileSecureTag: string;
  profileEditBtn: string;
  profileCancelBtn: string;

  // Common UI indicators
  civilServantBadge: string;
  viewProfileArrow: string;
  kitchenVerifActive: string;
  prefLanguage: string;
  walletQuickServices: string;
  orderMeal: string;
  walletQr: string;
}

export const translations: Record<Language, TranslationSet> = {
  en: {
    title: "Smart Meal Wallet System",
    subtitle: "Federal Employee Dining & Subsidy Administration",
    language: "Language",
    selectLanguage: "Select Language",
    switchRole: "Active Portal Control",
    roleEmployee: "Employee Portal",
    roleCafeteria: "Cafeteria Operations",
    roleHR: "HR Management",
    roleFinance: "Finance & Audit",
    roleAdmin: "System Administration",
    logout: "Log Out",
    activeStatus: "ACTIVE",
    inactiveStatus: "INACTIVE",
    notifications: "System Notifications",

    save: "Save Configurations",
    cancel: "Cancel",
    submit: "Submit Request",
    edit: "Modify",
    delete: "Revoke",
    search: "Search Records",
    filter: "Filter by",
    export: "Export Ledger (PDF/CSV)",
    print: "Print Receipt",
    success: "Transaction Successful",
    warning: "Verification Warned",
    error: "Access Denied",
    action: "Operational Action",
    status: "Status",
    date: "Timestamp",
    amount: "Amount",

    empWalletBalance: "Available Balance",
    empDailyLimit: "Daily Allowed Balance",
    empRemainingLimit: "Remaining Allocation Today",
    empMealsRedeemed: "Total Redeemed Meals",
    empActiveQR: "Verified Digital QR Token",
    empQRDesc: "Present this secure QR code at the cafeteria checkout terminal. Refreshes every 60 seconds.",
    empQRRefresh: "Regenerate Token",
    empRequestCoupon: "Request Temporary Meal Coupon",
    empCouponType: "Meal Allocation Type",
    empCouponReason: "Justification for Emergency Ticket",
    empCouponReasonPlaceholder: "State reason (e.g., lost card, system onboarding, remote transfer)...",
    empHistory: "Personal Dining & Transaction History",
    empHistoryDesc: "Real-time records of digital wallet billing and subsidies.",
    empWalletStatus: "Secure Digital Wallet",
    empID: "Federal ID",
    empRequestSuccess: "Meal coupon request registered successfully for approvals.",
    empWalletFrozen: "Wallet frozen under administrative review.",

    cafTerminalTitle: "Point of Sale Terminal Checkout",
    cafTerminalStatus: "Terminal Status",
    cafScanPlaceholder: "Simulate Employee Checkout (Click below or enter QR)",
    cafQrScannerMock: "Camera Decrypt Engine Simulator",
    cafSelectMealType: "Select Standard Dining Category",
    cafMealBreakfast: "Breakfast (ቁርስ)",
    cafMealLunch: "Lunch (ምሳ)",
    cafMealDinner: "Dinner (እራት)",
    cafMealPrice: "Standard Meal Rate",
    cafVerifyCode: "Validate and Debit",
    cafVerifySuccess: "QR Verification Successful. Wallet debited.",
    cafVerifyFailed: "Invalid QR Code or Insufficient Funds.",
    cafDeducted: "Deducted Amount",
    cafDailyServed: "Daily Served Meals Count",
    cafRecentClaims: "Live Cafeteria Checkout Log",
    cafAuthorizedTerminal: "Authorized Terminal ID",

    hrEmpManagement: "Employee Dining Onboarding & Roster",
    hrAddEmployee: "Register Certified Employee Wallet",
    hrFormName: "Full Name (as per ID)",
    hrFormPosition: "Official Position / Grade",
    hrFormDept: "Department / Directorate",
    hrFormAllowance: "Base Monthly Meal Subsidy (ETB)",
    hrRosterUpload: "Upload Official Roster Directory",
    hrBulkUploadDesc: "Process standard government roster sheets (.xlsx/csv) to credit multiple wallets at once.",
    hrRosterList: "Consolidated Federal Wallet List",
    hrCreditWallet: "Perform Administrative Wallet Credit",
    hrDebitWallet: "Impose Wallet Freeze / Deduction",
    hrActionSuccess: "Employee record and digital wallet set up successfully.",
    hrSearchEmployeePlaceholder: "Search by Name, Department, or Wallet ID...",

    finInstitutionBudget: "Annual Meal Subsidy Budget Limit",
    finSpentInstitutional: "Total Subsidies Utilized",
    finFundRemaining: "Remaining Institutional Treasury Funds",
    finAuditLedger: "Immutable Verification Audit Trail",
    finAuditLedgerDesc: "Cryptographically linked state entries protecting against double-couponing and fraud.",
    finSecurityHash: "Block/Ledger Hash",
    finRunAiAudit: "Execute AI Auditing & Anomaly Detection",
    finAiAuditing: "Analyzing transactions with Gemini Deep Intelligence...",
    finAiAuditDone: "Audit Completed. Security insights generated.",
    finAuditReports: "Historical Settlement Ledger Accounts",
    finDownloadReport: "Download Audited Account Book",
    finReconciliation: "Cafeteria Reconciliation & Payouts",
    finCashOutLogs: "Cafeteria Claims & Cash-Out Registers",
    finAnomaliesDetected: "Identified Compliance Anomaly Logs",

    adminConfigTitle: "Global Institution Meal Rules",
    adminWalletLimits: "Configure Allowance Limits & Rules",
    adminLimitPerMeal: "Max Charge Rate Per Dining Instance (ETB)",
    adminDailyMax: "Max Allowable Daily Transactions Count",
    adminTerminalAuth: "Register Remote Terminal Scan Devices",
    adminTerminalName: "Terminal Station Name/Location",
    adminAuthCode: "Terminal Hardware MAC/Auth Key",
    adminSystemStatus: "Institutional Management Health System",
    adminHealthCheck: "Node Server & Reverse Proxy Ingress Status",
    adminLogs: "System Core Console Operations Log",
    adminLogsDesc: "Low-level security operations, logins, rules updates.",

    secLabel: "SECURE END-TO-END",
    verifiedLabel: "VERIFIED SECURE TRANSACTIONS",
    auditedLabel: "GOVERNMENT AUDITED PLATFORM",
    governmentTitle: "MINISTRY OF LABOR & SKILLS",
    currencySymbol: "ETB",

    // EXTRA ADDED FOR ENTERPRISE-GRADE FULL TRANSLATION UNIFICATION
    authTitle: "Civil Servant Authentication",
    authSubtitle: "Authorized Departmental Credentials Required",
    authIdentLabel: "User Identity Prefix / Email / ID",
    authPassLabel: "Security Password",
    authLoginBtn: "Verify Credentials & Access App",
    authWarning: "Security Notice:",
    authSystemTitle: "FDRE Government Portal",
    authSystemSub: "Unified Smart Meal Wallet System",
    authSandboxTitle: "Developer Sandbox Mode & Role Router Directory",
    authSandboxDesc: "Bypass standard federal login by selecting any authorized identity. Test the automatic role-routing structure instantly.",
    authErrNoUser: "Please enter your username or government email.",
    authErrNoPass: "Please enter your account password.",
    authErrWrongPass: "Invalid security credentials. Access denied.",
    authErrInvalid: "No registered civil servant found with this identifier.",
    authLegalWarning: "CRITICAL LEGAL PROTOCOL: Unauthorized entry into this federal meal wallet ledger is strictly prohibited. Activity transactions are cryptographic-chained and audited.",

    settingsBackToDashboard: "Back to Dashboard",
    settingsUnifiedPrefs: "Unified Application Preferences",
    settingsGovLang: "Government Language Settings",
    settingsGovLangDesc: "Configure preferred vernacular dialect to apply across smart service tabs.",
    settingsCommBroadcasts: "Communication & Broadcasts",
    settingsCommBroadcastsDesc: "Select transaction and broadcast items you wish to receive alerts about.",
    settingsOrderNotifs: "Order Preparation Notices",
    settingsOrderNotifsDesc: "Trigger ticker updates immediately when buffet plate is tagged ready.",
    settingsCashlessNotifs: "Cashless Quota Debit Flags",
    settingsCashlessNotifsDesc: "Receive system receipts upon verification and wallet depletion.",
    settingsMinistrySecurity: "Ministry Security Broadcasts",
    settingsMinistrySecurityDesc: "Broadcast notices about ledger compliance upgrades, system downtime and security.",
    settingsIdentityPassphrase: "Identity & Secure Passphrases",
    settingsIdentityPassphraseDesc: "Maintain authorized administrative passwords and secure local key authentication.",
    settingsBiometricAuth: "Biometric Authentication Verification",
    settingsBiometricAuthDesc: "Enables high-speed touch login with local HSM-level confirmation.",
    settingsTwoFactor: "Two-Factor Authenticator Code (2FA)",
    settingsTwoFactorDesc: "Demand temporary SMS/Web TOTP code on login.",
    settingsUpdatePassword: "Update Security Account Password",
    settingsCurrentPassword: "Current Password",
    settingsNewPassword: "New Password",
    settingsPasswordFeedbackError: "Error: Please complete all password fields.",
    settingsPasswordFeedbackSuccess: "Success: Password updated in local federated instance vault.",
    settingsSubmitPasswordUpdate: "Log Password Update",
    settingsAppPerformance: "Local Application Performance",
    settingsAppPerformanceDesc: "Maintain physical and virtual state caching when operating out of cellular network zones.",
    settingsOfflineSandbox: "Offline Offline-First Sandbox Mode",
    settingsOfflineSandboxDesc: "Stores dining barcode and QR offline to avoid internet latency.",
    settingsSyncPolicy: "Deduction Sync Interval Policy",
    settingsSyncPolicyDesc: "Governs database synchronization frequency.",
    settingsSyncImmediate: "Immediate Sync",
    settingsSyncHourly: "Hourly Batch Sync",
    settingsSyncDaily: "Daily Off-Peak Batch Sync",
    settingsLocalCache: "Local Data Index Cache",
    settingsCacheStatus: "Status: ",
    settingsClearCache: "Clear Cached Data",
    settingsClearingCache: "Purging Cache...",
    settingsAppearance: "Client Interface Appearance",
    settingsAppearanceDesc: "Select visual styles suited for low or high ambient illumination levels.",
    settingsLightMode: "Light Mode",
    settingsLightModeDesc: "Activated Default UI theme",
    settingsDarkMode: "Dark Mode",
    settingsDarkModeDesc: "Under Security Audit (Future Release)",

    profileTitle: "Employee Self-Service Profile",
    profileDesc: "Authorized Administrative Civil Servant Registry",
    profileName: "Full Registered Name",
    profileEmail: "Government Email Address",
    profilePosition: "Authorized Grade Position",
    profileDept: "Assigned Ministerial Directorate",
    profileAllowance: "Total Allocated Meal Allowance Pool",
    profileRemaining: "Current Remainder Wallet Quota",
    profileStatus: "Federal Ledgers Status",
    profileRole: "Assigned Security Role Boundary",
    profileSaveSuccess: "Profile updated successfully in current local secure sandbox instance cache.",
    profileLastActivity: "Latest Activity Logs",
    profileBannerTag: "FDRE Ministry Hub • Civil Servant Ledger",
    profileSecureTag: "SECURE PROFILE ACCESS",
    profileEditBtn: "Modify Profile Data",
    profileCancelBtn: "Cancel and Revert Changes",

    civilServantBadge: "CIVIL SERVANT",
    viewProfileArrow: "View Profile →",
    kitchenVerifActive: "KITCHEN VERIFICATION ACTIVE",
    prefLanguage: "Pref Language",
    walletQuickServices: "WALLET QUICK SERVICES",
    orderMeal: "Order Meal",
    walletQr: "Wallet QR"
  },
  am: {
    title: "ዘመናዊ የምግብ ኮፖን የኪስ ቦርሳ",
    subtitle: "የፌዴራል ሰራተኞች የምግብ አቅርቦትና ድጎማ አስተዳደር",
    language: "ቋንቋ",
    selectLanguage: "ቋንቋ ይምረጡ",
    switchRole: "የስራ ክፍል መቆጣጠሪያ",
    roleEmployee: "የሰራተኛው ፖርታል",
    roleCafeteria: "የካፌቴሪያ ኦፕሬሽን",
    roleHR: "የሰራተኞች አስተዳደር (HR)",
    roleFinance: "ፋይናንስ እና ኦዲት",
    roleAdmin: "የስርዓቱ የበላይ አስተዳዳሪ",
    logout: "ውጣ",
    activeStatus: "ንቁ",
    inactiveStatus: "የማይንቀሳቀስ",
    notifications: "የስርዓት ማሳወቂያዎች",

    save: "ቅንብሮችን አስቀምጥ",
    cancel: "ሰርዝ",
    submit: "ጥያቄውን አቅርብ",
    edit: "አድስ",
    delete: "አግድ",
    search: "መዝገቦችን ፈልግ",
    filter: "በዚህ አጣራ",
    export: "መረጃዎችን ላክ (PDF/CSV)",
    print: "ደረሰኝ አትም",
    success: "ግብይቱ ተሳክቷል",
    warning: "ከተፈቀደው በላይ ማስጠንቀቂያ",
    error: "ፈቃድ የለዎትም",
    action: "የተከናወነ ተግባር",
    status: "ሁኔታ",
    date: "ቀንና ሰዓት",
    amount: "የገንዘብ መጠን",

    empWalletBalance: "ያሉዎት ቀሪ ሂሳብ",
    empDailyLimit: "የቀን የተፈቀደ ገደብ",
    empRemainingLimit: "ለዛሬ የቀረዎት ገደብ",
    empMealsRedeemed: "በአጠቃላይ የተጠቀሙት ምግብ",
    empActiveQR: "የተረጋገጠ ዲጂታል QR ኮድ",
    empQRDesc: "ይህን የQR ኮድ በካፊቴሪያው መክፈያ ማሽን ላይ ያሳዩ። ኮዱ በየ 60 ሰከንድ ይታደሳል።",
    empQRRefresh: "አዲስ ኮድ ፍጠር",
    empRequestCoupon: "የድንገተኛ ጊዜ የምግብ ቲኬት ጠይቅ",
    empCouponType: "የምግብ ዓይነት",
    empCouponReason: "ለድንገተኛ ጊዜ ቲኬት መጠየቂያ ምክንያት",
    empCouponReasonPlaceholder: "...ምክንያትዎን እዚህ ይጻፉ (ለምሳሌ፦ ካርድ መጥፋት፣ አዲስ ሰራተኛ መሆን)...",
    empHistory: "ክፍያዎችን እና የምግብ መዝገብ",
    empHistoryDesc: "የዲጂታል ሂሳብዎ የቅጽበት መግለጫ መዝገብ።",
    empWalletStatus: "ዲጂታል የኪስ ቦርሳ",
    empID: "የመንግስት ሰራተኛ መታወቂያ",
    empRequestSuccess: "የምግብ ኮፖን ጥያቄዎ በተሳካ ሁኔታ ተመዝግቧል።",
    empWalletFrozen: "የኪስ ቦርሳዎ በጊዜያዊነት ታግዷል።",

    cafTerminalTitle: "የካፌቴሪያ መክፈያ ማሽን",
    cafTerminalStatus: "የማሽኑ ሁኔታ",
    cafScanPlaceholder: "የሰራተኛ ክፍያ ለማስመሰል (እዚህ ጠቅ ያድርጉ ወይም QR ይጻፉ)",
    cafQrScannerMock: "ካሜራ እና የባርኮድ ኢንጂን አምሳያ",
    cafSelectMealType: "የምግብ ምድብ ይምረጡ",
    cafMealBreakfast: "ቁርስ",
    cafMealLunch: "ምሳ",
    cafMealDinner: "እራት",
    cafMealPrice: "መደበኛ የምግብ ዋጋ",
    cafVerifyCode: "አረጋግጥና አስከፍል",
    cafVerifySuccess: "የQR ማረጋገጫ ተሳክቷል። ሂሳቡ ተቀንሷል።",
    cafVerifyFailed: "የማይሰራ ኮድ ወይም በቂ ሂሳብ የለም።",
    cafDeducted: "የተቀነሰው ገንዘብ",
    cafDailyServed: "ዛሬ የተስተናገዱ ሰራተኞች",
    cafRecentClaims: "Live የካፌቴሪያ ክፍያ መዝገብ",
    cafAuthorizedTerminal: "የተፈቀደለት የማሽን መለያ",

    hrEmpManagement: "አዲስ ሰራተኛ መመዝገቢያ",
    hrAddEmployee: "የሰራተኛ የምግብ ሂሳብ ጀምር",
    hrFormName: "ሙሉ ስም (በመታወቂያው መሠረት)",
    hrFormPosition: "የስራ መደብ / ደረጃ",
    hrFormDept: "የስራ ክፍል / ዳይሬክቶሬት",
    hrFormAllowance: "የወር የምግብ ድጎማ (ETB)",
    hrRosterUpload: "የሰራተኞችን ዝርዝር በጅምላ ጫን",
    hrBulkUploadDesc: "የሰራተኞችን መመዝገቢያ ፋይል (.xlsx/csv) በአንድ ጊዜ በመስቀል ሁሉንም ቦርሳዎች ይሙሉ ።",
    hrRosterList: "የሰራተኞች የምግብ ሂሳብ ዝርዝር",
    hrCreditWallet: "ሂሳብ ጨምር (Credit)",
    hrDebitWallet: "ሂሳብ ቀንሥ / ቦርሳ ዕገድ",
    hrActionSuccess: "የሰራተኛው የተጠቃሚ መለያ በተሳካ ሁኔታ ተፈጥሯል።",
    hrSearchEmployeePlaceholder: "በስም ၊ በስራ ክፍል ወይም በበጀት መለያ ፈልግ...",

    finInstitutionBudget: "ለድጎማ የተመደበ ዓመታዊ በጀት",
    finSpentInstitutional: "በስራ ላይ የዋለ አጠቃላይ ድጎማ",
    finFundRemaining: "ቀሪ የመንግስት በጀት",
    finAuditLedger: "የማይታለፍ ዲጂታል የምግብ መዝገብ (Blockchain-grade Audit)",
    finAuditLedgerDesc: "የኮፖን ማጭበርበርን ለመከላከል በምስጢር የተያያዘ የሒሳብ መዝገብ።",
    finSecurityHash: "የመዝገብ መለያ ሃሽ (Security Hash)",
    finRunAiAudit: "የላቀ የ AI ኦዲት ሪፖርት አውጣ",
    finAiAuditing: "በጀሚኒ የላቀ አርቴፊሻል ኢንተለጀንስ ግብይቶች እየተተነተኑ ነው...",
    finAiAuditDone: "የ AI ኦዲት ተጠናቋል። የደህንነት ትንታኔዎች ተፈጥረዋል።",
    finAuditReports: "ታሪካዊ የሒሳብ ማስታረቂያ መግለጫዎች",
    finDownloadReport: "የተረጋገጠውን መዝገብ አውርድ",
    finReconciliation: "የካፌቴሪያ ሂሳብ ማስታረቂያ",
    finCashOutLogs: "የካፌቴሪያ ክፍያ መጠየቂያ ታሪክ",
    finAnomaliesDetected: "የታዩ ያልተለመዱ ግብይቶች መዝገብ",

    adminConfigTitle: "አጠቃላይ የምግብ ደንቦች አስተዳደር",
    adminWalletLimits: "የምግብ ድጎማ ገደቦችን አስተካክል",
    adminLimitPerMeal: "ለአንድ ምግብ የሚከፈል ከፍተኛው መጠን (ETB)",
    adminDailyMax: "በቀን መመገብ የሚቻለው ከፍተኛው ብዛት",
    adminTerminalAuth: "የካፌቴሪያ መክፈያ መሳሪያዎችን ፍቀድ (Register Devices)",
    adminTerminalName: "የመክፈያ ጣቢያው ስም/ቦታ",
    adminAuthCode: "የመሳሪያው መለያ ቁጥር (MAC/ID)",
    adminSystemStatus: "የስርዓቱ ጠቅላላ ጤና እና ሰርቨር",
    adminHealthCheck: "የሰርቨር ኖድ እና ድንበር መቆጣጠሪያ ሁኔታ",
    adminLogs: "የስርዓቱ ዋና የኦፕሬሽን ፋይሎች መዝገብ",
    adminLogsDesc: "ስርዓቱ ላይ የተደረጉ ለውጦች እና የደህንነት እንቅስቃሴዎች ማሳወቂያ።",

    secLabel: "ዲጂታል ዋስትና ያለው",
    verifiedLabel: "የተረጋገጠ ደህንነቱ የተጠበቀ ግብይት",
    auditedLabel: "በመንግስት ኦዲት የተደረገበት ፕላትፎርም",
    governmentTitle: "የስራ እና ክህሎት ሚኒስቴር",
    currencySymbol: "ብር",

    // EXTRA ADDED FOR ENTERPRISE-GRADE FULL TRANSLATION UNIFICATION
    authTitle: "የመንግስት ሰራተኛ መለያ ማረጋገጫ",
    authSubtitle: "የተፈቀደላቸው ሰራተኞች ብቻ እንዲገቡ ይፈቀዳል",
    authIdentLabel: "የተጠቃሚ መለያ ስም (ኢሜል ወይም መለያ ቁጥር)",
    authPassLabel: "የይለፍ ቃል",
    authLoginBtn: "ማንነት አረጋግጥና መተግበሪያውን ክፈት",
    authWarning: "የደህንነት ማረጋገጫ፡",
    authSystemTitle: "የኢትዮጵያ መንግስት ፖርታል",
    authSystemSub: "የተዋሃደ የምግብ የኪስ ቦርሳ አስተዳደር",
    authSandboxTitle: "የአረጋጋጮች እና የኢንጂነሮች መቆጣጠሪያ ፓነል",
    authSandboxDesc: "የስርዓቱን የተለያዩ ክፍሎች ለመፈተሽ ማንኛውንም የሰራተኛ አካውንት በመምረጥ ያለይለፍ ቃል መግባት ይችላሉ።",
    authErrNoUser: "እባክዎ የተጠቃሚ ስም ወይም የኢሜል አድራሻ ያስገቡ።",
    authErrNoPass: "እባክዎ የይለፍ ቃል ያስገቡ።",
    authErrWrongPass: "ትክክለኛ ያልሆነ የይለፍ ቃል ያስገቡ። መግቢያ ተከልክሏል።",
    authErrInvalid: "በዚህ ስም የተመዘገበ የመንግስት ሰራተኛ አልተገኘም።",
    authLegalWarning: "ወሳኝ ህጋዊ ማስጠንቀቂያ፡ ያለበቂ ፈቃድ በዚህ መዝገብ ላይ ለመግባት መሞከር በህግ የተከለከለ ነው። ሁሉም ግብይቶች ክሪፕቶግራፊ እና ኦዲት ይደረጋሉ።",

    settingsBackToDashboard: "ወደ ዳሽቦርድ ይመለሱ",
    settingsUnifiedPrefs: "የተዋሃደ የመተግበሪያ ምርጫዎች",
    settingsGovLang: "የመንግስት ቋንቋ ቅንብሮች",
    settingsGovLangDesc: "በዘመናዊ የአገልግሎት ታቦች ላይ ተፈጻሚ የሚሆን ተመራጭ ቋንቋ እዚህ ያስተካክሉ።",
    settingsCommBroadcasts: "ግንኙነት እና ስርጭቶች",
    settingsCommBroadcastsDesc: "የግብይት እና የስርጭት ማሳወቂያዎችን እዚህ መርጠው ያግብሩ።",
    settingsOrderNotifs: "የምግብ ዝግጅት ማሳወቂያዎች",
    settingsOrderNotifsDesc: "ምግብዎ ተዘጋጅቶ ሲያልቅ ወዲያውኑ ማሳወቂያ ይደርስዎታል።",
    settingsCashlessNotifs: "የኪስ ቀሪ ሂሳብ ቅነሳ ደረሰኞች",
    settingsCashlessNotifsDesc: "ክፍያ ሲፈጽሙ ፈጣን ዲጂታል ደረሰኞች ይላካሉ።",
    settingsMinistrySecurity: "የሚኒስቴር መስሪያ ቤት የደህንነት ማሳወቂያዎች",
    settingsMinistrySecurityDesc: "ስለ ደህንነት ማሻሻያዎች እና የስርዓት ዝመናዎች የሚላኩ መግለጫዎች።",
    settingsIdentityPassphrase: "የማንነት እና የይለፍ ቃላት አስተዳደር",
    settingsIdentityPassphraseDesc: "የመለያ ይለፍ ቃላትን እና የስርዓት ደህንነት ማረጋገጫዎችን ይቀይሩ።",
    settingsBiometricAuth: "ባዮሜትሪክ የንክኪ ደህንነት",
    settingsBiometricAuthDesc: "በጣት አሻራ ፈጣን መግቢያን እና የደህንነት ማረጋገጫን ያነቃል።",
    settingsTwoFactor: "ባለ ሁለት ደረጃ ማረጋገጫ (2FA)",
    settingsTwoFactorDesc: "በሞባይል ወይም በኢሜል የሚላክ ተጨማሪ ምስጢራዊ ማረጋገጫ ኮድ።",
    settingsUpdatePassword: "የደህንነት ይለፍ ቃል ይቀይሩ",
    settingsCurrentPassword: "የአሁኑ የይለፍ ቃል",
    settingsNewPassword: "አዲስ የይለፍ ቃል",
    settingsPasswordFeedbackError: "ስህተት፡ እባክዎ ሁሉንም የይለፍ ቃል መስኮቶች በትክክል ይሙሉ!",
    settingsPasswordFeedbackSuccess: "ስኬት፡ የይለፍ ቃልዎ በፌደራል ምስጢራዊ ማከማቻ ውስጥ ተዘምኗል።",
    settingsSubmitPasswordUpdate: "ይለፍ ቃል አዘምን",
    settingsAppPerformance: "የመተግበሪያ አፈፃፀም እና መሸጎጫ",
    settingsAppPerformanceDesc: "ኢንተርኔት በማይኖርበት ጊዜ መተግበሪያው በትክክል እንዲሰራ መሸጎጫዎችን ያስተካክሉ።",
    settingsOfflineSandbox: "ከመስመር ውጭ ሙሉ ተጠቃሚነት (Offline Mode)",
    settingsOfflineSandboxDesc: "ቀርፋፋ የኢንተርኔት ግንኙነትን ለማስቀረት የQR ቦርሳዎን ከመስመር ውጭ ያስቀምጣል።",
    settingsSyncPolicy: "የመሸጎጫ ማመሳሰያ የጊዜ ደንብ",
    settingsSyncPolicyDesc: "መረጃው ከዋናው ዳታቤዝ ጋር የሚመሳሰልበትን ድግግሞሽ ይወስናል።",
    settingsSyncImmediate: "በቅጽበት አመሳስል (Immediate Sync)",
    settingsSyncHourly: "በየሰዓቱ አመሳስል (Hourly Sync)",
    settingsSyncDaily: "በየቀኑ አመሳስል (Daily Off-Peak Sync)",
    settingsLocalCache: "የአካባቢ መረጃ መሸጎጫ ኢንዴክስ",
    settingsCacheStatus: "ሁኔታ፡ ",
    settingsClearCache: "መሸጎጫ አጽዳ",
    settingsClearingCache: "መሸጎጫ በመደለዝ ላይ...",
    settingsAppearance: "መተግበሪያው የሚታይበት ሁኔታ (Theme)",
    settingsAppearanceDesc: "ለዓይንዎ ምቹ የሆነውን የብርሃን ወይም ጥቁር ገጽታ ይምረጡ።",
    settingsLightMode: "የብርሃን ገጽታ (Light Mode)",
    settingsLightModeDesc: "ነባሪው የሚያበራ ገጽታ ገባሪ ሆኗል",
    settingsDarkMode: "ጥቁር ገጽታ (Dark Mode)",
    settingsDarkModeDesc: "በደህንነት ኦዲት ላይ ያለ (ወደፊት የሚለቀቅ)",

    profileTitle: "የሰራተኛ ግላዊ ማህደር",
    profileDesc: "የተረጋገጠ የመንግስት ሰራተኛ ግላዊ መግለጫ መዝገብ",
    profileName: "ሙሉ ስም",
    profileEmail: "የመንግስት ኢሜል አድራሻ",
    profilePosition: "የስራ መደብ / ደረጃ",
    profileDept: "የተመደቡበት የሚኒስቴር ክፍል",
    profileAllowance: "ጠቅላላ የተፈቀደ የምግብ አበል",
    profileRemaining: "የአሁኑ ቀሪ የምግብ በጀት",
    profileStatus: "የመለያ ሁኔታ",
    profileRole: "የስርዓት ሚና ደንብ",
    profileSaveSuccess: "የሰራተኛው ማህደር በቅንብሮች መሸጎጫ ውስጥ በተሳካ ሁኔታ ተዘምኗል።",
    profileLastActivity: "የመጨረሻ የደህንነት እንቅስቃሴዎች",
    profileBannerTag: "የኢትዮጵያ መንግስት • የሰራተኞች መዝገብ",
    profileSecureTag: "የተረጋገጠ የማህደር ጥበቃ አስተዳደር",
    profileEditBtn: "ማህደሩን አስተካክል",
    profileCancelBtn: "ለውጦችን ሰርዝ",

    civilServantBadge: "የመንግስት ሰራተኛ",
    viewProfileArrow: "ግላዊ ማህደርን እይ →",
    kitchenVerifActive: "የካፌቴሪያ አገልገሎት ንቁ ነው",
    prefLanguage: "ተመራጭ ቋንቋ",
    walletQuickServices: "ፈጣን የኪስ ቦርሳ አገልግሎቶች",
    orderMeal: "ምግብ እዘዝ",
    walletQr: "የኪስ QR ማሳያ"
  },
  om: {
    title: "Inshala Tikita Nyaataa Bilbilaa",
    subtitle: "Bulchiinsa Nyaataa fi Deeggarsa Hojjettoota Federaalaa",
    language: "Afaan",
    selectLanguage: "Afaan filadhu",
    switchRole: "To'annoo Portaalii Hojii",
    roleEmployee: "Portaalii Hojjetaa",
    roleCafeteria: "Hojii Kaafetiriyaa",
    roleHR: "Bulchiinsa Hojjettootaa (HR)",
    roleFinance: "Faayinaansii fi Odiitii",
    roleAdmin: "Bulchiinsa Sirnaa",
    logout: "Ba'i",
    activeStatus: "DHALMAA",
    inactiveStatus: "TSIN-DIKKAA",
    notifications: "Beeksisa Sirnaa",

    save: "Qindaa'ina Olkaayi",
    cancel: "Haqi",
    submit: "Iyyannoo Ergi",
    edit: "Fooyyessi",
    delete: "Haqi / Dhowwi",
    search: "Galmeewwan Barbaadi",
    filter: "Kanaan Calali",
    export: "Gabaasa Ergi (PDF/CSV)",
    print: "Waybila Maxxansi",
    success: "Hojichi Milkaa'eera",
    warning: "Of-eegannoo Qindaa'inaa",
    error: "Akkasii Hin Hayyamamu",
    action: "Gocha Dalagaa",
    status: "Haala",
    date: "Yeroo",
    amount: "Hamma",

    empWalletBalance: "Maallaqa Hafe",
    empDailyLimit: "Daangaa Guyyaa Kan Hayyamame",
    empRemainingLimit: "Daangaa Har'aaf Hafe",
    empMealsRedeemed: "Waliigala Nyaata Fudhatame",
    empActiveQR: "Tiraakii QR Diijitaalaa Mirkanaa'e",
    empQRDesc: "Koodii QR kana kaafetiriyaa kafaltii irratti agarsiisi. Koodichi sekondii 60 hunda duratti haaroma.",
    empQRRefresh: "Koodii Haaromsi",
    empRequestCoupon: "Tikita Nyaata Yaroo Gaafadhu",
    empCouponType: "Gosa Nyaataa",
    empCouponReason: "Sababa Tikitii Nyaataa Maallaqaa",
    empCouponReasonPlaceholder: "Sababa kee barreessi (fkn, kaardiin bade, hojjetaa haaraa ka'uu)...",
    empHistory: "Seenaa Kafaltii fi Nyaataa",
    empHistoryDesc: "Galmee yeroo qabatamaa herrega kee fi deeggarsa diijitaalaa.",
    empWalletStatus: "Saffisa Diijitaalaa Maallaqaa",
    empID: "Eenyummeessa Federaalaa",
    empRequestSuccess: "Iyyannoon koodii nyaata yeroodhaaf milkaa'inaan galmeeffameera.",
    empWalletFrozen: "Kappallaan maallaqa kee dhoorkameera.",

    cafTerminalTitle: "Meeshaa Kafaltii Kaafetiriyaa",
    cafTerminalStatus: "Haala Meeshaa",
    cafScanPlaceholder: "Faayidaa Hojjetaa Agarsiisuuf (As tuqi ykn QR barreessi)",
    cafQrScannerMock: "Meesshaa Simulaatara Kaameraa fi QR",
    cafSelectMealType: "Gosa Nyaataa Filadhu",
    cafMealBreakfast: "Ciree",
    cafMealLunch: "Dihata (Laanchii)",
    cafMealDinner: "Irbaata",
    cafMealPrice: "Gati Nyaata Walta'aa",
    cafVerifyCode: "Mirkaneessi fi Hir'isi",
    cafVerifySuccess: "Mirkaneessi QR milkaa'eera. Maallaqni hir'ifameera.",
    cafVerifyFailed: "Koodiin QR dogoggora ykn maallaqa gahaa hin jiru.",
    cafDeducted: "Maallaqa Hir'ifame",
    cafDailyServed: "Hojjettoota Har'a Tajaajilaman",
    cafRecentClaims: "Live Galmee Kafaltii Kaafetiriyaa",
    cafAuthorizedTerminal: "Mirkaneessa Kaafetiriyaa ID",

    hrEmpManagement: "Galmeessa Hojjettoota Haaraa",
    hrAddEmployee: "Galmee Kappallaa Nyaataa Hojjetaa Uumi",
    hrFormName: "Maqaa Guutuu (Waraqaa Eenyummeessaa Irratti)",
    hrFormPosition: "Gahee Hojii / Sadarkaa",
    hrFormDept: "Kutaa Hojii / Daayirektoreetii",
    hrFormAllowance: "Deeggarsa Nyaata Ji'aa (ETB)",
    hrRosterUpload: "Galmeessa Hojjettootaa Waliin Olkaasi",
    hrBulkUploadDesc: "Faayila hojjettootaa (.xlsx/csv) yeroodhaan baay'inaan olfe'uun herrega hunda guuti.",
    hrRosterList: "Tarree Kappallaa Nyaat Hojjettootaa",
    hrCreditWallet: "Maallaqa Itti Guuti (Credit)",
    hrDebitWallet: "Maallaqa Hir'isi / Dhowwi",
    hrActionSuccess: "Galmee hojjetaa fi kappallaan diijitaalaa milkaa'inaan uumameera.",
    hrSearchEmployeePlaceholder: "Maqaa, kutaa hojii ykn ID kaffaltiin barbaadi...",

    finInstitutionBudget: "Baajata Deeggarsa Nyaataa Waggaa",
    finSpentInstitutional: "Waliigala Deeggarsa Hojii Irra Oole",
    finFundRemaining: "Baajata Mootummaa Kan Hafe",
    finAuditLedger: "Galmee Odiitii Dhugaa Mirkanaa'e (Immutable Ledger)",
    finAuditLedgerDesc: "Hanna nyaataa fi tikita sobaa dhowwuuf galmee herrega cryptographic-ffame.",
    finSecurityHash: "Hash Eegumsa Galmee",
    finRunAiAudit: "Gabaasa Odiitii AI Saffisi",
    finAiAuditing: "Gemini AI fayyadamuun herregni xiinxalamaa jira...",
    finAiAuditDone: "Odiitin AI xumurameera. Yaada eegumsaa uumameera.",
    finAuditReports: "Galmee Walta'aa Seenaa Faayinaansii",
    finDownloadReport: "Galmee Odiitii Mirkanaa'e Buufadhu",
    finReconciliation: "Waalta'iinsaa Kafaltii Kaafetiriyaa",
    finCashOutLogs: "Seenaa Kafaltii Saffisa Kaafetiriyaa",
    finAnomaliesDetected: "Galmee Gochaalee Shakkisoo Shakkamanii",

    adminConfigTitle: "Bulchiinsa Seera Nyaataa Waliigalaa",
    adminWalletLimits: "Daangaa Deeggarsaa Sirreessi",
    adminLimitPerMeal: "Gatii Ol-aanaa Nyaata Tokkoo (ETB)",
    adminDailyMax: "Hamma Nyaata Guyyaatti Hayyamame",
    adminTerminalAuth: "Meeshaalee Kafaltii Kaafetiriyaa Hayyami",
    adminTerminalName: "Maqaa/Iddoo Terminalii Kafaltii",
    adminAuthCode: "Koodii Eenyummeessa Meeshaa (MAC/ID)",
    adminSystemStatus: "Haala Fayyaa Sirnaa Waliigalaa",
    adminHealthCheck: "Node Server fi reverse proxy haala isaa",
    adminLogs: "Galmeewwan Hojii Sirnaa Giddugaleessaa",
    adminLogsDesc: "Seenaa jijjiirama sirnaa fi hojii nageenya sirnaa hunda.",

    secLabel: "KAFALTII AMANAMAA",
    verifiedLabel: "HOJII MIRKANAA'E FI EGGUMSAME",
    auditedLabel: "SIRNA MOOTUMMAADHAAN ODIITI TA'E",
    governmentTitle: "MINISTERUMMAA HOJII FI SAKALAA",
    currencySymbol: "ETB",

    // EXTRA ADDED FOR ENTERPRISE-GRADE FULL TRANSLATION UNIFICATION
    authTitle: "Mirkaneessa Hojjetaa Federala",
    authSubtitle: "Kappallaan nagaa eebba kaffaltii qofa dabalata",
    authIdentLabel: "Eenyummeessa / Imeelii / ID",
    authPassLabel: "Jecha Darbi",
    authLoginBtn: "Kamala Saliifi Seeni",
    authWarning: "Of-eegannoo Nageenyaa:",
    authSystemTitle: "Portaalii Mootummaa FDRE",
    authSystemSub: "Sirna Kappallaa Nyaataa Tokkoomsuu",
    authSandboxTitle: "Meeshaa Sakatta'iinsaa fi Daayirektoorii To'annoo Hojjetaa",
    authSandboxDesc: "Federaala bypass gochuudhaan eenyummeessaa dabalataa fi seensa sirna haala salphaan sakatta'i.",
    authErrNoUser: "Eenyummeessa ykn Imeelii keessan barreessaa.",
    authErrNoPass: "Jecha darbi herrega keessanii barreessaa.",
    authErrWrongPass: "Jechi darbi dogoggora. Seensi dhowwameera.",
    authErrInvalid: "Hojjetaan federala kanaan galmeeffame hin jiru.",
    authLegalWarning: "AKKASII HIN HAYYAMAMU: Seensi dulaa kafaltii nyaataa kanaan dhowwaadha. Gochaaleen hundinuu cryptographic-chained fi odiitii ni ta'u.",

    settingsBackToDashboard: "Gara Daashboordiitti Deebi'i",
    settingsUnifiedPrefs: "Filannoo Sirna Waliigalaa",
    settingsGovLang: "Qindaa'ina Afaanii Mootummaa",
    settingsGovLangDesc: "Gosa afaan kee kan tajaajila adda addaa irratti banamu qindeessi.",
    settingsCommBroadcasts: "Wal-qunnamtii fi Beegsisoota",
    settingsCommBroadcastsDesc: "Kafaltiwwwan fi beegsisoota adda addaa fi dhimma qunnamtii dabalataa filadhu.",
    settingsOrderNotifs: "Hordoffii Bilchina Nyaataa",
    settingsOrderNotifsDesc: "Yeruma nyaanni keessan qophaa'u bilbila keessan irratti beeksisa ergama.",
    settingsCashlessNotifs: "Tikita Kafaltii Bilbilaa",
    settingsCashlessNotifsDesc: "Mirkaneessa kafaltii diijitaalaa yeroma kafaltiin xumuramu siif ergama.",
    settingsMinistrySecurity: "Beegsisoota Eegumsa Mootummaa",
    settingsMinistrySecurityDesc: "Waliigala haala sirnaa fi eegumsa odeeffannoo dabalataa.",
    settingsIdentityPassphrase: "Nageenya fi Jecha Darbi",
    settingsIdentityPassphraseDesc: "Jecha darbi iccitii herrega keessanii qindeessaa.",
    settingsBiometricAuth: "Mirkaneessa Quubsaa (Biometrics)",
    settingsBiometricAuthDesc: "Saffisaan quba keetiin herregatti seenuuf si gargaara.",
    settingsTwoFactor: "Mirkaneessa Sadarkaa Lamaa (2FA)",
    settingsTwoFactorDesc: "Koodii iccitii dabalataa bilbila keessanitti ergamu dabalata.",
    settingsUpdatePassword: "Jecha Darbi Haaromsi",
    settingsCurrentPassword: "Jecha Darbi Durii",
    settingsNewPassword: "Jecha Darbi Haaraa",
    settingsPasswordFeedbackError: "Dogoggora: Iccitii hunda guutuu qabdu!",
    settingsPasswordFeedbackSuccess: "Milkaa'eera: Jechi darbi keessan eegumsa federalaatiin haaromeera.",
    settingsSubmitPasswordUpdate: "Jecha Darbi Haaromsi",
    settingsAppPerformance: "Saffisa fi kuusaa sirnaa (Cache)",
    settingsAppPerformanceDesc: "Yeroo intarneetiin badutti sirni kuusaa odeeffannoo akka hojjettu taasisa.",
    settingsOfflineSandbox: "Hojii Intarneetiin Alaa (Offline Mode)",
    settingsOfflineSandboxDesc: "Saffisa dulaa bilbila keessaniif koodii QR intarneetiin ala kuusa.",
    settingsSyncPolicy: "Iccitii Walitti Dabalinsa Kuusaa",
    settingsSyncPolicyDesc: "Yeroon itti kuusaan giddugaleessa waliin walitti dabalmu murteessa.",
    settingsSyncImmediate: "Dabalinsa Saffisaa (Immediate Sync)",
    settingsSyncHourly: "Dabalinsa Sa'aatii (Hourly Sync)",
    settingsSyncDaily: "Dabalinsa Guyyaa (Daily Sync)",
    settingsLocalCache: "Kuusaa Odeeffannoo Diijitaalaa",
    settingsCacheStatus: "Haala: ",
    settingsClearCache: "Kuusaa Haqadhu",
    settingsClearingCache: "Kuusaa haqaa jira...",
    settingsAppearance: "Bifaa fi Calaqqee Mul'ataa (Theme)",
    settingsAppearanceDesc: "Calaqqee ifaa ykn dukkanaa filadhu.",
    settingsLightMode: "Bifa Ifaa (Light Mode)",
    settingsLightModeDesc: "Bifni default ifaa hojjetaa jira",
    settingsDarkMode: "Bifa Dukkanaa (Dark Mode)",
    settingsDarkModeDesc: "Odiitii eegumsa irra jira (Yeroo dhiyootti)",

    profileTitle: "Eenyummeessa Hojjetaa",
    profileDesc: "Galmee Hojjettoota Federaalaa FDRE Mirkanaa'e",
    profileName: "Maqaa Guutuu",
    profileEmail: "Imeelii Mootummaa",
    profilePosition: "Gahee Hojii / Sadarkaa",
    profileDept: "Kutaa Hojii / Daayirektoreetii",
    profileAllowance: "Waliigala Deeggarsa Nyaataa",
    profileRemaining: "Deeggarsa Kappallaa Hafe",
    profileStatus: "Haala Kappallaa",
    profileRole: "Gahee Eegumsa Sirnaa",
    profileSaveSuccess: "Seenaan hojjetaa kuusaa qindaa'inaa sirnaatti olkaafameera.",
    profileLastActivity: "Gochaalee gooroo dhiyeenyaa",
    profileBannerTag: "FDRE Ministry Hub • Galmee Hojjetaa",
    profileSecureTag: "EEGHUMSA SEENSA KAFFALTII",
    profileEditBtn: "Fooyyessi Galmee",
    profileCancelBtn: "Haqi fi Deebi'i",

    civilServantBadge: "HOJJETAA MOOTUMMAA",
    viewProfileArrow: "Eenyummeessa ILaali →",
    kitchenVerifActive: "KAAFETIRIYAAN BANAMEERA",
    prefLanguage: "Afaan Filatame",
    walletQuickServices: "TAJAAJILA DEEGGARSA SAFFISAA",
    orderMeal: "Nyaata Ergi",
    walletQr: "Koodii QR"
  }
};
