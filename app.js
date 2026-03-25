const STORAGE_KEYS = {
  jobs: "sharqia_jobs_v3",
  applications: "sharqia_apps_v3",
  admins: "sharqia_admins_v3",
  citizens: "sharqia_citizens_v3",
  notifications: "sharqia_notes_v3",
  inquiries: "sharqia_contacts_v3",
  session: "sharqia_session_v3",
  draft: "sharqia_draft_v3",
  siteSettings: "sharqia_site_settings_v3"
};

const ROUTES = new Set(["home", "jobs", "new-opportunities", "closed-jobs", "apply", "status", "contact", "privacy", "admin", "login", "register", "profile", "info", "guide"]);
const STEP_LABELS = [
  "البيانات الشخصية",
  "بيانات التواصل",
  "المؤهل والخبرة",
  "الوظيفة المطلوبة",
  "التجنيد والجاهزية",
  "رفع المستندات",
  "المراجعة والإقرار"
];
const PUBLIC_STATUS_FLOW = [
  "تم الاستلام",
  "قيد المراجعة",
  "تم القبول المبدئي",
  "تم تحديد موعد مقابلة",
  "تم القبول النهائي"
];
const ADMIN_STATUSES = [
  "جديد",
  "تم الاستلام",
  "قيد المراجعة",
  "غير مكتمل",
  "مطابق للشروط",
  "غير مطابق للشروط",
  "مقبول مبدئيًا",
  "مقابلة شخصية",
  "احتياطي",
  "مقبول نهائيًا",
  "مرفوض"
];
const JOB_DEFINITIONS = [
  {
    id: "electricity",
    title: "فني كهرباء",
    icon: "⚡",
    image: "https://images.unsplash.com/photo-1621905251918-48416bd8575a?q=80&w=2069&auto=format&fit=crop",
    summary: "تنفيذ أعمال التركيبات والصيانة الكهربائية ومتابعة التشغيل الآمن داخل بيئة صناعية منظمة.",
    conditions: ["شهادة صناعية مناسبة (كهرباء)", "القدرة على التعامل مع اللوحات والمعدات", "الالتزام بنظام الورديات عند الحاجة"],
    benefits: ["راتب مجزي + بدل انتظام", "تأمين طبي واجتماعي", "توفير وسيلة مواصلات (الزقازيق / القنايات)"],
    capacity: 18,
    status: "مفتوحة",
    isNew: true
  },
  {
    id: "production",
    title: "فني إنتاج",
    icon: "🏭",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop",
    summary: "متابعة خطوط الإنتاج، الانضباط في التشغيل، والتعامل مع تعليمات الجودة السلامة.",
    conditions: ["شهادة صناعية (دبلوم)", "الجاهزية للعمل 8 ساعات", "يفضل خبرة سابقة في المصانع"],
    benefits: ["وجبة غداء يومية", "زيادات سنوية دورية", "بيئة عمل آمنة ومنظمة"],
    capacity: 24,
    status: "مفتوحة",
    isNew: true
  },
  {
    id: "chiller",
    title: "فني شيلر",
    icon: "❄",
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=2070&auto=format&fit=crop",
    summary: "صيانة وتشغيل وحدات التبريد والتكييف المركزي ومتابعة الأعطال الوقائية.",
    conditions: ["خبرة فنية أو دراسة تخصصية", "القدرة على قراءة البيانات الفنية", "يفضل من لديه خبرة صناعية"],
    benefits: ["بدل سهر ومجهود", "تأمين طبي شامل للأسرة", "فرص تدريب وتطوير مستمر"],
    capacity: 8,
    status: "مفتوحة",
    isNew: true
  },
  {
    id: "mechanics",
    title: "فني ميكانيكا",
    icon: "⚙",
    image: "https://images.unsplash.com/photo-1530124560672-999351b3b145?auto=format&fit=crop&w=800&q=80",
    summary: "أعمال الصيانة الميكانيكية الدورية وتشخيص الأعطال والحفاظ على استمرارية التشغيل.",
    conditions: ["شهادة صناعية قسم ميكانيكا", "إجادة استخدام العدد الفنية", "القدرة على العمل داخل المصنع"],
    benefits: ["بدلات انتقال وسكن لغير المقيمين", "حوافز إنتاج شهرية", "تدرج وظيفي واضح"],
    capacity: 14,
    status: "مفتوحة",
    isNew: false
  },
  {
    id: "plumbing",
    title: "فني سباكة",
    icon: "🚰",
    image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=800&q=80",
    summary: "تنفيذ وصيانة شبكات المياه والخدمات الداخلية ومتابعة الإصلاحات الفنية بدقة.",
    conditions: ["معرفة بأساسيات السباكة الصناعية", "الالتزام بإجراءات السلامة", "يفضل من لديه خبرة عملية"],
    benefits: ["تأمين طبي شامل", "توفير كافة مستلزمات السلامة", "مكافآت ربع سنوية"],
    capacity: 10,
    status: "مفتوحة",
    isNew: false
  },
  {
    id: "lathe",
    title: "فني خراطة",
    icon: "🔩",
    image: "https://images.unsplash.com/photo-1542438827-04dc3989c748?auto=format&fit=crop&w=800&q=80",
    summary: "تشغيل ماكينات الخراطة وإنتاج القطع بالمواصفات المطلوبة داخل ورشة صناعية منظمة.",
    conditions: ["تخصص خراطة أو تشغيل معادن", "القدرة على قراءة المقاسات", "الالتزام بالدقة والجودة"],
    benefits: ["بيئة عمل احترافية", "بدل مخاطر وجهد", "فرص تدريب خارجي"],
    capacity: 9,
    status: "مفتوحة",
    isNew: false
  }
];

function getUsers() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEYS.users)) || []; }
  catch { return []; }
}
function saveUsers(users) { localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(users)); }

function getSessionUser() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEYS.userSession)); }
  catch { return null; }
}
function saveUserSession(user) { localStorage.setItem(STORAGE_KEYS.userSession, JSON.stringify(user)); }

const BENEFITS = [
  "رواتب مجزية وحوافز وفقًا لطبيعة العمل",
  "تأمين صحي واجتماعي للملتحقين",
  "مواصلات من وإلى الشركة",
  "نظام عمل ثابت 8 ساعات يوميًا",
  "بيئة عمل منظمة وإشراف إداري واضح",
  "فرص متابعة وتقييم وترقية حسب الأداء"
];
const REQUIREMENTS = [
  "المؤهل المطلوب: شهادة المدارس الصناعية أو ما يعادلها",
  "يفضل من أدى الخدمة العسكرية أو لديه موقف تجنيدي واضح",
  "السن المناسب للعمل والقدرة الصحية على أداء المهام",
  "الالتزام والجدية وحسن السلوك",
  "تقديم بيانات صحيحة ومستندات واضحة عند الطلب"
];
const FAQS = [
  {
    q: "هل يمكن التقديم من الهاتف المحمول؟",
    a: "نعم، المنصة مصممة لتعمل بسهولة كاملة على الهاتف، مع أزرار كبيرة وخطوات قصيرة وواضحة."
  },
  {
    q: "هل يمكن حفظ الطلب واستكماله لاحقًا؟",
    a: "نعم، يتم حفظ الطلب تلقائيًا أثناء الكتابة ويمكنك الرجوع لإكماله لاحقًا من نفس الجهاز."
  },
  {
    q: "ما المستندات الأساسية المطلوبة؟",
    a: "صورة البطاقة وجهين وشهادة المؤهل، مع شهادة الخدمة العسكرية أو الإعفاء إذا كانت متاحة."
  },
  {
    q: "كيف أعرف حالة طلبي؟",
    a: "من خلال صفحة الاستعلام باستخدام رقم الطلب مع رقم الهاتف أو الرقم القومي."
  },
  {
    q: "هل يتم قبول التقديم المكرر؟",
    a: "لا، يتم رفض أي طلب مكرر بنفس الرقم القومي أو نفس الهاتف لنفس الوظيفة حمايةً لعدالة الفرص."
  },
  {
    q: "هل تتوفر وسيلة تواصل للاستفسارات؟",
    a: "نعم، توجد صفحة تواصل داخل المنصة مع نموذج استفسار ورقم واتساب مخصص للدعم."
  }
];
const ROLE_LABELS = {
  manager: "مدير عام",
  reviewer: "موظف مراجعة",
  operator: "موظف إدخال / متابعة",
  interviews: "مشرف مقابلات"
};
const ROLE_PERMISSIONS = {
  manager: ["all"],
  reviewer: ["view", "edit", "status", "note", "print", "export", "details"],
  operator: ["view", "edit", "note", "print", "details"],
  interviews: ["view", "print", "interview", "details"]
};
const REQUIRED_DOCS = {
  nationalIdFront: "صورة بطاقة الرقم القومي - وجه أمامي",
  nationalIdBack: "صورة بطاقة الرقم القومي - وجه خلفي",
  qualificationCertificate: "شهادة المؤهل",
  militaryCertificate: "شهادة الخدمة العسكرية أو الإعفاء",
  cvFile: "السيرة الذاتية",
  experienceCertificates: "شهادات الخبرة",
  personalPhoto: "صورة شخصية"
};

const root = document.getElementById("app");
const toastRoot = document.getElementById("toast-root");
const uiState = {
  route: "home",
  mobileMenu: false,
  inquiryResultNumber: "",
  adminTab: "dashboard",
  selectedApplicationId: "",
  successApplicationNumber: "",
  adminFilters: {
    search: "",
    job: "",
    qualification: "",
    military: "",
    age: "",
    status: "",
    governorate: "",
    from: "",
    to: ""
  }
};

const SUPABASE_URL = "https://ywqxncznwelglltznxpv.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_gxi8RA9KpaPkcQINIeFpHw_-Bx9lKSM";
const supabase = window.supabase ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;

const cachedData = {};

// Mapping storage keys to Supabase tables
const TABLE_MAP = {
  [STORAGE_KEYS.jobs]: "sharqia_jobs",
  [STORAGE_KEYS.applications]: "sharqia_applications",
  [STORAGE_KEYS.admins]: "sharqia_admins",
  [STORAGE_KEYS.citizens]: "sharqia_citizens",
  [STORAGE_KEYS.notifications]: "sharqia_notifications",
  [STORAGE_KEYS.inquiries]: "sharqia_inquiries",
  [STORAGE_KEYS.siteSettings]: "sharqia_site_settings"
};

async function initCentralData() {
  const syncKeys = Object.keys(TABLE_MAP);
  
  for (const key of syncKeys) {
    try {
      // Try Supabase first
      if (supabase) {
        const { data, error } = await supabase.from(TABLE_MAP[key]).select("data").eq("id", key === STORAGE_KEYS.siteSettings ? "current" : "all_data").single();
        if (!error && data) {
          cachedData[key] = data.data;
          localStorage.setItem(key, JSON.stringify(cachedData[key]));
          continue;
        }
      }

      // Fallback to local server API
      const response = await fetch(`/api/data/${key}`);
      if (response.ok) {
        cachedData[key] = await response.json();
        localStorage.setItem(key, JSON.stringify(cachedData[key]));
      }
    } catch (e) {
      console.warn(`Failed to sync ${key}, using local backup.`, e);
      const local = localStorage.getItem(key);
      if (local) cachedData[key] = JSON.parse(local);
    }
  }
}

function readJson(key, fallback) {
  // If we have it in cache, return it
  if (cachedData[key] !== undefined) return cachedData[key];
  
  // Per-device keys or if cache skip (like session/draft)
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (error) {
    return fallback;
  }
}

async function writeJson(key, value) {
  cachedData[key] = value;
  localStorage.setItem(key, JSON.stringify(value));
  
  // Sync with Supabase (Principal Cloud Store)
  if (supabase && TABLE_MAP[key]) {
    try {
      await supabase.from(TABLE_MAP[key]).upsert({ 
        id: key === STORAGE_KEYS.siteSettings ? "current" : "all_data", 
        data: value,
        updated_at: new Date().toISOString()
      });
    } catch (e) {
      console.error(`Supabase sync failed for ${key}`, e);
    }
  }

  // Sync with local server (Secondary/Local Backup)
  const syncKeys = Object.keys(TABLE_MAP);
  if (syncKeys.includes(key)) {
    try {
      await fetch(`/api/data/${key}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(value)
      });
    } catch (e) {
      console.warn(`Local server sync failed for ${key}. This is normal if running in cloud mode.`);
    }
  }
}

function getSession() {
  return readJson(STORAGE_KEYS.session, null);
}

function saveSession(session) {
  writeJson(STORAGE_KEYS.session, session);
}

function initStatsAnimation() {
  const stats = document.querySelectorAll('.stat-number');
  if (!stats.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateValue(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  stats.forEach(s => observer.observe(s));
}

function animateValue(obj) {
  const target = parseInt(obj.dataset.target);
  let start = 0;
  const duration = 2000;
  const startTime = performance.now();
  
  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easeProgress = 1 - Math.pow(1 - progress, 3); // Ease out cubic
    obj.innerText = formatNumber(Math.floor(easeProgress * target));
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

function createDefaultDraft() {
  return {
    currentStep: 0,
    lastSavedAt: "",
    personal: {
      fullName: "",
      nationalId: "",
      birthDate: "",
      age: "",
      gender: "",
      maritalStatus: "",
      governorate: "الشرقية",
      city: "",
      village: "",
      fullAddress: ""
    },
    contact: {
      phone: "",
      whatsapp: "",
      email: "",
      preferredContact: "موبايل"
    },
    education: {
      qualification: "شهادة المدارس الصناعية",
      certificateType: "",
      specialization: "",
      schoolName: "",
      graduationYear: "",
      grade: "",
      hasExperience: "لا",
      yearsOfExperience: "",
      lastWorkplace: "",
      technicalSkills: "",
      industrialExperience: "لا",
      canReadTechnical: "لا",
      canHandleEquipment: "لا"
    },
    preferences: {
      firstJobChoice: "",
      secondJobChoice: "",
      expectedSalary: "",
      canWork8Hours: "نعم",
      canWorkShifts: "لا",
      hasTransportation: "لا",
      canWorkOutsideArea: "نعم"
    },
    readiness: {
      militaryStatus: "لم يحدد",
      availableImmediately: "نعم",
      previousTermination: "لا",
      healthIssues: "لا",
      healthNotes: ""
    },
    documents: {
      nationalIdFront: null,
      nationalIdBack: null,
      qualificationCertificate: null,
      militaryCertificate: null,
      cvFile: null,
      experienceCertificates: null,
      personalPhoto: null
    },
    confirm: {
      truthful: false,
      privacy: false
    }
  };
}

function getDraft() {
  return readJson(STORAGE_KEYS.draft, createDefaultDraft());
}

async function saveDraft(draft) {
  draft.lastSavedAt = new Date().toISOString();
  await writeJson(STORAGE_KEYS.draft, draft);
}

async function clearDraft() {
  await writeJson(STORAGE_KEYS.draft, createDefaultDraft());
}

function getJobs() {
  return readJson(STORAGE_KEYS.jobs, []);
}

async function saveJobs(jobs) {
  await writeJson(STORAGE_KEYS.jobs, jobs);
}

function getApplications() {
  return readJson(STORAGE_KEYS.applications, []);
}

async function saveApplications(applications) {
  await writeJson(STORAGE_KEYS.applications, applications);
}

function getAdmins() {
  return readJson(STORAGE_KEYS.admins, []);
}

async function saveAdmins(admins) {
  await writeJson(STORAGE_KEYS.admins, admins);
}

function getCitizens() {
  return readJson(STORAGE_KEYS.citizens, []);
}

async function saveCitizens(citizens) {
  await writeJson(STORAGE_KEYS.citizens, citizens);
}

function getNotifications() {
  return readJson(STORAGE_KEYS.notifications, []);
}

async function saveNotifications(notifications) {
  await writeJson(STORAGE_KEYS.notifications, notifications);
}

function getUserNotifications(session) {
  const all = getNotifications();
  if (!session) return [];
  // Admins see "admin" target notifications
  if (session.role === "manager" || session.role === "reviewer" || session.role === "operator") {
    return all.filter(n => n.recipientId === "admin");
  }
  // Citizens see notifications targeted to their nationalId
  return all.filter(n => n.recipientId === session.nationalId);
}

async function requestNotificationPermission() {
  if (!("Notification" in window)) return;
  if (Notification.permission === "default") {
    const permission = await Notification.requestPermission();
    if (permission === "granted") {
      showToast("شكراً لتفعيل التنبيهات! ستصلك إشعارات بالجديد.");
    }
  }
}

async function addNotification(title, message, type = "info", recipientId = "admin") {
  const notes = getNotifications();
  notes.unshift({ 
    id: `notif-${Date.now()}`, 
    title, 
    message: message || "", 
    type, 
    recipientId, 
    read: false, 
    createdAt: new Date().toISOString() 
  });
  await saveNotifications(notes);

  // Browser Notification
  if ("Notification" in window && Notification.permission === "granted") {
    const registration = await navigator.serviceWorker.ready;
    registration.showNotification(title, {
      body: message,
      icon: "./icons/icon-192.svg",
      badge: "./icons/icon-192.svg",
      vibrate: [200, 100, 200],
      dir: "rtl",
      lang: "ar",
      data: { url: window.location.href }
    });
  }
}

function logout() {
  saveSession(null);
  showToast("تم تسجيل الخروج بنجاح.");
  setRoute("home");
}

function getInquiries() {
  return readJson(STORAGE_KEYS.inquiries, []);
}

async function saveInquiries(inquiries) {
  await writeJson(STORAGE_KEYS.inquiries, inquiries);
}

function getSession() {
  return readJson(STORAGE_KEYS.session, null);
}

async function saveSession(session) {
  await writeJson(STORAGE_KEYS.session, session);
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatDate(dateValue, options = {}) {
  if (!dateValue) return "غير محدد";
  return new Intl.DateTimeFormat("ar-EG", {
    year: "numeric",
    month: "long",
    day: "numeric",
    ...options
  }).format(new Date(dateValue));
}

function formatDateTime(dateValue) {
  if (!dateValue) return "غير محدد";
  return new Intl.DateTimeFormat("ar-EG", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit"
  }).format(new Date(dateValue));
}

function formatNumber(number) {
  return new Intl.NumberFormat("ar-EG").format(Number(number || 0));
}

function slugStatus(status) {
  return String(status || "").replace(/\s+/g, "-");
}

function showToast(message, type = "success") {
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.textContent = message;
  toastRoot.className = "toast-root";
  toastRoot.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
}

function calculateAge(birthDate) {
  if (!birthDate) return "";
  const today = new Date();
  const birth = new Date(birthDate);
  let age = today.getFullYear() - birth.getFullYear();
  const monthDifference = today.getMonth() - birth.getMonth();
  if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birth.getDate())) {
    age -= 1;
  }
  return age >= 0 ? age : "";
}

function isNationalIdValid(value) {
  return /^\d{14}$/.test(value);
}

function isPhoneValid(value) {
  return /^01[0-25]\d{8}$/.test(value);
}

function can(role, permission) {
  const permissions = ROLE_PERMISSIONS[role] || [];
  return permissions.includes("all") || permissions.includes(permission);
}

function createApplicationNumber(applications) {
  const today = new Date();
  const prefix = `SHR-${today.getFullYear()}${String(today.getMonth() + 1).padStart(2, "0")}${String(today.getDate()).padStart(2, "0")}`;
  const count = applications.filter((item) => item.applicationNumber.startsWith(prefix)).length + 1;
  return `${prefix}-${String(count).padStart(3, "0")}`;
}

function getRequiredDocFieldsForDraft(draftOrApp) {
  const fields = ["nationalIdFront", "nationalIdBack", "qualificationCertificate"];
  const militaryStatus = draftOrApp.readiness?.militaryStatus;
  if (militaryStatus && militaryStatus !== "لم يحدد") {
    fields.push("militaryCertificate");
  }
  return fields;
}

function computeCompletion(source) {
  const checks = [
    source.personal?.fullName,
    source.personal?.nationalId,
    source.personal?.birthDate,
    source.personal?.gender,
    source.personal?.maritalStatus,
    source.personal?.city,
    source.personal?.fullAddress,
    source.contact?.phone,
    source.contact?.whatsapp,
    source.education?.qualification,
    source.education?.certificateType,
    source.education?.specialization,
    source.education?.schoolName,
    source.education?.graduationYear,
    source.preferences?.firstJobChoice,
    source.readiness?.militaryStatus,
    source.readiness?.availableImmediately
  ];
  const requiredDocs = getRequiredDocFieldsForDraft(source);
  requiredDocs.forEach((field) => checks.push(source.documents?.[field]));
  const completed = checks.filter(Boolean).length;
  return Math.round((completed / checks.length) * 100);
}

function matchesSpecialization(jobChoice, specialization) {
  const map = {
    "فني كهرباء": ["كهرباء", "قدرة", "تحكم"],
    "فني إنتاج": ["إنتاج", "تشغيل", "جودة"],
    "فني شيلر": ["تبريد", "تكييف", "شيلر"],
    "فني ميكانيكا": ["ميكانيكا", "صيانة"],
    "فني سباكة": ["سباكة", "شبكات", "مياه"],
    "فني خراطة": ["خراطة", "تشغيل معادن", "ورش"]
  };
  const keywords = map[jobChoice] || [];
  return keywords.some((word) => String(specialization || "").includes(word));
}

function computeMatchingScore(source) {
  let score = 0;
  if (String(source.education?.qualification || "").includes("صنا")) score += 28;
  if (matchesSpecialization(source.preferences?.firstJobChoice, source.education?.specialization)) score += 24;
  if (source.education?.hasExperience === "نعم") score += Math.min(Number(source.education?.yearsOfExperience || 0) * 5, 20);
  if (source.education?.industrialExperience === "نعم") score += 10;
  if (source.education?.canReadTechnical === "نعم") score += 6;
  if (source.education?.canHandleEquipment === "نعم") score += 6;
  if (source.readiness?.militaryStatus === "أدى الخدمة" || source.readiness?.militaryStatus === "معاف") score += 12;
  else if (source.readiness?.militaryStatus === "مؤجل") score += 6;
  if (source.preferences?.canWork8Hours === "نعم") score += 4;
  if (source.preferences?.canWorkShifts === "نعم") score += 4;
  return Math.min(score, 100);
}

function determineBadge(app) {
  if (app.missingDocuments?.length) return "ناقص";
  if (app.currentStatus === "تم الاستلام" || app.currentStatus === "جديد") return "جديد";
  if (app.interview?.date && new Date(app.interview.date).getTime() - Date.now() < 1000 * 60 * 60 * 24 * 3) return "عاجل";
  if ((app.evaluation?.matchingScore || 0) >= 75) return "مرشح";
  if ((app.evaluation?.completion || 0) >= 85) return "مستوفي";
  return "متابعة";
}

function getMissingDocuments(source) {
  const required = getRequiredDocFieldsForDraft(source);
  return required.filter((field) => !source.documents?.[field]);
}

function createHistoryEntry(status, user = "النظام", note = "") {
  return { status, user, note, date: new Date().toISOString() };
}

// Keep the second addNotification for compatibility if needed, but the first one is now async and enhanced.
// Removing the duplicate to avoid confusion.

function refreshJobsAgainstApplications() {
  const applications = getApplications();
  const jobs = getJobs().map((job) => {
    // Merge premium data from JOB_DEFINITIONS to ensure 'wow' visuals (Images/Benefits)
    const coreJob = JOB_DEFINITIONS.find(dj => dj.id === job.id);
    if (coreJob) {
      job.image = coreJob.image;
      job.benefits = coreJob.benefits;
      job.conditions = coreJob.conditions;
    }
    const filledCount = applications.filter(
      (app) =>
        app.preferences?.firstJobChoice === job.title &&
        ["مقبول مبدئيًا", "مقبول نهائيًا", "مقابلة شخصية"].includes(app.currentStatus)
    ).length;
    return {
      ...job,
      filledCount,
      status: filledCount >= Number(job.capacity || 0) ? "ممتلئة" : job.status
    };
  });
  saveJobs(jobs);
  return jobs;
}

function getCurrentRoute() {
  const hash = window.location.hash.replace(/^#/, "") || "home";
  const route = hash.split("?")[0];
  return ROUTES.has(route) ? route : "home";
}

function setRoute(route) {
  window.location.hash = route;
}

function setDraftJobChoice(jobTitle) {
  const draft = getDraft();
  draft.preferences.firstJobChoice = jobTitle;
  saveDraft(draft);
}

function updateDraftField(section, field, value) {
  const draft = getDraft();
  if (!draft[section]) return;
  draft[section][field] = value;
  if (section === "personal" && field === "birthDate") {
    draft.personal.age = calculateAge(value);
  }
  saveDraft(draft);
}

function updateDraftCheckbox(field, value) {
  const draft = getDraft();
  draft.confirm[field] = value;
  saveDraft(draft);
}

function validateStep(stepIndex, draft) {
  const errors = [];
  if (stepIndex === 0) {
    if (!draft.personal.fullName.trim()) errors.push("يرجى إدخال الاسم الرباعي.");
    if (!isNationalIdValid(draft.personal.nationalId)) errors.push("الرقم القومي يجب أن يتكون من 14 رقمًا.");
    if (!draft.personal.birthDate) errors.push("يرجى اختيار تاريخ الميلاد.");
    if (!draft.personal.gender) errors.push("يرجى اختيار النوع.");
    if (!draft.personal.city.trim()) errors.push("يرجى إدخال المركز أو المدينة.");
    if (!draft.personal.fullAddress.trim()) errors.push("يرجى إدخال العنوان بالتفصيل.");
  }
  if (stepIndex === 1) {
    if (!isPhoneValid(draft.contact.phone)) errors.push("رقم الموبايل الأساسي غير صحيح.");
    if (draft.contact.whatsapp && !isPhoneValid(draft.contact.whatsapp)) errors.push("رقم الواتساب غير صحيح.");
  }
  if (stepIndex === 2) {
    if (!draft.education.certificateType) errors.push("يرجى إدخال نوع الشهادة.");
    if (!draft.education.specialization) errors.push("يرجى إدخال التخصص.");
    if (!draft.education.schoolName) errors.push("يرجى إدخال اسم المدرسة أو المعهد.");
    if (!draft.education.graduationYear) errors.push("يرجى إدخال سنة التخرج.");
  }
  if (stepIndex === 3) {
    if (!draft.preferences.firstJobChoice) errors.push("يرجى اختيار الوظيفة المطلوبة.");
    const jobs = getJobs();
    const job = jobs.find((item) => item.title === draft.preferences.firstJobChoice);
    if (job && job.status !== "مفتوحة") errors.push("التقديم على هذه الوظيفة مغلق حاليًا.");
  }
  if (stepIndex === 4) {
    if (!draft.readiness.militaryStatus) errors.push("يرجى تحديد الموقف من التجنيد.");
    if (!draft.readiness.availableImmediately) errors.push("يرجى تحديد الجاهزية للعمل.");
    if (draft.readiness.healthIssues === "نعم" && !draft.readiness.healthNotes.trim()) {
      errors.push("يرجى كتابة تفاصيل الموانع الصحية.");
    }
  }
  if (stepIndex === 5) {
    const required = getRequiredDocFieldsForDraft(draft);
    required.forEach((field) => {
      if (!draft.documents[field]) errors.push(`يرجى رفع ${REQUIRED_DOCS[field]}.`);
    });
  }
  if (stepIndex === 6) {
    if (!draft.confirm.truthful) errors.push("يجب الإقرار بصحة البيانات.");
    if (!draft.confirm.privacy) errors.push("يجب الموافقة على سياسة الخصوصية.");
  }
  return errors;
}

function validateBeforeSubmit(draft) {
  return STEP_LABELS.flatMap((_, index) => validateStep(index, draft));
}

function getPublicStatusText(status) {
  const map = {
    "جديد": "تم الاستلام",
    "مطابق للشروط": "قيد المراجعة",
    "مقبول مبدئيًا": "تم القبول المبدئي",
    "مقابلة شخصية": "تم تحديد موعد مقابلة",
    "مقبول نهائيًا": "تم القبول النهائي",
    "مرفوض": "غير مطابق للشروط",
    "غير مطابق للشروط": "غير مطابق للشروط",
    "غير مكتمل": "مطلوب استكمال بيانات"
  };
  return map[status] || status;
}

async function seedData() {
  if (!getJobs().length) {
    await saveJobs(JOB_DEFINITIONS.map((job) => ({ ...job, filledCount: 0 })));
  }

  if (!getAdmins().length || !getAdmins().find(a => a.username === '01022104948')) {
    const admins = [
      { id: "admin-1", fullName: "مدير النظام محمد الحاوي", username: "01022104948", password: "01065584603", role: "manager", activeStatus: true }
    ];
    await saveAdmins(admins);
  }

  if (!getApplications().length) {
    const now = new Date();
    const sampleApplications = [
      {
        id: "app-1",
        applicationNumber: "SHR-20260325-001",
        createdAt: new Date(now.getTime() - 86400000 * 3).toISOString(),
        personal: { fullName: "أحمد محمد السيد إبراهيم", nationalId: "29801011234567", birthDate: "1998-01-01", age: 28, gender: "ذكر", maritalStatus: "أعزب", governorate: "الشرقية", city: "الزقازيق", village: "حي ثان", fullAddress: "الزقازيق - حي ثان - شارع المدارس" },
        contact: { phone: "01012345678", whatsapp: "01012345678", email: "ahmed@example.com", preferredContact: "واتساب" },
        education: { qualification: "شهادة المدارس الصناعية", certificateType: "دبلوم صنايع", specialization: "كهرباء", schoolName: "مدرسة الزقازيق الصناعية", graduationYear: "2018", grade: "جيد", hasExperience: "نعم", yearsOfExperience: "4", lastWorkplace: "شركة صيانة صناعية", technicalSkills: "لوحات توزيع - صيانة أعطال - استخدام الأفوميتر", industrialExperience: "نعم", canReadTechnical: "نعم", canHandleEquipment: "نعم" },
        preferences: { firstJobChoice: "فني كهرباء", secondJobChoice: "فني إنتاج", expectedSalary: "7000", canWork8Hours: "نعم", canWorkShifts: "نعم", hasTransportation: "نعم", canWorkOutsideArea: "نعم" },
        readiness: { militaryStatus: "أدى الخدمة", availableImmediately: "نعم", previousTermination: "لا", healthIssues: "لا", healthNotes: "" },
        documents: { nationalIdFront: { name: "id-front.jpg", key: "" }, nationalIdBack: { name: "id-back.jpg", key: "" }, qualificationCertificate: { name: "degree.pdf", key: "" }, militaryCertificate: { name: "military.pdf", key: "" }, cvFile: { name: "cv.pdf", key: "" } },
        internalNotes: [{ text: "الملف مكتمل ومناسب للمراجعة الفنية.", user: "مراجعة الطلبات", date: new Date(now.getTime() - 86400000 * 2).toISOString() }],
        rejectionReason: "",
        publicNote: "تم استلام الطلب بنجاح.",
        currentStatus: "قيد المراجعة",
        history: [createHistoryEntry("تم الاستلام"), createHistoryEntry("قيد المراجعة", "مراجعة الطلبات")],
        interview: {},
        missingDocuments: [],
        evaluation: { completion: 100, matchingScore: 95 },
        badge: "مرشح"
      },
      {
        id: "app-2",
        applicationNumber: "SHR-20260325-002",
        createdAt: new Date(now.getTime() - 86400000).toISOString(),
        personal: { fullName: "محمود علي حسن عبد الله", nationalId: "30002151234567", birthDate: "2000-02-15", age: 26, gender: "ذكر", maritalStatus: "أعزب", governorate: "الشرقية", city: "فاقوس", village: "النوافعة", fullAddress: "فاقوس - النوافعة - شارع المركز" },
        contact: { phone: "01123456789", whatsapp: "01123456789", email: "", preferredContact: "موبايل" },
        education: { qualification: "شهادة المدارس الصناعية", certificateType: "دبلوم صنايع", specialization: "إنتاج", schoolName: "مدرسة فاقوس الصناعية", graduationYear: "2019", grade: "", hasExperience: "لا", yearsOfExperience: "", lastWorkplace: "", technicalSkills: "الالتزام بخطوط التشغيل والجودة", industrialExperience: "لا", canReadTechnical: "لا", canHandleEquipment: "نعم" },
        preferences: { firstJobChoice: "فني إنتاج", secondJobChoice: "", expectedSalary: "", canWork8Hours: "نعم", canWorkShifts: "نعم", hasTransportation: "لا", canWorkOutsideArea: "نعم" },
        readiness: { militaryStatus: "مؤجل", availableImmediately: "نعم", previousTermination: "لا", healthIssues: "لا", healthNotes: "" },
        documents: { nationalIdFront: { name: "id-front.jpg", key: "" }, nationalIdBack: { name: "id-back.jpg", key: "" }, qualificationCertificate: null, militaryCertificate: null },
        internalNotes: [{ text: "ينتظر رفع شهادة المؤهل.", user: "متابعة المواطنين", date: new Date(now.getTime() - 3600000).toISOString() }],
        rejectionReason: "",
        publicNote: "يرجى استكمال المستندات الناقصة لمتابعة الطلب.",
        currentStatus: "غير مكتمل",
        history: [createHistoryEntry("تم الاستلام"), createHistoryEntry("غير مكتمل", "متابعة المواطنين", "نقص شهادة المؤهل وشهادة التجنيد")],
        interview: {},
        missingDocuments: ["qualificationCertificate", "militaryCertificate"],
        evaluation: { completion: 76, matchingScore: 51 },
        badge: "ناقص"
      },
      {
        id: "app-3",
        applicationNumber: "SHR-20260325-003",
        createdAt: new Date(now.getTime() - 86400000 * 5).toISOString(),
        personal: { fullName: "محمد السيد عبد المنعم", nationalId: "29607011234567", birthDate: "1996-07-01", age: 29, gender: "ذكر", maritalStatus: "متزوج", governorate: "الشرقية", city: "بلبيس", village: "أنشاص", fullAddress: "بلبيس - أنشاص - شارع السوق" },
        contact: { phone: "01212345678", whatsapp: "01212345678", email: "mohamed@example.com", preferredContact: "واتساب" },
        education: { qualification: "شهادة المدارس الصناعية", certificateType: "دبلوم صنايع", specialization: "ميكانيكا", schoolName: "مدرسة بلبيس الصناعية", graduationYear: "2016", grade: "جيد جدًا", hasExperience: "نعم", yearsOfExperience: "7", lastWorkplace: "مصنع أغذية", technicalSkills: "صيانة ميكانيكية - تبديل قطع غيار - أعمال وقائية", industrialExperience: "نعم", canReadTechnical: "نعم", canHandleEquipment: "نعم" },
        preferences: { firstJobChoice: "فني ميكانيكا", secondJobChoice: "فني خراطة", expectedSalary: "7800", canWork8Hours: "نعم", canWorkShifts: "نعم", hasTransportation: "نعم", canWorkOutsideArea: "نعم" },
        readiness: { militaryStatus: "أدى الخدمة", availableImmediately: "نعم", previousTermination: "لا", healthIssues: "لا", healthNotes: "" },
        documents: { nationalIdFront: { name: "id-front.jpg", key: "" }, nationalIdBack: { name: "id-back.jpg", key: "" }, qualificationCertificate: { name: "degree.pdf", key: "" }, militaryCertificate: { name: "military.pdf", key: "" }, experienceCertificates: { name: "experience.pdf", key: "" } },
        internalNotes: [{ text: "مرشح جيد للمقابلة الفنية.", user: "مدير النظام", date: new Date(now.getTime() - 86400000).toISOString() }],
        rejectionReason: "",
        publicNote: "تم تحديد موعد مقابلة شخصية.",
        currentStatus: "مقابلة شخصية",
        history: [createHistoryEntry("تم الاستلام"), createHistoryEntry("قيد المراجعة", "مراجعة الطلبات"), createHistoryEntry("مقبول مبدئيًا", "مدير النظام"), createHistoryEntry("مقابلة شخصية", "تنسيق المقابلات")],
        interview: { date: new Date(now.getTime() + 86400000 * 2).toISOString(), time: "10:00", location: "مقر التنسيق الإداري - الزقازيق", interviewer: "أ. مصطفى عبد الرازق", notes: "يرجى إحضار أصل المؤهل والبطاقة." },
        missingDocuments: [],
        evaluation: { completion: 100, matchingScore: 98 },
        badge: "عاجل"
      },
      {
        id: "app-4",
        applicationNumber: "SHR-20260325-004",
        createdAt: new Date(now.getTime() - 86400000 * 4).toISOString(),
        personal: { fullName: "سيد عبد الحميد جابر", nationalId: "29911281234567", birthDate: "1999-11-28", age: 26, gender: "ذكر", maritalStatus: "أعزب", governorate: "الشرقية", city: "منيا القمح", village: "سنهوا", fullAddress: "منيا القمح - سنهوا" },
        contact: { phone: "01512345678", whatsapp: "01512345678", email: "", preferredContact: "موبايل" },
        education: { qualification: "شهادة المدارس الصناعية", certificateType: "دبلوم صنايع", specialization: "خراطة", schoolName: "مدرسة منيا القمح الصناعية", graduationYear: "2017", grade: "", hasExperience: "نعم", yearsOfExperience: "3", lastWorkplace: "ورشة تشغيل", technicalSkills: "خراطة - قياسات - تشغيل معادن", industrialExperience: "نعم", canReadTechnical: "نعم", canHandleEquipment: "نعم" },
        preferences: { firstJobChoice: "فني خراطة", secondJobChoice: "", expectedSalary: "6500", canWork8Hours: "نعم", canWorkShifts: "لا", hasTransportation: "نعم", canWorkOutsideArea: "نعم" },
        readiness: { militaryStatus: "معاف", availableImmediately: "نعم", previousTermination: "لا", healthIssues: "لا", healthNotes: "" },
        documents: { nationalIdFront: { name: "id-front.jpg", key: "" }, nationalIdBack: { name: "id-back.jpg", key: "" }, qualificationCertificate: { name: "degree.pdf", key: "" }, militaryCertificate: { name: "military.pdf", key: "" } },
        internalNotes: [{ text: "مطابق للشروط الأساسية.", user: "مراجعة الطلبات", date: new Date(now.getTime() - 7200000).toISOString() }],
        rejectionReason: "",
        publicNote: "تم القبول المبدئي وسيتم التواصل لتحديد الخطوة التالية.",
        currentStatus: "مقبول مبدئيًا",
        history: [createHistoryEntry("تم الاستلام"), createHistoryEntry("مطابق للشروط", "مراجعة الطلبات"), createHistoryEntry("مقبول مبدئيًا", "مدير النظام")],
        interview: {},
        missingDocuments: [],
        evaluation: { completion: 100, matchingScore: 88 },
        badge: "مرشح"
      }
    ];
    await saveApplications(sampleApplications);
  }

  if (!getNotifications().length) {
    await saveNotifications([
      { id: "note-1", title: "طلبات جديدة بانتظار المراجعة", body: "هناك 2 طلب جديد أو غير مكتمل يحتاجان متابعة اليوم.", type: "warning", createdAt: new Date().toISOString(), read: false },
      { id: "note-2", title: "مقابلة قريبة", body: "يوجد مرشح لديه مقابلة خلال 48 ساعة.", type: "info", createdAt: new Date().toISOString(), read: false }
    ]);
  }

  refreshJobsAgainstApplications();
}

const DB_NAME = "SharqiaJobsDocs";
const DB_VERSION = 1;

function openDocsDb() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains("documents")) {
        db.createObjectStore("documents", { keyPath: "key" });
      }
    };
  });
}

async function saveDocumentBlob(key, file) {
  const db = await openDocsDb();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction("documents", "readwrite");
    transaction.objectStore("documents").put({ key, blob: file, name: file.name, type: file.type, size: file.size, updatedAt: new Date().toISOString() });
    transaction.oncomplete = resolve;
    transaction.onerror = () => reject(transaction.error);
  });
}

async function getDocumentBlob(key) {
  const db = await openDocsDb();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction("documents", "readonly");
    const request = transaction.objectStore("documents").get(key);
    request.onsuccess = () => resolve(request.result || null);
    request.onerror = () => reject(request.error);
  });
}

async function deleteDocumentBlob(key) {
  const db = await openDocsDb();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction("documents", "readwrite");
    transaction.objectStore("documents").delete(key);
    transaction.oncomplete = resolve;
    transaction.onerror = () => reject(transaction.error);
  });
}

async function copyDocumentBlob(fromKey, toKey) {
  const result = await getDocumentBlob(fromKey);
  if (!result) return null;
  await saveDocumentBlob(toKey, new File([result.blob], result.name, { type: result.type }));
  return result;
}

async function downloadDocument(key) {
  // Key now contains the relative path (serverPath)
  if (!key) return;
  
  if (key.includes("/") || key.includes("\\")) {
    // If it's a server path, just open it
    window.open(key, "_blank");
  } else {
    // Legacy support for IndexedDB (if any)
    const record = await getDocumentBlob(key);
    if (!record?.blob) {
      showToast("الملف غير متاح أو لا يوجد مسار صحيح.", "warning");
      return;
    }
    const url = URL.createObjectURL(record.blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = record.name || "document";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }
}

async function registerServiceWorker() {
  if ("serviceWorker" in navigator) {
    try {
      await navigator.serviceWorker.register("./sw.js");
    } catch (error) {
      console.warn("Service worker registration failed", error);
    }
  }
}

function buildApplicationFromDraft(draft, applications) {
  const applicationNumber = createApplicationNumber(applications);
  const app = {
    id: `app-${Date.now()}`,
    applicationNumber,
    createdAt: new Date().toISOString(),
    personal: { ...draft.personal, age: Number(draft.personal.age || 0) },
    contact: { ...draft.contact },
    education: { ...draft.education },
    preferences: { ...draft.preferences },
    readiness: { ...draft.readiness },
    documents: {},
    internalNotes: [],
    publicNote: "تم استلام طلبكم بنجاح وسيتم مراجعته من الإدارة المختصة.",
    rejectionReason: "",
    currentStatus: "تم الاستلام",
    history: [createHistoryEntry("تم الاستلام")],
    interview: {},
    missingDocuments: [],
    evaluation: { completion: 0, matchingScore: 0 },
    badge: "جديد"
  };
  app.missingDocuments = getMissingDocuments(app);
  if (app.missingDocuments.length) {
    app.currentStatus = "غير مكتمل";
    app.publicNote = "يرجى استكمال المستندات الناقصة ليتم استكمال مراجعة الطلب.";
    app.history.push(createHistoryEntry("غير مكتمل"));
  }
  app.evaluation.completion = computeCompletion(app);
  app.evaluation.matchingScore = computeMatchingScore(app);
  app.badge = determineBadge(app);
  return app;
}

async function finalizeApplicationDocuments(app, draft) {
  // Files are already uploaded to the server during the draft phase.
  // We just ensure the application's document metadata matches the draft's.
  for (const [field, meta] of Object.entries(draft.documents)) {
    if (meta) {
      app.documents[field] = { ...meta };
    }
  }
}

async function handleDraftFileChange(field, file) {
  if (!file || !supabase) return;
  if (file.size > 10 * 1024 * 1024) {
    showToast("حجم الملف يجب ألا يتجاوز 10 ميجابايت.", "error");
    return;
  }
  const allowed = ["image/jpeg", "image/png", "image/webp", "application/pdf"];
  if (!allowed.includes(file.type)) {
    showToast("صيغة الملف غير مدعومة. الرجاء استخدام PDF أو صورة واضحة.", "error");
    return;
  }

  try {
    showToast("جاري رفع الملف للسحابة...");
    const fileExt = file.name.split('.').pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
    const filePath = `drafts/${fileName}`;
    
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('portal-assets')
      .upload(filePath, file);
    
    if (uploadError) throw uploadError;
    
    const { data: { publicUrl } } = supabase.storage
      .from('portal-assets')
      .getPublicUrl(filePath);
    
    const draft = getDraft();
    draft.documents[field] = { 
      name: file.name, 
      size: file.size, 
      type: file.type, 
      key: publicUrl, 
      serverPath: publicUrl,
      uploadedAt: new Date().toISOString() 
    };
    saveDraft(draft);
    showToast("تم رفع الملف بنجاح.");
  } catch (error) {
    console.error("Upload error:", error);
    showToast(`فشل الرفع للسحابة: ${error.message}`, "error");
  }
}

function renderNavLink(route, label, isCta = false) {
  const active = uiState.route === route ? "active" : "";
  const className = isCta ? "nav-cta" : `nav-link ${active}`;
  return `<a href="#${route}" class="${className}">${label}</a>`;
}

function renderHeader() {
  const session = getSession();
  const notifications = getUserNotifications(session);
  const unreadCount = notifications.filter(n => !n.read).length;
  const navLinks = [
    { id: "home", label: "الرئيسية" },
    { id: "jobs", label: "الوظائف" },
    { id: "status", label: "استعلام الطلب" },
    { id: "contact", label: "تواصل" }
  ];
  return `
    <header class="header">
      <div class="header-inner section-inner">
        <a class="brand" href="#home" aria-label="الصفحة الرئيسية">
          <div class="brand-logo">🦅</div>
          <span class="brand-copy">
            <h1 style="font-size: 1.15rem; line-height: 1.2;">منظومة التوظيف الرقمية (الزقازيق والقنايات)</h1>
            <p style="font-size: 0.85rem; color: var(--gold-600);">دائرة مركز ومدينة الزقازيق والقنايات - برعاية د. محمد الصالحي</p>
          </span>
        </a>
        <button class="nav-toggle" type="button" data-action="toggle-nav" aria-label="فتح القائمة">☰</button>
        <nav class="main-nav ${uiState.mobileMenu ? "open" : ""}">
          ${navLinks.map((link) => `<a href="#${link.id}" class="nav-link ${uiState.route === link.id ? "active" : ""}">${link.label}</a>`).join("")}
          ${session && session.role !== "citizen" ? `<a href="#admin" class="nav-link ${uiState.route === "admin" ? "active" : ""}">لوحة الإدارة</a>` : ""}
          <div class="user-nav">
            ${session ? `
              <div class="notif-bell-wrapper ${unreadCount > 0 ? 'pulse' : ''}" data-action="toggle-notif-view" title="الإشعارات">
                <span class="notif-bell">🔔</span>
                ${unreadCount > 0 ? `<span class="notif-badge">${unreadCount}</span>` : ""}
              </div>
              <a href="#profile" class="nav-cta">ملفي الشخصي</a>
              <button class="logout-btn" data-action="logout" title="تسجيل الخروج">🚪</button>
            ` : `<a href="#login" class="nav-cta">تسجيل الدخول / إنشاء حساب</a>`}
          </div>
        </nav>
      </div>
    </header>
  `;
}


function renderFooter() {
  return `
    <footer class="footer">
      <div class="footer-inner section-inner">
        <div style="flex: 2;">
          <h3>منظومة التوظيف الرقمية (الزقازيق والقنايات)</h3>
          <p>بوابة إلكترونية موحدة مخصصة لخدمة أبناء دائرة مركز وقسم الزقازيق ومدينة القنايات للتقديم على الوظائف المعلنة والرواتب والمزايا المعلنة.</p>
          <p>تحت إشراف ورعاية معالي النائب د. محمد الصالحي - عضو مجلس النواب.</p>
        </div>
        <div style="flex: 1;">
          <h4>مركز الاتصال والخدمة</h4>
          <ul class="footer-links">
            <li>واتساب الاستفسارات: 01022104948</li>
            <li>رقم المتابعة: 01065584603</li>
          </ul>
        </div>
        <div style="flex: 1;">
          <h4>روابط هامة</h4>
          <ul class="footer-links">
            <li><a href="#apply">بدء تقديم طلب</a></li>
            <li><a href="#status">استعلام النتيجة</a></li>
            <li><a href="#privacy">سياسة الخصوصية</a></li>
            <li><a href="#login">دخول النظام</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        جميع الحقوق محفوظة © ${new Date().getFullYear()} — منظومة التوظيف الرقمية (الزقازيق والقنايات)
      </div>
    </footer>
  `;
}

function renderJobCard(job, compact = false) {
  const statusClass = job.status === "مفتوحة" ? "status-open" : "status-closed";
  return `
    <article class="job-card">
      ${job.image ? `<div class="job-image" style="background-image: url('${job.image}')"></div>` : ""}
      <div class="job-header">
        <div class="job-title-wrap">
          <span class="job-icon">${job.icon}</span>
          <div>
            <h3>${escapeHtml(job.title)}</h3>
            <div class="badge-row">
              <span class="badge ${statusClass}">${escapeHtml(job.status)}</span>
              ${job.isNew ? '<span class="badge">فرصة جديدة</span>' : ""}
            </div>
          </div>
        </div>
      </div>
      <div class="job-body">
        <p>${escapeHtml(job.summary)}</p>
        <div class="job-details-grid">
          <div class="job-detail-col">
            <h4>المتطلبات</h4>
            <ul>${job.conditions.slice(0, 3).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
          </div>
          <div class="job-detail-col">
            <h4>المزايا</h4>
            <ul>${(job.benefits || []).slice(0, 3).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
          </div>
        </div>
      </div>
      <div class="meta-row">
        <span class="small-badge">العدد المطلوب: ${formatNumber(job.capacity)}</span>
      </div>
      <div class="button-row">
        <button class="button" type="button" data-action="apply-job" data-job="${escapeHtml(job.title)}" ${job.status !== "مفتوحة" ? "disabled" : ""}>قدّم الآن</button>
      </div>
    </article>
  `;
}


function renderPageHero(title, subtitle, note = "") {
  return `
    <section class="page-hero">
      <div class="page-hero-inner">
        <div class="page-hero-card">
          <span class="eyebrow white-text">منصة إلكترونية عربية متكاملة</span>
          <h2 class="white-text">${escapeHtml(title)}</h2>
          <p class="hero-subtitle white-text">${escapeHtml(subtitle)}</p>
          <div class="support-badge white-text">بدعم ورعاية معالي النائب الدكتور محمد الصالحي – عضو مجلس النواب</div>
        </div>
      </div>
    </section>
  `;
}

function renderHomePage() {
  const s = getSiteSettings();
  const slides = s.slides;
  
  return `
    <main class="app-shell">
      <div class="hero-slider" id="heroSlider">
        <div class="slides-container">
          ${slides.map((slide, index) => `
            <div class="hero-slide-item ${index === 0 ? "active" : ""}" data-slide="${index}">
              <div class="section-inner">
                <div class="hero-slide">
                  <div class="slide-content animate-up">
                    <span class="eyebrow white-text animate-fade">${slide.type === "official" ? "قيادة برلمانية بارزة" : "منظومة إلكترونية عربية متكاملة"}</span>
                    <h2 class="white-text" style="font-size: 2rem; line-height: 1.4;">${escapeHtml(slide.title)}</h2>
                    ${slide.type === "official" ? `<p class="hero-subtitle white-text" style="font-size: 1.1rem; opacity: 0.95;">${escapeHtml(s.patronTitle)}</p>` : ""}
                    <p class="hero-subtitle white-text" style="font-size: 1rem; line-height: 1.9; opacity: 0.88; margin-top: 0.5rem;">${escapeHtml(slide.subtitle)}</p>
                    <div class="hero-actions">
                      ${(slide.links && slide.links.length > 0) ? 
                        slide.links.map((l, i) => `<a class="button ${i === 0 ? "primary-gold" : "secondary-button"}" href="${l.url}" ${l.url.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>${escapeHtml(l.text)}</a>`).join("") :
                        (slide.type === "official" ? `
                          <a class="button primary-gold" href="https://elsalhyoffice.com/" target="_blank" rel="noopener">المكتب السياسي</a>
                          <a class="secondary-button" href="https://dr-elsalhi.com/" target="_blank" rel="noopener">الموقع الرسمي</a>
                        ` : `
                          <a class="button primary-gold" href="#apply">بدء التقديم الآن</a>
                          <a class="secondary-button" href="#status">استعلام النتيجة</a>
                        `)
                      }
                    </div>
                  </div>
                  <div class="slide-image-area animate-right">
                    <img src="${slide.image || "./صورة الدكتور محمد الصالحي عضو مجلس النواب.png"}" alt="${escapeHtml(slide.title)}" />
                  </div>
                </div>
              </div>
            </div>
          `).join("")}
        </div>
        <div class="slider-dots">
          ${slides.map((_, index) => `<button class="slider-dot ${index === 0 ? "active" : ""}" data-slide="${index}" aria-label="السلايد ${index + 1}"></button>`).join("")}
        </div>
      </div>

      ${renderStatsSection()}

      <div class="section-inner quick-access-section">
        <div class="quick-access-grid">
          <div class="quick-card" onclick="location.hash='#jobs'">
            <div class="quick-icon">💼</div>
            <h4>تصفح الوظائف</h4>
            <p>استعرض كافة الفرص المتاحة</p>
          </div>
          <div class="quick-card" onclick="location.hash='#apply'">
            <div class="quick-icon">📝</div>
            <h4>تقديم جديد</h4>
            <p>سجل بياناتك وابدأ رحلتك</p>
          </div>
          <div class="quick-card" onclick="location.hash='#status'">
            <div class="quick-icon">🔍</div>
            <h4>استعلام الطلب</h4>
            <p>تابع حالة طلبك والمواعيد</p>
          </div>
          <div class="quick-card" onclick="location.hash='#info'">
            <div class="quick-icon">📋</div>
            <h4>المميزات والشروط</h4>
            <p>تعرف على المزايا والشروط والأسئلة الشائعة</p>
          </div>
          <div class="quick-card" onclick="location.hash='#contact'">
            <div class="quick-icon">💬</div>
            <h4>الدعم الفني</h4>
            <p>تواصل معنا للاستفسار</p>
          </div>
          <div class="quick-card" onclick="location.hash='#guide'">
            <div class="quick-icon">🎬</div>
            <h4>شرح السيستم</h4>
            <p>تعرف على كيفية استخدام المنصة</p>
          </div>
        </div>
      </div>

      <section class="section about-system">
        <div class="section-inner">
          <div class="about-grid">
            <div class="about-text">
              <span class="eyebrow">رؤية المنظومة الرقمية</span>
              <h2>عن منصة توظيف الزقازيق والقنايات</h2>
              <p>تعد هذه المنصة هي المبادرة الرقمية الأولى من نوعها لتنظيم وتسهيل عملية التقديم على الوظائف الفنية والمهنية لأبناء الدائرة، بهدف تحقيق الشفافية الكاملة وتكافؤ الفرص بين جميع المواطنين.</p>
              <p>تم تصميم النظام ليكون بسيطاً ومتاحاً للجميع، حيث يتيح للمتقدم إنشاء ملف شخصي متكامل ورفع المستندات ومتابعة حالة طلبه لحظة بلحظة دون الحاجة للمتابعة الورقية أو الزيارات المتكررة.</p>
              <div class="feature-pills">
                <span>✓ سرية البيانات</span>
                <span>✓ عدالة الفرز</span>
                <span>✓ إشعارات فورية</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="section how-it-works">
        <div class="section-inner">
          <div class="section-heading centered">
            <h2>كيف يعمل النظام؟</h2>
            <p>أربع خطوات بسيطة تفصلك عن الالتحاق بالوظيفة المناسبة.</p>
          </div>
          <div class="timeline-v2">
            <div class="timeline-step">
              <div class="step-num">01</div>
              <h3>إنشاء الحساب</h3>
              <p>سجل دخولك برقم الهاتف فقط لتبدأ عملية التقديم.</p>
            </div>
            <div class="timeline-step">
              <div class="step-num">02</div>
              <h3>ملء البيانات</h3>
              <p>أدخل بياناتك الشخصية والمهنية وارفع المستندات المطلوبة بوضوح.</p>
            </div>
            <div class="timeline-step">
              <div class="step-num">03</div>
              <h3>المراجعة الإدارية</h3>
              <p>سيقوم فريق مختص بمراجعة طلبك ومطابقته مع الشروط المعلنة.</p>
            </div>
            <div class="timeline-step">
              <div class="step-num">04</div>
              <h3>المقابلة والتعاقد</h3>
              <p>في حال القبول المبدئي، سيصلك موعد المقابلة الشخصية عبر المنصة.</p>
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="section-inner">
          <div class="section-heading">
            <div><h2>التقديم في 3 خطوات</h2><p>تصميم بسيط جدًا ومناسب للهاتف مع شريط تقدم وحفظ تلقائي أثناء إدخال البيانات.</p></div>
          </div>
          <div class="steps-row">
            ${[
              { number: "1", title: "اختر الوظيفة", text: "استعرض بطاقات الوظائف وحدد الوظيفة المناسبة أو رغبة أولى ورغبة ثانية." },
              { number: "2", title: "املأ البيانات", text: "أدخل بياناتك الشخصية والتعليمية وبيانات التواصل بشكل منظم وواضح." },
              { number: "3", title: "أرسل الطلب", text: "راجع الملخص النهائي ثم أرسل الطلب واحصل على رقم متابعة فوري." }
            ].map((step) => `<article class="step-card"><div class="step-number">${step.number}</div><h3>${step.title}</h3><p class="muted">${step.text}</p></article>`).join("")}
          </div>
        </div>
      </section>
    </main>
  `;
}

function renderJobsPage(filterFn, title, subtitle) {
  const jobs = refreshJobsAgainstApplications().filter(filterFn);
  return `
    ${renderPageHero(title, subtitle, "بدعم ورعاية معالي النائب الدكتور محمد الصالحي – عضو مجلس النواب")}
    <section class="jobs-layout">
      <div class="jobs-container">
        ${jobs.length ? `<div class="jobs-grid">${jobs.map((job) => renderJobCard(job)).join("")}</div>` : '<div class="empty-state">لا توجد وظائف مطابقة لهذا التصنيف حاليًا.</div>'}
      </div>
    </section>
  `;
}

function renderStepNavigation(draft) {
  const progress = Math.round(((draft.currentStep + 1) / STEP_LABELS.length) * 100);
  return `
    <aside class="progress-card">
      <h3 class="card-title">رحلة التقديم</h3>
      <p class="card-subtitle">املأ الخطوات التالية بالترتيب. يتم الحفظ التلقائي على هذا الجهاز أثناء الكتابة.</p>
      <div class="progress-value"><span style="width:${progress}%"></span></div>
      <strong>${formatNumber(progress)}%</strong>
      <div class="step-list">
        ${STEP_LABELS.map((label, index) => {
          const classes = index === draft.currentStep ? "step-item active" : index < draft.currentStep ? "step-item done" : "step-item";
          return `<div class="${classes}">${index + 1}. ${escapeHtml(label)}</div>`;
        }).join("")}
      </div>
      <div class="inline-progress"><span>اكتمال الملف</span><strong>${formatNumber(computeCompletion(draft))}%</strong></div>
      <p class="small-note">آخر حفظ: ${draft.lastSavedAt ? formatDateTime(draft.lastSavedAt) : "لم يتم الحفظ بعد"}</p>
      <div class="button-row"><button class="ghost-button" type="button" data-action="reset-draft">بدء طلب جديد</button></div>
    </aside>
  `;
}

function renderInputField(section, field, label, type = "text", extra = "") {
  const draft = getDraft();
  const value = draft[section]?.[field] ?? "";
  return `<div class="field ${extra.includes("full") ? "full" : ""}"><label for="${section}-${field}">${label}</label><input id="${section}-${field}" name="${field}" type="${type}" value="${escapeHtml(value)}" data-section="${section}" data-field="${field}" ${extra} /></div>`;
}

function renderSelectField(section, field, label, options, full = false) {
  const draft = getDraft();
  const value = draft[section]?.[field] ?? "";
  return `
    <div class="field ${full ? "full" : ""}">
      <label for="${section}-${field}">${label}</label>
      <select id="${section}-${field}" name="${field}" data-section="${section}" data-field="${field}">
        ${options.map((option) => `<option value="${escapeHtml(option)}" ${option === value ? "selected" : ""}>${escapeHtml(option || "اختر")}</option>`).join("")}
      </select>
    </div>
  `;
}

function renderTextareaField(section, field, label, full = true, placeholder = "") {
  const draft = getDraft();
  const value = draft[section]?.[field] ?? "";
  return `<div class="field ${full ? "full" : ""}"><label for="${section}-${field}">${label}</label><textarea id="${section}-${field}" name="${field}" data-section="${section}" data-field="${field}" placeholder="${escapeHtml(placeholder)}">${escapeHtml(value)}</textarea></div>`;
}

function renderReviewStep(draft) {
  const completion = computeCompletion(draft);
  const score = computeMatchingScore(draft);
  return `
    <div class="summary-grid">
      <div class="summary-block">
        <h4>البيانات الشخصية</h4>
        <ul class="summary-list">
          <li>${escapeHtml(draft.personal.fullName || "غير مكتمل")}</li>
          <li>الرقم القومي: ${escapeHtml(draft.personal.nationalId || "غير مكتمل")}</li>
          <li>السن: ${escapeHtml(draft.personal.age || "غير محسوب")}</li>
          <li>المركز / المدينة: ${escapeHtml(draft.personal.city || "غير مكتمل")}</li>
        </ul>
      </div>
      <div class="summary-block">
        <h4>التواصل والمؤهل</h4>
        <ul class="summary-list">
          <li>الهاتف: ${escapeHtml(draft.contact.phone || "غير مكتمل")}</li>
          <li>المؤهل: ${escapeHtml(draft.education.qualification || "غير مكتمل")}</li>
          <li>التخصص: ${escapeHtml(draft.education.specialization || "غير مكتمل")}</li>
          <li>الخبرة: ${draft.education.hasExperience === "نعم" ? `${escapeHtml(draft.education.yearsOfExperience || "0")} سنوات` : "لا توجد"}</li>
        </ul>
      </div>
      <div class="summary-block">
        <h4>الوظيفة والجاهزية</h4>
        <ul class="summary-list">
          <li>الوظيفة المطلوبة: ${escapeHtml(draft.preferences.firstJobChoice || "غير محدد")}</li>
          <li>الرغبة الثانية: ${escapeHtml(draft.preferences.secondJobChoice || "لا توجد")}</li>
          <li>الموقف من التجنيد: ${escapeHtml(draft.readiness.militaryStatus || "غير مكتمل")}</li>
          <li>جاهز للعمل فورًا: ${escapeHtml(draft.readiness.availableImmediately || "غير مكتمل")}</li>
        </ul>
      </div>
    </div>
    <div class="inline-progress"><span>اكتمال الملف: ${formatNumber(completion)}%</span><span>التقييم المبدئي: ${formatNumber(score)}%</span></div>
    <div class="checkbox-row">
      <label class="checkbox"><input type="checkbox" data-confirm-field="truthful" ${draft.confirm.truthful ? "checked" : ""} /><span>أقر بأن جميع البيانات المدخلة صحيحة وأتحمل مسؤولية صحتها.</span></label>
      <label class="checkbox"><input type="checkbox" data-confirm-field="privacy" ${draft.confirm.privacy ? "checked" : ""} /><span>أوافق على سياسة الخصوصية واستخدام البيانات لأغراض التوظيف فقط.</span></label>
    </div>
  `;
}

function renderCurrentStepContent(draft) {
  const session = getSession();
  if (draft.currentStep === 0) {
    // Auto-fill from session if empty
    if (session && session.role === "citizen") {
      let changed = false;
      if (!draft.personal.fullName) { draft.personal.fullName = session.fullName; changed = true; }
      if (!draft.personal.nationalId) { draft.personal.nationalId = session.nationalId; changed = true; }
      if (!draft.personal.fullAddress) { draft.personal.fullAddress = session.address; changed = true; }
      if (changed) saveDraft(draft);
    }
    return `<div class="fields-grid">
      ${renderInputField("personal", "fullName", "الاسم الرباعي")}
      ${renderInputField("personal", "nationalId", "الرقم القومي", "text", 'inputmode="numeric" maxlength="14"')}
      ${renderInputField("personal", "birthDate", "تاريخ الميلاد", "date")}
      ${renderInputField("personal", "age", "السن", "number", "readonly")}
      ${renderSelectField("personal", "gender", "النوع", ["", "ذكر", "أنثى"])}
      ${renderSelectField("personal", "maritalStatus", "الحالة الاجتماعية", ["", "أعزب", "متزوج", "أخرى"])}
      ${renderInputField("personal", "governorate", "المحافظة")}
      ${renderInputField("personal", "city", "المركز / المدينة")}
      ${renderInputField("personal", "village", "القرية / الحي")}
      ${renderTextareaField("personal", "fullAddress", "العنوان بالتفصيل")}
    </div>`;
  }
  if (draft.currentStep === 1) {
    if (session && session.role === "citizen" && !draft.contact.phone) {
      draft.contact.phone = session.phone;
    }
    return `<div class="fields-grid">
      ${renderInputField("contact", "phone", "رقم الموبايل الأساسي", "tel", 'inputmode="numeric" maxlength="11"')}
      ${renderInputField("contact", "whatsapp", "رقم واتساب", "tel", 'inputmode="numeric" maxlength="11"')}
      ${renderInputField("contact", "email", "البريد الإلكتروني (اختياري)", "email")}
      ${renderSelectField("contact", "preferredContact", "وسيلة التواصل المفضلة", ["موبايل", "واتساب", "بريد إلكتروني"])}
    </div>`;
  }
  if (draft.currentStep === 2) {
    return `<div class="fields-grid">
      ${renderInputField("education", "qualification", "المؤهل الدراسي")}
      ${renderInputField("education", "certificateType", "نوع الشهادة")}
      ${renderInputField("education", "specialization", "التخصص")}
      ${renderInputField("education", "schoolName", "اسم المدرسة / المعهد")}
      ${renderInputField("education", "graduationYear", "سنة التخرج", "number")}
      ${renderInputField("education", "grade", "التقدير (اختياري)")}
      ${renderSelectField("education", "hasExperience", "هل لديه خبرة سابقة؟", ["لا", "نعم"])}
      ${renderInputField("education", "yearsOfExperience", "عدد سنوات الخبرة", "number")}
      ${renderInputField("education", "lastWorkplace", "مكان آخر عمل")}
      ${renderTextareaField("education", "technicalSkills", "المهارات الفنية", true, "اكتب المهارات أو المعدات أو الأعمال التي يجيدها")}
      ${renderSelectField("education", "industrialExperience", "هل سبق له العمل في مصنع أو شركة صناعية؟", ["لا", "نعم"])}
      ${renderSelectField("education", "canReadTechnical", "هل يجيد القراءة الفنية؟", ["لا", "نعم"])}
      ${renderSelectField("education", "canHandleEquipment", "هل يجيد التعامل مع المعدات؟", ["لا", "نعم"])}
    </div>`;
  }
  if (draft.currentStep === 3) {
    return `<div class="fields-grid">
      ${renderSelectField("preferences", "firstJobChoice", "الوظيفة المطلوبة", ["", ...getJobs().map((job) => job.title)])}
      ${renderSelectField("preferences", "secondJobChoice", "الرغبة الثانية", ["", ...getJobs().map((job) => job.title)])}
      ${renderInputField("preferences", "expectedSalary", "الراتب المتوقع (اختياري)", "number")}
      ${renderSelectField("preferences", "canWork8Hours", "هل يستطيع العمل بنظام 8 ساعات؟", ["نعم", "لا"])}
      ${renderSelectField("preferences", "canWorkShifts", "هل يستطيع العمل بنظام الورديات؟", ["نعم", "لا"])}
      ${renderSelectField("preferences", "hasTransportation", "هل لديه وسيلة انتقال؟", ["نعم", "لا"])}
      ${renderSelectField("preferences", "canWorkOutsideArea", "هل يقبل العمل خارج محل السكن؟", ["نعم", "لا"])}
    </div>`;
  }
  if (draft.currentStep === 4) {
    return `<div class="fields-grid">
      ${renderSelectField("readiness", "militaryStatus", "الموقف من التجنيد", ["أدى الخدمة", "معاف", "مؤجل", "لم يحدد"])}
      ${renderSelectField("readiness", "availableImmediately", "هل هو متاح للعمل فورًا؟", ["نعم", "لا"])}
      ${renderSelectField("readiness", "previousTermination", "هل سبق فصله من وظيفة؟", ["لا", "نعم"])}
      ${renderSelectField("readiness", "healthIssues", "هل لديه أي موانع صحية للعمل؟", ["لا", "نعم"])}
      ${renderTextareaField("readiness", "healthNotes", "تفاصيل الموانع الصحية إن وجدت")}
    </div>`;
  }
  if (draft.currentStep === 5) {
    return `
      <div class="documents-grid">
        ${Object.entries(REQUIRED_DOCS)
          .map(([field, label]) => {
            const meta = draft.documents[field];
            const required = getRequiredDocFieldsForDraft(draft).includes(field);
            return `<div class="doc-card"><label class="inline-label" for="doc-${field}">${label}${required ? " *" : " (اختياري)"}</label><input id="doc-${field}" type="file" accept=".pdf,image/*" data-doc-field="${field}" /><div class="doc-meta">${meta ? `تم الرفع: ${escapeHtml(meta.name)} (${formatNumber(Math.ceil(meta.size / 1024))} ك.ب)` : "لم يتم رفع ملف بعد"}</div></div>`;
          })
          .join("")}
      </div>
      <p class="form-note">تعليمات مهمة: ارفع ملفات واضحة بصيغة PDF أو صورة، وبحد أقصى 5 ميجابايت لكل ملف.</p>
    `;
  }
  return renderReviewStep(draft);
}

function renderApplyPage() {
  const session = getSession();
  if (!session || session.role !== "citizen") {
    return `
      ${renderPageHero("التقديم على الوظائف", "يجب تسجيل الدخول كمواطن أولاً للتقديم على الوظائف المتاحة.")}
      <section class="section">
        <div class="section-inner" style="text-align: center; padding: 4rem 2rem;">
          <div style="font-size: 4rem; margin-bottom: 1.5rem;">📋</div>
          <h3 style="margin-bottom: 1rem; color: var(--navy-900);">يجب تسجيل الدخول أولاً للتقديم</h3>
          <p style="margin-bottom: 2rem; color: var(--gray-500);">لبدء عملية التقديم على الوظائف المتاحة، يجب أن يكون لديك حساب مواطن مسجل. سجل دخولك أو أنشئ حساب جديد.</p>
          <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
            <a href="#login" class="button primary-gold">تسجيل الدخول</a>
            <a href="#register" class="button" style="background: var(--navy-700); color: white;">إنشاء حساب جديد</a>
            <a href="#jobs" class="ghost-button">استعراض الوظائف</a>
          </div>
        </div>
      </section>
    `;
  }
  const draft = getDraft();
  if (uiState.successApplicationNumber) {
    const app = getApplications().find((item) => item.applicationNumber === uiState.successApplicationNumber);
    return `
      ${renderPageHero("تم استلام الطلب بنجاح", "تم إنشاء رقم متابعة تلقائي ويمكنك طباعة الإيصال أو تنزيله أو متابعة الحالة في أي وقت.")}
      <section class="form-layout">
        <div class="form-container">
          <div class="success-card"><div class="success-mark">✓</div><h3>تم إرسال الطلب بنجاح</h3><p class="muted">شكرًا لك. احتفظ برقم الطلب التالي لاستخدامه في الاستعلام والمتابعة.</p></div>
          <div class="receipt-card">
            <div class="receipt-id">${escapeHtml(app?.applicationNumber || "")}</div>
            <ul class="details-list">
              <li>اسم المتقدم: ${escapeHtml(app?.personal?.fullName || "")}</li>
              <li>الوظيفة المتقدم لها: ${escapeHtml(app?.preferences?.firstJobChoice || "")}</li>
              <li>تاريخ التقديم: ${formatDateTime(app?.createdAt)}</li>
              <li>حالة الطلب الحالية: ${escapeHtml(getPublicStatusText(app?.currentStatus || "تم الاستلام"))}</li>
            </ul>
            <div class="button-row">
              <button class="button" type="button" data-action="print-receipt" data-application="${escapeHtml(app?.applicationNumber || "")}">طباعة الطلب PDF</button>
              <button class="secondary-button" type="button" data-action="download-receipt" data-application="${escapeHtml(app?.applicationNumber || "")}">تنزيل إيصال التقديم</button>
              <a class="ghost-button" href="#status">استعلام عن الحالة</a>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  return `
    ${renderPageHero("التقديم على الوظيفة", "نموذج مبسط جدًا، مقسم إلى خطوات واضحة مع شريط تقدم وحفظ تلقائي واستكمال لاحق.")}
    <section class="form-layout">
      <div class="form-container form-grid">
        ${renderStepNavigation(draft)}
        <section class="form-card">
          <h3 class="card-title">${STEP_LABELS[draft.currentStep]}</h3>
          <p class="card-subtitle">يرجى إدخال البيانات المطلوبة بعناية. الحقول الأساسية تساعد الإدارة على مراجعة الطلب بسرعة ودقة.</p>
          ${renderCurrentStepContent(draft)}
          <div class="step-actions">
            ${draft.currentStep > 0 ? '<button class="ghost-button" type="button" data-action="prev-step">السابق</button>' : ""}
            ${draft.currentStep < STEP_LABELS.length - 1 ? '<button class="button" type="button" data-action="next-step">التالي</button>' : '<button class="button" type="button" data-action="submit-application">إرسال الطلب</button>'}
          </div>
        </section>
      </div>
    </section>
  `;
}

function renderStatusPage() {
  const app = uiState.inquiryResultNumber ? getApplications().find((item) => item.applicationNumber === uiState.inquiryResultNumber) : null;
  const publicStatus = app ? getPublicStatusText(app.currentStatus) : "";
  return `
    ${renderPageHero("استعلام عن حالة الطلب", "أدخل رقم الهاتف أو الرقم القومي لعرض حالة طلبك الحالية وأي ملاحظات من الإدارة.")}
    <section class="status-layout">
      <div class="status-container status-grid">
        <aside class="progress-card">
          <h3 class="card-title">خطوات المتابعة</h3>
          <div class="timeline">
            <div class="timeline-item">1. أدخل رقم هاتفك أو رقمك القومي المسجل.</div>
            <div class="timeline-item">2. ستظهر حالة الطلب الحالية وأي ملاحظات من الإدارة.</div>
            <div class="timeline-item">3. إذا كان هناك مستند ناقص أو موعد مقابلة ستجده هنا بوضوح.</div>
          </div>
        </aside>
        <div class="status-result">
          <form id="statusLookupForm" class="fields-grid" style="max-width: 500px; margin: 0 auto;">
            <div class="field full"><label for="lookup-identity">رقم الهاتف أو الرقم القومي</label><input id="lookup-identity" name="identity" placeholder="أدخل بياناتك هنا..." required /></div>
            <div class="field full"><button class="button primary-gold" type="submit">استعلام عن الحالة</button></div>
          </form>
          ${
            app
              ? `
                <div class="status-highlight">
                  <strong>رقم الطلب: ${escapeHtml(app.applicationNumber)}</strong>
                  <div class="badge-row">
                    <span class="status-pill status-${slugStatus(publicStatus)}">${escapeHtml(publicStatus)}</span>
                    <span class="small-badge">المتقدم: ${escapeHtml(app.personal.fullName)}</span>
                    <span class="small-badge">الوظيفة: ${escapeHtml(app.preferences.firstJobChoice)}</span>
                  </div>
                </div>
                <div class="status-bar">${PUBLIC_STATUS_FLOW.map((step) => `<span class="status-step ${step === publicStatus ? "active" : ""}">${escapeHtml(step)}</span>`).join("")}</div>
                <div class="summary-grid">
                  <div class="summary-block"><h4>بيانات الطلب</h4><ul class="summary-list"><li>تاريخ التقديم: ${formatDateTime(app.createdAt)}</li><li>وسيلة التواصل المفضلة: ${escapeHtml(app.contact.preferredContact)}</li><li>نسبة اكتمال الملف: ${formatNumber(app.evaluation?.completion || 0)}%</li></ul></div>
                  <div class="summary-block"><h4>ملاحظات الإدارة</h4><ul class="summary-list"><li>${escapeHtml(app.publicNote || "لا توجد ملاحظات حالية.")}</li><li>${app.rejectionReason ? `سبب الرفض: ${escapeHtml(app.rejectionReason)}` : "لا يوجد سبب رفض مسجل."}</li></ul></div>
                  <div class="summary-block"><h4>المقابلة إن وجدت</h4><ul class="summary-list"><li>التاريخ: ${app.interview?.date ? formatDate(app.interview.date) : "لم يحدد بعد"}</li><li>الوقت: ${escapeHtml(app.interview?.time || "غير محدد")}</li><li>المكان: ${escapeHtml(app.interview?.location || "غير محدد")}</li><li>الملاحظات: ${escapeHtml(app.interview?.notes || "لا توجد")}</li></ul></div>
                </div>
                ${
                  app.missingDocuments?.length
                    ? `<div class="review-block"><h4>مطلوب استكمال المستندات التالية</h4><div class="documents-grid">${app.missingDocuments.map((field) => `<div class="doc-card"><label class="inline-label">${escapeHtml(REQUIRED_DOCS[field])}</label><input type="file" accept=".pdf,image/*" data-inquiry-doc-field="${field}" data-application="${escapeHtml(app.applicationNumber)}" /></div>`).join("")}</div></div>`
                    : ""
                }
              `
              : '<div class="empty-state">أدخل البيانات الصحيحة للاستعلام عن الطلب. إذا تم إرسال الطلب مسبقًا، ستظهر النتيجة هنا مباشرة.</div>'
          }
        </div>
      </div>
    </section>
  `;
}

function renderStatsSection() {
  const s = getSiteSettings();
  const applications = getApplications();
  const jobs = getJobs();
  
  const getVal = (key, autoVal) => s.statsConfig[key].mode === "manual" ? s.statsConfig[key].manualValue : autoVal;

  const stats = [
    { label: "وظائف مفتوحة حالياً", value: getVal("openJobs", jobs.filter(j => j.status === "مفتوحة").length), color: "gold", icon: "💼", note: "فرص متاحة للتقديم" },
    { label: "إجمالي الطلبات المسجلة", value: getVal("totalApps", applications.length), color: "blue", icon: "📋", note: "على المنصة" },
    { label: "مقبول / مقابلة", value: getVal("accepted", applications.filter(a => ["مقبول مبدئيًا", "مقابلة شخصية", "مقبول نهائيًا"].includes(a.currentStatus)).length), color: "green", icon: "✅", note: "مرشحون للمرحلة التالية" },
    { label: "طلبات قيد المراجعة", value: getVal("pending", applications.filter(a => ["قيد المراجعة", "تم الاستلام"].includes(a.currentStatus)).length), color: "orange", icon: "⏳", note: "بانتظار الفرز" }
  ];

  return `
    <section class="stats-section">
      <div class="section-inner">
        <h2 class="section-title">إحصائيات المنصة</h2>
        <p class="section-subtitle">أرقام حقيقية من قاعدة بيانات المنظومة ، محدثة لحظياً</p>
        <div class="stats-grid">
          ${stats.map(st => `
            <div class="stat-card">
              <div class="stat-icon-circle ${st.color}">${st.icon}</div>
              <strong class="stat-number" data-target="${st.value}">0</strong>
              <span class="stat-label">${st.label}</span>
              <small class="stat-note">${st.note}</small>
            </div>
          `).join("")}
        </div>
      </div>
    </section>
  `;
}

function renderNotificationsPanel() {
  const notes = getNotifications();
  if (!notes.length) return "";
  return `
    <article class="table-card">
      <div class="table-header"><h3 class="table-title">الإشعارات الأخيرة</h3></div>
      <div class="notification-list" style="padding: 1.5rem;">
        ${notes.slice(0, 5).map(n => `
          <div class="notification-item ${n.read ? '' : 'unread'}" style="margin-bottom: 0.8rem; padding: 1rem; border-radius: 12px; background: ${n.read ? 'var(--gray-50)' : 'rgba(212, 166, 60, 0.08)'}; border: 1px solid ${n.read ? 'var(--gray-100)' : 'var(--gold-200)'}">
            <div style="display: flex; justify-content: space-between; align-items: flex-start;">
              <strong style="color: var(--navy-900); display: block;">${escapeHtml(n.title)}</strong>
              <small style="color: var(--gray-500);">${formatDateTime(n.createdAt)}</small>
            </div>
            <p style="margin: 0.4rem 0 0; font-size: 0.9rem;">${escapeHtml(n.message)}</p>
          </div>
        `).join("")}
      </div>
    </article>
  `;
}

function renderInfoPage() {
  const benefitsHtml = BENEFITS.map(function(item) { return '<article class="panel"><div class="tile-header"><span class="tile-icon">✓</span><h3 class="tile-title">' + escapeHtml(item) + '</h3></div><p class="muted">توضيح مباشر وبسيط يساعد المتقدم على فهم مزايا الوظيفة قبل بدء تقديم الطلب.</p></article>'; }).join("");
  const requirementsHtml = REQUIREMENTS.map(function(item) { return '<article class="panel"><div class="tile-header"><span class="tile-icon">!</span><h3 class="tile-title">' + escapeHtml(item) + '</h3></div></article>'; }).join("");
  const faqsHtml = FAQS.map(function(item) { return '<article class="faq-item"><h3>' + escapeHtml(item.q) + '</h3><p>' + escapeHtml(item.a) + '</p></article>'; }).join("");
  return `
    ${renderPageHero("المميزات والشروط والأسئلة الشائعة", "تعرف على المزايا الوظيفية والشروط الأساسية وإجابات الأسئلة المتكررة لمساعدتك في التقديم.")}
    <section class="section">
      <div class="section-inner">
        <div class="section-heading">
          <div><h2>المميزات المقدمة للمتقدمين</h2><p>مزايا وظيفية واضحة تعزز الاستقرار العملي والالتزام داخل بيئة صناعية منظمة.</p></div>
        </div>
        <div class="cards-grid">${benefitsHtml}</div>
      </div>
    </section>
    <section class="section">
      <div class="section-inner">
        <div class="section-heading">
          <div><h2>الشروط الأساسية</h2><p>الشروط المعروضة التالية تساعد المتقدم على تقييم مدى مناسبة الفرصة له قبل إرسال الطلب.</p></div>
        </div>
        <div class="cards-grid">${requirementsHtml}</div>
      </div>
    </section>
    <section class="section">
      <div class="section-inner">
        <div class="section-heading">
          <div><h2>الأسئلة الشائعة</h2><p>إجابات واضحة على أكثر الأسئلة المتكررة لمساعدة المواطنين في إتمام التقديم بثقة وسرعة.</p></div>
        </div>
        <div class="faq-grid">${faqsHtml}</div>
      </div>
    </section>
  `;
}

function renderProfilePage() {
  const session = getSession();
  if (!session) return renderLoginPage();
  
  if (uiState.viewingAppId) {
    const app = getApplications().find(a => a.id === uiState.viewingAppId);
    if (app) return renderCitizenAppDetails(app);
    else uiState.viewingAppId = null;
    uiState.guideStep = 0; // Added guideStep to uiState
  }


  if (session.role !== "citizen") {
    const unreadCount = getNotifications().filter(n => !n.read).length;
    return `
      ${renderPageHero("الملف الشخصي", "مرحباً بك في صفحة حسابك الشخصي والوصول السريع للمهام الإدارية والمتابعة.")}
      <section class="section">
        <div class="section-inner">
          <div class="stats-grid" style="grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));">
            <article class="stat-card">
              <div class="stat-icon-circle blue">👤</div>
              <h3 style="margin: 1rem 0 0.5rem; font-size: 1.5rem;">${escapeHtml(session.fullName)}</h3>
              <p class="stat-label">${ROLE_LABELS[session.role] || "إدارة المنظومة"}</p>
              <div class="info-list" style="margin-top: 1.5rem; text-align: right; border-top: 1px solid var(--gray-100); padding-top: 1.5rem;">
                <div style="margin-bottom: 0.8rem;"><strong>رقم الهاتف:</strong> <span>${escapeHtml(session.phone || session.username || "غير مسجل")}</span></div>
                <div style="margin-bottom: 0.8rem;"><strong>تنبيهات إدارية:</strong> <span class="badge" style="background: var(--info);">${formatNumber(unreadCount)}</span></div>
              </div>
              <div style="margin-top: 2rem;">
                <a href="#admin" class="button primary-gold" style="width: 100%; display: block; text-align: center;">الانتقال إلى لوحة التحكم الإدارية</a>
              </div>
            </article>
            
            <article class="stat-card" style="display: flex; flex-direction: column; justify-content: center; background-image: linear-gradient(135deg, var(--navy-900), var(--navy-700)); color: white;">
              <div class="stat-icon-circle" style="background: rgba(255,255,255,0.1); color: var(--gold-300);">📊</div>
              <h3 style="color: white;">إحصائيات سريعة</h3>
              <div style="margin-top: 1.5rem; text-align: right;">
                <p style="margin-bottom: 0.5rem;">لديك كامل الصلاحيات لإدارة الطلبات والوظائف وفقاً لدورك الوظيفي المعتمد.</p>
                <ul style="list-style: disc; margin-right: 1.5rem; color: var(--gold-200);">
                  <li>مراجعة المتقدمين</li>
                  <li>تحديد مواعيد المقابلات</li>
                  <li>تحديث حالات التوظيف</li>
                </ul>
              </div>
            </article>
          </div>
        </div>
      </section>
    `;
  }

  const applications = getApplications().filter(app => 
    String(app.personal.nationalId) === String(session.nationalId) || 
    String(app.contact.phone) === String(session.phone)
  );
  const notifications = getNotifications().filter(n => n.userId === session.nationalId || n.userId === "all");

  return `
    ${renderPageHero(`مرحباً، ${session.fullName.split(' ')[0]}`, "مرحباً بك في لوحة تحكم المواطن. يمكنك هنا متابعة طلباتك وتحديث ملفك الشخصي.")}
    <section class="section">
      <div class="section-inner">
        <div class="profile-layout" style="display: grid; grid-template-columns: 350px 1fr; gap: 2rem;">
          <aside class="profile-sidebar">
            <div class="table-card">
              <div class="table-header"><h3 class="table-title">بياناتي الشخصية</h3></div>
              <div class="profile-info-content" style="padding: 1.5rem;">
                <div class="info-item" style="margin-bottom: 1.2rem; border-bottom: 1px solid var(--gray-50); padding-bottom: 0.8rem;">
                  <strong style="display: block; color: var(--gray-500); font-size: 0.85rem;">الاسم الكامل</strong>
                  <span style="font-weight: 700;">${escapeHtml(session.fullName)}</span>
                </div>
                <div class="info-item" style="margin-bottom: 1.2rem; border-bottom: 1px solid var(--gray-50); padding-bottom: 0.8rem;">
                  <strong style="display: block; color: var(--gray-500); font-size: 0.85rem;">الرقم القومي</strong>
                  <span style="font-weight: 700;">${escapeHtml(session.nationalId)}</span>
                </div>
                <div class="info-item" style="margin-bottom: 1.2rem; border-bottom: 1px solid var(--gray-50); padding-bottom: 0.8rem;">
                  <strong style="display: block; color: var(--gray-500); font-size: 0.85rem;">رقم التليفون</strong>
                  <span>${escapeHtml(session.phone)}</span>
                </div>
                <div class="info-item">
                  <strong style="display: block; color: var(--gray-500); font-size: 0.85rem;">العنوان المسجل</strong>
                  <span>${escapeHtml(session.address)}</span>
                </div>
                <div style="margin-top: 1.5rem; padding-top: 1.5rem; border-top: 1px solid var(--gray-100);">
                   <button class="ghost-button" style="width: 100%;" data-action="edit-citizen-self">تحديث البيانات</button>
                </div>
              </div>
            </div>
            
            <div class="help-card" style="margin-top: 1.5rem; background: var(--navy-900); color: white; padding: 1.5rem; border-radius: 20px;">
              <h4 style="color: var(--gold-300); margin-bottom: 0.5rem;">دعم المتقدمين</h4>
              <p style="font-size: 0.9rem; margin-bottom: 1rem;">إذا واجهت أي مشكلة في تقديم طلبك أو تحديث بياناتك، لا تتردد في مراسلتنا.</p>
              <a href="#contact" class="button" style="padding: 0.5rem 1rem; font-size: 0.85rem; background: rgba(255,255,255,0.1); border-color: rgba(255,255,255,0.2);">تواصل معنا</a>
            </div>
          </aside>
          
          <main class="profile-main">
            <article class="table-card">
              <div class="table-header" style="display: flex; justify-content: space-between; align-items: center;">
                <h3 class="table-title">طلبات التوظيف الخاصة بي</h3>
                <span class="badge" style="background: var(--navy-700);">عدد الطلبات: ${formatNumber(applications.length)}</span>
              </div>
              <div class="table-wrap">
                ${applications.length ? `
                  <table>
                    <thead>
                      <tr>
                        <th>رقم الطلب</th>
                        <th>الوظيفة</th>
                        <th>تاريخ التقديم</th>
                        <th>الحالة</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${applications.map(app => `
                        <tr style="cursor: pointer;" data-action="view-app-citizen" data-id="${app.id}">
                            <td><strong>${escapeHtml(app.applicationNumber)}</strong></td>
                            <td>${escapeHtml(app.preferences.firstJobChoice)}</td>
                            <td>${formatDate(app.createdAt)}</td>
                            <td><span class="status-pill status-${slugStatus(app.currentStatus)}">${escapeHtml(getPublicStatusText(app.currentStatus))}</span></td>
                          </tr>
                      `).join("")}
                    </tbody>
                  </table>
                ` : `
                  <div class="empty-state" style="padding: 4rem 2rem; text-align: center;">
                    <div style="font-size: 3rem; margin-bottom: 1rem;">📝</div>
                    <h4>لا توجد طلبات تقديم حتى الآن</h4>
                    <p style="margin-bottom: 1.5rem; color: var(--gray-500);">ابدأ الآن بالتقديم على الفرص المتاحة في دائرة الزقازيق والقنايات.</p>
                    <a href="#jobs" class="button primary-gold">استعراض الوظائف المطلوبة</a>
                  </div>
                `}
              </div>
            </article>

            <article class="table-card" style="margin-top: 2rem;">
              <div class="table-header"><h3 class="table-title">آخر التنبيهات والرسائل</h3></div>
              <div class="notification-list" style="padding: 1rem;">
                ${notifications.length ? notifications.slice(0, 5).map(n => `
                  <div class="notification-item" style="padding: 1.2rem; border-bottom: 1px solid var(--gray-50); display: flex; gap: 1rem;">
                    <div style="font-size: 1.2rem;">🔔</div>
                    <div>
                      <strong style="display: block; color: var(--navy-900);">${escapeHtml(n.title)}</strong>
                      <p style="margin: 0.3rem 0; font-size: 0.95rem; color: var(--gray-700);">${escapeHtml(n.message || n.body || "")}</p>
                      <small style="color: var(--gray-500); font-size: 0.8rem;">${formatDateTime(n.createdAt)}</small>
                    </div>
                  </div>
                `).join("") : `
                  <div class="empty-state" style="padding: 2rem; color: var(--gray-500);">لا توجد تنبيهات جديدة في حسابك حالياً.</div>
                `}
              </div>
            </article>
          </main>
        </div>
      </div>
    </section>
  `;
}


function renderCitizenAppDetails(app) {
  const history = app.history || [];
  return `
    ${renderPageHero("تفاصيل الطلب", "استعراض حالة الطلب، الملاحظات الإدارية، والتواصل مع لجنة المراجعة.")}
    <section class="section">
      <div class="section-inner">
        <div style="margin-bottom: 2rem;">
          <button class="ghost-button" data-action="back-to-profile">← العودة للملف الشخصي</button>
        </div>
        
        <div class="app-details-grid">
          <article class="table-card">
            <div class="table-header"><h3 class="table-title">بيانات الطلب رقم ${app.applicationNumber}</h3></div>
            <div style="padding: 1.5rem;">
              <div class="status-banner status-${slugStatus(app.currentStatus)}" style="margin-bottom: 2rem; padding: 1.5rem; border-radius: 12px; display: flex; align-items: center; gap: 1rem;">
                <div style="font-size: 2rem;">${app.currentStatus === "مقبول مبدئيًا" ? "✅" : (app.currentStatus === "مرفوض" ? "❌" : "⏳")}</div>
                <div>
                  <strong style="display: block; font-size: 1.2rem;">الحالة الحالية: ${escapeHtml(getPublicStatusText(app.currentStatus))}</strong>
                  <p style="margin-top: 0.3rem; opacity: 0.9;">${escapeHtml(app.publicNote || "جارٍ مراجعة طلبك من قبل اللجان المختصة.")}</p>
                </div>
              </div>
              
              <div class="fields-grid" style="grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));">
                <div class="field"><strong>الوظيفة المطلوبة:</strong> <span>${escapeHtml(app.preferences.firstJobChoice)}</span></div>
                <div class="field"><strong>الرغبة الثانية:</strong> <span>${escapeHtml(app.preferences.secondJobChoice || "لا يوجد")}</span></div>
                <div class="field"><strong>تاريخ التقديم:</strong> <span>${formatDateTime(app.createdAt)}</span></div>
                <div class="field"><strong>المؤهل:</strong> <span>${escapeHtml(app.education.qualification)}</span></div>
              </div>
            </div>
          </article>
          
          <article class="table-card" style="margin-top: 2rem;">
            <div class="table-header"><h3 class="table-title">سجل المراسلات والملاحظات</h3></div>
            <div class="history-list" style="padding: 1rem; max-height: 400px; overflow-y: auto;">
              ${history.map(h => `
                <div class="history-entry" style="padding: 1rem; border-bottom: 1px solid var(--gray-50); position: relative;">
                  <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                    <strong style="color: var(--navy-900);">${escapeHtml(h.status)}</strong>
                    <small style="color: var(--gray-500);">${formatDateTime(h.date)}</small>
                  </div>
                  <p style="margin: 0; color: var(--gray-700); font-size: 0.95rem;">${escapeHtml(h.note || "تم تحديث الحالة")}</p>
                  <em style="display: block; margin-top: 0.5rem; font-size: 0.85rem; color: var(--gray-400);">بواسطة: ${escapeHtml(h.user || "النظام")}</em>
                </div>
              `).join("")}
              ${!history.length ? '<div class="empty-state">لا توجد ملاحظات حالياً.</div>' : ""}
            </div>
            <div style="padding: 1.5rem; border-top: 1px solid var(--gray-100); background: var(--gray-25);">
               <div class="field">
                 <label>هل لديك استفسار أو رد على الملاحظات؟</label>
                 <textarea id="citizenNoteText" placeholder="اكتب ملاحظتك هنا للإدارة..." style="width: 100%; min-height: 80px; border-radius: 8px; border: 1px solid var(--gray-200); padding: 0.8rem; margin-top: 0.5rem;"></textarea>
               </div>
               <button class="button primary-gold" style="margin-top: 1rem;" data-action="citizen-add-note" data-id="${app.id}">إرسال الملاحظة</button>
            </div>
          </article>
        </div>
      </div>
    </section>
  `;
}

async function citizenAddNote(appId) {
  const noteText = document.getElementById("citizenNoteText")?.value;
  if (!noteText) { showToast("برجاء كتابة نص الملاحظة أولاً.", "warning"); return; }
  const apps = getApplications();
  const app = apps.find(a => a.id === appId);
  if (!app) return;
  const session = getSession();
  if (!app.history) app.history = [];
  app.history.push(createHistoryEntry("ملاحظة من المتقدم", session.fullName, noteText));
  await saveApplications(apps);
  showToast("تم إرسال ملاحظتك للإدارة بنجاح.");
  renderApp();
}

async function sendUserNotification(nationalId) {
  const title = window.prompt("عنوان التنبيه:");
  if (!title) return;
  const message = window.prompt("نص الرسالة أو التنبيه:");
  if (!message) return;
  addNotification(title, message, "info", nationalId);
  showToast("تم إرسال التنبيه للمستخدم.");
}

async function editCitizenSelf() {
  const session = getSession();
  if (!session) return;
  const newName = window.prompt("تعديل الاسم الرباعي:", session.fullName);
  if (newName === null) return;
  const newPhone = window.prompt("تعديل رقم الهاتف:", session.phone);
  if (newPhone === null) return;
  const newAddress = window.prompt("تعديل العنوان:", session.address);
  if (newAddress === null) return;
  const newPassword = window.prompt("تعديل كلمة المرور (اترك فارغاً للإبقاء على الحالية):", "");
  
  const citizens = getCitizens();
  const citizen = citizens.find(c => c.nationalId === session.nationalId);
  if (citizen) {
    citizen.fullName = newName || citizen.fullName;
    citizen.phone = newPhone || citizen.phone;
    citizen.address = newAddress || citizen.address;
    if (newPassword) citizen.password = newPassword;
    await saveCitizens(citizens);
    await saveSession({ ...citizen, role: "citizen" });
    showToast("تم تحديث بياناتك بنجاح.");
    renderApp();
  }
}

function renderLoginPage() {
  return `
    ${renderPageHero("تسجيل الدخول", "أدخل رقم الهاتف وكلمة المرور للوصول إلى حسابك ومتابعة طلباتك أو إدارة المنظومة.")}
    <section class="admin-login">
      <div class="login-card">
        <h3 class="card-title">مرحباً بك مجدداً</h3>
        <p class="card-subtitle">سجل دخولك للمتابعة</p>
        <form id="loginForm" class="fields-grid" style="margin-top: 1.5rem;">
          <div class="field full"><label for="login-username">رقم الهاتف</label><input id="login-username" name="username" type="tel" required /></div>
          <div class="field full"><label for="login-password">كلمة المرور</label><input id="login-password" name="password" type="password" required /></div>
          <div class="field full"><button class="button" type="submit">دخول</button></div>
        </form>
        <div style="margin-top: 2rem; border-top: 1px solid var(--gray-100); padding-top: 1.5rem; text-align: center;">
          <p class="muted">ليس لديك حساب؟ <a href="#register" style="color: var(--navy-700); font-weight: 800;">إنشاء حساب جديد للمواطنين</a></p>
        </div>
      </div>
    </section>
  `;
}

function renderRegisterPage() {
  return `
    ${renderPageHero("إنشاء حساب جديد", "سجل الآن لتتمكن من التقديم على الوظائف المتاحة ومتابعة حالة طلبك.")}
    <section class="admin-login">
      <div class="login-card" style="max-width: 600px;">
        <h3 class="card-title">بيانات المواطن الجديد</h3>
        <p class="card-subtitle">الرجاء إدخال البيانات بدقة، سيتم استخدامها تلقائياً عند التقديم لأي وظيفة.</p>
        <form id="registerForm" class="fields-grid" style="margin-top: 1.5rem;">
          <div class="field full"><label for="reg-fullName">الاسم الرباعي</label><input id="reg-fullName" name="fullName" required /></div>
          <div class="field"><label for="reg-nationalId">الرقم القومي (14 رقم)</label><input id="reg-nationalId" name="nationalId" maxlength="14" required /></div>
          <div class="field"><label for="reg-phone">رقم الهاتف</label><input id="reg-phone" name="phone" maxlength="11" required /></div>
          <div class="field full"><label for="reg-address">العنوان بالكامل</label><input id="reg-address" name="address" required /></div>
          <div class="field full"><label for="reg-password">كلمة المرور</label><input id="reg-password" name="password" type="password" required /></div>
          <div class="field full"><button class="button" type="submit">إنشاء الحساب والبدء</button></div>
        </form>
        <div style="margin-top: 1.5rem; text-align: center;">
          <p class="muted">لديك حساب بالفعل؟ <a href="#login" style="color: var(--navy-700); font-weight: 800;">تسجيل الدخول</a></p>
        </div>
      </div>
    </section>
  `;
}
function renderContactPage() {
  return `
    ${renderPageHero("تواصل واستفسارات", "يمكنك إرسال استفسارك من خلال النموذج التالي وسيتم مراجعته والرد عليه في أقرب وقت ممكن.")}
    <section class="contact-layout">
      <div class="contact-grid section-inner">
        <aside class="progress-card">
          <h3 class="card-title">قنوات الدعم</h3>
          <div class="timeline">
            <div class="timeline-item">واتساب الاستفسارات: 01022104948</div>
            <div class="timeline-item">رقم المتابعة: 01065584603</div>
            <div class="timeline-item">البريد: support@zag-jobs.gov.eg</div>
          </div>
        </aside>
        <div class="contact-card">
          <form id="contactForm" class="fields-grid">
            <div class="field"><label for="contact-name">الاسم</label><input id="contact-name" name="name" required /></div>
            <div class="field"><label for="contact-phone">رقم الهاتف</label><input id="contact-phone" name="phone" required /></div>
            <div class="field full"><label for="contact-subject">موضوع الرسالة</label><input id="contact-subject" name="subject" required /></div>
            <div class="field full"><label for="contact-message">الرسالة</label><textarea id="contact-message" name="message" required></textarea></div>
            <div class="field full"><button class="button" type="submit">إرسال الاستفسار</button></div>
          </form>
        </div>
      </div>
    </section>
  `;
}

function renderPrivacyPage() {
  return `
    ${renderPageHero("سياسة الخصوصية والشروط", "نلتزم باستخدام بيانات المواطنين لأغراض التوظيف فقط، مع الحفاظ على السرية والالتزام بالمراجعة الإدارية.")}
    <section class="privacy-layout">
      <div class="privacy-grid section-inner">
        <article class="policy-card"><div class="policy-header"><span class="tile-icon">🔒</span><h3>خصوصية البيانات</h3></div><ul class="policy-list"><li>تستخدم البيانات المجمعة فقط لأغراض التوظيف والمراجعة الإدارية.</li><li>لا يتم مشاركة البيانات خارج الجهات المختصة والمخول لها مراجعة الطلبات.</li><li>يتم حفظ البيانات داخل المنصة بهدف التنظيم والمتابعة واستكمال المستندات.</li></ul></article>
        <article class="policy-card"><div class="policy-header"><span class="tile-icon">⚖</span><h3>الشروط العامة</h3></div><ul class="policy-list"><li>للإدارة الحق في مراجعة الطلبات واستبعاد غير المستوفين للشروط.</li><li>أي بيانات غير صحيحة قد تؤدي إلى رفض الطلب في أي مرحلة.</li><li>إرسال الطلب لا يعني القبول النهائي، بل يخضع للمراجعة والمطابقة.</li></ul></article>
        <article class="policy-card"><div class="policy-header"><span class="tile-icon">📌</span><h3>رسائل الحالة</h3></div><ul class="policy-list"><li>تم الاستلام: وصل الطلب إلى النظام.</li><li>قيد المراجعة: يتم فحص البيانات والمستندات.</li><li>مطلوب استكمال بيانات: توجد نواقص يجب رفعها قبل استمرار المراجعة.</li><li>تم تحديد موعد مقابلة: يظهر التاريخ والوقت والمكان داخل صفحة الاستعلام.</li></ul></article>
      </div>
    </section>
  `;
}




async function handleLogin(username, password) {
  // Check Admins
  const admin = getAdmins().find(a => a.username === username && a.password === password);
  if (admin) {
    await saveSession(admin);
    setRoute("admin");
    showToast(`مرحباً بك يا ${admin.fullName}`);
    return;
  }

  // Check Citizens
  const citizen = getCitizens().find(c => c.phone === username && c.password === password);
  if (citizen) {
    await saveSession({ ...citizen, role: "citizen" });
    setRoute("home");
    showToast(`مرحباً بك يا ${citizen.fullName}`);
    return;
  }

  showToast("بيانات الدخول غير صحيحة. يرجى التأكد من رقم الهاتف وكلمة المرور.", "error");
}

async function handleRegister(data) {
  const citizens = getCitizens();
  if (citizens.some(c => c.phone === data.phone)) {
    showToast("رقم الهاتف مسجل مسبقاً. حاول تسجيل الدخول.", "warning");
    setRoute("login");
    return;
  }
  const newRef = { id: `cit-${Date.now()}`, role: "citizen", createdAt: new Date().toISOString(), ...data };
  citizens.push(newRef);
  await saveCitizens(citizens);
  await saveSession(newRef);
  setRoute("home");
  showToast("تم إنشاء حسابك بنجاح. يمكنك الآن البدء في التقديم.");
}

function logout() {
  saveSession(null);
  setRoute("home");
  showToast("تم تسجيل الخروج.");
}


function renderDashboardStats(applications) {
  const jobs = refreshJobsAgainstApplications();
  const stats = [
    { label: "إجمالي المتقدمين", value: applications.length },
    { label: "طلبات جديدة", value: applications.filter((item) => ["جديد", "تم الاستلام"].includes(item.currentStatus)).length },
    { label: "قيد المراجعة", value: applications.filter((item) => item.currentStatus === "قيد المراجعة").length },
    { label: "مقبولون مبدئيًا", value: applications.filter((item) => item.currentStatus === "مقبول مبدئيًا").length },
    { label: "طلبات مرفوضة", value: applications.filter((item) => ["مرفوض", "غير مطابق للشروط"].includes(item.currentStatus)).length },
    { label: "طلبات ناقصة", value: applications.filter((item) => item.missingDocuments?.length).length },
    { label: "وظائف مفتوحة", value: jobs.filter((item) => item.status === "مفتوحة").length },
    { label: "فرص جديدة", value: jobs.filter((item) => item.isNew).length }
  ];
  return `<div class="dashboard-grid">${stats.map((stat) => `<article class="dashboard-card"><div class="dashboard-title">${escapeHtml(stat.label)}</div><strong>${formatNumber(stat.value)}</strong></article>`).join("")}</div>`;
}

function renderApplicationsChart(applications) {
  const jobs = refreshJobsAgainstApplications();
  return `<div class="cards-grid">${jobs
    .map((job) => {
      const count = applications.filter((item) => item.preferences?.firstJobChoice === job.title).length;
      const percentage = applications.length ? Math.round((count / applications.length) * 100) : 0;
      return `<article class="dashboard-card"><div class="dashboard-header"><h3 class="dashboard-title">${escapeHtml(job.title)}</h3><span class="small-badge">${formatNumber(count)} طلب</span></div><div class="chart-placeholder"><span style="width:${percentage}%"></span></div><p class="small-note">نسبة التقديم على الوظيفة من إجمالي الطلبات الحالية.</p></article>`;
    })
    .join("")}</div>`;
}

function renderNotificationsPanel() {
  const notifications = getNotifications();
  return `
    <article class="table-card">
      <div class="table-header"><h3 class="table-title">إشعارات داخلية</h3><button class="mini-button" type="button" data-action="mark-notifications-read">تحديد الكل كمقروء</button></div>
      <div class="notification-list">
        ${notifications.length ? notifications.slice(0, 8).map((item) => `<div class="notification-item"><strong>${escapeHtml(item.title)}</strong><p class="small-note">${escapeHtml(item.body)}</p><span class="small-note">${formatDateTime(item.createdAt)}</span></div>`).join("") : '<div class="empty-state">لا توجد إشعارات جديدة.</div>'}
      </div>
    </article>
  `;
}

function getFilteredApplications() {
  const applications = getApplications();
  const { search, job, qualification, military, age, status, governorate, from, to } = uiState.adminFilters;
  const loweredSearch = String(search || "").trim().toLowerCase();
  return applications.filter((app) => {
    const combined = `${app.applicationNumber} ${app.personal.fullName} ${app.personal.nationalId} ${app.contact.phone}`.toLowerCase();
    const ageRangeValid =
      !age ||
      (age === "18-25" && app.personal.age >= 18 && app.personal.age <= 25) ||
      (age === "26-35" && app.personal.age >= 26 && app.personal.age <= 35) ||
      (age === "36+" && app.personal.age >= 36);
    const dateValue = new Date(app.createdAt).getTime();
    const afterFrom = !from || dateValue >= new Date(from).getTime();
    const beforeTo = !to || dateValue <= new Date(to).getTime() + 86400000;
    return (
      (!loweredSearch || combined.includes(loweredSearch)) &&
      (!job || app.preferences.firstJobChoice === job) &&
      (!qualification || app.education.qualification === qualification) &&
      (!military || app.readiness.militaryStatus === military) &&
      (!status || app.currentStatus === status) &&
      (!governorate || app.personal.city.includes(governorate) || app.personal.governorate.includes(governorate)) &&
      ageRangeValid &&
      afterFrom &&
      beforeTo
    );
  });
}

function renderAdminFilterPanel() {
  return `
    <form id="adminFilterForm" class="filter-panel">
      <div class="field"><label>بحث بالاسم / رقم الطلب / الرقم القومي / الهاتف</label><input name="search" placeholder="ابحث هنا" value="${escapeHtml(uiState.adminFilters.search)}" /></div>
      <div class="field"><label>الوظيفة</label><select name="job"><option value="">الكل</option>${getJobs().map((job) => `<option value="${escapeHtml(job.title)}" ${uiState.adminFilters.job === job.title ? "selected" : ""}>${escapeHtml(job.title)}</option>`).join("")}</select></div>
      <div class="field"><label>المؤهل</label><select name="qualification"><option value="">الكل</option><option value="شهادة المدارس الصناعية" ${uiState.adminFilters.qualification === "شهادة المدارس الصناعية" ? "selected" : ""}>شهادة المدارس الصناعية</option></select></div>
      <div class="field"><label>الموقف من التجنيد</label><select name="military"><option value="">الكل</option><option value="أدى الخدمة" ${uiState.adminFilters.military === "أدى الخدمة" ? "selected" : ""}>أدى الخدمة</option><option value="معاف" ${uiState.adminFilters.military === "معاف" ? "selected" : ""}>معاف</option><option value="مؤجل" ${uiState.adminFilters.military === "مؤجل" ? "selected" : ""}>مؤجل</option><option value="لم يحدد" ${uiState.adminFilters.military === "لم يحدد" ? "selected" : ""}>لم يحدد</option></select></div>
      <div class="field"><label>السن</label><select name="age"><option value="">الكل</option><option value="18-25" ${uiState.adminFilters.age === "18-25" ? "selected" : ""}>18 - 25</option><option value="26-35" ${uiState.adminFilters.age === "26-35" ? "selected" : ""}>26 - 35</option><option value="36+" ${uiState.adminFilters.age === "36+" ? "selected" : ""}>36 فأكثر</option></select></div>
      <div class="field"><label>الحالة</label><select name="status"><option value="">الكل</option>${ADMIN_STATUSES.map((status) => `<option value="${escapeHtml(status)}" ${uiState.adminFilters.status === status ? "selected" : ""}>${escapeHtml(status)}</option>`).join("")}</select></div>
      <div class="field"><label>المنطقة الجغرافية</label><input name="governorate" placeholder="مثال: الزقازيق" value="${escapeHtml(uiState.adminFilters.governorate)}" /></div>
      <div class="field"><label>من تاريخ</label><input type="date" name="from" value="${escapeHtml(uiState.adminFilters.from)}" /></div>
      <div class="field"><label>إلى تاريخ</label><input type="date" name="to" value="${escapeHtml(uiState.adminFilters.to)}" /></div>
      <div class="field"><label>&nbsp;</label><button class="ghost-button" type="reset">إعادة ضبط</button></div>
    </form>
  `;
}

function renderApplicantDetails(app) {
  if (!app) return '<div class="empty-state">اختر طلبًا من الجدول لعرض التفاصيل الكاملة هنا.</div>';
  const internalNotes = app.internalNotes?.length ? app.internalNotes.map((note) => `<div class="timeline-item"><strong>${escapeHtml(note.user)}</strong><p class="small-note">${escapeHtml(note.text)}</p><span class="small-note">${formatDateTime(note.date)}</span></div>`).join("") : '<div class="empty-state">لا توجد ملاحظات داخلية حتى الآن.</div>';
  const documents = Object.entries(app.documents || {}).filter(([, meta]) => meta).map(([field, meta]) => `<div class="doc-card"><strong>${escapeHtml(REQUIRED_DOCS[field] || field)}</strong><p class="small-note">${escapeHtml(meta.name || "ملف مرفوع")}</p>${meta.key ? `<button class="mini-button primary" type="button" data-action="download-doc" data-doc-key="${escapeHtml(meta.key)}">تنزيل المستند</button>` : ""}</div>`).join("");
  return `
    <div class="detail-grid">
      <article class="detail-card"><div class="detail-header"><h3>البيانات الشخصية</h3><span class="status-pill status-${slugStatus(app.currentStatus)}">${escapeHtml(app.currentStatus)}</span></div><ul class="details-list"><li>رقم الطلب: ${escapeHtml(app.applicationNumber)}</li><li>الاسم: ${escapeHtml(app.personal.fullName)}</li><li>الرقم القومي: ${escapeHtml(app.personal.nationalId)}</li><li>السن: ${formatNumber(app.personal.age)}</li><li>العنوان: ${escapeHtml(app.personal.fullAddress)}</li><li>الموبايل: ${escapeHtml(app.contact.phone)}</li><li>الواتساب: ${escapeHtml(app.contact.whatsapp)}</li></ul></article>
      <article class="detail-card"><h3>المؤهل والخبرة</h3><ul class="details-list"><li>المؤهل: ${escapeHtml(app.education.qualification)}</li><li>نوع الشهادة: ${escapeHtml(app.education.certificateType)}</li><li>التخصص: ${escapeHtml(app.education.specialization)}</li><li>المدرسة / المعهد: ${escapeHtml(app.education.schoolName)}</li><li>سنة التخرج: ${escapeHtml(app.education.graduationYear)}</li><li>الخبرة: ${app.education.hasExperience === "نعم" ? `${escapeHtml(app.education.yearsOfExperience || "0")} سنوات` : "لا توجد"}</li></ul></article>
      <article class="detail-card"><h3>الوظيفة المطلوبة والتقييم</h3><ul class="details-list"><li>الرغبة الأولى: ${escapeHtml(app.preferences.firstJobChoice)}</li><li>الرغبة الثانية: ${escapeHtml(app.preferences.secondJobChoice || "لا توجد")}</li><li>نسبة اكتمال الملف: ${formatNumber(app.evaluation?.completion || 0)}%</li><li>التقييم المبدئي: ${formatNumber(app.evaluation?.matchingScore || 0)}%</li><li>البادج الحالي: ${escapeHtml(app.badge || "متابعة")}</li></ul><div class="completion-bar"><span style="width:${app.evaluation?.completion || 0}%"></span></div></article>
      <article class="detail-card"><h3>المستندات المرفوعة</h3><div class="documents-grid">${documents || '<div class="empty-state">لا توجد مستندات مرفوعة على هذا الجهاز.</div>'}</div></article>
      <article class="detail-card"><h3>سجل الحالة</h3><div class="timeline">${app.history?.map((item) => `<div class="timeline-item"><strong>${escapeHtml(item.status)}</strong><p class="small-note">${escapeHtml(item.note || "تم تحديث الحالة.")}</p><span class="small-note">${escapeHtml(item.user)} - ${formatDateTime(item.date)}</span></div>`).join("")}</div></article>
      <article class="detail-card"><h3>الملاحظات الداخلية</h3><div class="timeline">${internalNotes}</div></article>
      <article class="detail-card full" style="grid-column: 1 / -1; background: var(--gold-50); border: 1px dashed var(--gold-500);">
        <div class="detail-header"><h3>إرسال رسالة للمتقدم (رد عام يظهر للمواطن)</h3><span>💬</span></div>
        <div style="padding: 1rem;">
          <textarea id="adminPublicReplyText" placeholder="اكتب ردك أو استفسارك هنا ليظهر للمواطن في حسابه..." style="width: 100%; min-height: 100px; border-radius: 8px; border: 1px solid var(--gray-200); padding: 1rem; margin-bottom: 1rem; font-family: inherit; resize: vertical;"></textarea>
          <button class="button" type="button" data-action="admin-public-reply" data-id="${app.id}">إرسال الرد للمواطن</button>
        </div>
      </article>
    </div>
  `;
}

function renderApplicationsTable(session) {
  const applications = getFilteredApplications();
  const selected = getApplications().find((item) => item.id === uiState.selectedApplicationId);
  var rowsHtml = '';
  if (applications.length) {
    for (var i = 0; i < applications.length; i++) {
      var app = applications[i];
      var isSelected = app.id === uiState.selectedApplicationId;
      var actions = '<div class="app-actions-row">';
      actions += '<button class="mini-button primary" type="button" data-action="select-app" data-id="' + escapeHtml(app.id) + '">عرض التفاصيل</button>';
      if (can(session.role, "status")) actions += '<button class="mini-button warn" type="button" data-action="change-status" data-id="' + escapeHtml(app.id) + '">تغيير الحالة</button>';
      if (can(session.role, "edit")) actions += '<button class="mini-button" type="button" data-action="quick-edit-app" data-id="' + escapeHtml(app.id) + '">تعديل سريع</button>';
      if (can(session.role, "note")) actions += '<button class="mini-button" type="button" data-action="add-note" data-id="' + escapeHtml(app.id) + '">ملاحظة</button>';
      if (can(session.role, "print")) actions += '<button class="mini-button" type="button" data-action="print-app" data-id="' + escapeHtml(app.id) + '">طباعة</button>';
      if (session.role === "manager") actions += '<button class="mini-button danger" type="button" data-action="delete-app" data-id="' + escapeHtml(app.id) + '">حذف</button>';
      actions += '</div>';
      rowsHtml += '<tr class="' + (isSelected ? 'selected-row' : '') + '">'
        + '<td><strong>' + escapeHtml(app.applicationNumber) + '</strong></td>'
        + '<td>' + escapeHtml(app.personal.fullName) + '</td>'
        + '<td style="direction: ltr;">' + escapeHtml(app.contact.phone) + '</td>'
        + '<td>' + escapeHtml(app.preferences.firstJobChoice) + '</td>'
        + '<td>' + formatDate(app.createdAt) + '</td>'
        + '<td><span class="status-pill status-' + slugStatus(app.currentStatus) + '">' + escapeHtml(app.currentStatus) + '</span></td>'
        + '<td>' + actions + '</td>'
        + '</tr>';
    }
  } else {
    rowsHtml = '<tr><td colspan="7"><div class="empty-state">لا توجد نتائج مطابقة للفلاتر الحالية.</div></td></tr>';
  }
  return `
    <article class="table-card">
      <div class="table-header" style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
        <div>
          <h3 class="table-title">إدارة الطلبات</h3>
          <small style="color: var(--gray-500); font-size: 0.85rem;">عدد النتائج: ${formatNumber(applications.length)} طلب</small>
        </div>
        <div class="table-actions">${can(session.role, "export") ? '<button class="mini-button primary" type="button" data-action="export-csv">CSV</button><button class="mini-button primary" type="button" data-action="export-excel">Excel</button><button class="mini-button primary" type="button" data-action="export-pdf">PDF</button>' : ""}</div>
      </div>
      ${renderAdminFilterPanel()}
      <div class="table-wrap">
        <table>
          <thead><tr><th>رقم الطلب</th><th>الاسم</th><th>الهاتف</th><th>الوظيفة</th><th>التاريخ</th><th>الحالة</th><th>إجراءات</th></tr></thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
    </article>
    ${selected ? '<article class="table-card" style="margin-top: 2rem;"><div class="table-header"><h3 class="table-title">تفاصيل الطلب: ' + escapeHtml(selected.applicationNumber) + ' — ' + escapeHtml(selected.personal.fullName) + '</h3></div>' + renderApplicantDetails(selected) + '</article>' : '<article class="table-card" style="margin-top: 2rem;"><div class="table-header"><h3 class="table-title">تفاصيل المتقدم</h3></div><div class="empty-state" style="padding: 3rem;">اختر طلبًا من الجدول أعلاه لعرض التفاصيل الكاملة هنا.</div></article>'}
  `;
}

function renderInterviewsSection(session) {
  const applications = getApplications().filter((app) => app.currentStatus === "مقابلة شخصية" || app.currentStatus === "مقبول مبدئيًا");
  return `
    <article class="table-card">
      <div class="table-header"><h3 class="table-title">إدارة المقابلات</h3></div>
      <form id="interviewForm" class="fields-grid">
        <div class="field"><label>المتقدم</label><select name="applicationId" required><option value="">اختر المتقدم</option>${applications.map((app) => `<option value="${escapeHtml(app.id)}">${escapeHtml(app.applicationNumber)} - ${escapeHtml(app.personal.fullName)}</option>`).join("")}</select></div>
        <div class="field"><label>التاريخ</label><input type="date" name="date" required /></div>
        <div class="field"><label>الوقت</label><input type="time" name="time" required /></div>
        <div class="field"><label>المكان</label><input name="location" required /></div>
        <div class="field"><label>اسم المسؤول</label><input name="interviewer" required /></div>
        <div class="field full"><label>ملاحظات</label><textarea name="notes"></textarea></div>
        <div class="field full"><button class="button" type="submit">${can(session.role, "interview") || session.role === "manager" ? "حفظ موعد المقابلة وإرسال إشعار" : "حفظ"}</button></div>
      </form>
      <div class="table-wrap">
        <table>
          <thead><tr><th>رقم الطلب</th><th>الاسم</th><th>الوظيفة</th><th>التاريخ</th><th>الوقت</th><th>المكان</th><th>المسؤول</th><th>ملاحظات</th></tr></thead>
          <tbody>${applications.length ? applications.map((app) => `<tr><td>${escapeHtml(app.applicationNumber)}</td><td>${escapeHtml(app.personal.fullName)}</td><td>${escapeHtml(app.preferences.firstJobChoice)}</td><td>${app.interview?.date ? formatDate(app.interview.date) : "غير محدد"}</td><td>${escapeHtml(app.interview?.time || "غير محدد")}</td><td>${escapeHtml(app.interview?.location || "غير محدد")}</td><td>${escapeHtml(app.interview?.interviewer || "غير محدد")}</td><td>${escapeHtml(app.interview?.notes || "-")}</td></tr>`).join("") : '<tr><td colspan="8"><div class="empty-state">لا توجد مقابلات أو مرشحون للمقابلات حتى الآن.</div></td></tr>'}</tbody>
        </table>
      </div>
    </article>
  `;
}

function renderMissingDocsSection() {
  const missing = getApplications().filter((app) => app.missingDocuments?.length);
  return `
    <article class="table-card">
      <div class="table-header"><h3 class="table-title">إدارة المستندات الناقصة</h3></div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>رقم الطلب</th><th>الاسم</th><th>نوع المستند الناقص</th><th>الحالة</th><th>تنبيه المتقدم</th></tr></thead>
          <tbody>${missing.length ? missing.map((app) => `<tr><td>${escapeHtml(app.applicationNumber)}</td><td>${escapeHtml(app.personal.fullName)}</td><td>${app.missingDocuments.map((field) => escapeHtml(REQUIRED_DOCS[field])).join(" / ")}</td><td><span class="status-pill status-warning">بانتظار الاستكمال</span></td><td><button class="mini-button warn" type="button" data-action="notify-missing" data-id="${escapeHtml(app.id)}">إرسال تنبيه</button></td></tr>`).join("") : '<tr><td colspan="5"><div class="empty-state">لا توجد طلبات ناقصة حاليًا.</div></td></tr>'}</tbody>
        </table>
      </div>
    </article>
  `;
}

function renderJobsAdminSection(session) {
  const jobs = refreshJobsAgainstApplications();
  const editingJobId = uiState.editingJobId || "";
  const editingJob = editingJobId ? jobs.find(j => j.id === editingJobId) : null;

  return `
    <article class="table-card">
      <div class="table-header"><h3 class="table-title">${editingJob ? 'تعديل وظيفة' : 'إضافة وظيفة جديدة'}</h3></div>
      ${session.role === "manager" ? `
        <form id="jobForm" class="fields-grid">
          ${editingJob ? `<input type="hidden" name="id" value="${editingJob.id}" />` : ''}
          <div class="field"><label>اسم الوظيفة</label><input name="title" value="${editingJob ? escapeHtml(editingJob.title) : ''}" required /></div>
          <div class="field"><label>أيقونة (إيموجي)</label><input name="icon" value="${editingJob ? escapeHtml(editingJob.icon) : '🛠'}" required /></div>
          <div class="field full">
            <label>صورة الوظيفة</label>
            <div style="display: flex; gap: 1rem; align-items: center;">
              <input name="image" id="jobImageInput" value="${editingJob ? escapeHtml(editingJob.image) : ''}" placeholder="URL الصورة" style="flex: 1;" />
              <input type="file" accept="image/*" data-action="upload-job-image" style="width: 200px;" />
            </div>
            <p class="small-note">يمكنك إدخال رابط مباشر أو رفع صورة جديدة من جهازك.</p>
          </div>
          <div class="field full"><label>نبذة مختصرة</label><textarea name="summary" required>${editingJob ? escapeHtml(editingJob.summary) : ''}</textarea></div>
          <div class="field full"><label>الشروط الأساسية (افصل بـ /)</label><textarea name="conditions" placeholder="شرط 1 / شرط 2">${editingJob ? editingJob.conditions.join(" / ") : ''}</textarea></div>
          <div class="field full"><label>المميزات (افصل بـ /)</label><textarea name="benefits" placeholder="ميزة 1 / ميزة 2">${editingJob && editingJob.benefits ? editingJob.benefits.join(" / ") : ''}</textarea></div>
          <div class="field"><label>العدد المطلوب</label><input type="number" name="capacity" value="${editingJob ? editingJob.capacity : ''}" required /></div>
          <div class="field"><label>حالة الوظيفة</label><select name="status"><option value="مفتوحة" ${editingJob?.status === "مفتوحة" ? 'selected' : ''}>مفتوحة</option><option value="مغلقة" ${editingJob?.status === "مغلقة" ? 'selected' : ''}>مغلقة</option></select></div>
          <div class="field"><label>فرصة جديدة؟</label><select name="isNew"><option value="true" ${editingJob?.isNew ? 'selected' : ''}>نعم</option><option value="false" ${!editingJob?.isNew ? 'selected' : ''}>لا</option></select></div>
          <div class="field full">
            <button class="button" type="submit">${editingJob ? 'تحديث البيانات' : 'إضافة الوظيفة'}</button>
            ${editingJob ? `<button class="ghost-button" type="button" data-action="cancel-edit-job">إلغاء التعديل</button>` : ''}
          </div>
        </form>
      ` : ""}
      <div class="cards-grid">
        ${jobs.map((job) => `
          <article class="job-card">
            <div class="job-image" style="background-image: url('${job.image || ''}')"></div>
            <div class="job-header">
              <div class="job-title-wrap">
                <span class="job-icon">${job.icon}</span>
                <div>
                  <h3>${escapeHtml(job.title)}</h3>
                  <div class="badge-row">
                    <span class="status-pill status-${job.status === "مفتوحة" ? "open" : "closed"}">${escapeHtml(job.status)}</span>
                    ${job.isNew ? '<span class="badge">جديدة</span>' : ""}
                  </div>
                </div>
              </div>
            </div>
            <div class="job-body">
              <p>${escapeHtml(job.summary)}</p>
              <div class="meta-row">
                <span class="small-badge">العدد: ${formatNumber(job.capacity)}</span>
                <span class="small-badge">المتقدمين: ${formatNumber(job.filledCount || 0)}</span>
              </div>
            </div>
            ${session.role === "manager" ? `
              <div class="button-row">
                <button class="mini-button primary" type="button" data-action="edit-job-ui" data-job-id="${escapeHtml(job.id)}">تعديل</button>
                <button class="mini-button warn" type="button" data-action="toggle-job-status" data-job-id="${escapeHtml(job.id)}">${job.status === "مفتوحة" ? "إغلاق" : "فتح"}</button>
                <button class="mini-button danger" type="button" data-action="delete-job" data-job-id="${escapeHtml(job.id)}">حذف</button>
              </div>
            ` : ""}
          </article>
        `).join("")}
      </div>
    </article>
  `;
}


function renderAdminShell() {
  const session = getSession();
  if (!session) return renderLoginPage();
  if (session.role === "citizen") {
    showToast("عفواً، لا تملك صلاحية الوصول لهذه الصفحة.", "warning");
    setRoute("home");
    return renderHomePage();
  }
  const applications = getApplications().map((app) => ({ ...app, evaluation: { completion: computeCompletion(app), matchingScore: computeMatchingScore(app) }, missingDocuments: getMissingDocuments(app), badge: determineBadge(app) }));
  saveApplications(applications);
  const unreadCount = getNotifications().filter((item) => !item.read).length;
  let content = "";
  if (uiState.adminTab === "dashboard") {
    content = `${renderDashboardStats(applications)}${renderApplicationsChart(applications)}${renderNotificationsPanel()}<article class="table-card"><div class="table-header"><h3 class="table-title">آخر الطلبات المضافة</h3></div><div class="table-wrap"><table><thead><tr><th>رقم الطلب</th><th>الاسم</th><th>الوظيفة</th><th>الحالة</th><th>تاريخ التقديم</th></tr></thead><tbody>${applications.slice().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 6).map((app) => `<tr><td>${escapeHtml(app.applicationNumber)}</td><td>${escapeHtml(app.personal.fullName)}</td><td>${escapeHtml(app.preferences.firstJobChoice)}</td><td><span class="status-pill status-${slugStatus(app.currentStatus)}">${escapeHtml(app.currentStatus)}</span></td><td>${formatDateTime(app.createdAt)}</td></tr>`).join("")}</tbody></table></div></article>`;
  } else if (uiState.adminTab === "applications") {
    content = renderApplicationsTable(session);
  } else if (uiState.adminTab === "interviews") {
    content = renderInterviewsSection(session);
  } else if (uiState.adminTab === "documents") {
    content = renderMissingDocsSection();
  } else if (uiState.adminTab === "settings") {
    content = renderSiteSettingsSection(session);
  } else if (uiState.adminTab === "users") {
    content = renderUsersSection(session);
  } else if (uiState.adminTab === "support") {
    content = renderSupportSection(session);
  } else {
    content = renderJobsAdminSection(session);
  }
  return `
    ${renderPageHero("لوحة تحكم الإدارة", "إدارة الطلبات، الفرز، التقييم، التصدير، المقابلات، والوظائف من واجهة عربية متجاوبة.")}
    <section class="admin-shell">
      <div class="admin-container admin-grid">
        <aside class="admin-sidebar">
          <div class="admin-user"><strong>${escapeHtml(session.fullName)}</strong><span>${escapeHtml(ROLE_LABELS[session.role] || session.role)}</span><span>إشعارات غير مقروءة: ${formatNumber(unreadCount)}</span></div>
          <div class="side-menu">
            <button class="side-link ${uiState.adminTab === "dashboard" ? "active" : ""}" type="button" data-action="admin-tab" data-tab="dashboard">الداشبورد الرئيسية</button>
            <button class="side-link ${uiState.adminTab === "applications" ? "active" : ""}" type="button" data-action="admin-tab" data-tab="applications">إدارة الطلبات</button>
            <button class="side-link ${uiState.adminTab === "interviews" ? "active" : ""}" type="button" data-action="admin-tab" data-tab="interviews">إدارة المقابلات</button>
            <button class="side-link ${uiState.adminTab === "documents" ? "active" : ""}" type="button" data-action="admin-tab" data-tab="documents">المستندات الناقصة</button>
            <button class="side-link ${uiState.adminTab === "jobs" ? "active" : ""}" type="button" data-action="admin-tab" data-tab="jobs">إدارة الوظائف</button>
            <button class="side-link ${uiState.adminTab === "support" ? "active" : ""}" type="button" data-action="admin-tab" data-tab="support">الدعم والرسائل</button>
            <button class="side-link ${uiState.adminTab === "users" ? "active" : ""}" type="button" data-action="admin-tab" data-tab="users">إدارة المستخدمين</button>
            <button class="side-link ${uiState.adminTab === "settings" ? "active" : ""}" type="button" data-action="admin-tab" data-tab="settings">إعدادات الموقع</button>
            <button class="side-link" type="button" data-action="logout-admin">تسجيل الخروج</button>
          </div>
        </aside>
        <div class="admin-main">${content}</div>
      </div>
    </section>
  `;
}

function getSiteSettings() {
  const defaults = {
    siteName: "منظومة التوظيف الرقمية (الزقازيق والقنايات)",
    siteDescription: "بوابة التوظيف المفتوحة لأبناء الزقازيق والقنايات برعاية د. محمد الصالحي",
    patronName: "الدكتور محمد الصالحي",
    patronTitle: "عضو مجلس النواب",
    whatsappPhone: "01022104948",
    followUpPhone: "01065584603",
    email: "support@zag-jobs.gov.eg",
    primaryColor: "#0d2340",
    accentColor: "#d4a63c",
    footerText: "جميع الحقوق محفوظة — منظومة التوظيف الرقمية (الزقازيق والقنايات)",
    slides: [
      {
        id: "slide-1",
        title: "النائب الدكتور محمد الصالحي – عضو مجلس النواب",
        subtitle: "أحد القيادات البرلمانية البارزة بمحافظة الشرقية، يمتلك خبرة كبيرة في العمل العام وخدمة المواطنين. يسعى دائمًا لدعم التنمية، تحسين الخدمات، وتوفير فرص العمل، مع تواصل مباشر ومستمر مع أبناء دائرته لتحقيق احتياجاتهم وبناء مستقبل أفضل.",
        type: "official",
        image: "https://elsalhyoffice.com/wp-content/uploads/2023/12/dr-elsalhi.jpg",
        links: [
          { text: "المكتب السياسي", url: "https://elsalhyoffice.com/" },
          { text: "الموقع الرسمي", url: "https://dr-elsalhi.com/" }
        ]
      },
      {
        id: "slide-2",
        title: "منظومة التوظيف الرقمية",
        subtitle: "بوابة ذكية تهدف لتوفير فرص عمل حقيقية وربط الكوادر الفنية بالشركات والمصانع بكل شفافية وعدالة.",
        type: "portal",
        image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop",
        links: [
          { text: "ابدأ التقديم", url: "#apply" },
          { text: "استعراض الوظائف", url: "#jobs" }
        ]
      }
    ],
    statsConfig: {
      openJobs: { mode: "auto", manualValue: 120 },
      totalApps: { mode: "auto", manualValue: 4500 },
      accepted: { mode: "auto", manualValue: 850 },
      pending: { mode: "auto", manualValue: 320 }
    }
  };
  const stored = readJson(STORAGE_KEYS.siteSettings, defaults);
  return { ...defaults, ...stored };
}

async function saveSiteSettings(settings) {
  await writeJson(STORAGE_KEYS.siteSettings, settings);
}

function renderSiteSettingsSection(session) {
  if (session.role !== "manager") return '<div class="empty-state">ليس لديك صلاحية تعديل الإعدادات.</div>';
  const s = getSiteSettings();
  return `
    <article class="table-card">
      <div class="table-header"><h3 class="table-title">إعدادات الموقع العامة</h3></div>
      <form id="siteSettingsForm" class="settings-grid" style="padding: 1.5rem;">
        <div class="settings-card">
          <div class="settings-card-header">📝 البيانات الأساسية</div>
          <div class="settings-card-body">
            <div class="field"><label>اسم المنصة</label><input name="siteName" value="${escapeHtml(s.siteName)}" /></div>
            <div class="field"><label>وصف المنصة</label><textarea name="siteDescription" rows="2">${escapeHtml(s.siteDescription)}</textarea></div>
            <div class="field"><label>اسم الراعي</label><input name="patronName" value="${escapeHtml(s.patronName)}" /></div>
            <div class="field"><label>لقب الراعي</label><input name="patronTitle" value="${escapeHtml(s.patronTitle)}" /></div>
          </div>
        </div>
        <div class="settings-card">
          <div class="settings-card-header">📞 بيانات التواصل</div>
          <div class="settings-card-body">
            <div class="field"><label>رقم واتساب الاستفسارات</label><input name="whatsappPhone" value="${escapeHtml(s.whatsappPhone)}" /></div>
            <div class="field"><label>رقم المتابعة</label><input name="followUpPhone" value="${escapeHtml(s.followUpPhone)}" /></div>
            <div class="field"><label>البريد الإلكتروني</label><input name="email" value="${escapeHtml(s.email)}" /></div>
          </div>
        </div>
        <div class="settings-card">
          <div class="settings-card-header">🎨 الألوان والمظهر</div>
          <div class="settings-card-body">
            <div class="field"><label>اللون الرئيسي <span class="color-preview" style="background: ${escapeHtml(s.primaryColor)}"></span></label><input name="primaryColor" type="color" value="${escapeHtml(s.primaryColor)}" /></div>
            <div class="field"><label>اللون الذهبي <span class="color-preview" style="background: ${escapeHtml(s.accentColor)}"></span></label><input name="accentColor" type="color" value="${escapeHtml(s.accentColor)}" /></div>
          </div>
        </div>
        <div class="settings-card">
          <div class="settings-card-header">📊 إدارة الإحصائيات (تلقائي / يدوي)</div>
          <div class="settings-card-body">
            <div class="stats-config-grid" style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
              ${Object.entries(s.statsConfig).map(([key, config]) => `
                <div class="field" style="border: 1px solid var(--gray-100); padding: 0.8rem; border-radius: 8px;">
                  <label style="font-weight: 700; margin-bottom: 0.5rem; display: block;">${translateStat(key)}</label>
                  <select name="statMode_${key}" style="margin-bottom: 0.5rem; width: 100%;">
                    <option value="auto" ${config.mode === "auto" ? "selected" : ""}>تلقائي (من السيستم)</option>
                    <option value="manual" ${config.mode === "manual" ? "selected" : ""}>يدوي (القيمة بالأسفل)</option>
                  </select>
                  <input type="number" name="statValue_${key}" value="${config.manualValue}" placeholder="القيمة اليدوية" style="width: 100%;" />
                </div>
              `).join("")}
            </div>
          </div>
        </div>
        <div class="settings-card" style="grid-column: 1 / -1;">
          <div class="settings-card-header">🖼️ إدارة السلايدر (الواجهة الرئيسية)</div>
          <div class="settings-card-body">
            <div id="slidesConfigContainer" class="slides-config-list">
              ${s.slides.map((slide, index) => `
                <div class="slide-edit-box draggable-slide" draggable="true" data-index="${index}" style="background: var(--gray-50); padding: 1.5rem; border-radius: 12px; margin-bottom: 1rem; border: 1px solid var(--gray-200); cursor: move;">
                  <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                    <div style="display: flex; align-items: center; gap: 0.8rem;">
                      <span class="drag-handle" style="font-size: 1.5rem; color: var(--gray-400); cursor: grab;">☰</span>
                      <h4 style="margin: 0;">سلايد #${index + 1}</h4>
                    </div>
                    <button type="button" class="mini-button danger" data-action="delete-slide" data-index="${index}">حذف</button>
                  </div>
                  <div class="fields-grid" style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                    <div class="field"><label>العنوان</label><input name="slideTitle_${index}" value="${escapeHtml(slide.title)}" /></div>
                    <div class="field"><label>النوع</label><select name="slideType_${index}"><option value="official" ${slide.type === "official" ? "selected" : ""}>رسمي (صورة الراعي)</option><option value="portal" ${slide.type === "portal" ? "selected" : ""}>عام (خلفية المنظومة)</option></select></div>
                    <div class="field full"><label>النص التفصيلي</label><textarea name="slideSubtitle_${index}" rows="3">${escapeHtml(slide.subtitle)}</textarea></div>
                    <div class="field full" style="margin-top: 1rem;">
                      <label>صورة السلايد</label>
                      <div style="display: flex; gap: 1rem; align-items: center;">
                        <input name="slideImage_${index}" id="slideImageInput_${index}" value="${escapeHtml(slide.image || "")}" placeholder="URL الصورة" style="flex: 1;" />
                        <input type="file" accept="image/*" data-action="upload-slide-image" data-index="${index}" style="width: 200px;" />
                      </div>
                      <p class="small-note">يمكنك إدخال رابط مباشر أو رفع صورة جديدة من جهازك.</p>
                    </div>
                    <!-- Slide Buttons -->
                    <div class="field"><label>نص الزر الأول</label><input name="slideLinkText1_${index}" value="${escapeHtml(slide.links?.[0]?.text || "")}" placeholder="مثل: الموقع الرسمي" /></div>
                    <div class="field"><label>رابط الزر الأول</label><input name="slideLinkUrl1_${index}" value="${escapeHtml(slide.links?.[0]?.url || "")}" placeholder="مثل: https://..." /></div>
                    <div class="field"><label>نص الزر الثاني</label><input name="slideLinkText2_${index}" value="${escapeHtml(slide.links?.[1]?.text || "")}" placeholder="مثل: ابدأ التقديم" /></div>
                    <div class="field"><label>رابط الزر الثاني</label><input name="slideLinkUrl2_${index}" value="${escapeHtml(slide.links?.[1]?.url || "")}" placeholder="مثل: #apply" /></div>
                  </div>
                </div>
              `).join("")}
            </div>
            <button type="button" class="button" data-action="add-slide" style="width: 100%;">+ إضافة سلايد جديد</button>
          </div>
        </div>
        <div class="settings-card" style="grid-column: 1 / -1;">
          <div class="settings-card-header">📄 نصوص إضافية</div>
          <div class="settings-card-body">
            <div class="field"><label>نص الفوتر</label><textarea name="footerText" rows="2">${escapeHtml(s.footerText)}</textarea></div>
          </div>
        </div>
        <div style="grid-column: 1 / -1; padding-top: 1rem;">
          <button class="button primary-gold" type="submit" style="min-width: 200px;">حفظ التعديلات بالكامل</button>
        </div>
      </form>
    </article>
  `;
}

function translateStat(key) {
  const map = { openJobs: "وظائف مفتوحة", totalApps: "إجمالي الطلبات", accepted: "مقبول / مقابلة", pending: "قيد المراجعة" };
  return map[key] || key;
}

function renderUsersSection(session) {
  if (session.role !== "manager") return '<div class="empty-state">ليس لديك صلاحية إدارة المستخدمين.</div>';
  const admins = getAdmins();
  const citizens = readJson(STORAGE_KEYS.citizens, []);

  return `
    <article class="table-card">
      <div class="table-header" style="display: flex; justify-content: space-between; align-items: center;">
        <h3 class="table-title">المديرون والموظفون</h3>
        <button class="mini-button primary" type="button" data-action="add-admin">+ إضافة مسؤول</button>
      </div>
      <div class="table-wrap">
        <table class="users-table-mini">
          <thead><tr><th>الاسم</th><th>رقم الدخول</th><th>الدور</th><th>الحالة</th><th>إجراءات</th></tr></thead>
          <tbody>
            ${admins.map(function(a) { return '<tr><td><strong>' + escapeHtml(a.fullName) + '</strong></td><td>' + escapeHtml(a.username) + '</td><td><span class="role-badge ' + a.role + '">' + escapeHtml(ROLE_LABELS[a.role] || a.role) + '</span></td><td>' + (a.activeStatus ? '<span style="color: #16a34a; font-weight: 700;">فعّال</span>' : '<span style="color: #dc2626; font-weight: 700;">معطّل</span>') + '</td><td><div class="table-actions"><button class="mini-button info" type="button" data-action="edit-admin" data-id="' + escapeHtml(a.id) + '">تعديل</button><button class="mini-button warn" type="button" data-action="toggle-admin-status" data-id="' + escapeHtml(a.id) + '">' + (a.activeStatus ? 'تعطيل' : 'تفعيل') + '</button><button class="mini-button danger" type="button" data-action="delete-admin" data-id="' + escapeHtml(a.id) + '">حذف</button></div></td></tr>'; }).join("")}
          </tbody>
        </table>
      </div>
    </article>

    <article class="table-card" style="margin-top: 2rem;">
      <div class="table-header"><h3 class="table-title">المواطنون المسجلون (${formatNumber(citizens.length)})</h3></div>
      <div class="table-wrap">
        <table class="users-table-mini">
          <thead><tr><th>الاسم</th><th>الرقم القومي</th><th>الهاتف</th><th>العنوان</th><th>إجراءات</th></tr></thead>
          <tbody>
            ${citizens.length ? citizens.map(function(c) { return '<tr><td><strong>' + escapeHtml(c.fullName) + '</strong></td><td>' + escapeHtml(c.nationalId) + '</td><td>' + escapeHtml(c.phone) + '</td><td>' + escapeHtml(c.address || '-') + '</td><td><div class="table-actions"><button class="mini-button info" type="button" data-action="send-user-msg" data-id="' + escapeHtml(c.nationalId) + '">رسالة</button><button class="mini-button info" type="button" data-action="edit-citizen" data-id="' + escapeHtml(c.nationalId) + '">تعديل</button><button class="mini-button danger" type="button" data-action="delete-citizen" data-id="' + escapeHtml(c.nationalId) + '">حذف</button></div></td></tr>'; }).join("") : '<tr><td colspan="5"><div class="empty-state">لم يتم تسجيل أي مواطنين حتى الآن.</div></td></tr>'}
          </tbody>
        </table>
      </div>
    </article>
  `;
}

function renderSupportSection(session) {
  const inquiries = getInquiries();
  return `
    <article class="table-card">
      <div class="table-header">
        <h3 class="table-title">رسائل التواصل والاستفسارات (${formatNumber(inquiries.length)})</h3>
      </div>
      <div class="table-wrap">
        <table class="users-table-mini">
          <thead>
            <tr>
              <th>المُرسل</th>
              <th>رقم الهاتف</th>
              <th>الموضوع</th>
              <th>الرسالة</th>
              <th>التاريخ</th>
              <th>إجراءات</th>
            </tr>
          </thead>
          <tbody>
            ${inquiries.length ? inquiries.map(inq => `
              <tr>
                <td><strong>${escapeHtml(inq.name)}</strong></td>
                <td>${escapeHtml(inq.phone)}</td>
                <td><span class="badge" style="background: var(--gold-50); color: var(--gold-600);">${escapeHtml(inq.subject)}</span></td>
                <td><div style="max-width: 300px; white-space: normal; font-size: 0.85rem;">${escapeHtml(inq.message)}</div></td>
                <td><small>${formatDateTime(inq.createdAt)}</small></td>
                <td>
                  <div class="table-actions">
                    <button class="mini-button info" type="button" data-action="reply-inquiry" data-phone="${escapeHtml(inq.phone)}">رد (واتساب)</button>
                    <button class="mini-button danger" type="button" data-action="delete-inquiry" data-id="${escapeHtml(inq.id)}">حذف</button>
                  </div>
                </td>
              </tr>
            `).join("") : '<tr><td colspan="6"><div class="empty-state">لا توجد رسائل تواصل حالياً.</div></td></tr>'}
          </tbody>
        </table>
      </div>
    </article>
  `;
}

async function changeApplicationStatus(appId) {
  const apps = getApplications();
  const index = apps.findIndex((item) => item.id === appId);
  if (index === -1) return;
  
  const currentStatus = apps[index].currentStatus;
  const statusOptions = ADMIN_STATUSES.map(s => `<option value="${s}" ${s === currentStatus ? 'selected' : ''}>${s}</option>`).join("");
  
  const modalBody = `
    <div class="field">
      <label>اختر الحالة الجديدة:</label>
      <select id="newStatusSelect" class="input-full">${statusOptions}</select>
    </div>
    <div class="field" style="margin-top: 1rem;">
      <label>ملاحظة تظهر للمواطن (رد الإدارة):</label>
      <textarea id="publicNoteText" class="input-full" style="min-height: 80px;">${apps[index].publicNote || ""}</textarea>
    </div>
  `;
  
  openCustomModal("تحديث حالة الطلب", modalBody, async () => {
    const newStatus = document.getElementById("newStatusSelect").value;
    const publicNote = document.getElementById("publicNoteText").value;
    const session = getSession();
    
    apps[index].currentStatus = newStatus;
    apps[index].publicNote = publicNote;
    apps[index].history.push(createHistoryEntry(newStatus, session?.fullName || "الإدارة", publicNote));
    apps[index].badge = determineBadge(apps[index]);
    
    await saveApplications(apps);
    addNotification("تغيير حالة طلب", `تم تحديث حالة الطلب ${apps[index].applicationNumber} إلى ${newStatus}.`, "warning", apps[index].personal.nationalId);
    refreshJobsAgainstApplications();
    showToast("تم تحديث حالة الطلب بنجاح.");
    renderApp();
  });
}

async function adminPublicReply(appId) {
  const apps = getApplications();
  const index = apps.findIndex((item) => item.id === appId);
  if (index === -1) return;
  const text = document.getElementById("adminPublicReplyText")?.value;
  if (!text) { showToast("يرجى كتابة نص الرسالة أولاً.", "warning"); return; }
  
  const session = getSession();
  apps[index].history.push({
    status: "رسالة من الإدارة",
    user: session?.fullName || "الإدارة",
    note: text,
    date: new Date().toISOString()
  });
  
  await saveApplications(apps);
  showToast("تم إرسال الرسالة للمواطن بنجاح.");
  renderApp();
}

async function citizenAddNote(appId) {
  const apps = getApplications();
  const index = apps.findIndex((item) => item.id === appId);
  if (index === -1) return;
  const text = document.getElementById("citizenNoteText")?.value;
  if (!text) { showToast("يرجى كتابة ملحوظتك أولاً.", "warning"); return; }
  
  const session = getSession();
  apps[index].history.push({
    status: "استفسار من المتقدم",
    user: session?.fullName || "المتقدم",
    note: text,
    date: new Date().toISOString()
  });
  
  await saveApplications(apps);
  showToast("تم إرسال ملحوظتك للإدارة.");
  renderApp();
}

function openCustomModal(title, body, onConfirm) {
  const overlay = document.createElement("div");
  overlay.className = "custom-modal-overlay";
  overlay.innerHTML = `
    <div class="custom-modal">
      <div class="modal-header">
        <h3 style="margin:0">${title}</h3>
        <button type="button" class="close-modal" style="background:none; border:none; color:white; font-size:1.5rem; cursor:pointer;">&times;</button>
      </div>
      <div class="modal-body">${body}</div>
      <div class="modal-footer">
        <button class="ghost-button" data-modal-close>إلغاء</button>
        <button class="button" id="modalConfirmBtn">تأكيد الحفظ</button>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);
  
  const close = () => overlay.remove();
  overlay.querySelector(".close-modal").onclick = close;
  overlay.querySelector("[data-modal-close]").onclick = close;
  overlay.querySelector("#modalConfirmBtn").onclick = () => { onConfirm(); close(); };
  overlay.onclick = (e) => { if (e.target === overlay) close(); };
}

function showNotificationsModal() {
  const session = getSession();
  const notifications = getUserNotifications(session);
  const unread = notifications.filter(n => !n.read);
  
  const content = notifications.length > 0 
    ? `<div class="notif-modal-list">
        ${notifications.slice(0, 10).map(n => `
          <div class="notif-modal-item ${!n.read ? 'unread' : ''}" style="padding: 1rem; border-bottom: 1px solid var(--gray-100); ${!n.read ? 'background: var(--gold-50);' : ''}">
            <div style="display: flex; justify-content: space-between; align-items: flex-start;">
              <strong>${escapeHtml(n.title)}</strong>
              <small style="color: var(--gray-500);">${formatDateTime(n.createdAt)}</small>
            </div>
            <p style="margin: 0.5rem 0 0; font-size: 0.9rem;">${escapeHtml(n.body || n.message)}</p>
          </div>
        `).join("")}
      </div>`
    : '<div class="empty-state">لا توجد إشعارات حالياً.</div>';
    
  openCustomModal("التنبيهات والإشعارات", content, async () => {
    await markNotificationsRead();
  });
  
  // Change "Confirm" button text to "Mark all as read"
  const btn = document.getElementById("modalConfirmBtn");
  if (btn) btn.textContent = "تحديد الكل كمقروء";
}

async function editAdmin(id) {
  const admins = getAdmins();
  const admin = admins.find(a => a.id === id);
  if (!admin) return;
  
  const newName = window.prompt("تعديل اسم المسؤول:", admin.fullName);
  if (newName === null) return;
  const newUsername = window.prompt("تعديل رقم الدخول (اليوزرنيم):", admin.username);
  if (newUsername === null) return;
  const newPassword = window.prompt("تعديل كلمة المرور (اترك فارغاً للإبقاء على الحالية):", "");
  const newRole = window.prompt("تعديل الدور (manager أو reviewer):", admin.role);
  if (newRole === null) return;

  admin.fullName = newName || admin.fullName;
  admin.username = newUsername || admin.username;
  if (newPassword) admin.password = newPassword;
  admin.role = newRole || admin.role;

  await writeJson(STORAGE_KEYS.admins, admins);
  showToast("تم تحديث بيانات المسؤول بنجاح.");
  renderApp();
}

async function editCitizen(nationalId) {
  const citizens = readJson(STORAGE_KEYS.citizens, []);
  const citizen = citizens.find(c => c.nationalId === nationalId);
  if (!citizen) return;

  const newName = window.prompt("تعديل اسم المواطن:", citizen.fullName);
  if (newName === null) return;
  const newPhone = window.prompt("تعديل رقم الهاتف:", citizen.phone);
  if (newPhone === null) return;
  const newAddress = window.prompt("تعديل العنوان:", citizen.address);
  if (newAddress === null) return;

  citizen.fullName = newName || citizen.fullName;
  citizen.phone = newPhone || citizen.phone;
  citizen.address = newAddress || citizen.address;

  await writeJson(STORAGE_KEYS.citizens, citizens);
  showToast("تم تحديث بيانات المواطن بنجاح.");
  renderApp();
}

function renderGuidePage() {
  const steps = [
    {
      icon: "✨", num: "01", title: "مرحباً بكم في المنظومة الرقمية",
      desc: "نحن هنا لمساعدتكم في الوصول لأفضل فرص العمل المتاحة في دائرة الزقازيق والقنايات بكل سهولة وشفافية.",
      features: ["نظام ذكي للربط بالوظائف", "خصوصية كاملة للبيانات", "متابعة لحظية للطلبات"]
    },
    {
      icon: "📝", num: "02", title: "إنشاء حسابك الشخصي",
      desc: "ابدأ بإنشاء حسابك لإدارة طلباتك. بياناتك تُحفظ بأمان وتُستخدم لتسهيل ملء طلبات التوظيف المستقبلية.",
      features: ["تسجيل برقمك القومي", "حفظ السيرة الذاتية", "تعديل البيانات في أي وقت"]
    },
    {
      icon: "💼", num: "03", title: "تصفح والتقديم على الوظائف",
      desc: "اطلع على قائمة الوظائف المفتوحة وشروطها ومزاياها. يمكنك التقديم مباشرة عبر خطوات بسيطة ومنظمة.",
      features: ["فلترة متقدمة للوظائف", "تفاصيل كاملة لكل فرصة", "التقديم بضغطة زر"]
    },
    {
      icon: "📋", num: "04", title: "رحلة التقديم الرقمية",
      desc: "نظام تقديم مكون من 7 خطوات يضمن دقة بياناتك. يمكنك حفظ مسودة والعودة إليها لاحقاً لإكمالها.",
      features: ["حفظ تلقائي للبيانات", "رفع المستندات إلكترونياً", "مراجعة شاملة قبل الإرسال"]
    },
    {
      icon: "🔍", num: "05", title: "متابعة حالة الطلب",
      desc: "استخدم رقم الطلب لمتابعة تقدمك. ستصلك إشعارات فورية بكل مرحلة: المراجعة، قبول مبدئي، أو موعد مقابلة.",
      features: ["إشعارات لحظية", "تواصل مباشر مع الإدارة", "جدول مواعيد المقابلات"]
    },
    {
      icon: "🤝", num: "06", title: "المقابلة والقبول النهائي",
      desc: "نهدف لتحويل طلبك إلى فرصة عمل حقيقية. بالتوفيق في رحلتك المهنية برعاية د. محمد الصالحي.",
      features: ["توجيه مهني مختص", "شفافية في الاختيار", "دعم كامل حتى التعيين"]
    }
  ];

  const current = uiState.guideStep || 0;
  const step = steps[current];

  return `
    ${renderPageHero("شرح المنظومة الرقمية", "دليل تفاعلي للتعرف على مميزات وكيفية استخدام منصة توظيف الزقازيق والقنايات")}
    <section class="section" style="background: var(--gray-50); padding: 2rem 0;">
      <div class="section-inner">
        <div class="guide-presentation">
          <div class="guide-slides-container">
            ${steps.map((s, idx) => `
              <div class="guide-slide ${idx === current ? 'active' : ''}">
                <div class="guide-slide-num">الخطوة ${s.num}</div>
                <div class="guide-slide-icon">${s.icon}</div>
                <h2 class="guide-slide-title">${escapeHtml(s.title)}</h2>
                <p class="guide-slide-desc">${escapeHtml(s.desc)}</p>
                <div class="guide-feature-box">
                  ${s.features.map(f => `<div class="guide-feature-item"><span>✓</span> ${escapeHtml(f)}</div>`).join("")}
                </div>
              </div>
            `).join("")}
          </div>
          
          <div class="guide-controls">
            <button class="button ${current === 0 ? 'ghost-button' : ''}" 
                    data-action="guide-prev" 
                    ${current === 0 ? 'disabled' : ''} 
                    style="min-width: 120px;">السابق</button>
            <div class="guide-progress">
              ${steps.map((_, idx) => `
                <div class="guide-dot ${idx === current ? 'active' : ''}" data-action="guide-go-to" data-step="${idx}"></div>
              `).join("")}
            </div>
            <button class="button primary-gold" 
                    data-action="${current === steps.length - 1 ? 'guide-start' : 'guide-next'}" 
                    style="min-width: 120px;">
              ${current === steps.length - 1 ? 'ابدأ الاستخدام' : 'التالي'}
            </button>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderCurrentRoute() {
  if (uiState.route === "home") return renderHomePage();
  if (uiState.route === "jobs") return renderJobsPage(() => true, "جميع الوظائف المتاحة", "اعرض الوظائف الفنية المفتوحة حاليًا، وابدأ التقديم مباشرة من البطاقة المناسبة.");
  if (uiState.route === "new-opportunities") return renderJobsPage((job) => job.isNew && job.status === "مفتوحة", "الفرص الجديدة", "الوظائف المضافة حديثًا والمتاحة حاليًا للتقديم.");
  if (uiState.route === "closed-jobs") return renderJobsPage((job) => job.status !== "مفتوحة", "الوظائف المغلقة", "الوظائف التي تم إغلاق التقديم عليها أو اكتمل العدد المطلوب لها.");
  if (uiState.route === "apply") return renderApplyPage();
  if (uiState.route === "status") return renderStatusPage();
  if (uiState.route === "contact") return renderContactPage();
  if (uiState.route === "privacy") return renderPrivacyPage();
  if (uiState.route === "login") return renderLoginPage();
  if (uiState.route === "register") return renderRegisterPage();
  if (uiState.route === "profile") return renderProfilePage();
  if (uiState.route === "info") return renderInfoPage();
  if (uiState.route === "guide") return renderGuidePage();
  return renderAdminShell();
}

function renderApp() {
  uiState.route = getCurrentRoute();
  root.innerHTML = `${renderHeader()}${renderCurrentRoute()}${renderFooter()}`;
  if (uiState.route === "home") {
    initStatsAnimation();
    initHeroSlider();
  }
}

let heroSliderInterval = null;
function initHeroSlider() {
  if (heroSliderInterval) clearInterval(heroSliderInterval);
  const slider = document.getElementById("heroSlider");
  if (!slider) return;
  const slides = slider.querySelectorAll(".hero-slide-item");
  const dots = slider.querySelectorAll(".slider-dot");
  if (slides.length < 2) return;
  let current = 0;

  function goToSlide(index) {
    slides[current].classList.remove("active");
    dots[current].classList.remove("active");
    current = index;
    slides[current].classList.add("active");
    dots[current].classList.add("active");
    // Re-trigger animations
    const content = slides[current].querySelector(".slide-content");
    const img = slides[current].querySelector(".slide-image-area");
    if (content) { content.classList.remove("animate-up"); void content.offsetWidth; content.classList.add("animate-up"); }
    if (img) { img.classList.remove("animate-right"); void img.offsetWidth; img.classList.add("animate-right"); }
  }

  dots.forEach(function(dot) {
    dot.addEventListener("click", function() {
      const target = parseInt(this.dataset.slide, 10);
      if (target !== current) goToSlide(target);
      if (heroSliderInterval) clearInterval(heroSliderInterval);
      heroSliderInterval = setInterval(function() { goToSlide((current + 1) % slides.length); }, 6000);
    });
  });

  heroSliderInterval = setInterval(function() { goToSlide((current + 1) % slides.length); }, 6000);
}

function downloadTextFile(fileName, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function openPrintWindow(title, html) {
  const popup = window.open("", "_blank", "width=900,height=850");
  if (!popup) {
    showToast("تعذر فتح نافذة الطباعة. يرجى السماح بالنوافذ المنبثقة.", "warning");
    return;
  }
  
  const s = getSiteSettings();
  const printDoc = `
    <!DOCTYPE html>
    <html lang="ar" dir="rtl">
    <head>
      <meta charset="UTF-8" />
      <title>${escapeHtml(title)}</title>
      <style>
        body { font-family: "Cairo", "Segoe UI", Tahoma, sans-serif; margin: 0; padding: 0; background: white; }
        .print-container { padding: 30px; border: 12px solid #0d2340; min-height: 290mm; box-sizing: border-box; }
        .print-frame-inner { border: 2px solid #d4a63c; padding: 25px; min-height: 250mm; position: relative; }
        .print-header { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #0d2340; padding-bottom: 15px; margin-bottom: 25px; }
        .print-title { text-align: center; flex: 1; }
        .print-title h1 { font-size: 1.4rem; color: #0d2340; margin: 0; }
        .print-title p { color: #b8912e; font-size: 0.9rem; margin: 5px 0 0; }
        .print-body { font-size: 12pt; line-height: 1.6; }
        .print-footer { border-top: 1px solid #eef2f7; padding-top: 10px; margin-top: 30px; text-align: center; font-size: 9pt; color: #64748b; }
        .details-table { width: 100%; border-collapse: collapse; margin-top: 20px; }
        .details-table th, .details-table td { border: 1px solid #d7dee8; padding: 10px; text-align: right; }
        .details-table th { background: #f8fafc; color: #0d2340; width: 30%; }
        .badge { display: inline-block; padding: 4px 12px; border-radius: 99px; font-weight: 700; font-size: 0.85rem; }
        .badge-success { background: #dcfce7; color: #166534; }
        @media print { .no-print { display: none; } }
      </style>
    </head>
    <body onload="window.print();">
      <div class="print-container">
        <div class="print-frame-inner">
          <div class="print-header">
            <div class="print-logo" style="font-size: 3rem;">🦅</div>
            <div class="print-title">
              <h1>${escapeHtml(s.siteName)}</h1>
              <p>برعاية معالي النائب ${escapeHtml(s.patronName)} – ${escapeHtml(s.patronTitle)}</p>
            </div>
            <div class="print-logo" style="font-size: 3rem;">🇪🇬</div>
          </div>
          <div class="print-body">
            ${html}
          </div>
          <div class="print-footer">
            ${escapeHtml(s.footerText)} | تاريخ الاستخراج: ${formatDateTime(new Date())}
          </div>
        </div>
      </div>
    </body>
    </html>
  `;
  
  popup.document.write(printDoc);
  popup.document.close();
}

function buildReceiptHtml(app) {
  return `
    <h2 style="text-align: center; border-bottom: 2px solid #d4a63c; padding-bottom: 10px; margin-bottom: 20px;">إيصال تأكيد تقديم طلب</h2>
    <table class="details-table">
      <tr><th>رقم الطلب</th><td><strong>${escapeHtml(app.applicationNumber)}</strong></td></tr>
      <tr><th>اسم المتقدم</th><td>${escapeHtml(app.personal.fullName)}</td></tr>
      <tr><th>الرقم القومي</th><td>${escapeHtml(app.personal.nationalId)}</td></tr>
      <tr><th>الوظيفة المطلوبة</th><td>${escapeHtml(app.preferences.firstJobChoice)}</td></tr>
      <tr><th>تاريخ التقديم</th><td>${formatDateTime(app.createdAt)}</td></tr>
      <tr><th>حالة الطلب</th><td><span class="badge badge-success">${escapeHtml(getPublicStatusText(app.currentStatus))}</span></td></tr>
    </table>
    <div style="margin-top: 30px; padding: 15px; background: #f8fafc; border-radius: 8px;">
      <h4 style="margin-top: 0;">ملاحظة هامة:</h4>
      <p style="margin-bottom: 0;">يرجى الاحتفاظ بهذا الإيصال أو رقم الطلب لسهولة المتابعة والاستعلام عبر المنصة. سيتم التواصل معكم فور مراجعة الأوراق والمستندات المرفوعة.</p>
    </div>
    <div style="margin-top: 50px; display: flex; justify-content: space-between;">
      <div style="text-align: center;">
        <p>ختم الإدارة</p>
        <div style="width: 120px; height: 120px; border: 1px solid #d7dee8; margin: 10px auto; border-radius: 50%;"></div>
      </div>
      <div style="text-align: center;">
        <p>توقيع الموظف المختص</p>
        <div style="width: 150px; border-bottom: 1px solid #0d2340; margin-top: 60px;"></div>
      </div>
    </div>
  `;
}

async function submitApplication() {
  const draft = getDraft();
  const errors = validateBeforeSubmit(draft);
  if (errors.length) {
    showToast(errors[0], "error");
    return;
  }
  const applications = getApplications();
  if (applications.some((item) => item.personal.nationalId === draft.personal.nationalId)) {
    showToast("يوجد طلب سابق بنفس الرقم القومي.", "error");
    return;
  }
  if (applications.some((item) => item.contact.phone === draft.contact.phone && item.preferences.firstJobChoice === draft.preferences.firstJobChoice)) {
    showToast("تم التقديم مسبقًا بنفس رقم الهاتف على هذه الوظيفة.", "error");
    return;
  }
  const app = buildApplicationFromDraft(draft, applications);
  await finalizeApplicationDocuments(app, draft);
  app.missingDocuments = getMissingDocuments(app);
  app.currentStatus = app.missingDocuments.length ? "غير مكتمل" : "تم الاستلام";
  app.publicNote = app.missingDocuments.length
    ? "يرجى استكمال المستندات الناقصة ليتم استكمال مراجعة الطلب."
    : "تم استلام طلبكم بنجاح وسيتم مراجعته من الإدارة المختصة.";
  app.evaluation.completion = computeCompletion(app);
  app.evaluation.matchingScore = computeMatchingScore(app);
  app.badge = determineBadge(app);
  applications.unshift(app);
  await saveApplications(applications);
  refreshJobsAgainstApplications();
  addNotification("طلب جديد", `تم استلام طلب جديد باسم ${app.personal.fullName} على وظيفة ${app.preferences.firstJobChoice}.`, "info", "admin");
  clearDraft();
  uiState.successApplicationNumber = app.applicationNumber;
  showToast(`تم استلام طلبكم بنجاح. رقم الطلب: ${app.applicationNumber}`);
  renderApp();
}

function lookupApplication(identity) {
  const cleanId = identity.trim();
  const app = getApplications().find((item) => 
    item.contact.phone === cleanId || 
    item.personal.nationalId === cleanId ||
    item.applicationNumber.trim().toLowerCase() === cleanId.toLowerCase()
  );
  if (!app) {
    showToast("لم يتم العثور على طلب بهذه البيانات. تأكد من إدخال الرقم الصحيح.", "error");
    return;
  }
  uiState.inquiryResultNumber = app.applicationNumber;
  renderApp();
}

async function handleInquiryFileUpload(applicationNumber, field, file) {
  if (!file) return;
  if (file.size > 10 * 1024 * 1024) {
    showToast("حجم الملف يتجاوز الحد الأقصى (10 ميجابايت).", "error");
    return;
  }

  const formData = new FormData();
  formData.append("appId", applicationNumber); // Organize by application number
  formData.append("file", file);

  try {
    showToast("جاري رفع المستند للأرشيف...");
    const response = await fetch(`/upload?appId=${applicationNumber}`, {
      method: "POST",
      body: formData
    });
    
    if (!response.ok) throw new Error("Upload failed");
    
    const result = await response.json();
    
    if (result.success) {
      const apps = getApplications();
      const index = apps.findIndex((item) => item.applicationNumber === applicationNumber);
      if (index === -1) return;
      
      apps[index].documents[field] = { 
        name: file.name, 
        size: file.size, 
        type: file.type, 
        key: result.filePath,
        serverPath: result.filePath,
        uploadedAt: new Date().toISOString() 
      };
      
      apps[index].missingDocuments = getMissingDocuments(apps[index]);
      if (!apps[index].missingDocuments.length && apps[index].currentStatus === "غير مكتمل") {
        apps[index].currentStatus = "قيد المراجعة";
        apps[index].publicNote = "تم استلام المستندات المطلوبة وجارٍ استكمال المراجعة.";
        apps[index].history.push(createHistoryEntry("قيد المراجعة"));
      }
      apps[index].evaluation.completion = computeCompletion(apps[index]);
      apps[index].badge = determineBadge(apps[index]);
      await saveApplications(apps);
      addNotification("استكمال مستندات", `قام المتقدم ${apps[index].personal.fullName} برفع مستند ناقص.`, "info", "admin");
      showToast("تم رفع المستند وأرشفته بنجاح.");
      uiState.inquiryResultNumber = applicationNumber;
      renderApp();
    } else {
      throw new Error(result.error || "Unknown error");
    }
  } catch (error) {
    console.error("Upload error:", error);
    showToast("تعذر رفع الملف. يرجى التأكد من تشغيل السيستم عبر run.bat", "error");
  }
}

function loginAdmin(username, password) {
  const admin = getAdmins().find((item) => item.username === username && item.password === password && item.activeStatus);
  if (!admin) {
    showToast("بيانات الدخول غير صحيحة.", "error");
    return;
  }
  saveSession({ id: admin.id, fullName: admin.fullName, username: admin.username, phone: admin.username, role: admin.role });
  uiState.adminTab = "dashboard";
  setRoute("admin");
  showToast(`مرحبًا ${admin.fullName}`);
}

function logoutAdmin() {
  saveSession(null);
  uiState.adminTab = "dashboard";
  uiState.selectedApplicationId = "";
  renderApp();
}

async function quickEditApplication(appId) {
  const apps = getApplications();
  const index = apps.findIndex((item) => item.id === appId);
  if (index === -1) return;
  const phone = window.prompt("رقم الهاتف الجديد:", apps[index].contact.phone);
  if (phone === null) return;
  if (!isPhoneValid(phone)) {
    showToast("رقم الهاتف غير صحيح.", "error");
    return;
  }
  const city = window.prompt("المركز / المدينة:", apps[index].personal.city);
  if (city === null) return;
  const secondChoice = window.prompt("الرغبة الثانية:", apps[index].preferences.secondJobChoice || "");
  if (secondChoice === null) return;
  apps[index].contact.phone = phone;
  apps[index].personal.city = city;
  apps[index].preferences.secondJobChoice = secondChoice;
  apps[index].history.push(createHistoryEntry("تعديل بيانات", getSession()?.fullName || "الإدارة", "تم تعديل الهاتف والمدينة والرغبة الثانية."));
  await saveApplications(apps);
  uiState.selectedApplicationId = appId;
  showToast("تم تحديث بيانات الطلب.");
  renderApp();
}

// Removed redundant prompt-based changeApplicationStatus

async function addInternalNote(appId) {
  const apps = getApplications();
  const index = apps.findIndex((item) => item.id === appId);
  if (index === -1) return;
  const note = window.prompt("أدخل الملاحظة الداخلية:");
  if (!note) return;
  apps[index].internalNotes = apps[index].internalNotes || [];
  apps[index].internalNotes.unshift({ text: note, user: getSession()?.fullName || "الإدارة", date: new Date().toISOString() });
  await saveApplications(apps);
  showToast("تمت إضافة الملاحظة الداخلية.");
  uiState.selectedApplicationId = appId;
  renderApp();
}

async function deleteApplication(appId) {
  if (!window.confirm("هل أنت متأكد من حذف هذا الطلب نهائيًا؟")) return;
  const apps = getApplications();
  const app = apps.find((item) => item.id === appId);
  await saveApplications(apps.filter((item) => item.id !== appId));
  refreshJobsAgainstApplications();
  addNotification("حذف طلب", `تم حذف الطلب ${app?.applicationNumber || ""}.`, "warning", "admin");
  uiState.selectedApplicationId = "";
  showToast("تم حذف الطلب.");
  renderApp();
}

function exportApplications(format) {
  const applications = getApplications();
  const rows = applications.map((app) => ({
    "رقم الطلب": app.applicationNumber,
    "الاسم": app.personal.fullName,
    "الرقم القومي": app.personal.nationalId,
    "الهاتف": app.contact.phone,
    "الوظيفة": app.preferences.firstJobChoice,
    "المؤهل": app.education.qualification,
    "التخصص": app.education.specialization,
    "التجنيد": app.readiness.militaryStatus,
    "الحالة": app.currentStatus,
    "التقييم": app.evaluation?.matchingScore || 0,
    "تاريخ التقديم": formatDateTime(app.createdAt)
  }));
  const headers = Object.keys(rows[0] || {});
  const separator = format === "excel" ? "\t" : ",";
  const content = [headers.join(separator), ...rows.map((row) => headers.map((key) => `"${String(row[key]).replace(/"/g, '""')}"`).join(separator))].join("\n");
  if (format === "pdf") {
    openPrintWindow("تقرير الطلبات", `<h1>تقرير طلبات التوظيف</h1><p>إجمالي الطلبات: ${formatNumber(applications.length)}</p>${rows.map((row) => `<div class="card"><h3>${escapeHtml(row["الاسم"])}</h3><p>رقم الطلب: ${escapeHtml(row["رقم الطلب"])}</p><p>الوظيفة: ${escapeHtml(row["الوظيفة"])}</p><p>الحالة: ${escapeHtml(row["الحالة"])}</p></div>`).join("")}`);
    return;
  }
  downloadTextFile(format === "excel" ? "applications.xls" : "applications.csv", content, format === "excel" ? "application/vnd.ms-excel;charset=utf-8" : "text/csv;charset=utf-8");
}

function printApplication(appId) {
  const app = getApplications().find((item) => item.id === appId);
  if (app) openPrintWindow(`طلب ${app.applicationNumber}`, buildReceiptHtml(app));
}

async function markNotificationsRead() {
  await saveNotifications(getNotifications().map((item) => ({ ...item, read: true })));
  showToast("تم تحديد جميع الإشعارات كمقروءة.");
  renderApp();
}

function notifyMissingDocs(appId) {
  const app = getApplications().find((item) => item.id === appId);
  if (!app) return;
  addNotification("تنبيه استكمال مستندات", `تم تسجيل تنبيه للمتقدم ${app.personal.fullName} لاستكمال المستندات الناقصة.`, "warning", app.personal.nationalId);
  showToast("تم تسجيل تنبيه استكمال المستندات.");
}

async function toggleJobStatus(jobId) {
  const jobs = getJobs();
  const index = jobs.findIndex((item) => item.id === jobId);
  if (index === -1) return;
  jobs[index].status = jobs[index].status === "مفتوحة" ? "مغلقة" : "مفتوحة";
  await saveJobs(jobs);
  showToast(`تم ${jobs[index].status === "مفتوحة" ? "إعادة فتح" : "إغلاق"} التقديم على الوظيفة.`);
  renderApp();
}

async function createJob(formData) {
  const jobs = getJobs();
  const id = formData.get("id");
  const jobData = {
    title: String(formData.get("title") || "").trim(),
    icon: String(formData.get("icon") || "🛠").trim(),
    image: String(formData.get("image") || "").trim(),
    summary: String(formData.get("summary") || "").trim(),
    conditions: String(formData.get("conditions") || "").split("/").map((item) => item.trim()).filter(Boolean),
    benefits: String(formData.get("benefits") || "").split("/").map((item) => item.trim()).filter(Boolean),
    capacity: Number(formData.get("capacity") || 0),
    status: String(formData.get("status") || "مفتوحة"),
    isNew: String(formData.get("isNew")) === "true"
  };

  if (id) {
    const index = jobs.findIndex(j => j.id === id);
    if (index !== -1) {
      jobs[index] = { ...jobs[index], ...jobData };
      showToast("تم تحديث بيانات الوظيفة.");
    }
  } else {
    jobs.unshift({
      id: `job-${Date.now()}`,
      ...jobData,
      filledCount: 0
    });
    showToast("تمت إضافة الوظيفة الجديدة.");
  }

  await saveJobs(jobs);
  uiState.editingJobId = "";
  uiState.adminTab = "jobs";
  renderApp();
}

async function deleteJob(jobId) {
  if (!window.confirm("هل أنت متأكد من حذف هذه الوظيفة نهائيًا؟")) return;
  const jobs = getJobs();
  await saveJobs(jobs.filter(j => j.id !== jobId));
  showToast("تم حذف الوظيفة.");
  renderApp();
}

async function saveInterview(formData) {
  const apps = getApplications();
  const appId = String(formData.get("applicationId") || "");
  const index = apps.findIndex((item) => item.id === appId);
  if (index === -1) {
    showToast("اختر متقدمًا صحيحًا من القائمة.", "error");
    return;
  }
  apps[index].interview = { date: String(formData.get("date") || ""), time: String(formData.get("time") || ""), location: String(formData.get("location") || ""), interviewer: String(formData.get("interviewer") || ""), notes: String(formData.get("notes") || "") };
  apps[index].currentStatus = "مقابلة شخصية";
  apps[index].publicNote = "تم تحديد موعد مقابلة شخصية. يرجى مراجعة التفاصيل.";
  apps[index].history.push(createHistoryEntry("مقابلة شخصية", getSession()?.fullName || "الإدارة", apps[index].publicNote));
  apps[index].badge = determineBadge(apps[index]);
  await saveApplications(apps);
  addNotification("تحديد مقابلة", `تم تحديد مقابلة للمتقدم ${apps[index].personal.fullName}.`, "info", apps[index].personal.nationalId);
  showToast("تم حفظ موعد المقابلة وإرسال إشعار للمواطن.");
  renderApp();
}

document.addEventListener("click", async (event) => {
  const actionEl = event.target.closest("[data-action]");
  if (!actionEl) return;
  const action = actionEl.dataset.action;
  if (action === "toggle-nav") { uiState.mobileMenu = !uiState.mobileMenu; renderApp(); }
  if (action === "toggle-notif-view") { showNotificationsModal(); }
  if (action === "apply-job") {
    const sess = getSession();
    if (!sess || sess.role !== "citizen") {
      showToast("يجب تسجيل الدخول كمواطن أولاً للتقديم على الوظيفة.", "warning");
      setRoute("login");
      return;
    }
    setDraftJobChoice(actionEl.dataset.job); uiState.successApplicationNumber = ""; setRoute("apply");
  }
  if (action === "next-step") { const draft = getDraft(); const errors = validateStep(draft.currentStep, draft); if (errors.length) { showToast(errors[0], "error"); return; } draft.currentStep = Math.min(draft.currentStep + 1, STEP_LABELS.length - 1); saveDraft(draft); renderApp(); }
  if (action === "prev-step") { const draft = getDraft(); draft.currentStep = Math.max(draft.currentStep - 1, 0); saveDraft(draft); renderApp(); }
  if (action === "submit-application") await submitApplication();
  if (action === "reset-draft") {
    if (!window.confirm("سيتم مسح البيانات المحفوظة مؤقتًا على هذا الجهاز. هل تريد المتابعة؟")) return;
    const draft = getDraft();
    for (const doc of Object.values(draft.documents).filter(Boolean)) {
      if (doc?.key?.startsWith("draft:")) await deleteDocumentBlob(doc.key);
    }
    clearDraft();
    uiState.successApplicationNumber = "";
    showToast("تم بدء طلب جديد.");
    renderApp();
  }
  if (action === "print-receipt") { const app = getApplications().find((item) => item.applicationNumber === actionEl.dataset.application); if (app) openPrintWindow(`إيصال ${app.applicationNumber}`, buildReceiptHtml(app)); }
  if (action === "download-receipt") { const app = getApplications().find((item) => item.applicationNumber === actionEl.dataset.application); if (app) downloadTextFile(`receipt-${app.applicationNumber}.txt`, `رقم الطلب: ${app.applicationNumber}\nالاسم: ${app.personal.fullName}\nالوظيفة: ${app.preferences.firstJobChoice}\nالتاريخ: ${formatDateTime(app.createdAt)}\nالحالة: ${getPublicStatusText(app.currentStatus)}`, "text/plain;charset=utf-8"); }
  if (action === "admin-tab") { uiState.adminTab = actionEl.dataset.tab; renderApp(); }
  if (action === "logout" || action === "logout-admin") logout();
  if (action === "select-app") { uiState.selectedApplicationId = actionEl.dataset.id; renderApp(); }
  if (action === "quick-edit-app") await quickEditApplication(actionEl.dataset.id);
  if (action === "change-status") await changeApplicationStatus(actionEl.dataset.id);
  if (action === "add-note") await addInternalNote(actionEl.dataset.id);
  if (action === "delete-app") await deleteApplication(actionEl.dataset.id);
  if (action === "view-app-citizen") { uiState.viewingAppId = actionEl.dataset.id; renderApp(); }
  if (action === "back-to-profile") { uiState.viewingAppId = null; renderApp(); }
  if (action === "citizen-add-note") await citizenAddNote(actionEl.dataset.id);
  if (action === "admin-public-reply") await adminPublicReply(actionEl.dataset.id);
  if (action === "edit-citizen-self") await editCitizenSelf();
  if (action === "send-user-msg") await sendUserNotification(actionEl.dataset.id);
  if (action === "print-app") printApplication(actionEl.dataset.id);
  if (action === "export-csv") exportApplications("csv");
  if (action === "export-excel") exportApplications("excel");
  if (action === "export-pdf") exportApplications("pdf");
  if (action === "mark-notifications-read") markNotificationsRead();
  if (action === "notify-missing") notifyMissingDocs(actionEl.dataset.id);
  if (action === "toggle-job-status") toggleJobStatus(actionEl.dataset.jobId);
  if (action === "edit-job-ui") { uiState.editingJobId = actionEl.dataset.jobId; renderApp(); }
  if (action === "cancel-edit-job") { uiState.editingJobId = ""; renderApp(); }
  if (action === "delete-job") deleteJob(actionEl.dataset.jobId);
  if (action === "download-doc") await downloadDocument(actionEl.dataset.docKey);
  if (action === "edit-admin") editAdmin(actionEl.dataset.id);
  if (action === "edit-citizen") editCitizen(actionEl.dataset.id);
  if (action === "toggle-admin-status") {
    const admins = getAdmins();
    const idx = admins.findIndex(a => a.id === actionEl.dataset.id);
    if (idx !== -1) { admins[idx].activeStatus = !admins[idx].activeStatus; await writeJson(STORAGE_KEYS.admins, admins); showToast("تم تحديث حالة المسؤول."); renderApp(); }
  }
  if (action === "delete-admin") {
    if (!window.confirm("هل أنت متأكد من حذف هذا المسؤول؟")) return;
    const admins = getAdmins().filter(a => a.id !== actionEl.dataset.id);
    await writeJson(STORAGE_KEYS.admins, admins); showToast("تم حذف المسؤول."); renderApp();
  }
  if (action === "add-admin") {
    const fullName = window.prompt("اسم المسؤول الجديد:");
    if (!fullName) return;
    const username = window.prompt("رقم الدخول (الهاتف):");
    if (!username) return;
    const password = window.prompt("كلمة المرور:");
    if (!password) return;
    const role = window.prompt("الدور (manager أو reviewer):", "reviewer") || "reviewer";
    const admins = getAdmins();
    admins.push({ id: "admin-" + Date.now(), fullName: fullName, username: username, password: password, role: role, activeStatus: true });
    await writeJson(STORAGE_KEYS.admins, admins); showToast("تمت إضافة مسؤول جديد."); renderApp();
  }
  if (action === "delete-citizen") {
    if (!window.confirm("هل أنت متأكد من حذف هذا المواطن؟")) return;
    const citizens = readJson(STORAGE_KEYS.citizens, []).filter(c => c.nationalId !== actionEl.dataset.id);
    await writeJson(STORAGE_KEYS.citizens, citizens); showToast("تم حذف حساب المواطن."); renderApp();
  }
  if (action === "add-slide") {
    const s = getSiteSettings();
    s.slides.push({ id: "slide-" + Date.now(), title: "سلايد جديد", subtitle: "وصف السلايد هنا...", type: "portal", image: "", links: [] });
    await saveSiteSettings(s);
    renderApp();
  }
  if (action === "delete-slide") {
    const s = getSiteSettings();
    const idx = parseInt(actionEl.dataset.index);
    if (!isNaN(idx)) {
      s.slides.splice(idx, 1);
      await saveSiteSettings(s);
      renderApp();
    }
  }

  // Interactive Guide Handlers
  if (action === "guide-next") {
    uiState.guideStep = Math.min((uiState.guideStep || 0) + 1, 5); // 6 steps total
    renderApp();
  }
  if (action === "guide-prev") {
    uiState.guideStep = Math.max((uiState.guideStep || 0) - 1, 0);
    renderApp();
  }
  if (action === "guide-go-to") {
    uiState.guideStep = parseInt(actionEl.dataset.step, 10);
    renderApp();
  }
  if (action === "guide-start") {
    uiState.guideStep = 0;
    setRoute("register");
  }

  if (action === "delete-inquiry") {
    if (!window.confirm("هل أنت متأكد من حذف هذه الرسالة؟")) return;
    const inquiries = getInquiries().filter(i => i.id !== actionEl.dataset.id);
    await saveInquiries(inquiries);
    showToast("تم حذف الرسالة.");
    renderApp();
  }
  if (action === "reply-inquiry") {
    const phone = actionEl.dataset.phone;
    const s = getSiteSettings();
    const whatsappLink = `https://wa.me/${phone.replace(/^0/, '20')}?text=${encodeURIComponent('تحية طيبة من ' + s.siteName + '. بخصوص استفساركم...')}`;
    window.open(whatsappLink, "_blank");
  }
});

document.addEventListener("submit", async (event) => {
  if (event.target.id === "siteSettingsForm") {
    event.preventDefault();
    const fd = new FormData(event.target);
    const s = getSiteSettings();
    
    // Basic settings
    s.siteName = fd.get("siteName");
    s.siteDescription = fd.get("siteDescription");
    s.patronName = fd.get("patronName");
    s.patronTitle = fd.get("patronTitle");
    s.whatsappPhone = fd.get("whatsappPhone");
    s.followUpPhone = fd.get("followUpPhone");
    s.email = fd.get("email");
    s.primaryColor = fd.get("primaryColor");
    s.accentColor = fd.get("accentColor");
    s.footerText = fd.get("footerText");

    // Stats config
    Object.keys(s.statsConfig).forEach(key => {
      s.statsConfig[key].mode = fd.get(`statMode_${key}`);
      s.statsConfig[key].manualValue = Number(fd.get(`statValue_${key}`) || 0);
    });

    // Slides
    s.slides.forEach((slide, index) => {
      slide.title = fd.get(`slideTitle_${index}`);
      slide.type = fd.get(`slideType_${index}`);
      slide.subtitle = fd.get(`slideSubtitle_${index}`);
      slide.image = fd.get(`slideImage_${index}`);
      
      // Update links
      const l1Text = fd.get(`slideLinkText1_${index}`);
      const l1Url = fd.get(`slideLinkUrl1_${index}`);
      const l2Text = fd.get(`slideLinkText2_${index}`);
      const l2Url = fd.get(`slideLinkUrl2_${index}`);
      
      slide.links = [];
      if (l1Text && l1Url) slide.links.push({ text: l1Text, url: l1Url });
      if (l2Text && l2Url) slide.links.push({ text: l2Text, url: l2Url });
    });

    await saveSiteSettings(s);
    showToast("تم حفظ جميع التعديلات بنجاح.");
    renderApp();
  }
}, true);

document.addEventListener("input", (event) => {
  const target = event.target;
  if (target.matches("[data-section][data-field]")) {
    updateDraftField(target.dataset.section, target.dataset.field, target.value);
    if (target.dataset.section === "personal" && target.dataset.field === "birthDate") {
      const ageInput = document.getElementById("personal-age");
      if (ageInput) ageInput.value = calculateAge(target.value);
    }
  }
  if (target.closest("#adminFilterForm")) {
    uiState.adminFilters[target.name] = target.value;
  }
});

document.addEventListener("change", async (event) => {
  const target = event.target;
  if (target.matches("[data-doc-field]")) { await handleDraftFileChange(target.dataset.docField, target.files?.[0]); renderApp(); }
  if (target.matches("[data-inquiry-doc-field]")) await handleInquiryFileUpload(target.dataset.application, target.dataset.inquiryDocField, target.files?.[0]);
  if (target.dataset.action === "upload-slide-image") await handleSlideImageUpload(parseInt(target.dataset.index), target.files?.[0]);
  if (target.dataset.action === "upload-job-image") await handleJobImageUpload(target.files?.[0]);
  if (target.matches("[data-confirm-field]")) updateDraftCheckbox(target.dataset.confirmField, target.checked);
  if (target.closest("#adminFilterForm")) {
    uiState.adminFilters[target.name] = target.value;
    renderApp();
  }
});

document.addEventListener("submit", async (event) => {
  if (event.target.id === "statusLookupForm") {
    event.preventDefault();
    const formData = new FormData(event.target);
    lookupApplication(String(formData.get("identity") || ""));
  }
  if (event.target.id === "contactForm") {
    event.preventDefault();
    const formData = new FormData(event.target);
    const phone = String(formData.get("phone") || "");
    if (!isPhoneValid(phone)) {
      showToast("رقم الهاتف غير صحيح.", "error");
      return;
    }
    const inquiries = getInquiries();
    inquiries.unshift({ id: `inq-${Date.now()}`, name: String(formData.get("name") || ""), phone, subject: String(formData.get("subject") || ""), message: String(formData.get("message") || ""), createdAt: new Date().toISOString() });
    await saveInquiries(inquiries);
    await addNotification("رسالة استفسار جديدة", `ورد استفسار جديد من ${String(formData.get("name") || "")}.`, "info", "admin");
    event.target.reset();
    showToast("تم إرسال الاستفسار بنجاح وسيتم الرد في أقرب وقت.");
  }
  if (event.target.id === "loginForm") {
    event.preventDefault();
    const fd = new FormData(event.target);
    await handleLogin(String(fd.get("username") || ""), String(fd.get("password") || ""));
  }
  if (event.target.id === "registerForm") {
    event.preventDefault();
    const fd = new FormData(event.target);
    await handleRegister(Object.fromEntries(fd.entries()));
  }
  if (event.target.id === "jobForm") { event.preventDefault(); createJob(new FormData(event.target)); }
  if (event.target.id === "interviewForm") { event.preventDefault(); saveInterview(new FormData(event.target)); }
});

document.addEventListener("reset", (event) => {
  if (event.target.id === "adminFilterForm") {
    uiState.adminFilters = {
      search: "",
      job: "",
      qualification: "",
      military: "",
      age: "",
      status: "",
      governorate: "",
      from: "",
      to: ""
    };
    setTimeout(renderApp, 0);
  }
});

window.addEventListener("hashchange", () => {
  if (getCurrentRoute() !== "apply") uiState.successApplicationNumber = "";
  uiState.mobileMenu = false;
  renderApp();
});

async function handleSlideImageUpload(index, file) {
  if (!file || !supabase) return;
  try {
    showToast("جاري رفع صورة السلايد للسحابة...");
    const fileExt = file.name.split('.').pop();
    const fileName = `slide-${Date.now()}.${fileExt}`;
    const filePath = `slider/${fileName}`;
    
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('portal-assets')
      .upload(filePath, file);
    
    if (uploadError) throw uploadError;
    
    const { data: { publicUrl } } = supabase.storage
      .from('portal-assets')
      .getPublicUrl(filePath);
      
    const input = document.getElementById(`slideImageInput_${index}`);
    if (input) input.value = publicUrl;
    showToast("تم رفع الصورة للسحابة بنجاح. اضغط 'حفظ التعديلات' لتثبيت التغيير.");
  } catch (error) {
    console.error("Upload error:", error);
    showToast(`فشل الرفع للسحابة: ${error.message}`, "error");
  }
}

async function handleJobImageUpload(file) {
  if (!file || !supabase) return;
  try {
    showToast("جاري رفع صورة الوظيفة للسحابة...");
    const fileExt = file.name.split('.').pop();
    const fileName = `job-${Date.now()}.${fileExt}`;
    const filePath = `jobs/${fileName}`;
    
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('portal-assets')
      .upload(filePath, file);
    
    if (uploadError) throw uploadError;
    
    const { data: { publicUrl } } = supabase.storage
      .from('portal-assets')
      .getPublicUrl(filePath);

    const input = document.getElementById("jobImageInput");
    if (input) input.value = publicUrl;
    showToast("تم رفع الصورة للسحابة بنجاح.");
  } catch (error) {
    console.error("Upload error:", error);
    showToast(`فشل الرفع للسحابة: ${error.message}`, "error");
  }
}

// Global Drag and Drop Handlers for Slides
let draggedItemIndex = null;

document.addEventListener("dragstart", (e) => {
  const item = e.target.closest(".draggable-slide");
  if (item) {
    draggedItemIndex = parseInt(item.dataset.index);
    item.style.opacity = "0.4";
    e.dataTransfer.effectAllowed = "move";
  }
});

document.addEventListener("dragend", (e) => {
  const item = e.target.closest(".draggable-slide");
  if (item) {
    item.style.opacity = "1";
    document.querySelectorAll(".draggable-slide").forEach(el => el.classList.remove("drag-over"));
  }
});

document.addEventListener("dragover", (e) => {
  e.preventDefault();
  const item = e.target.closest(".draggable-slide");
  if (item) {
    e.dataTransfer.dropEffect = "move";
    document.querySelectorAll(".draggable-slide").forEach(el => el.classList.remove("drag-over"));
    item.classList.add("drag-over");
  }
});

document.addEventListener("drop", async (e) => {
  e.preventDefault();
  const item = e.target.closest(".draggable-slide");
  if (item && draggedItemIndex !== null) {
    const targetIndex = parseInt(item.dataset.index);
    if (draggedItemIndex !== targetIndex) {
      const s = getSiteSettings();
      const slides = [...s.slides];
      const draggedItem = slides.splice(draggedItemIndex, 1)[0];
      slides.splice(targetIndex, 0, draggedItem);
      s.slides = slides;
      await saveSiteSettings(s);
      renderApp();
      showToast("تم إعادة ترتيب السلايدات بنجاح.");
    }
  }
  draggedItemIndex = null;
});

window.addEventListener("load", async () => {
  await initCentralData(); // Load shared data from server first
  await seedData();
  uiState.route = getCurrentRoute();
  renderApp();
  await registerServiceWorker();
  await requestNotificationPermission(); // Ask for notification permission on load
});
