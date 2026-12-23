/**
 * mordix_ai — محرك التطبيق العام (Application Core Engine)
 * Copyright (c) 2026 Belaidouni Badr Islam (@badrbel) — Project: mordix_ai
 * License (LICENSE): Free non-commercial use only; selling, renaming mordix_ai, or removing developer credit is strictly prohibited.
 * يدعم التوسع الديناميكي لكافة المواد والشعب والدروس
 * بدون أي إيموجيات (Zero Emojis)
 */

// حالة التطبيق (Application State)
const appState = {
  currentStep: 1, // 1: الطور, 2: السنة, 3: الشعبة
  level: '3as',   // '3as' | '4am'
  stage: null,    // 'متوسط' | 'ثانوي'
  year: null,     // 'الأولى ثانوي' | 'الثانية ثانوي' | 'الثالثة ثانوي' | 'السنة الرابعة متوسط'
  branch: null,   // 'آداب وفلسفة' | 'التعليم المتوسط' | ...
  currentSubject: 'الفلسفة',
  currentLesson: 'الإحساس والادراك',
  currentVideo: 'التكيف بين العادة و الارادة',
  currentChannel: 'عادل مقرود',
  currentYouTubeUrl: '',
  currentEmbedUrl: '',
  isPlaying: false,
  lastStepBeforeUnavailable: 1,
  currentResource: null,
  currentResourceType: 'bac',
  currentViewerTab: 'problem',
};
window.appState = appState;


// عناصر واجهة المستخدم الرئيسية (UI Elements)
const wizardContainer = document.getElementById('wizard-container');
const screenUnavailable = document.getElementById('screen-unavailable');
const screenDashboard = document.getElementById('screen-dashboard');
const screenSubjectDetail = document.getElementById('screen-subject-detail');
const screenLessonsIndex = document.getElementById('screen-lessons-index');
const screenLessonHub = document.getElementById('screen-lesson-hub');
const screenLessonVideos = document.getElementById('screen-lesson-videos');
const screenVideoPlayer = document.getElementById('screen-video-player');
const screenLessonExercises = document.getElementById('screen-lesson-exercises');
const screenResourceIndex = document.getElementById('screen-resource-index');
const screenResourceViewer = document.getElementById('screen-resource-viewer');
const screenGradeCalcHub = document.getElementById('screen-grade-calculator-hub');
const screenGradeCalcTrimester = document.getElementById('screen-grade-calculator-trimester');
const screenGradeCalcBem = document.getElementById('screen-grade-calculator-bem');
const screenLevelGradeCalc = document.getElementById('screen-level-grade-calculator');

function getLevelMeta(lvl, branch) {
  if (lvl === '1am') {
    return {
      levelLabel: 'السنة الأولى متوسط',
      branchLabel: 'التعليم المتوسط — الجيل الثاني',
      dashboardBranch: 'التعليم المتوسط (1AM — الجيل الثاني)',
      changeBtnText: 'تغيير المستوى',
      countBadge: '9 مواد أساسية',
      defaultSubject: 'اللغة العربية',
      stage: 'متوسط',
      year: 'الأولى متوسط'
    };
  }
  if (lvl === '2am') {
    return {
      levelLabel: 'السنة الثانية متوسط',
      branchLabel: 'التعليم المتوسط — الجيل الثاني',
      dashboardBranch: 'التعليم المتوسط (2AM — الجيل الثاني)',
      changeBtnText: 'تغيير المستوى',
      countBadge: '9 مواد أساسية',
      defaultSubject: 'اللغة العربية',
      stage: 'متوسط',
      year: 'الثانية متوسط'
    };
  }
  if (lvl === '3am') {
    return {
      levelLabel: 'السنة الثالثة متوسط',
      branchLabel: 'التعليم المتوسط — الجيل الثاني',
      dashboardBranch: 'التعليم المتوسط (3AM — الجيل الثاني)',
      changeBtnText: 'تغيير المستوى',
      countBadge: '9 مواد أساسية',
      defaultSubject: 'اللغة العربية',
      stage: 'متوسط',
      year: 'الثالثة متوسط'
    };
  }
  if (lvl === '4am') {
    return {
      levelLabel: 'السنة الرابعة متوسط',
      branchLabel: 'التعليم المتوسط',
      dashboardBranch: 'شهادة التعليم المتوسط (BEM)',
      changeBtnText: 'تغيير المستوى',
      countBadge: '9 مواد أساسية',
      defaultSubject: 'الرياضيات',
      stage: 'متوسط',
      year: 'الرابعة متوسط'
    };
  }
  if (lvl === '1as') {
    return {
      levelLabel: 'السنة الأولى ثانوي',
      branchLabel: 'جذع مشترك آداب',
      dashboardBranch: 'جذع مشترك آداب (1AS)',
      changeBtnText: 'تغيير المستوى',
      countBadge: '9 مواد مقررة',
      defaultSubject: 'اللغة العربية وآدابها',
      stage: 'ثانوي',
      year: 'الأولى ثانوي'
    };
  }
  const br = branch || 'آداب وفلسفة';
  return {
    levelLabel: 'الثالثة ثانوي',
    branchLabel: br,
    dashboardBranch: br,
    changeBtnText: 'تغيير الشعبة',
    countBadge: '7 مواد مقررة',
    defaultSubject: 'الفلسفة',
    stage: 'ثانوي',
    year: 'الثالثة ثانوي'
  };
}

const stepView1 = document.getElementById('step-view-1');
const stepView2 = document.getElementById('step-view-2');
const stepView3 = document.getElementById('step-view-3');

const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');
const btnNextText = document.getElementById('btn-next-text');

const stepIndicator1 = document.getElementById('step-indicator-1');
const stepIndicator2 = document.getElementById('step-indicator-2');
const stepIndicator3 = document.getElementById('step-indicator-3');
const stepLine1 = document.getElementById('step-line-1');
const stepLine2 = document.getElementById('step-line-2');

const unavailableReason = document.getElementById('unavailable-reason');
const activeSubjectBadge = document.getElementById('active-subject-badge');
const lessonsListContainer = document.getElementById('lessons-list-container');
const channelsVideosContainer = document.getElementById('channels-videos-container');

// ============================================================
// نظام ملف الطالب المحلي (Student Profile — localStorage only)
// المفتاح: mordix_ai_student
// لا حسابات — لا خوادم — لا بيانات حساسة
// ============================================================

const STUDENT_KEY = 'mordix_ai_student';

const StudentProfile = {
  /** قراءة الملف الكامل من localStorage أو null */
  load() {
    try {
      const raw = localStorage.getItem(STUDENT_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && parsed.initialized) {
        if (!parsed.level) parsed.level = '3as';
        return parsed;
      }
      return null;
    } catch (e) {
      return null;
    }
  },

  /** حفظ البيانات في localStorage */
  save(name, branch, level) {
    try {
      const lvl = level || '3as';
      let resolvedBranch = null;
      if (lvl === '3as') resolvedBranch = (branch || 'آداب وفلسفة').trim();
      else if (lvl === '1as') resolvedBranch = 'جذع مشترك آداب';
      const profile = {
        version: 1,
        initialized: true,
        name: (name || '').trim(),
        level: lvl,
        branch: resolvedBranch
      };
      localStorage.setItem(STUDENT_KEY, JSON.stringify(profile));
      return profile;
    } catch (e) {
      return null;
    }
  },

  /** حذف مفتاح mordix_ai_student فقط — لا يمس البيانات التعليمية */
  reset() {
    try {
      if (typeof localStorage !== 'undefined') {
        if (typeof localStorage.removeItem === 'function') {
          localStorage.removeItem(STUDENT_KEY);
        } else {
          delete localStorage[STUDENT_KEY];
        }
      }
    } catch (e) {}
  },

  /** تطبيق البيانات على عناصر الواجهة */
  applyToUI(profile) {
    if (!profile) return;
    const displayName = profile.name || 'طالب';
    const lvl = profile.level || '3as';
    const meta = getLevelMeta(lvl, profile.branch);
    appState.level = lvl;

    // شريط الهيدر
    const headerBadge = document.getElementById('user-badge');
    const headerName = document.getElementById('header-student-name');
    if (headerName) headerName.textContent = displayName;
    if (headerBadge) headerBadge.classList.remove('hidden');

    // لوحة التحكم — الترحيب الرئيسي
    const dashName = document.getElementById('dashboard-student-name');
    if (dashName) dashName.textContent = `"${displayName}"`;

    // تحديث كافة شارات الترحيب والشعبة في مختلف الشاشات
    if (typeof document !== 'undefined' && document.querySelectorAll) {
      const allNameSpans = document.querySelectorAll('.student-display-name');
      if (allNameSpans && allNameSpans.forEach) {
        allNameSpans.forEach(el => { el.textContent = `"${displayName}"`; });
      }

      const allBranchSpans = document.querySelectorAll('.student-display-branch');
      if (allBranchSpans && allBranchSpans.forEach) {
        allBranchSpans.forEach(el => { el.textContent = meta.branchLabel; });
      }

      const allLevelSpans = document.querySelectorAll('.student-display-level');
      if (allLevelSpans && allLevelSpans.forEach) {
        allLevelSpans.forEach(el => { el.textContent = meta.levelLabel; });
      }
    }

    // المستوى والشعبة في لوحة التحكم
    const dashLevel = document.getElementById('dashboard-level-name');
    if (dashLevel) dashLevel.textContent = meta.levelLabel;

    const dashBranch = document.getElementById('dashboard-branch-name');
    if (dashBranch) dashBranch.textContent = meta.dashboardBranch;

    const changeBtn = document.getElementById('dashboard-change-track-btn');
    if (changeBtn) changeBtn.textContent = meta.changeBtnText;

    const countBadge = document.getElementById('dashboard-subjects-count-badge');
    if (countBadge) countBadge.textContent = meta.countBadge;

    // إظهار وإخفاء شبكة المواد والأقسام حسب الطور المختار
    const grid3as = document.getElementById('dashboard-subjects-3as');
    const grid4am = document.getElementById('dashboard-subjects-4am');
    const grid3am = document.getElementById('dashboard-subjects-3am');
    const grid2am = document.getElementById('dashboard-subjects-2am');
    const grid1am = document.getElementById('dashboard-subjects-1am');
    const grid1as = document.getElementById('dashboard-subjects-1as');
    const bemSec = document.getElementById('dashboard-bem-section');

    [grid3as, grid4am, grid3am, grid2am, grid1am, grid1as, bemSec].forEach(el => {
      if (el) el.classList.add('hidden');
    });

    if (lvl === '1am') {
      if (grid1am) grid1am.classList.remove('hidden');
    } else if (lvl === '2am') {
      if (grid2am) grid2am.classList.remove('hidden');
    } else if (lvl === '3am') {
      if (grid3am) grid3am.classList.remove('hidden');
    } else if (lvl === '4am') {
      if (grid4am) grid4am.classList.remove('hidden');
      if (bemSec) bemSec.classList.remove('hidden');
    } else if (lvl === '1as') {
      if (grid1as) grid1as.classList.remove('hidden');
    } else {
      if (grid3as) grid3as.classList.remove('hidden');
    }

    appState.stage = meta.stage;
    appState.year = meta.year;
    appState.branch = (lvl === '1am' || lvl === '2am' || lvl === '3am' || lvl === '4am') ? null : meta.branchLabel;
  }
};

/**
 * تطبيق حالة ملف الطالب عند تحميل الصفحة:
 * - إذا كان الملف موجوداً: تخطي شاشة الإعداد والدخول مباشرة للمنصة
 * - إذا لم يكن موجوداً: عرض شاشة الإعداد الأول
 */
// ============================================================
// نظام تتبع التقدم المحلي (Learning Progress — localStorage only)
// ============================================================
const LearningProgress = {
  KEY: 'mordix_ai_progress',
  _empty() {
    return { completedLessons: {}, watchedVideos: {}, lastSession: null };
  },
  load() {
    try {
      const raw = localStorage.getItem(this.KEY);
      if (!raw) return this._empty();
      const parsed = JSON.parse(raw);
      return {
        completedLessons: parsed.completedLessons || {},
        watchedVideos: parsed.watchedVideos || {},
        lastSession: parsed.lastSession || null
      };
    } catch {
      return this._empty();
    }
  },
  save(data) {
    try {
      localStorage.setItem(this.KEY, JSON.stringify(data));
    } catch {}
  },
  _lessonKey(level, subjectKey, lessonTitle) {
    return `${level || '3as'}|${subjectKey || ''}|${lessonTitle || ''}`;
  },
  isLessonCompleted(level, subjectKey, lessonTitle) {
    const d = this.load();
    return !!d.completedLessons[this._lessonKey(level, subjectKey, lessonTitle)];
  },
  toggleLessonCompleted(level, subjectKey, lessonTitle) {
    const d = this.load();
    const k = this._lessonKey(level, subjectKey, lessonTitle);
    if (d.completedLessons[k]) delete d.completedLessons[k];
    else d.completedLessons[k] = Date.now();
    this.save(d);
    return !!d.completedLessons[k];
  },
  markVideoWatched(videoId) {
    if (!videoId) return;
    const d = this.load();
    d.watchedVideos[videoId] = Date.now();
    this.save(d);
  },
  isVideoWatched(videoId) {
    if (!videoId) return false;
    const d = this.load();
    return !!d.watchedVideos[videoId];
  },
  recordLastSession(session) {
    const d = this.load();
    d.lastSession = { ...session, updatedAt: Date.now() };
    this.save(d);
  },
  getSubjectCompletedCount(level, subjectKey, lessons) {
    const d = this.load();
    let count = 0;
    (lessons || []).forEach(l => {
      if (d.completedLessons[this._lessonKey(level, subjectKey, l.title)]) count++;
    });
    return count;
  }
};
window.LearningProgress = LearningProgress;

// ============================================================
// محمّل حزم الأطوار الكسول (Dynamic Level Loader Helper)
// ============================================================
function setLevelLoadingBanner(visible, levelId) {
  const banner = document.getElementById('level-loading-banner');
  const textEl = document.getElementById('level-loading-text');
  if (!banner) return;
  if (visible) {
    const meta = getLevelMeta(levelId || '3as', null);
    if (textEl) textEl.textContent = `جاري تحميل بيانات ${meta.levelLabel}...`;
    banner.classList.remove('hidden');
  } else {
    banner.classList.add('hidden');
  }
}

function ensureActiveLevelReady(levelId, onReady) {
  const lvl = levelId || appState.level || '3as';
  const loader = (typeof window !== 'undefined') ? window.LevelLoader : null;
  if (!loader || loader.isLoaded(lvl)) {
    if (typeof onReady === 'function') onReady();
    return Promise.resolve(true);
  }
  setLevelLoadingBanner(true, lvl);
  return loader.ensureLevelLoaded(lvl)
    .then(() => {
      setLevelLoadingBanner(false, lvl);
      if (typeof onReady === 'function') onReady();
      return true;
    })
    .catch((err) => {
      setLevelLoadingBanner(false, lvl);
      console.error('[LevelLoader]', err);
      if (typeof onReady === 'function') onReady();
      return false;
    });
}

function bootWithStudentProfile() {
  const profile = StudentProfile.load();
  if (profile && profile.initialized) {
    StudentProfile.applyToUI(profile);
    const lvl = profile.level || '3as';
    const meta = getLevelMeta(lvl, profile.branch);
    appState.currentSubject = meta.defaultSubject;
    ensureActiveLevelReady(lvl, () => {
      if (lvl === '3as') {
        renderLessons(appState.currentSubject);
        // إعادة ضبط فلاتر الفيديو عند فتح درس جديد
  appState.videoFilterType = 'all';
  appState.videoFilterChannel = 'all';
  renderChannelsVideos(appState.currentLesson);
      }
      showDashboard(true);
    });
  } else {
    showOnboardingScreen();
  }
}

function showOnboardingScreen() {
  const screen = document.getElementById('screen-onboarding');
  if (screen) {
    // إخفاء جميع الشاشات الأخرى قبل إظهار شاشة اختيار الطور
    if (typeof hideAllScreens === 'function') {
      hideAllScreens();
    } else {
      wizardContainer && wizardContainer.classList.add('hidden');
      screenDashboard && screenDashboard.classList.add('hidden');
    }
    screen.classList.remove('hidden');
    if (typeof document !== 'undefined' && document.body && document.body.classList) {
      document.body.classList.add('onboarding-active');
    }
    // تعيين المستوى الافتراضي في شاشة الإعداد
    onboardingSelectLevel(_obSelectedLevel || '4am');
  }
}

function handleBrandLogoClick() {
  const profile = StudentProfile.load();
  if (profile && profile.initialized) {
    showDashboard();
  } else {
    showOnboardingScreen();
  }
}

// ============================================================
// Onboarding screen logic
// ============================================================

let _obSelectedLevel = '4am';
let _obSelectedBranch = 'آداب وفلسفة';

const ONBOARDING_LEVEL_PREVIEWS = {
  '1am': {
    title: 'ماذا ستفتح لك المنصة في السنة الأولى متوسط (1AM)؟',
    desc: '9 مواد رسمية • 108 دروس مفصلة • 126 مورداً أصلياً (20/20) • 138 فيديو يوتيوب موثق • حاسبة المعدل.',
    cta: 'ابدأ الدراسة — السنة الأولى متوسط'
  },
  '2am': {
    title: 'ماذا ستفتح لك المنصة في السنة الثانية متوسط (2AM)؟',
    desc: '9 مواد رسمية • 108 دروس مفصلة • 126 مورداً أصلياً (20/20) • 127 فيديو يوتيوب موثق • حاسبة المعدل.',
    cta: 'ابدأ الدراسة — السنة الثانية متوسط'
  },
  '3am': {
    title: 'ماذا ستفتح لك المنصة في السنة الثالثة متوسط (3AM)؟',
    desc: '9 مواد رسمية • 108 دروس مفصلة • 126 مورداً أصلياً (20/20) • 560 فيديو يوتيوب مدقق • حاسبة المعدل.',
    cta: 'ابدأ الدراسة — السنة الثالثة متوسط'
  },
  '4am': {
    title: 'ماذا ستفتح لك المنصة في السنة الرابعة متوسط (BEM)؟',
    desc: '9 مواد أساسية • 144 دورة رسمية لشهادة BEM (2010–2025) مع الحلول • دروس مصورة وحاسبة معدل BEM الرسمية.',
    cta: 'ابدأ التحضير — شهادة BEM'
  },
  '1as': {
    title: 'ماذا ستفتح لك المنصة في الأولى ثانوي — جذع مشترك آداب؟',
    desc: '9 مواد (بما فيها الإعلام الآلي) • 108 دروس • 126 مورداً أصلياً (20/20) • 598 فيديو يوتيوب موثق • حاسبة التوجيه.',
    cta: 'ابدأ الدراسة — الأولى ثانوي آداب'
  },
  '3as': {
    title: 'ماذا ستفتح لك المنصة في الثالثة ثانوي (البكالوريا)؟',
    desc: '7 مواد أساسية لشعبة آداب وفلسفة • دروس مصورة لأساتذة معتمدين • ملخصات ومواضيع بكالوريا رسمية.',
    cta: 'ابدأ التحضير — شهادة البكالوريا'
  }
};

function onboardingSelectLevel(level) {
  _obSelectedLevel = level;
  document.querySelectorAll('[data-ob-level]').forEach(btn => {
    const isSel = btn.getAttribute('data-ob-level') === level;
    if (isSel) {
      btn.classList.add('is-selected-level', 'border-brand-700', 'bg-brand-50');
      btn.classList.remove('border-slate-200');
    } else {
      btn.classList.remove('is-selected-level', 'border-brand-700', 'bg-brand-50');
      btn.classList.add('border-slate-200');
    }
    if (btn.setAttribute) btn.setAttribute('aria-pressed', isSel ? 'true' : 'false');
  });

  const preview = ONBOARDING_LEVEL_PREVIEWS[level] || ONBOARDING_LEVEL_PREVIEWS['4am'];
  const previewTitle = document.getElementById('onboarding-preview-title');
  const previewDesc = document.getElementById('onboarding-preview-desc');
  const submitLabel = document.getElementById('onboarding-submit-label');
  if (previewTitle) previewTitle.textContent = preview.title;
  if (previewDesc) previewDesc.textContent = preview.desc;
  if (submitLabel) submitLabel.textContent = preview.cta;

  const branchSection = document.getElementById('onboarding-branch-section');
  const branch1asSection = document.getElementById('onboarding-branch-1as-section');
  if (branchSection) {
    if (level === '3as') {
      branchSection.classList.remove('hidden');
      if (!_obSelectedBranch || _obSelectedBranch === 'جذع مشترك آداب') onboardingSelectBranch('آداب وفلسفة');
    } else {
      branchSection.classList.add('hidden');
    }
  }
  if (branch1asSection) {
    if (level === '1as') {
      branch1asSection.classList.remove('hidden');
      _obSelectedBranch = 'جذع مشترك آداب';
    } else {
      branch1asSection.classList.add('hidden');
    }
  }
  onboardingValidate();
}

function onboardingSelectBranch(branch) {
  _obSelectedBranch = branch;
  document.querySelectorAll('[data-ob-branch]').forEach(btn => {
    if (btn.getAttribute('data-ob-branch') === branch) {
      btn.classList.add('is-selected-branch', 'border-brand-700', 'bg-brand-100');
      btn.classList.remove('border-slate-200');
    } else {
      btn.classList.remove('is-selected-branch', 'border-brand-700', 'bg-brand-100');
      btn.classList.add('border-slate-200');
    }
  });
  onboardingValidate();
}

function onboardingValidate() {
  const nameInput = document.getElementById('onboarding-name-input');
  const submitBtn = document.getElementById('onboarding-submit-btn');
  const welcomeTitle = document.getElementById('onboarding-welcome-title');
  const nameCheck = document.getElementById('onboarding-name-check');
  const hint = document.getElementById('onboarding-validation-hint');
  const trimmedName = nameInput ? nameInput.value.trim() : '';
  const hasName = trimmedName.length > 0;
  const hasLevel = !!_obSelectedLevel;
  const hasBranch = _obSelectedLevel === '4am' || _obSelectedLevel === '3am' || _obSelectedLevel === '2am' || _obSelectedLevel === '1am' || _obSelectedLevel === '1as' || !!_obSelectedBranch;

  if (welcomeTitle) {
    welcomeTitle.textContent = hasName
      ? ('أهلاً بك يا ' + trimmedName + ' في فضائك الدراسي')
      : 'مرحباً بك في فضائك الدراسي';
  }
  if (nameCheck) {
    if (hasName) nameCheck.classList.remove('hidden');
    else nameCheck.classList.add('hidden');
  }
  if (hint) {
    if (hasName) hint.classList.add('hidden');
    else hint.classList.remove('hidden');
  }

  if (submitBtn) {
    if (hasName && hasLevel && hasBranch) {
      submitBtn.removeAttribute('disabled');
    } else {
      submitBtn.setAttribute('disabled', 'true');
    }
  }
}

function onboardingSubmit() {
  const nameInput = document.getElementById('onboarding-name-input');
  const name = nameInput ? nameInput.value.trim() : '';
  const level = _obSelectedLevel || '4am';
  const branch = (level === '4am' || level === '3am' || level === '2am' || level === '1am') ? null : (level === '1as' ? 'جذع مشترك آداب' : (_obSelectedBranch || 'آداب وفلسفة'));
  if (!name) return;

  const profile = StudentProfile.save(name, branch, level);
  StudentProfile.applyToUI(profile);
  const meta = getLevelMeta(level, branch);
  appState.currentSubject = meta.defaultSubject;

  // إخفاء شاشة الإعداد والانتقال للوحة التحكم بعد تحميل حزمة الطور فقط
  const screen = document.getElementById('screen-onboarding');
  if (screen) screen.classList.add('hidden');
  if (typeof document !== 'undefined' && document.body && document.body.classList) {
    document.body.classList.remove('onboarding-active');
  }

  ensureActiveLevelReady(level, () => {
    if (level === '3as') {
      renderLessons(appState.currentSubject);
      // إعادة ضبط فلاتر الفيديو عند فتح درس جديد
  appState.videoFilterType = 'all';
  appState.videoFilterChannel = 'all';
  renderChannelsVideos(appState.currentLesson);
    }
    showDashboard();
  });
}

// ============================================================
// Settings Modal
// ============================================================

function openStudentSettings() {
  const modal = document.getElementById('student-settings-modal');
  if (!modal) return;
  setActiveHeaderTab('account');
  // تعبئة القيم الحالية
  const profile = StudentProfile.load();
  const nameInput = document.getElementById('settings-name-input');
  const levelSelect = document.getElementById('settings-level-select');
  const branchSelect = document.getElementById('settings-branch-select');
  const branchContainer = document.getElementById('settings-branch-container');

  if (nameInput) nameInput.value = (profile && profile.name) ? profile.name : '';
  const lvl = (profile && profile.level) ? profile.level : '3as';
  if (levelSelect) levelSelect.value = lvl;
  if (branchSelect) branchSelect.value = (profile && profile.branch) ? profile.branch : 'آداب وفلسفة';

  if (branchContainer) {
    if (lvl === '3as') {
      branchContainer.classList.remove('hidden');
    } else {
      branchContainer.classList.add('hidden');
    }
  }
  modal.classList.remove('hidden');
}

function onSettingsLevelChange() {
  const levelSelect = document.getElementById('settings-level-select');
  const branchContainer = document.getElementById('settings-branch-container');
  if (!levelSelect || !branchContainer) return;
  if (levelSelect.value === '3as') {
    branchContainer.classList.remove('hidden');
  } else {
    branchContainer.classList.add('hidden');
  }
}

function closeStudentSettings() {
  const modal = document.getElementById('student-settings-modal');
  if (modal) modal.classList.add('hidden');
  setActiveHeaderTab('subjects');
}

function saveStudentSettings() {
  const nameInput = document.getElementById('settings-name-input');
  const levelSelect = document.getElementById('settings-level-select');
  const branchSelect = document.getElementById('settings-branch-select');

  const name = nameInput ? nameInput.value.trim() : '';
  const level = levelSelect ? levelSelect.value : '3as';
  const branch = level === '3as' ? (branchSelect ? branchSelect.value : 'آداب وفلسفة') : (level === '1as' ? 'جذع مشترك آداب' : null);

  if (!name) {
    if (nameInput) nameInput.focus();
    return;
  }
  const profile = StudentProfile.save(name, branch, level);
  StudentProfile.applyToUI(profile);
  const meta = getLevelMeta(level, branch);
  appState.currentSubject = meta.defaultSubject;
  closeStudentSettings();
  ensureActiveLevelReady(level, () => {
    showDashboard();
  });
}

function confirmResetStudentProfile() {
  const confirmed = window.confirm('سيتم حذف اسمك وشعبتك المحفوظة محلياً. ستظهر شاشة الإعداد عند التحديث التالي.\n\nتأكيد إعادة الضبط؟');
  if (!confirmed) return;
  StudentProfile.reset();
  closeStudentSettings();
  // إظهار شاشة الإعداد فوراً
  hideAllScreens();
  _obSelectedBranch = null;
  const nameInput = document.getElementById('onboarding-name-input');
  if (nameInput) nameInput.value = '';
  document.querySelectorAll('[data-ob-branch]').forEach(btn => {
    btn.classList.remove('is-selected-branch', 'border-brand-700', 'bg-brand-100', 'border-brand-500', 'bg-brand-50/50');
    btn.classList.add('border-slate-200');
  });
  const submitBtn = document.getElementById('onboarding-submit-btn');
  if (submitBtn) submitBtn.setAttribute('disabled', 'true');
  // إخفاء badge الهيدر
  const headerBadge = document.getElementById('user-badge');
  if (headerBadge) headerBadge.classList.add('hidden');
  showOnboardingScreen();
}

// تهيئة الصفحة عند التحميل (بدون تحميل البيانات مسبقاً — تُحمّل حسب الطور المختار فقط)
document.addEventListener('DOMContentLoaded', () => {
  updateStepUI();
  initYouTubeErrorListener();
  // نظام الملف الشخصي — يحمّل حزمة الطور المحفوظ فقط
  bootWithStudentProfile();
});


// ============================================================
// 1. خدمات وروابط YouTube (YouTube & Media Resolver)
// ============================================================

function extractYouTubeId(url) {
  if (!url) return null;
  const cleanUrl = String(url).trim();
  // حظر روابط البحث مباشرة
  if (cleanUrl.includes('search_query=') || cleanUrl.includes('results?') || cleanUrl.includes('google.com/search')) {
    return null;
  }
  // معرّف مباشر 11 حرفاً
  if (/^[a-zA-Z0-9_-]{11}$/.test(cleanUrl)) return cleanUrl;
  // استخراج المعرّف من مختلف صيغ روابط يوتيوب (watch, youtu.be, embed, shorts)
  const match = cleanUrl.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=|shorts\/))([\w-]{11})/);
  return match ? match[1] : null;
}

/**
 * منشئ روابط التضمين المعتمدة والمتوافقة مع الاستضافة الثابتة (GitHub Pages)
 * وسياسة Referrer لتفادي Error 153 وضمان صحة المعاملات.
 *
 * @param {string} videoId معرف الفيديو (11 حرفاً) أو رابطه
 * @param {object} options خيارات التضمين (autoplay)
 * @returns {string} رابط التضمين القياسي أو فارغ إذا كان المعرّف غير صالح
 */
function buildYouTubeEmbedUrl(videoId, options = {}) {
  const cleanId = extractYouTubeId(videoId);
  if (!cleanId) return '';

  const queryParts = [];
  queryParts.push('enablejsapi=1');
  queryParts.push('rel=0');
  queryParts.push('playsinline=1');

  if (options.autoplay !== undefined) {
    queryParts.push(`autoplay=${options.autoplay ? '1' : '0'}`);
  }

  // تمرير origin و widget_referrer ديناميكياً في بيئات الويب (GitHub Pages / HTTPS)
  if (typeof window !== 'undefined' && window.location) {
    const origin = window.location.origin;
    const protocol = window.location.protocol;
    if ((protocol === 'http:' || protocol === 'https:') && origin && origin !== 'null') {
      queryParts.push(`origin=${encodeURIComponent(origin)}`);
      if (window.location.href) {
        queryParts.push(`widget_referrer=${encodeURIComponent(window.location.href)}`);
      }
    }
  }

  return `https://www.youtube.com/embed/${cleanId}?${queryParts.join('&')}`;
}

function getYouTubeEmbedUrl(channel, title, explicitUrl) {
  if (explicitUrl) {
    const id = extractYouTubeId(explicitUrl);
    if (id) {
      return buildYouTubeEmbedUrl(id, { autoplay: 1 });
    }
  }
  return '';
}

function resolveVideoUrls(vid, channel) {
  if (!vid) return { watchUrl: '', embedUrl: '', youtubeId: null, source: 'unresolved' };

  // 1. رابط مخصص محفوظ محلياً
  const saved = PlatformStore.getCustomVideoUrl(channel, vid.title);
  if (saved) {
    const customId = extractYouTubeId(saved);
    if (customId) {
      return {
        watchUrl: `https://www.youtube.com/watch?v=${customId}`,
        embedUrl: buildYouTubeEmbedUrl(customId, { autoplay: 1 }),
        youtubeId: customId,
        source: 'custom'
      };
    }
  }

  // 2. فحص جميع حقول المعرف الممكنة (youtubeId, videoId, id, url, sourceUrl)
  const candidate = vid.youtubeId || vid.videoId || (vid.id && /^[a-zA-Z0-9_-]{11}$/.test(vid.id) ? vid.id : null);
  const cleanId = extractYouTubeId(candidate) || extractYouTubeId(vid.url) || extractYouTubeId(vid.sourceUrl);

  if (cleanId) {
    return {
      watchUrl: `https://www.youtube.com/watch?v=${cleanId}`,
      embedUrl: buildYouTubeEmbedUrl(cleanId, { autoplay: 1 }),
      youtubeId: cleanId,
      source: 'direct-id'
    };
  }

  // 3. صفر روابط بحث للمشغل: عدم تمرير أي Search URL إلى المشغل إطلاقاً
  return {
    watchUrl: '',
    embedUrl: '',
    youtubeId: null,
    source: 'unresolved'
  };
}

/**
 * معالج أخطاء مشغل يوتيوب (Error 153, 100, 101, 150)
 */
function handleYouTubePlayerError(errorCode) {
  const fallbackEl = document.getElementById('video-error-fallback');
  const embedFrame = document.getElementById('video-embed-frame');
  const previewFrame = document.getElementById('video-preview-frame');
  const errorTitleEl = document.getElementById('video-error-title');
  const errorDescEl = document.getElementById('video-error-desc');
  const externalBtn = document.getElementById('video-error-external-btn');

  if (!fallbackEl) return;

  let title = 'تعذر تشغيل الفيديو داخل المشغل';
  let desc = 'يقيد مشغل YouTube التضمين المباشر لهذا الفيديو عبر هذا البروتوكول. يمكنك مشاهدته مباشرة عبر الرابط الرسمي.';

  if (errorCode === 153) {
    title = 'خطأ في إعدادات مشغل الفيديو (Error 153)';
    desc = (typeof window !== 'undefined' && window.location && window.location.protocol === 'file:')
      ? 'للاختبار المحلي استخدم خادم HTTP محلي. أما النسخة النهائية فتعمل وتُشغّل الفيديوهات مباشرة عبر GitHub Pages.'
      : 'حدث قيد على ترويسة المشغل أو سياسة الأمان (Error 153). يرجى فتح الفيديو مباشرة عبر الرابط المرفق.';
  } else if (errorCode === 101 || errorCode === 150) {
    title = `تضمين الفيديو محظور (Error ${errorCode})`;
    desc = 'قام ناشر هذا المقطع أو القناة بحظر تشغيل الفيديو خارج موقع YouTube. يمكنك متابعة المشاهدة مباشرة عبر الرابط الرسمي.';
  } else if (errorCode === 100) {
    title = 'الفيديو غير متاح (Error 100)';
    desc = 'هذا المقطع تم حذفه أو ضبطه كخاص على YouTube.';
  } else if (errorCode === 2 || errorCode === 5) {
    title = `معاملات الفيديو غير صالحة (Error ${errorCode})`;
    desc = 'معاملات رابط الفيديو غير صحيحة أو لم يتم تعيين معرّف فيديو معتمد لهذا الدرس.';
  }

  if (errorTitleEl) errorTitleEl.textContent = title;
  if (errorDescEl) errorDescEl.textContent = desc;
  if (externalBtn) {
    externalBtn.href = appState.currentYouTubeUrl || '#';
  }

  if (embedFrame) embedFrame.classList.add('hidden');
  if (previewFrame) previewFrame.classList.add('hidden');
  fallbackEl.classList.remove('hidden');
}

/**
 * مراقبة رسائل postMessage القادمة من مشغل YouTube
 */
function initYouTubeErrorListener() {
  if (typeof window === 'undefined' || !window.addEventListener) return;
  window.addEventListener('message', (event) => {
    if (!event.origin || (!event.origin.includes('youtube.com') && !event.origin.includes('youtube-nocookie.com'))) {
      return;
    }

    let payload = event.data;
    if (typeof payload === 'string') {
      try {
        payload = JSON.parse(payload);
      } catch (e) {
        return;
      }
    }

    if (!payload) return;

    if (payload.event === 'onError' && typeof payload.info !== 'undefined') {
      handleYouTubePlayerError(Number(payload.info));
    } else if (payload.info && typeof payload.info === 'number' && [153, 100, 101, 150, 2, 5].includes(payload.info)) {
      handleYouTubePlayerError(payload.info);
    }
  });
}

// ============================================================
// 2. محرك العرض العام للدروس والفيديوهات والتمارين
// ============================================================

/**
 * بناء قائمة دروس أي مادة ديناميكياً
 */
function renderLessons(subjectTitle) {
  if (!lessonsListContainer) return;
  const lessons = PlatformStore.getLessons(subjectTitle, appState.level);
  const subjObj = PlatformStore.getSubject(subjectTitle, appState.level);
  const subjKey = (subjObj && subjObj.id) ? subjObj.id : subjectTitle;

  if (!lessons || lessons.length === 0) {
    lessonsListContainer.innerHTML = `
      <div class="text-center py-12 px-6 bg-slate-50/80 rounded-2xl border border-slate-200">
        <div class="w-12 h-12 rounded-xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
          <svg class="w-6 h-6 stroke-current stroke-[2]" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"></path>
          </svg>
        </div>
        <h4 class="text-sm font-bold text-slate-800 mb-1">لا توجد دروس مسجلة حالياً</h4>
        <p class="text-xs text-slate-500">جاري إدراج المنهاج الرسمي لمادة ${subjectTitle}.</p>
      </div>
    `;
    return;
  }

  lessonsListContainer.innerHTML = lessons.map(lesson => {
    const safeTitle = (lesson.title || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/"/g, '&quot;');
    const isActive = lesson.title === appState.currentLesson;
    const isDone = LearningProgress.isLessonCompleted(appState.level, subjKey, lesson.title);
    return `
    <div onclick="openLessonHub('${safeTitle}')" class="lesson-row-card p-3 sm:p-4 flex items-center justify-between gap-4 ${isActive ? 'is-active-lesson' : ''} ${isDone ? 'border-emerald-200 bg-emerald-50/25' : ''}" title="انقر لفتح فضاء الدرس وفيديوهاته" role="button" tabindex="0">
      
      <div class="flex items-center gap-3 sm:gap-4 overflow-hidden">
        <span class="w-6 h-6 rounded-full border ${isDone ? 'border-emerald-600 bg-emerald-600 text-white' : (isActive ? 'border-brand-600 bg-brand-700 text-white shadow-xs' : 'border-slate-300 bg-white text-slate-500')} text-xs font-bold flex items-center justify-center shrink-0 transition-colors">
          ${isDone ? '<svg class="w-3.5 h-3.5 stroke-current stroke-[2.6]" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>' : lesson.id}
        </span>
        <div class="min-w-0">
          <h3 class="text-sm sm:text-base font-bold ${isActive ? 'text-brand-900 font-extrabold' : 'text-slate-800'} truncate">
            ${lesson.title}
          </h3>
          ${isDone ? '<span class="inline-block text-[10px] font-bold text-emerald-700 mt-0.5">تمت مراجعة الدرس</span>' : ''}
        </div>
      </div>

      <div class="flex items-center gap-2 sm:gap-2.5 shrink-0">
        
        <div class="stat-pill px-2.5 py-1 flex items-center gap-1.5" title="${lesson.teachers} أساتذة محاضرين">
          <span class="text-xs sm:text-sm font-bold text-slate-700">${lesson.teachers}</span>
          <svg class="w-4 h-4 text-indigo-600 stroke-current stroke-[2]" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <rect x="9" y="3" width="13" height="10" rx="1.5"></rect>
            <line x1="12" y1="7" x2="19" y2="7"></line>
            <line x1="15.5" y1="13" x2="15.5" y2="21"></line>
            <circle cx="4.5" cy="6" r="2"></circle>
            <path d="M2 19v-4a2.5 2.5 0 0 1 5 0v4"></path>
            <path d="M7 11l3-1"></path>
          </svg>
        </div>

        <div class="stat-pill px-2.5 py-1 flex items-center gap-1.5" title="${lesson.videos} مقطع فيديو">
          <span class="text-xs sm:text-sm font-bold text-slate-700">${lesson.videos}</span>
          <svg class="w-4 h-4 text-red-600 stroke-current stroke-[2]" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <rect x="2" y="3" width="20" height="13" rx="2"></rect>
            <polygon points="10 7 15 9.5 10 12 10 7" fill="currentColor"></polygon>
            <line x1="7" y1="20" x2="17" y2="20"></line>
            <line x1="12" y1="16" x2="12" y2="20"></line>
          </svg>
        </div>

      </div>

    </div>
  `;
  }).join('');
}

/**
 * فتح شاشة فهرس الدروس لأي مادة
 */
function openLessonsIndex(subjectTitle, isPopState = false) {
  let targetSubj = null;
  if (typeof subjectTitle === 'string' && subjectTitle.trim() !== '') {
    const raw = subjectTitle.trim();
    targetSubj = PlatformStore.getSubject(raw, appState.level);
    if (targetSubj) {
      appState.currentSubject = targetSubj.name;
      if (targetSubj.levelId) appState.level = targetSubj.levelId;
      else if (targetSubj.id && String(targetSubj.id).endsWith('_4am')) appState.level = '4am';
      else if (targetSubj.id && String(targetSubj.id).endsWith('_1am')) appState.level = '1am';
      else if (targetSubj.id && String(targetSubj.id).endsWith('_2am')) appState.level = '2am';
      else if (targetSubj.id && String(targetSubj.id).endsWith('_3am')) appState.level = '3am';
      else if (targetSubj.id && String(targetSubj.id).endsWith('_1as')) appState.level = '1as';
    } else {
      appState.currentSubject = raw;
    }
  }
  const meta = getLevelMeta(appState.level, appState.branch);
  appState.currentSubject = appState.currentSubject || meta.defaultSubject;

  const subj = targetSubj || PlatformStore.getSubject(appState.currentSubject, appState.level);
  const displaySubjectName = subj ? subj.name : appState.currentSubject;
  appState.currentSubject = displaySubjectName;
  sessionStorage.setItem('currentSubject', displaySubjectName);

  const subjectBtn = document.getElementById('lessons-breadcrumb-subject-btn');
  const subjectText = document.getElementById('lessons-breadcrumb-subject-text');
  const titleEl = document.getElementById('lessons-index-title');
  const subtitleEl = document.getElementById('lessons-index-subtitle');
  const backBtnText = document.getElementById('lessons-back-btn-text');

  const lessons = PlatformStore.getLessons(displaySubjectName, appState.level);

  if (subjectText) subjectText.textContent = `المادة: ${displaySubjectName}`;
  if (titleEl) titleEl.textContent = `فهرس الدروس (${lessons.length})`;
  if (subtitleEl) subtitleEl.textContent = `المحتوى المفصل لمادة ${displaySubjectName} — ${meta.levelLabel} (${meta.branchLabel})`;
  if (backBtnText) backBtnText.textContent = `العودة لفضاء مادة ${displaySubjectName}`;

  renderLessons(displaySubjectName);

  hideAllScreens();
  screenLessonsIndex.classList.remove('hidden');
  screenLessonsIndex.classList.add('animate-fadeIn');

  if (!isPopState) {
    pushNavigationState('lessons');
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// دالة توافقية مع الاستدعاءات القديمة
function openPhilosophyLessonsIndex() {
  openLessonsIndex(appState.currentSubject || 'الفلسفة');
}

/**
 * فتح فضاء خيارات الدرس (فيديو الدرس | تمارين)
 */
function openLessonHub(lessonTitle, isPopState = false) {
  if (typeof lessonTitle === 'string' && lessonTitle.trim() !== '') {
    appState.currentLesson = lessonTitle.trim();
  }
  appState.currentLesson = appState.currentLesson || 'الإحساس والادراك';
  sessionStorage.setItem('currentLesson', appState.currentLesson);

  const titleEl = document.getElementById('lesson-hub-title');
  if (titleEl) titleEl.textContent = appState.currentLesson;

  const lessonInfo = PlatformStore.getLesson(appState.currentSubject, appState.currentLesson, appState.level);
  const channels = PlatformStore.getLessonVideos(appState.currentSubject, appState.currentLesson, appState.level);
  
  let totalVideos = 0;
  channels.forEach(ch => { totalVideos += (ch.videos ? ch.videos.length : 0); });
  if (totalVideos === 0 && lessonInfo) totalVideos = lessonInfo.videos;

  const hubBadge = document.getElementById('hub-videos-count-badge');
  if (hubBadge) {
    if (totalVideos === 0 && lessonInfo && lessonInfo.studyNote) {
      hubBadge.textContent = 'ملخص وشرح مكتوب متوفر';
    } else {
      hubBadge.textContent = `${totalVideos} مقطع فيديو وشرح`;
    }
  }

  let exercises = PlatformStore.getLessonExercises(appState.currentSubject, appState.currentLesson, appState.level);
  if (exercises.length === 0 && (appState.level === '1am' || appState.level === '2am' || appState.level === '3am' || appState.level === '1as')) {
    exercises = PlatformStore.getResourcesByType(appState.currentSubject, 'exercise', appState.level);
  }
  const hubExBadge = document.getElementById('hub-exercises-count-badge');
  if (hubExBadge) hubExBadge.textContent = `${exercises.length} تمارين تطبيقية ونماذج`;

  hideAllScreens();
  screenLessonHub.classList.remove('hidden');
  screenLessonHub.classList.add('animate-fadeIn');

  if (!isPopState) {
    pushNavigationState('hub');
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/**
 * فتح قائمة فيديوهات الدرس
 */
function openLessonVideos(lessonTitle, isPopState = false) {
  if (typeof lessonTitle === 'string' && lessonTitle.trim() !== '') {
    appState.currentLesson = lessonTitle.trim();
  }
  appState.currentLesson = appState.currentLesson || 'الإحساس والادراك';
  sessionStorage.setItem('currentLesson', appState.currentLesson);

  const channels = PlatformStore.getLessonVideos(appState.currentSubject, appState.currentLesson, appState.level);
  let totalVids = 0;
  channels.forEach(ch => { totalVids += (ch.videos ? ch.videos.length : 0); });
  if (totalVids === 0) {
    const lessonInfo = PlatformStore.getLesson(appState.currentSubject, appState.currentLesson, appState.level);
    totalVids = lessonInfo ? lessonInfo.videos : 0;
  }

  const bcEl = document.getElementById('videos-breadcrumb-lesson-text');
  if (bcEl) bcEl.textContent = `عنوان الدرس: ${appState.currentLesson}`;

  const titleEl = document.getElementById('videos-list-title');
  if (titleEl) titleEl.textContent = `فهرس فيديوهات الدرس (${totalVids})`;

  const subEl = document.getElementById('videos-list-subtitle');
  if (subEl) subEl.textContent = `شروحات ومحاضرات درس ${appState.currentLesson} مصنفة حسب قنوات الأساتذة`;

  // إعادة ضبط فلاتر الفيديو عند فتح درس جديد
  appState.videoFilterType = 'all';
  appState.videoFilterChannel = 'all';
  renderChannelsVideos(appState.currentLesson);

  hideAllScreens();
  screenLessonVideos.classList.remove('hidden');
  screenLessonVideos.classList.add('animate-fadeIn');

  if (!isPopState) {
    pushNavigationState('videos');
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}


/**
 * بناء قائمة الفيديوهات مصنفة بالقنوات والصور المصغرة
 */
function renderChannelsVideos(lessonName) {
  if (!channelsVideosContainer) return;

  const lessonObj = PlatformStore.getLesson(appState.currentSubject, lessonName, appState.level);
  const studyCardEl = document.getElementById('lesson-written-study-card');
  const hasStudyNote = !!(lessonObj && lessonObj.studyNote);

  if (studyCardEl) {
    if (hasStudyNote) {
      const note = lessonObj.studyNote;
      const rulesHtml = (note.keyRules || []).map(r => `
        <li class="flex items-start gap-2 text-xs sm:text-sm text-slate-700 leading-relaxed">
          <span class="w-1.5 h-1.5 rounded-full bg-brand-600 mt-2 shrink-0"></span>
          <span>${r}</span>
        </li>
      `).join('');
      const mistakesHtml = (note.commonMistakes || []).map(m => `
        <li class="flex items-start gap-2 text-xs sm:text-sm text-amber-950 leading-relaxed">
          <span class="w-1.5 h-1.5 rounded-full bg-amber-600 mt-2 shrink-0"></span>
          <span>${m}</span>
        </li>
      `).join('');
      studyCardEl.innerHTML = `
        <details class="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden group">
          <summary class="flex items-center justify-between gap-3 px-5 py-4 cursor-pointer select-none bg-slate-50/80 hover:bg-brand-50/50 transition-colors list-none">
            <div class="flex flex-wrap items-center gap-2">
              <span class="px-2.5 py-1 rounded-lg bg-brand-50 text-brand-800 border border-brand-200 text-xs font-bold">ملخص مكتوب وقواعد وأخطاء شائعة لهذا الدرس</span>
              ${lessonObj.term ? `<span class="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-600 text-xs font-bold">الفصل ${lessonObj.term}</span>` : ''}
            </div>
            <span class="text-xs font-bold text-brand-700 shrink-0">اضغط للفتح أو الطباعة</span>
          </summary>
          <div class="p-5 sm:p-6 border-t border-slate-100 space-y-4">
            <div class="flex items-center justify-end">
              <button onclick="window.print()" type="button" class="text-xs font-bold text-slate-700 hover:text-brand-700 bg-slate-100 hover:bg-brand-50 px-3 py-1.5 rounded-lg transition-colors cursor-pointer">طباعة الملخص</button>
            </div>
            <p class="text-sm sm:text-base font-semibold text-slate-800 leading-relaxed">${note.summary || ''}</p>
            ${rulesHtml ? `
              <div class="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
                <h4 class="text-xs font-extrabold text-brand-900">القواعد والمفاهيم الأساسية:</h4>
                <ul class="space-y-1.5">${rulesHtml}</ul>
              </div>
            ` : ''}
            ${note.example ? `
              <div class="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 text-xs sm:text-sm text-emerald-950 leading-relaxed">
                <strong class="block text-emerald-800 mb-1">مثال تطبيقي محلول:</strong>
                <span style="white-space: pre-line;">${note.example}</span>
              </div>
            ` : ''}
            ${mistakesHtml ? `
              <div class="p-4 rounded-xl bg-amber-50/80 border border-amber-200 space-y-2">
                <h4 class="text-xs font-extrabold text-amber-900">أخطاء شائعة وتنبيهات للفرض والاختبار:</h4>
                <ul class="space-y-1.5">${mistakesHtml}</ul>
              </div>
            ` : ''}
            <div class="flex flex-wrap items-center gap-2 pt-2">
              <button onclick="openLessonExercises()" type="button" class="px-4 py-2 rounded-xl bg-brand-700 hover:bg-brand-800 text-white text-xs font-bold cursor-pointer transition-colors">الانتقال لتمارين هذا الدرس</button>
              <button onclick="openResourceIndex('exam', appState.currentSubject)" type="button" class="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold cursor-pointer transition-colors">اختبارات المادة المقترحة</button>
            </div>
          </div>
        </details>
      `;
      studyCardEl.classList.remove('hidden');
    } else {
      studyCardEl.innerHTML = '';
      studyCardEl.classList.add('hidden');
    }
  }

  const channels = PlatformStore.getLessonVideos(appState.currentSubject, lessonName, appState.level);
  const toolbarEl = document.getElementById('lesson-videos-toolbar');
  const subjObjForProg = PlatformStore.getSubject(appState.currentSubject, appState.level);
  const subjKeyForProg = (subjObjForProg && subjObjForProg.id) ? subjObjForProg.id : appState.currentSubject;
  const isLessonDone = LearningProgress.isLessonCompleted(appState.level, subjKeyForProg, lessonName);

  if (!channels || channels.length === 0) {
    if (toolbarEl) toolbarEl.innerHTML = '';
    if (hasStudyNote) {
      channelsVideosContainer.innerHTML = `
        <div class="text-center py-6 px-5 bg-slate-50/80 rounded-2xl border border-slate-200">
          <p class="text-xs text-slate-500">الشرح المكتوب أسفل الصفحة متاح بالكامل دون اتصال. يمكن للأساتذة المساهمين إضافة روابط شروحات مرئية موثقة لاحقاً.</p>
        </div>
      `;
    } else {
      channelsVideosContainer.innerHTML = `
        <div class="text-center py-12 px-6 bg-slate-50/90 rounded-2xl border border-slate-200 shadow-2xs">
          <div class="w-12 h-12 rounded-xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
            <svg class="w-6 h-6 stroke-current stroke-[1.8]" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round">
              <rect x="2" y="3" width="20" height="14" rx="2"></rect>
              <polygon points="10 8 16 11 10 14 10 8" fill="currentColor"></polygon>
            </svg>
          </div>
          <h4 class="text-sm font-bold text-slate-800 mb-1">لم يتم إدراج فيديوهات موثقة لهذا الدرس بعد</h4>
          <p class="text-xs text-slate-500 max-w-md mx-auto">يجري العمل على تدقيق واعتماد شروحات الأساتذة لهذا الدرس وفق المنهاج الجزائري المعتمد.</p>
        </div>
      `;
    }
    return;
  }

  // شريط التصفية الذكية للفيديوهات (حسب النوع + القناة + زر إتمام الدرس)
  const activeType = appState.videoFilterType || 'all';
  const activeChan = appState.videoFilterChannel || 'all';
  if (toolbarEl) {
    const typeCounts = { all: 0, lesson: 0, exercise: 0, revision: 0 };
    channels.forEach(ch => {
      (ch.videos || []).forEach(v => {
        const tag = classifyVideoTag(v.title);
        typeCounts.all++;
        typeCounts[tag.key] = (typeCounts[tag.key] || 0) + 1;
      });
    });
    const filterButtons = [
      { key: 'all', label: `الكل (${typeCounts.all})` },
      { key: 'lesson', label: `شرح الدرس (${typeCounts.lesson})` },
      { key: 'exercise', label: `تمارين محلولة (${typeCounts.exercise})` },
      { key: 'revision', label: `مراجعة واختبار (${typeCounts.revision})` }
    ].filter(b => b.key === 'all' || typeCounts[b.key] > 0);

    const chanPills = channels.length >= 2 ? `
      <div class="flex flex-wrap items-center gap-1.5 pt-2.5 border-t border-slate-100">
        <span class="text-[11px] font-bold text-slate-400 ml-1">الأساتذة:</span>
        <button type="button" onclick="setVideoFilterChannel('all')" class="text-[11px] font-bold px-2.5 py-1 rounded-full border transition-colors cursor-pointer ${activeChan === 'all' ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'}">جميع القنوات (${channels.length})</button>
        ${channels.map(c => {
          const safeC = (c.channel || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/"/g, '&quot;');
          const sel = activeChan === c.channel;
          return `<button type="button" onclick="setVideoFilterChannel('${safeC}')" class="text-[11px] font-bold px-2.5 py-1 rounded-full border transition-colors cursor-pointer ${sel ? 'bg-red-600 text-white border-red-600' : 'bg-white text-slate-700 border-slate-200 hover:border-red-300'}">${c.channel} (${c.videos.length})</button>`;
        }).join('')}
      </div>
    ` : '';

    toolbarEl.innerHTML = `
      <div class="bg-slate-50/90 border border-slate-200 rounded-2xl p-3.5 space-y-2.5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex flex-wrap items-center gap-1.5">
            ${filterButtons.map(b => `
              <button type="button" onclick="setVideoFilterType('${b.key}')" class="text-xs font-bold px-3 py-1.5 rounded-xl border transition-colors cursor-pointer ${activeType === b.key ? 'bg-brand-700 text-white border-brand-700 shadow-xs' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'}">${b.label}</button>
            `).join('')}
          </div>
          <button type="button" onclick="toggleCurrentLessonCompleted()" class="inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-1.5 rounded-xl border transition-colors cursor-pointer ${isLessonDone ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-emerald-800 border-emerald-200 hover:bg-emerald-50'}">
            <svg class="w-3.5 h-3.5 stroke-current stroke-[2.5]" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
            <span>${isLessonDone ? 'تم إتمام الدرس' : 'تحديد كمكتمل'}</span>
          </button>
        </div>
        ${chanPills}
      </div>
    `;
  }

  const filteredChannels = channels
    .filter(ch => activeChan === 'all' || ch.channel === activeChan)
    .map(ch => ({
      ...ch,
      videos: (ch.videos || []).filter(v => activeType === 'all' || classifyVideoTag(v.title).key === activeType)
    }))
    .filter(ch => ch.videos.length > 0);

  if (filteredChannels.length === 0) {
    channelsVideosContainer.innerHTML = `
      <div class="text-center py-8 px-5 bg-slate-50/80 rounded-2xl border border-slate-200">
        <p class="text-xs font-semibold text-slate-600 mb-2">لا توجد فيديوهات مطابقة لهذا الفلتر في هذا الدرس.</p>
        <button type="button" onclick="setVideoFilterType('all'); setVideoFilterChannel('all');" class="text-xs font-bold text-brand-700 hover:underline cursor-pointer">عرض جميع فيديوهات الدرس</button>
      </div>
    `;
    return;
  }

  channelsVideosContainer.innerHTML = filteredChannels.map((chan) => `
    <div class="bg-slate-50/80 rounded-2xl p-4 sm:p-5 border border-slate-200">
      
      <div class="flex items-center justify-between pb-3 border-b border-slate-200/80 mb-3">
        <div class="flex items-center gap-2">
          <div class="w-8 h-8 rounded-lg bg-red-100 text-red-700 flex items-center justify-center font-bold text-xs">
            <svg class="w-4 h-4 stroke-current stroke-[2]" viewBox="0 0 24 24" fill="none"><rect x="2" y="3" width="20" height="14" rx="2"></rect><polygon points="10 8 16 11 10 14 10 8" fill="currentColor"></polygon></svg>
          </div>
          <div>
            <span class="text-[11px] text-slate-400 block leading-tight">قناة:</span>
            ${chan.channelUrl ? `
              <a href="${chan.channelUrl}" target="_blank" rel="noopener" class="text-sm font-bold text-slate-900 hover:text-red-700 transition-colors flex items-center gap-1.5 group" title="زيارة القناة على YouTube">
                <span>${chan.channel}</span>
                <svg class="w-3.5 h-3.5 text-red-600 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"></path></svg>
              </a>
            ` : `<h4 class="text-sm font-bold text-slate-900">${chan.channel}</h4>`}
          </div>
        </div>
        <span class="text-xs font-semibold text-slate-500 bg-white border border-slate-200 px-2.5 py-0.5 rounded-full">
          ${chan.videos.length} فيديوهات
        </span>
      </div>

      <div class="space-y-2">
        ${chan.videos.map(vid => {
          const videoUrls = resolveVideoUrls(vid, chan.channel);
          const ytUrl = videoUrls.watchUrl;
          const isVerified = videoUrls.source === 'direct-id' || videoUrls.source === 'direct-url' || videoUrls.source === 'custom';
          const safeTitle = (vid.title || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/"/g, '&quot;');
          const safeChan = (chan.channel || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/"/g, '&quot;');
          const isActiveVideo = vid.title === appState.currentVideo;
          const vId = extractYouTubeId(vid.youtubeId || vid.videoId || vid.id || ytUrl);
          const isWatched = LearningProgress.isVideoWatched(vId);
          const tag = classifyVideoTag(vid.title);
          return `
          <div class="video-item-card p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${isActiveVideo ? 'is-active-video ring-2 ring-red-500/20' : ''} ${isVerified && !isActiveVideo ? 'border-r-4 border-r-emerald-500' : ''}">
            <div onclick="playVideoLesson('${safeTitle}', '${safeChan}')" class="flex items-center gap-3 cursor-pointer flex-1">
              ${vid.thumbnail ? `
                <div class="relative w-20 sm:w-24 h-12 sm:h-14 rounded-lg overflow-hidden shrink-0 border border-slate-200 bg-slate-100 shadow-xs">
                  <img src="${vid.thumbnail}" alt="${safeTitle}" loading="lazy" class="w-full h-full object-cover">
                  <div class="absolute inset-0 bg-black/25 flex items-center justify-center">
                    <div class="w-6 h-6 rounded-full ${isActiveVideo ? 'bg-emerald-600' : 'bg-red-600/90'} text-white flex items-center justify-center shadow">
                      <svg class="w-3 h-3 fill-current ml-0.5" viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
                    </div>
                  </div>
                </div>
              ` : `
                <div class="w-8 h-8 rounded-full ${isActiveVideo ? 'bg-red-100 text-red-700' : (isVerified ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600')} flex items-center justify-center shrink-0">
                  <svg class="w-3.5 h-3.5 fill-current ml-0.5" viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
                </div>
              `}
              <div class="min-w-0">
                <div class="flex flex-wrap items-center gap-1.5 mb-0.5">
                  <h5 class="text-xs sm:text-sm font-semibold ${isActiveVideo ? 'text-red-700 font-bold' : 'text-slate-800'} hover:text-red-700 transition-colors">
                    ${vid.title}
                  </h5>
                  <span class="text-[9px] font-bold px-1.5 py-0.5 rounded-md shrink-0 ${tag.cls}">${tag.label}</span>
                  ${isVerified ? `
                    <span class="text-[9px] font-bold text-emerald-700 bg-emerald-100/70 border border-emerald-300 px-1.5 py-0.2 rounded-md shrink-0">
                      رابط مؤكد
                    </span>
                  ` : ''}
                  ${isWatched ? `
                    <span class="text-[9px] font-bold text-slate-600 bg-slate-100 border border-slate-200 px-1.5 py-0.2 rounded-md shrink-0">
                      تمت المشاهدة
                    </span>
                  ` : ''}
                </div>
                ${vid.duration ? `<span class="text-[10px] text-slate-400">المدة المقدرة: ${vid.duration}</span>` : '<span class="text-[10px] text-slate-400">شرح دراسي معتمد</span>'}
              </div>
            </div>

            <!-- أزرار التشغيل ورابط YouTube -->
            <div class="flex items-center gap-2 shrink-0 self-end sm:self-center">
              <button onclick="playVideoLesson('${safeTitle}', '${safeChan}')" class="btn-interactive text-[11px] font-bold ${isActiveVideo ? 'bg-red-600 hover:bg-red-700 text-white shadow-sm' : 'bg-slate-900 hover:bg-slate-800 text-white'} px-3 py-1.5 rounded-lg transition-all cursor-pointer">
                ${isActiveVideo ? 'قيد التشغيل' : 'مشاهدة في المنصة'}
              </button>
              
              <a href="${ytUrl || '#'}" target="_blank" rel="noopener" class="btn-interactive text-[11px] font-bold ${isVerified ? 'bg-red-600 hover:bg-red-700 text-white shadow-sm' : 'bg-red-50 hover:bg-red-100 text-red-700 border border-red-200'} px-2.5 py-1.5 rounded-lg transition-all flex items-center gap-1 cursor-pointer" title="فتح الفيديو مباشرة على YouTube">
                <svg class="w-3 h-3 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"></path>
                </svg>
                <span>YouTube</span>
              </a>
            </div>
          </div>
        `}).join('')}
      </div>

    </div>
  `).join('');
}

function classifyVideoTag(title) {
  const t = String(title || '').toLowerCase();
  if (/مراجع|فرض|فروض|اختبار|امتحان|ملخص شامل|révision|devoir|composition|exam|revision|test/.test(t)) {
    return { key: 'revision', label: 'مراجعة واختبار', cls: 'bg-indigo-50 text-indigo-800 border border-indigo-200' };
  }
  if (/تمرين|تمارين|سلسل|تطبيق|حل |وضعي|exercice|exercices|corrigé|practice|activities/.test(t)) {
    return { key: 'exercise', label: 'تمارين محلولة', cls: 'bg-amber-50 text-amber-800 border border-amber-200' };
  }
  return { key: 'lesson', label: 'شرح الدرس', cls: 'bg-sky-50 text-sky-800 border border-sky-200' };
}

function setVideoFilterType(typeKey) {
  appState.videoFilterType = typeKey || 'all';
  renderChannelsVideos(appState.currentLesson);
}

function setVideoFilterChannel(channelName) {
  appState.videoFilterChannel = channelName || 'all';
  renderChannelsVideos(appState.currentLesson);
}

function toggleCurrentLessonCompleted() {
  const subj = PlatformStore.getSubject(appState.currentSubject, appState.level);
  const subjKey = (subj && subj.id) ? subj.id : appState.currentSubject;
  LearningProgress.toggleLessonCompleted(appState.level, subjKey, appState.currentLesson);
  renderChannelsVideos(appState.currentLesson);
  renderLessons(appState.currentSubject);
  renderPlayerLessonNav();
  updateSubjectCardsDynamicData();
}

/**
 * فتح قائمة التمارين لدرس محدد
 */
function openLessonExercises(lessonTitle, isPopState = false) {
  if (typeof lessonTitle === 'string' && lessonTitle.trim() !== '') {
    appState.currentLesson = lessonTitle.trim();
  }
  appState.currentLesson = appState.currentLesson || 'الإحساس والادراك';
  sessionStorage.setItem('currentLesson', appState.currentLesson);

  const bcEl = document.getElementById('exercises-breadcrumb-lesson-text');
  if (bcEl) bcEl.textContent = `عنوان الدرس: ${appState.currentLesson}`;

  let exList = PlatformStore.getLessonExercises(appState.currentSubject, appState.currentLesson, appState.level);
  if (exList.length === 0 && (appState.level === '1am' || appState.level === '2am' || appState.level === '3am' || appState.level === '1as')) {
    exList = PlatformStore.getResourcesByType(appState.currentSubject, 'exercise', appState.level);
  }

  const titleEl = document.getElementById('exercises-list-title');
  if (titleEl) titleEl.textContent = `قائمة التمارين (${exList.length})`;

  const subEl = document.getElementById('exercises-list-subtitle');
  if (subEl) subEl.textContent = `تطبيقات ونماذج معتمدة لدرس ${appState.currentLesson} - مادة ${appState.currentSubject}`;

  renderExercises(appState.currentLesson);

  hideAllScreens();
  screenLessonExercises.classList.remove('hidden');
  screenLessonExercises.classList.add('animate-fadeIn');

  if (!isPopState) {
    pushNavigationState('exercises');
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/**
 * بناء قائمة بطاقات التمارين ديناميكياً للدرس المحدد مستندة إلى سجل الموارد الموحد
 */
function renderExercises(lessonTitle) {
  const container = document.getElementById('exercises-container');
  if (!container) return;

  const currentSubj = appState.currentSubject;
  const lessonObj = PlatformStore.getLesson(currentSubj, lessonTitle, appState.level);
  const lessonId = lessonObj ? lessonObj.lessonId : null;

  // استعلام الموارد من السجل الموحد أولاً بواسطة lessonId
  let registeredExercises = [];
  if (lessonId) {
    registeredExercises = PlatformStore.getLessonResources(lessonId, appState.level).filter(r => r.type === 'exercise');
  }

  // إذا لم نجد بواسطة lessonId، نبحث عبر كافة الموارد بعنوان الدرس
  if (registeredExercises.length === 0) {
    registeredExercises = PlatformStore.getAllResources(appState.level).filter(r => 
      r.type === 'exercise' && 
      (r.subjectName === currentSubj || r.subjectId === currentSubj) &&
      (r.lessonTitle === lessonTitle || (r.title && r.title.includes(lessonTitle)))
    );
  }

  // في طوري 3AM و 1AS نعرض سلاسل التمارين المحلولة الخاصة بالمادة إن لم يوجد تمرين مرتبط بمعرف الدرس
  if (registeredExercises.length === 0 && (appState.level === '1am' || appState.level === '2am' || appState.level === '3am' || appState.level === '1as')) {
    registeredExercises = PlatformStore.getResourcesByType(currentSubj, 'exercise', appState.level);
  }

  if (!registeredExercises || registeredExercises.length === 0) {
    const emptyHint = appState.level === '3as'
      ? 'جاري تدقيق وإدراج المواضيع الوزارية ونماذج البكالوريا الخاصة بهذا الدرس.'
      : 'يمكنك تصفح سلاسل التمارين المحلولة والاختبارات المقترحة الخاصة بهذه المادة.';
    container.innerHTML = `
      <div class="text-center py-10 px-6 bg-slate-50/90 rounded-2xl border border-slate-200 shadow-2xs">
        <div class="w-12 h-12 rounded-xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
          <svg class="w-6 h-6 stroke-current stroke-[1.8]" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
          </svg>
        </div>
        <h4 class="text-sm font-bold text-slate-800 mb-1">لا توجد نماذج تمارين منشورة لهذا الدرس حالياً</h4>
        <p class="text-xs text-slate-500 max-w-md mx-auto">${emptyHint}</p>
      </div>
    `;
    return;
  }

  container.innerHTML = registeredExercises.map((res, idx) => {
    const isOfficial = res.source && res.source.type === 'official';
    const sourceLabel = isOfficial ? 'مصدر رسمي' : (res.source ? res.source.name : 'مصدر معتمد');
    const badgeText = res.badge || `تمرين 0${idx + 1}`;
    const hasSolution = res.solution && res.solution.available;

    return `
      <div class="exercise-item-card p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/90 hover:border-brand-400 hover:shadow-md transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div class="flex items-center gap-3 sm:gap-4 flex-1">
          <div class="w-12 h-12 rounded-xl bg-blue-50 border border-blue-200 text-blue-700 flex items-center justify-center shrink-0 shadow-xs">
            <svg class="w-6 h-6 stroke-current stroke-[2]" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
              <polyline points="14 2 14 8 20 8"></polyline>
              <line x1="16" y1="13" x2="8" y2="13"></line>
              <line x1="16" y1="17" x2="8" y2="17"></line>
              <polyline points="10 9 9 9 8 9"></polyline>
            </svg>
          </div>
          <div>
            <div class="flex flex-wrap items-center gap-2 mb-1">
              <span class="text-xs font-bold px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 border border-blue-200">
                ${badgeText}
              </span>
              <span class="text-[11px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md border border-slate-200">
                ${sourceLabel}
              </span>
              <span class="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                الموضوع: متوفر
              </span>
              ${hasSolution ? `
                <span class="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                  الحل: متوفر
                </span>
              ` : ''}
            </div>
            <h4 class="text-sm sm:text-base font-bold text-slate-900 leading-snug">
              ${res.title}
            </h4>
            <p class="text-xs text-slate-500 mt-1">
              ${res.problem && res.problem.text ? res.problem.text.substring(0, 110) + '...' : 'تطبيق منهجي مع شبكة التقويم وسلم التنقيط النموذجي الوزاري'}
            </p>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-2 shrink-0 self-end sm:self-center">
          <button onclick="openResourceViewer('${res.id}', 'problem')" class="text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 px-3.5 py-2.5 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-xs">
            <svg class="w-3.5 h-3.5 stroke-current stroke-[2]" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
              <circle cx="12" cy="12" r="3"></circle>
            </svg>
            <span>عرض التمرين</span>
          </button>
          ${hasSolution ? `
            <button onclick="openResourceViewer('${res.id}', 'solution')" class="text-xs font-bold text-white bg-emerald-700 hover:bg-emerald-800 px-3.5 py-2.5 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-xs">
              <svg class="w-3.5 h-3.5 stroke-current stroke-[2]" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
              <span>عرض الحل</span>
            </button>
          ` : ''}
        </div>
      </div>
    `;
  }).join('');
}

// ============================================================
// 3. مشغل الفيديو ومعاينة التمارين (Player & Modals)
// ============================================================

function playVideoLesson(videoTitle, channelName, isPopState = false) {
  if (typeof videoTitle === 'string' && videoTitle.trim() !== '') {
    appState.currentVideo = videoTitle.trim();
  }
  if (typeof channelName === 'string' && channelName.trim() !== '') {
    appState.currentChannel = channelName.trim();
  } else if (!appState.currentChannel) {
    appState.currentChannel = 'عادل مقرود';
  }
  appState.isPlaying = false;

  const titleEl = document.getElementById('player-video-title');
  const breadcrumbEl = document.getElementById('player-breadcrumb-title');
  const channelEl = document.getElementById('player-channel-title');
  const btnOpenYt = document.getElementById('btn-open-youtube');

  if (titleEl) titleEl.textContent = `درس ${appState.currentVideo}`;
  if (breadcrumbEl) breadcrumbEl.textContent = appState.currentVideo;
  if (channelEl) channelEl.textContent = `قناة: ${appState.currentChannel}`;

  const channels = PlatformStore.getLessonVideos(appState.currentSubject, appState.currentLesson, appState.level);
  const chanObj = channels ? channels.find(c => c.channel === appState.currentChannel) : null;
  const vidObj = chanObj ? chanObj.videos.find(v => v.title === appState.currentVideo) : null;
  const vidData = vidObj || { title: appState.currentVideo };

  const videoUrls = resolveVideoUrls(vidData, appState.currentChannel);
  appState.currentYouTubeUrl = videoUrls.watchUrl;
  appState.currentEmbedUrl = videoUrls.embedUrl;

  if (btnOpenYt) {
    btnOpenYt.href = videoUrls.watchUrl;
  }

  // عرض الصورة المصغرة الحقيقية للفيديو كخلفية معاينة في المشغل
  const posterEl = document.getElementById('video-preview-poster');
  const activeYtId = extractYouTubeId(vidData.youtubeId || vidData.videoId || vidData.id || videoUrls.watchUrl);
  if (posterEl) {
    if (activeYtId) {
      posterEl.src = `https://i.ytimg.com/vi/${activeYtId}/hqdefault.jpg`;
      posterEl.alt = appState.currentVideo;
      posterEl.classList.remove('hidden');
    } else {
      posterEl.src = '';
      posterEl.classList.add('hidden');
    }
  }

  // تسجيل المشاهدة وآخر جلسة تعلّم محلياً (localStorage)
  if (activeYtId) LearningProgress.markVideoWatched(activeYtId);
  const subjMetaObj = PlatformStore.getSubject(appState.currentSubject, appState.level);
  LearningProgress.recordLastSession({
    level: appState.level,
    subjectId: (subjMetaObj && subjMetaObj.id) ? subjMetaObj.id : appState.currentSubject,
    subjectName: appState.currentSubject,
    lessonTitle: appState.currentLesson,
    videoTitle: appState.currentVideo,
    channelName: appState.currentChannel
  });

  // تحديث أزرار التنقل السريع للدرس في أسفل المشغل
  const totalVideos = channels.reduce((acc, c) => acc + (c.videos ? c.videos.length : 0), 0);
  let exercises = PlatformStore.getLessonExercises(appState.currentSubject, appState.currentLesson, appState.level);
  if (exercises.length === 0 && (appState.level === '1am' || appState.level === '2am' || appState.level === '3am' || appState.level === '1as')) {
    exercises = PlatformStore.getResourcesByType(appState.currentSubject, 'exercise', appState.level);
  }
  const vidsTextEl = document.getElementById('player-btn-videos-text');
  const exTextEl = document.getElementById('player-btn-exercises-text');
  if (vidsTextEl) vidsTextEl.textContent = `قائمة الفيديوهات (${totalVideos})`;
  if (exTextEl) exTextEl.textContent = `تمارين الدرس (${exercises.length})`;

  resetPlayerFrames();
  renderPlayerLessonNav();
  renderPlayerPlaylist(channels);

  hideAllScreens();
  screenVideoPlayer.classList.remove('hidden');
  screenVideoPlayer.classList.add('animate-fadeIn');

  if (!isPopState) {
    pushNavigationState('player');
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderPlayerLessonNav() {
  const navBar = document.getElementById('player-lesson-nav-bar');
  if (!navBar) return;
  const lessons = PlatformStore.getLessons(appState.currentSubject, appState.level) || [];
  const currIdx = lessons.findIndex(l => l.title === appState.currentLesson);
  const prevLesson = currIdx > 0 ? lessons[currIdx - 1] : null;
  const nextLesson = (currIdx >= 0 && currIdx < lessons.length - 1) ? lessons[currIdx + 1] : null;
  const subj = PlatformStore.getSubject(appState.currentSubject, appState.level);
  const subjKey = (subj && subj.id) ? subj.id : appState.currentSubject;
  const isDone = LearningProgress.isLessonCompleted(appState.level, subjKey, appState.currentLesson);

  navBar.innerHTML = `
    <button type="button" onclick="navigateAdjacentLesson(-1)" ${!prevLesson ? 'disabled' : ''} class="text-xs font-bold px-3.5 py-2 rounded-xl border transition-colors ${prevLesson ? 'bg-white text-slate-700 border-slate-200 hover:border-brand-400 hover:text-brand-700 cursor-pointer' : 'bg-slate-50 text-slate-300 border-slate-100 cursor-not-allowed'}">
      الدرس السابق
    </button>
    <button type="button" onclick="toggleCurrentLessonCompleted()" class="inline-flex items-center gap-1.5 text-xs font-bold px-4 py-2 rounded-xl border transition-colors cursor-pointer ${isDone ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'}">
      <svg class="w-3.5 h-3.5 stroke-current stroke-[2.5]" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
      <span>${isDone ? 'تم إتمام الدرس' : 'أتممت هذا الدرس'}</span>
    </button>
    <button type="button" onclick="navigateAdjacentLesson(1)" ${!nextLesson ? 'disabled' : ''} class="text-xs font-bold px-3.5 py-2 rounded-xl border transition-colors ${nextLesson ? 'bg-brand-700 text-white border-brand-700 hover:bg-brand-800 cursor-pointer' : 'bg-slate-50 text-slate-300 border-slate-100 cursor-not-allowed'}">
      الدرس التالي
    </button>
  `;
}

function renderPlayerPlaylist(channels) {
  const container = document.getElementById('player-playlist-container');
  if (!container) return;
  const flat = [];
  (channels || []).forEach(ch => {
    (ch.videos || []).forEach(v => {
      flat.push({ channel: ch.channel, video: v });
    });
  });

  if (flat.length <= 1) {
    container.innerHTML = '';
    return;
  }

  container.innerHTML = `
    <div class="bg-slate-50/90 border border-slate-200 rounded-2xl p-4">
      <div class="flex items-center justify-between mb-3">
        <h3 class="text-xs sm:text-sm font-extrabold text-slate-800">شروحات أخرى لنفس الدرس (${flat.length} فيديوهات — بدّل بين الأساتذة مباشرة)</h3>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        ${flat.map(item => {
          const v = item.video;
          const isCurrent = v.title === appState.currentVideo && item.channel === appState.currentChannel;
          const safeT = (v.title || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/"/g, '&quot;');
          const safeC = (item.channel || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/"/g, '&quot;');
          const tag = classifyVideoTag(v.title);
          return `
            <button type="button" onclick="playVideoLesson('${safeT}', '${safeC}')" class="text-right p-2.5 rounded-xl border transition-all flex items-center gap-2.5 cursor-pointer ${isCurrent ? 'bg-red-50/80 border-red-400 ring-1 ring-red-300' : 'bg-white border-slate-200 hover:border-brand-300 hover:bg-slate-50'}">
              ${v.thumbnail ? `<img src="${v.thumbnail}" alt="${safeT}" loading="lazy" class="w-16 h-10 rounded-lg object-cover shrink-0 border border-slate-200">` : ''}
              <div class="min-w-0 flex-1">
                <div class="text-xs font-bold ${isCurrent ? 'text-red-800' : 'text-slate-800'} line-clamp-2 leading-snug">${v.title}</div>
                <div class="flex flex-wrap items-center gap-1.5 mt-1">
                  <span class="text-[10px] font-semibold text-slate-500 truncate">${item.channel}</span>
                  <span class="text-[9px] font-bold px-1.5 py-0.2 rounded ${tag.cls}">${tag.label}</span>
                  ${isCurrent ? '<span class="text-[9px] font-bold text-red-700 bg-red-100 px-1.5 py-0.2 rounded">الحالي</span>' : ''}
                </div>
              </div>
            </button>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function playNextLessonVideo() {
  const channels = PlatformStore.getLessonVideos(appState.currentSubject, appState.currentLesson, appState.level) || [];
  const flat = [];
  channels.forEach(ch => {
    (ch.videos || []).forEach(v => flat.push({ channel: ch.channel, title: v.title }));
  });
  if (flat.length <= 1) return;
  const idx = flat.findIndex(item => item.title === appState.currentVideo && item.channel === appState.currentChannel);
  const next = flat[(idx + 1) % flat.length];
  if (next) {
    playVideoLesson(next.title, next.channel);
    playYouTubeEmbed();
  }
}

function navigateAdjacentLesson(delta) {
  const lessons = PlatformStore.getLessons(appState.currentSubject, appState.level) || [];
  const idx = lessons.findIndex(l => l.title === appState.currentLesson);
  const target = lessons[idx + delta];
  if (!target) return;
  appState.currentLesson = target.title;
  sessionStorage.setItem('currentLesson', target.title);
  const channels = PlatformStore.getLessonVideos(appState.currentSubject, target.title, appState.level) || [];
  const firstChan = channels.find(c => c.videos && c.videos.length > 0);
  if (firstChan) {
    playVideoLesson(firstChan.videos[0].title, firstChan.channel);
  } else {
    openLessonVideos(target.title);
  }
}

function renderContinueLearningBanner() {
  const banner = document.getElementById('continue-learning-banner');
  if (!banner) return;
  const prog = LearningProgress.load();
  const sess = prog.lastSession;
  if (!sess || !sess.lessonTitle || sess.level !== appState.level) {
    banner.innerHTML = '';
    banner.classList.add('hidden');
    return;
  }
  banner.innerHTML = `
    <div class="bg-gradient-to-l from-brand-50 via-white to-sky-50 border border-brand-200/80 rounded-2xl p-4 sm:p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div class="min-w-0">
        <span class="inline-block text-[11px] font-extrabold text-brand-700 bg-brand-100/80 px-2.5 py-0.5 rounded-full mb-1.5">تابع من حيث توقفت</span>
        <h3 class="text-sm sm:text-base font-extrabold text-slate-900 truncate">${sess.subjectName} — ${sess.lessonTitle}</h3>
        ${sess.videoTitle ? `<p class="text-xs text-slate-600 truncate mt-0.5">${sess.videoTitle} (${sess.channelName || ''})</p>` : ''}
      </div>
      <button type="button" onclick="resumeLastLearningSession()" class="shrink-0 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-brand-700 hover:bg-brand-800 text-white text-xs font-bold shadow-sm transition-colors cursor-pointer">
        <span>استئناف المشاهدة</span>
      </button>
    </div>
  `;
  banner.classList.remove('hidden');
}

function resumeLastLearningSession() {
  const sess = LearningProgress.load().lastSession;
  if (!sess) return;
  ensureActiveLevelReady(sess.level || appState.level, () => {
    appState.level = sess.level || appState.level;
    appState.currentSubject = sess.subjectName;
    appState.currentLesson = sess.lessonTitle;
    if (sess.videoTitle) {
      playVideoLesson(sess.videoTitle, sess.channelName || '');
    } else {
      openLessonVideos(sess.lessonTitle);
    }
  });
}

// ============================================================
// دورة حياة مشغل الفيديو (Video Player Lifecycle Management)
// مبدأ: مشغّل واحد نشط في كل لحظة — تدمير كامل قبل أي انتقال
// ============================================================

/**
 * تدمير المشغّل الحالي بالكامل: إيقاف + مسح المصدر + إخفاء + تنظيف الحالة.
 * يُستدعى قبل كل انتقال بين الشاشات لمنع استمرار الصوت/الصورة.
 */
function destroyCurrentVideoPlayer() {
  const iframe = document.getElementById('youtube-iframe-player');
  const embedFrame = document.getElementById('video-embed-frame');
  const previewFrame = document.getElementById('video-preview-frame');
  const fallbackFrame = document.getElementById('video-error-fallback');

  if (iframe) {
    // إيقاف التشغيل بمسح المصدر
    iframe.src = '';
  }
  if (embedFrame) embedFrame.classList.add('hidden');
  if (previewFrame) previewFrame && previewFrame.classList.remove('hidden');
  if (fallbackFrame) fallbackFrame.classList.add('hidden');

  appState.isPlaying = false;
}

function resetPlayerFrames() {
  destroyCurrentVideoPlayer();
}


function playYouTubeEmbed() {
  const embedFrame = document.getElementById('video-embed-frame');
  const previewFrame = document.getElementById('video-preview-frame');
  const fallbackFrame = document.getElementById('video-error-fallback');
  const iframe = document.getElementById('youtube-iframe-player');

  if (!embedFrame || !previewFrame || !iframe) return;

  if (fallbackFrame) fallbackFrame.classList.add('hidden');

  let embedUrl = appState.currentEmbedUrl;
  if (!embedUrl && appState.currentYouTubeUrl) {
    embedUrl = buildYouTubeEmbedUrl(appState.currentYouTubeUrl, { autoplay: 1 });
  }

  // فحص أمان المشغل الصارم: التحقق من وجود معرّف يوتيوب صالح 11 حرفاً وعدم وجود روابط بحث
  const extractedId = extractYouTubeId(embedUrl) || extractYouTubeId(appState.currentYouTubeUrl);
  if (!embedUrl || !extractedId || !/^[a-zA-Z0-9_-]{11}$/.test(extractedId)) {
    // منع إنشاء iframe إطلاقاً بدون معرّف صالح
    if (iframe) iframe.src = '';
    handleYouTubePlayerError(2);
    return;
  }

  if (typeof window !== 'undefined' && window.location && window.location.protocol === 'file:') {
    console.warn('[mordix_ai YouTube Player] للاختبار المحلي استخدم خادم HTTP محلي. أما النسخة النهائية فتعمل وتُشغّل الفيديوهات مباشرة عبر GitHub Pages.');
  }

  iframe.referrerPolicy = 'strict-origin-when-cross-origin';
  iframe.src = embedUrl;

  previewFrame.classList.add('hidden');
  embedFrame.classList.remove('hidden');
}

function openExerciseModal(exNumber, exTitle, questionText) {
  const modal = document.getElementById('exercise-detail-modal');
  const tag = document.getElementById('exercise-modal-tag');
  const title = document.getElementById('exercise-modal-title');
  const question = document.getElementById('exercise-modal-question');

  tag.textContent = `تمرين تطبيقي رقم 0${exNumber}`;
  title.textContent = `${exTitle} (تمرين ${exNumber})`;
  question.textContent = questionText;

  modal.classList.remove('hidden');
}

function closeExerciseModal() {
  const modal = document.getElementById('exercise-detail-modal');
  if (modal) modal.classList.add('hidden');
}

function closeLessonModal() {
  const modal = document.getElementById('lesson-detail-modal');
  if (modal) modal.classList.add('hidden');
}

// ============================================================
// 4. فضاء المادة ولوحة التحكم والتنقل (Subjects & Dashboard)
// ============================================================

function openSubjectDetail(subjectName, isPopState = false) {
  let inferredLvl = appState.level || '3as';
  if (typeof subjectName === 'string') {
    const rawKey = subjectName.trim();
    if (rawKey.endsWith('_3am')) inferredLvl = '3am';
    else if (rawKey.endsWith('_4am')) inferredLvl = '4am';
    else if (rawKey.endsWith('_1as')) inferredLvl = '1as';
    else if (rawKey.endsWith('_1am')) inferredLvl = '1am';
    else if (rawKey.endsWith('_2am')) inferredLvl = '2am';
  }
  if (typeof window !== 'undefined' && window.LevelLoader && !window.LevelLoader.isLoaded(inferredLvl)) {
    ensureActiveLevelReady(inferredLvl, () => openSubjectDetail(subjectName, isPopState));
    return;
  }
  let targetSubj = null;
  if (typeof subjectName === 'string' && subjectName.trim() !== '') {
    const raw = subjectName.trim();
    targetSubj = PlatformStore.getSubject(raw, appState.level);
    if (targetSubj) {
      appState.currentSubject = targetSubj.name;
      if (targetSubj.levelId) appState.level = targetSubj.levelId;
      else if (targetSubj.id && String(targetSubj.id).endsWith('_4am')) appState.level = '4am';
      else if (targetSubj.id && String(targetSubj.id).endsWith('_1am')) appState.level = '1am';
      else if (targetSubj.id && String(targetSubj.id).endsWith('_2am')) appState.level = '2am';
      else if (targetSubj.id && String(targetSubj.id).endsWith('_3am')) appState.level = '3am';
      else if (targetSubj.id && String(targetSubj.id).endsWith('_1as')) appState.level = '1as';
    } else {
      appState.currentSubject = raw;
    }
  }
  const meta = getLevelMeta(appState.level, appState.branch);
  appState.currentSubject = appState.currentSubject || meta.defaultSubject;

  const subj = targetSubj || PlatformStore.getSubject(appState.currentSubject, appState.level);
  if (subj && subj.name) {
    appState.currentSubject = subj.name;
    if (subj.levelId) appState.level = subj.levelId;
  }
  sessionStorage.setItem('currentSubject', appState.currentSubject);

  if (activeSubjectBadge) {
    activeSubjectBadge.textContent = appState.currentSubject;
  }

  // تحديث عناصر صفحة المادة ديناميكياً
  const subjectNameEl = document.getElementById('subject-detail-name');
  const subjectDescEl = document.getElementById('subject-detail-desc');
  const subjectLessonsCountEl = document.getElementById('subject-detail-lessons-count');
  const subjectDurationEl = document.getElementById('subject-detail-duration');
  const subjectBranchEl = document.getElementById('subject-detail-branch');
  const subjectLevelEl = document.getElementById('subject-detail-level');
  const subjectBacText = document.getElementById('subject-detail-bac-text');

  const resolvedMeta = getLevelMeta(appState.level, appState.branch);
  const is4AM = (appState.level === '4am');
  const is3AMOr1AS = (appState.level === '1am' || appState.level === '2am' || appState.level === '3am' || appState.level === '1as');

  if (subjectNameEl && subj) subjectNameEl.textContent = subj.name;
  if (subjectDescEl && subj) subjectDescEl.textContent = subj.description || `منهاج مادة ${subj.name} — ${resolvedMeta.levelLabel}`;
  if (subjectLessonsCountEl && subj) subjectLessonsCountEl.textContent = `${(subj.lessons || []).length} درساً`;
  if (subjectDurationEl && subj) subjectDurationEl.textContent = subj.duration || '—';
  if (subjectBranchEl && subj) subjectBranchEl.textContent = subj.branch || resolvedMeta.branchLabel;
  if (subjectLevelEl) subjectLevelEl.textContent = resolvedMeta.levelLabel;
  if (subjectBacText) {
    subjectBacText.textContent = is4AM ? 'شهادة التعليم المتوسط' : (is3AMOr1AS ? 'تمارين محلولة' : 'البكالوريا');
  }

  // تحديث شارات المستوى العامة
  if (typeof document !== 'undefined' && document.querySelectorAll) {
    document.querySelectorAll('.student-display-level').forEach(el => {
      el.textContent = resolvedMeta.levelLabel;
    });
  }

  hideAllScreens();
  screenSubjectDetail.classList.remove('hidden');
  screenSubjectDetail.classList.add('animate-fadeIn');

  if (!isPopState) {
    pushNavigationState('subject');
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/**
 * العودة الآمنة لفضاء المادة الحالية دون فقدان حالتها
 */
function backToCurrentSubject() {
  openSubjectDetail(appState.currentSubject);
}

/**
 * العودة الآمنة لفهرس دروس المادة الحالية
 */
function backToCurrentLessons() {
  openLessonsIndex(appState.currentSubject);
}

/**
 * العودة الآمنة لخيارات الدرس الحالي
 */
function backToCurrentLessonHub() {
  openLessonHub(appState.currentLesson);
}

function backToSubjects() {
  showDashboard();
}

function openCategoryContent(categoryName) {
  if (categoryName === 'الدروس') {
    openLessonsIndex(appState.currentSubject);
    return;
  }
  if (categoryName === 'البكالوريا' || categoryName === 'شهادة التعليم المتوسط' || categoryName === 'شهادة BEM' || categoryName === 'bem') {
    if (appState.level === '4am') {
      openResourceIndex('bem', appState.currentSubject);
      return;
    } else if (appState.level === '1am' || appState.level === '2am' || appState.level === '3am' || appState.level === '1as') {
      openResourceIndex('exercise', appState.currentSubject);
      return;
    } else {
      openResourceIndex('bac', appState.currentSubject);
      return;
    }
  }
  openResourceIndex(categoryName, appState.currentSubject);
}

// ============================================================
// محرك فهرس وعرض الموارد التعليمية الموحد (Resource Presentation Engine)
// تجربة مستقلة كاملة الشاشة بديلة عن النوافذ المنبثقة (Zero Modals for Learning Content)
// ============================================================

/**
 * فتح فهرس الموارد التعليمية للمادة المحددة بنظام البطاقات المنظمة
 */
function openResourceIndex(categoryType = 'all', subjectName = null, isPopState = false) {
  let targetSubj = null;
  if (subjectName && typeof subjectName === 'string') {
    const raw = subjectName.trim();
    targetSubj = PlatformStore.getSubject(raw);
    if (targetSubj) {
      appState.currentSubject = targetSubj.name;
      if (targetSubj.levelId === '4am' || (targetSubj.id && String(targetSubj.id).endsWith('_4am'))) {
        appState.level = '4am';
      } else if (targetSubj.levelId === '3as') {
        appState.level = '3as';
      }
    } else {
      appState.currentSubject = raw;
    }
  }
  appState.currentSubject = appState.currentSubject || (appState.level === '4am' ? 'الرياضيات' : 'الفلسفة');

  const is4AM = (appState.level === '4am');
  const subjObj = targetSubj || PlatformStore.getSubject(appState.currentSubject, appState.level);
  const displaySubjectName = subjObj ? subjObj.name : appState.currentSubject;
  appState.currentSubject = displaySubjectName;
  sessionStorage.setItem('currentSubject', displaySubjectName);

  // مطابقة أسماء الأقسام العربية مع المعرفات البرمجية
  let filterType = categoryType;
  if (categoryType === 'البكالوريا') {
    filterType = is4AM ? 'bem' : 'bac';
  } else if (categoryType === 'شهادة BEM' || categoryType === 'شهادة التعليم المتوسط' || categoryType === 'bem') {
    filterType = 'bem';
  } else if (categoryType === 'bac') {
    filterType = is4AM ? 'bem' : 'bac';
  } else if (categoryType === 'امتحانات') {
    filterType = 'exam';
  } else if (categoryType === 'ملخصات') {
    filterType = 'summary';
  } else if (categoryType === 'المراجعات') {
    filterType = 'review';
  } else if (categoryType === 'التمارين') {
    filterType = 'exercise';
  }

  appState.currentResourceType = filterType;

  // تحديث مسار التوجيه (Breadcrumbs)
  const breadcrumbSubjectText = document.getElementById('resource-index-breadcrumb-subject-text');
  const breadcrumbType = document.getElementById('resource-index-breadcrumb-type');
  const indexTitle = document.getElementById('resource-index-title');
  const indexSubtitle = document.getElementById('resource-index-subtitle');
  const backBtnText = document.getElementById('resource-index-back-btn-text');

  if (breadcrumbSubjectText) breadcrumbSubjectText.textContent = `المادة: ${displaySubjectName}`;
  if (backBtnText) backBtnText.textContent = `العودة لفضاء مادة ${displaySubjectName}`;

  const typeConfig = {
    'bac': {
      label: 'البكالوريا',
      title: `مواضيع البكالوريا الرسمية - ${displaySubjectName}`,
      subtitle: `أرشيف دورات شهادة البكالوريا لمادة ${displaySubjectName} مع المواضيع وسلالم التنقيط الوزارية`,
      colorClass: 'border-2 border-rose-600 text-rose-900 bg-rose-100 shadow-sm'
    },
    'bem': {
      label: 'شهادة التعليم المتوسط',
      title: `مواضيع شهادة التعليم المتوسط (BEM) - ${displaySubjectName}`,
      subtitle: `أرشيف دورات شهادة التعليم المتوسط لمادة ${displaySubjectName} مع المواضيع وسلالم التنقيط الرسمية`,
      colorClass: 'border-2 border-rose-600 text-rose-900 bg-rose-100 shadow-sm'
    },
    'exam': {
      label: 'امتحانات الفصول',
      title: `امتحانات واختبارات الفصول - ${displaySubjectName}`,
      subtitle: is4AM ? `نماذج اختبارات فصلية للسنة الرابعة متوسط مع حلولها النموذجية` : `نماذج اختبارات فصلية من مختلف ثانويات الوطن مع حلولها النموذجية`,
      colorClass: 'border-2 border-orange-600 text-orange-900 bg-orange-100 shadow-sm'
    },
    'exercise': {
      label: 'التمارين والتطبيقات',
      title: `بنك التمارين والتطبيقات المنهجية - ${displaySubjectName}`,
      subtitle: `تطبيقات ومقالات ونصوص نموذجية مع عناصر الإجابة وسلم التنقيط المعتمد`,
      colorClass: 'border-2 border-blue-600 text-blue-900 bg-blue-100 shadow-sm'
    },
    'summary': {
      label: 'الملخصات',
      title: `فهرس الملخصات والمطويات المعتمدة - ${displaySubjectName}`,
      subtitle: `ملخصات وزارية وشاملة وموثوقة لمنهاج مادة ${displaySubjectName}`,
      colorClass: 'border-2 border-teal-600 text-teal-900 bg-teal-100 shadow-sm'
    },
    'review': {
      label: 'المراجعات الشاملة',
      title: `المراجعات الشاملة والنهائية - ${displaySubjectName}`,
      subtitle: is4AM ? `حصص مراجعة مركزة لحل المواضيع ومراجعة المفاهيم لشهادة التعليم المتوسط` : `باقة حصص مراجعة مركزة لحل المواضيع ومراجعة المفاهيم الكبرى لشهادة البكالوريا`,
      colorClass: 'border-2 border-amber-600 text-amber-900 bg-amber-100 shadow-sm'
    },
    'all': {
      label: 'كافة الموارد',
      title: `فهرس الموارد التعليمية الشامل - ${displaySubjectName}`,
      subtitle: is4AM ? `أرشيف موحد لكافة دورات شهادة BEM، الامتحانات، والملخصات لمادة ${displaySubjectName}` : `أرشيف موحد لكافة دورات البكالوريا، الامتحانات، التمارين، والملخصات لمادة ${displaySubjectName}`,
      colorClass: 'border-2 border-slate-900 text-white bg-slate-900 shadow-sm'
    }
  };

  const currentCfg = typeConfig[filterType] || typeConfig['all'];
  if (breadcrumbType) breadcrumbType.textContent = currentCfg.label;
  if (indexTitle) indexTitle.textContent = currentCfg.title;
  if (indexSubtitle) indexSubtitle.textContent = currentCfg.subtitle;

  // تحديث تسمية وحالة زر البكالوريا / BEM
  const bacBtn = document.getElementById('res-filter-bac');
  if (bacBtn) {
    if (appState.level === '1am' || appState.level === '2am' || appState.level === '3am' || appState.level === '1as') {
      bacBtn.classList.add('hidden');
    } else {
      bacBtn.classList.remove('hidden');
      bacBtn.textContent = is4AM ? 'شهادة التعليم المتوسط' : 'البكالوريا';
    }
  }

  // تحديث أزرار فلاتر الأقسام بصرياً
  const filterBtns = ['all', 'bac', 'exam', 'exercise', 'summary', 'review'];
  filterBtns.forEach(t => {
    const btn = document.getElementById(`res-filter-${t}`);
    if (btn) {
      const isSelected = (t === filterType) || (is4AM && t === 'bac' && filterType === 'bem');
      if (isSelected) {
        btn.className = `px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer ${(typeConfig[filterType] || typeConfig['all']).colorClass}`;
      } else {
        btn.className = 'px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer';
      }
    }
  });

  // استعلام الموارد وعرض البطاقات مع تحديد الطور لمنع أي تداخل
  const resources = PlatformStore.getResourcesByType(appState.currentSubject, filterType, appState.level);
  renderResourceCards(resources, filterType);

  hideAllScreens();
  if (screenResourceIndex) {
    screenResourceIndex.classList.remove('hidden');
    screenResourceIndex.classList.add('animate-fadeIn');
  }

  if (!isPopState) {
    pushNavigationState('resource-index', { type: filterType, subject: appState.currentSubject });
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/**
 * بناء بطاقات الموارد ديناميكياً وفق معايير UI المعتمدة (Clean Cards)
 */
function renderResourceCards(resources, filterType) {
  const container = document.getElementById('resource-cards-container');
  if (!container) return;

  if (!resources || resources.length === 0) {
    const is4AM = (appState.level === '4am');
    const subjObj = PlatformStore.getSubject(appState.currentSubject, appState.level);
    const portalUrl = (subjObj && (subjObj.sourceUrl || subjObj.bemUrl)) || (is4AM ? 'https://www.dzexams.com/ar/4am' : 'https://www.dzexams.com');

    container.innerHTML = `
      <div class="text-center py-12 px-6 bg-slate-50/90 rounded-3xl border border-slate-200 shadow-2xs">
        <div class="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
          <svg class="w-6 h-6 stroke-current stroke-[1.8]" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
          </svg>
        </div>
        <h4 class="text-sm font-bold text-slate-800 mb-1">لا توجد موارد مسجلة في هذا القسم حالياً</h4>
        <p class="text-xs text-slate-500 max-w-md mx-auto mb-4">جاري تدقيق وإدراج الموارد الرسمية المعتمدة لمادة ${appState.currentSubject}.</p>
        <a href="${portalUrl}" target="_blank" rel="noopener" class="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-4 py-2 rounded-xl transition-all shadow-xs">
          <span>فتح بوابة المادة على DzExams</span>
          <svg class="w-3.5 h-3.5 stroke-current stroke-[2.5]" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
            <polyline points="15 3 21 3 21 9"></polyline>
            <line x1="10" y1="14" x2="21" y2="3"></line>
          </svg>
        </a>
      </div>
    `;
    return;
  }

  container.innerHTML = resources.map(res => {
    const isOriginal = res.source && res.source.type === 'original';
    const isDzExams = res.source && res.source.url && String(res.source.url).includes('dzexams.com');
    const isOfficial = !isDzExams && res.source && res.source.type === 'official';
    const sourceBadge = isOriginal
      ? `<span class="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-md">محتوى تعليمي أصلي</span>`
      : (isOfficial
        ? `<span class="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-md">مصدر رسمي: ${res.source.name || 'مصدر معتمد'}</span>`
        : `<span class="inline-flex items-center gap-1 text-[11px] font-bold text-blue-800 bg-blue-50 border border-blue-200 px-2.5 py-0.5 rounded-md">مورد خارجي: ${isDzExams ? 'DzExams' : (res.source ? res.source.name : 'مورد تعليمي')}</span>`);

    const statusProblem = res.problem && res.problem.available
      ? `<span class="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2 py-0.5 rounded-md">الموضوع: متوفر</span>`
      : `<span class="text-[11px] font-bold text-slate-400 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded-md">الموضوع: —</span>`;

    const statusSolution = res.solution && res.solution.available
      ? `<span class="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2 py-0.5 rounded-md">الحل: متوفر</span>`
      : `<span class="text-[11px] font-bold text-slate-400 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded-md">الحل: —</span>`;

    const tagBadge = res.badge 
      ? `<span class="text-[10px] font-bold px-2 py-0.5 rounded-md bg-rose-100 text-rose-800 border border-rose-200">${res.badge}</span>`
      : `<span class="text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200">${res.type}</span>`;

    const extraLesson = res.lessonTitle 
      ? `<span class="text-[11px] font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md border border-slate-200">الدرس: ${res.lessonTitle}</span>`
      : '';

    const extraYearTerm = res.year 
      ? `<span class="text-[11px] font-bold text-slate-700 bg-white px-2 py-0.5 rounded-md border border-slate-200">دورة ${res.year}</span>`
      : (res.term ? `<span class="text-[11px] font-bold text-slate-700 bg-white px-2 py-0.5 rounded-md border border-slate-200">${res.term}</span>` : '');

    const hasSolution = res.solution && res.solution.available;

    return `
      <div class="resource-card p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 hover:border-brand-400 hover:shadow-md transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div class="flex-1">
          <div class="flex flex-wrap items-center gap-2 mb-2">
            ${tagBadge}
            ${extraYearTerm}
            ${extraLesson}
            ${sourceBadge}
          </div>
          <h3 class="text-sm sm:text-base font-bold text-slate-900 leading-snug mb-2">
            ${res.title}
          </h3>
          <div class="flex items-center gap-3">
            ${statusProblem}
            ${statusSolution}
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-2 shrink-0 self-end sm:self-center">
          <button onclick="openResourceViewer('${res.id}', 'problem')" class="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-all shadow-xs flex items-center gap-1.5 cursor-pointer">
            <svg class="w-3.5 h-3.5 stroke-current stroke-[2]" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
              <circle cx="12" cy="12" r="3"></circle>
            </svg>
            <span>عرض الموضوع</span>
          </button>
          ${hasSolution ? `
            <button onclick="openResourceViewer('${res.id}', 'solution')" class="px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs transition-all shadow-xs flex items-center gap-1.5 cursor-pointer">
              <svg class="w-3.5 h-3.5 stroke-current stroke-[2]" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
              <span>عرض الحل</span>
            </button>
          ` : ''}
        </div>
      </div>
    `;
  }).join('');
}

function filterResourceIndex(type) {
  if (appState.level === '4am' && type === 'bac') {
    openResourceIndex('bem', appState.currentSubject);
  } else {
    openResourceIndex(type, appState.currentSubject);
  }
}

function backToResourceIndex() {
  openResourceIndex(appState.currentResourceType || 'all', appState.currentSubject);
}

/**
 * فتح عارض المورد المخصص المستقل بكامل الشاشة (Dedicated Resource Viewer Screen)
 */
function openResourceViewer(resourceId, initialTab = 'problem', isPopState = false) {
  const res = PlatformStore.getResourceById(resourceId);
  if (!res) {
    console.error('Resource not found in registry:', resourceId);
    showDashboard();
    return;
  }

  appState.currentResource = res;
  appState.currentSubject = res.subjectName || appState.currentSubject;
  appState.currentViewerTab = initialTab || 'problem';

  // تحديث مسار التوجيه
  const breadcrumbSubject = document.getElementById('viewer-breadcrumb-subject-text');
  const breadcrumbType = document.getElementById('viewer-breadcrumb-type-text');
  const breadcrumbTitle = document.getElementById('viewer-breadcrumb-title');

  if (breadcrumbSubject) breadcrumbSubject.textContent = `المادة: ${res.subjectName}`;
  const typeLabels = {
    'bac': 'فهرس البكالوريا',
    'bem': 'شهادة التعليم المتوسط (BEM)',
    'exam': 'امتحانات الفصول',
    'exercise': 'بنك التمارين',
    'summary': 'الملخصات المعتمدة',
    'review': 'المراجعات الشاملة'
  };
  if (breadcrumbType) breadcrumbType.textContent = typeLabels[res.type] || 'فهرس الموارد';
  if (breadcrumbTitle) breadcrumbTitle.textContent = res.title;

  // تحديث بطاقة التعريف بالمورد (Metadata Card)
  const tagType = document.getElementById('viewer-tag-type');
  const tagSubject = document.getElementById('viewer-tag-subject');
  const tagLevel = document.getElementById('viewer-tag-level');
  const viewerTitle = document.getElementById('viewer-title');
  const sourceBadgeContainer = document.getElementById('viewer-source-badge-container');
  const metaDetails = document.getElementById('viewer-meta-details');
  const statusProblem = document.getElementById('viewer-status-problem');
  const statusSolution = document.getElementById('viewer-status-solution');

  if (tagType) tagType.textContent = res.badge || res.type;
  if (tagSubject) tagSubject.textContent = res.subjectName;
  if (tagLevel) tagLevel.textContent = `${res.level || 'الثالثة ثانوي'} • ${res.branch || 'آداب وفلسفة'}`;
  if (viewerTitle) viewerTitle.textContent = res.title;

  const isOriginal = res.source && res.source.type === 'original';
  const isDzExams = res.source && res.source.url && String(res.source.url).includes('dzexams.com');
  const isOfficial = !isDzExams && res.source && res.source.type === 'official';
  if (sourceBadgeContainer) {
    sourceBadgeContainer.innerHTML = isOriginal
      ? `<span class="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-full"><svg class="w-3.5 h-3.5 stroke-current stroke-[2.5]" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg> محتوى تعليمي أصلي: ${res.source.name}</span>`
      : (isOfficial
        ? `<span class="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-full"><svg class="w-3.5 h-3.5 stroke-current stroke-[2.5]" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg> مصدر رسمي: ${res.source.name}</span>`
        : `<span class="inline-flex items-center gap-1.5 text-xs font-bold text-blue-800 bg-blue-50 border border-blue-200 px-3 py-1.5 rounded-full"><svg class="w-3.5 h-3.5 stroke-current stroke-[2]" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg> مورد خارجي للأرشيف: ${isDzExams ? 'DzExams' : (res.source ? res.source.name : 'مورد تعليمي')}</span>`);
  }

  if (metaDetails) {
    let detailsHtml = '';
    if (res.year) detailsHtml += `<span><strong>الدورة:</strong> ${res.year}</span>`;
    if (res.term) detailsHtml += `<span><strong>الفصل:</strong> ${res.term}</span>`;
    if (res.lessonTitle) detailsHtml += `<span><strong>الدرس المقترن:</strong> ${res.lessonTitle}</span>`;
    metaDetails.innerHTML = detailsHtml;
  }

  if (statusProblem) {
    statusProblem.textContent = (res.problem && res.problem.available) ? 'الموضوع: متوفر' : 'الموضوع: —';
  }
  if (statusSolution) {
    statusSolution.textContent = (res.solution && res.solution.available) ? 'الحل: متوفر' : 'الحل: —';
  }

  // بناء محتوى التبويبات حسب Case A و Case B
  renderViewerPanes(res);

  // أزرار الإجراءات السفلية
  const btnDownload = document.getElementById('viewer-btn-download');
  const btnSource = document.getElementById('viewer-btn-source');

  const downloadUrl = (res.problem && res.problem.url) || (res.solution && res.solution.url) || (res.source && res.source.url);
  if (btnDownload) {
    if (downloadUrl) {
      btnDownload.href = downloadUrl;
      btnDownload.classList.remove('hidden');
    } else {
      btnDownload.classList.add('hidden');
    }
  }

  if (btnSource) {
    if (res.source && res.source.url) {
      btnSource.href = res.source.url;
      btnSource.classList.remove('hidden');
    } else {
      btnSource.classList.add('hidden');
    }
  }

  // تفعيل التبويب المبدئي
  switchViewerTab(initialTab);

  hideAllScreens();
  if (screenResourceViewer) {
    screenResourceViewer.classList.remove('hidden');
    screenResourceViewer.classList.add('animate-fadeIn');
  }

  if (!isPopState) {
    pushNavigationState('resource-viewer', { resourceId: res.id, tab: initialTab, subject: appState.currentSubject });
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/**
 * بناء محتوى نافذتي الموضوع والحل بدقة مع تطبيق حالتي المحتوى (Case A / Case B)
 */
function renderViewerPanes(res) {
  const problemPane = document.getElementById('viewer-pane-problem');
  const solutionPane = document.getElementById('viewer-pane-solution');
  if (!problemPane || !solutionPane) return;

  const isCaseA = res.contentCase === 'A';
  const isOfficial = res.source && res.source.type === 'official';

  // ------------------------------------------------------------
  // 1. محتوى تبويب الموضوع (Problem Pane)
  // ------------------------------------------------------------
  if (isCaseA) {
    if (res.problem && res.problem.format === 'video' && res.metadata && res.metadata.youtubeId) {
      // فيديو مراجعة أو حل موضوع
      const reviewEmbedUrl = buildYouTubeEmbedUrl(res.metadata.youtubeId, { autoplay: 0 });
      problemPane.innerHTML = `
        <div class="rounded-2xl overflow-hidden border border-slate-200 bg-black aspect-video shadow-md">
          <iframe class="w-full h-full" src="${reviewEmbedUrl}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>
        </div>
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h4 class="text-xs font-bold text-slate-700">${res.title}</h4>
            <span class="text-[11px] text-slate-400">قناة الأستاذ: ${res.metadata.channel || res.source.name} • المدة: ${res.metadata.duration || '25:00'}</span>
          </div>
          <a href="https://www.youtube.com/watch?v=${res.metadata.youtubeId}" target="_blank" rel="noopener" class="text-xs font-bold text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 px-3 py-1.5 rounded-lg transition-colors inline-flex items-center gap-1 self-start sm:self-center">
            <span>فتح على YouTube</span>
          </a>
        </div>
      `;
    } else {
      // نص الإشكالية أو التمرين المنهجي
      const textContent = (res.problem && res.problem.text) || 'نص الموضوع أو الإشكالية المنهجية المقررة.';
      problemPane.innerHTML = `
        <div class="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 shadow-sm">
          <div class="flex items-center gap-2 mb-4 pb-3 border-b border-slate-100">
            <div class="w-8 h-8 rounded-lg bg-brand-50 text-brand-700 flex items-center justify-center font-bold text-sm">
              <svg class="w-4 h-4 stroke-current stroke-[2]" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
              </svg>
            </div>
            <h3 class="text-base font-bold text-slate-900">نص الموضوع والإشكالية المقررة</h3>
          </div>
          <div class="p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200/80 mb-6">
            <p class="text-sm sm:text-base font-semibold text-slate-800 leading-relaxed font-heading whitespace-pre-line">
              ${textContent}
            </p>
          </div>
          <div class="text-xs text-slate-500 leading-relaxed space-y-2 border-t border-slate-100 pt-4">
            <div class="font-bold text-slate-700">توجيهات منهجية لمعالجة الموضوع:</div>
            <ul class="list-disc list-inside space-y-1 text-slate-600">
              <li>قراءة نص الموضوع أو السند بدقة وتحديد المصطلحات المفتاحية والعناد الفلسفي / الإشكالي.</li>
              <li>ضبط المنهجية المطلوبة (طريقة جدلية، استقصاء بالوضع، تحليل نص، أو حل مسألة).</li>
              <li>الالتزام بالخطوات المنهجية المعتمدة رسمياً في سلم التنقيط الوزاري.</li>
            </ul>
          </div>
        </div>
      `;
    }
  } else {
    // Case B: وثيقة المصدر المعتمد الرسمية
    const targetUrl = (res.problem && res.problem.url) || (res.source && res.source.url) || '#';
    const sourceTitle = isOfficial ? 'الديوان الوطني للامتحانات والمسابقات / DzExams' : (res.source.name || 'المصدر المعتمد');
    problemPane.innerHTML = `
      <div class="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm text-center">
        <div class="w-16 h-16 rounded-2xl bg-brand-50 text-brand-700 border border-brand-100 flex items-center justify-center mx-auto mb-4 shadow-xs">
          <svg class="w-8 h-8 stroke-current stroke-[2]" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
            <line x1="16" y1="13" x2="8" y2="13"></line>
            <line x1="16" y1="17" x2="8" y2="17"></line>
          </svg>
        </div>
        <span class="text-xs font-bold px-3 py-1 rounded-full ${isOfficial ? 'bg-emerald-100 text-emerald-800' : 'bg-blue-100 text-blue-800'} mb-3 inline-block">
          ${isOfficial ? 'وثيقة رسمية معتمدة' : 'مورد تعليمي خارجي'}
        </span>
        <h3 class="text-lg sm:text-xl font-bold text-slate-900 font-heading mb-2">
          ${res.title}
        </h3>
        <p class="text-xs sm:text-sm text-slate-500 max-w-lg mx-auto leading-relaxed mb-6">
          الموضوع الأصلي متوفر كاملاً بصيغة الطباعة الرسمية عبر أرشيف (${sourceTitle}). يمكنك فتحه مباشرة والاطلاع عليه دون أي اختصار.
        </p>
        <div class="flex flex-wrap items-center justify-center gap-3">
          <a href="${targetUrl}" target="_blank" rel="noopener" class="px-6 py-3 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-bold text-sm transition-all shadow-md flex items-center gap-2 cursor-pointer">
            <svg class="w-4 h-4 stroke-current stroke-[2]" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
              <polyline points="15 3 21 3 21 9"></polyline>
              <line x1="10" y1="14" x2="21" y2="3"></line>
            </svg>
            <span>الانتقال إلى المصدر للاطلاع على الموضوع كاملاً</span>
          </a>
        </div>
      </div>
    `;
  }

  // ------------------------------------------------------------
  // 2. محتوى تبويب الحل وسلم التنقيط (Solution Pane)
  // ------------------------------------------------------------
  if (isCaseA) {
    if (res.solution && res.solution.available) {
      const solutionIntro = res.solution.text || 'عناصر الإجابة وسلم التنقيط الوزاري النموذجي:';
      const markingScheme = res.solution.markingScheme || [
        'طرح المشكلة (المقدمة وضبط المفاهيم والعناد الفلسفي) [4 نقاط]',
        'محاولة حل المشكلة: عرض الموقف الأول ونقده وحججه [4 نقاط]',
        'عرض الموقف الثاني ونقده وحججه [4 نقاط]',
        'التركيب والحل النهائي المنهجي [4 نقاط]',
        'سلامة اللغة والمنطق وتناسق الأفكار [4 نقاط]'
      ];

      solutionPane.innerHTML = `
        <div class="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 shadow-sm">
          <div class="flex items-center gap-2 mb-4 pb-3 border-b border-slate-100">
            <div class="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold text-sm">
              <svg class="w-4 h-4 stroke-current stroke-[2]" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </div>
            <div>
              <h3 class="text-base font-bold text-slate-900">عناصر الإجابة النموذجية وسلالم التنقيط الوزارية</h3>
              <span class="text-[11px] text-slate-400">مجموع العلامة: [20 / 20]</span>
            </div>
          </div>
          <p class="text-xs sm:text-sm font-semibold text-slate-700 mb-4 whitespace-pre-line leading-relaxed">${solutionIntro}</p>
          <div class="p-5 rounded-xl bg-emerald-50/60 border border-emerald-200/90 mb-6">
            <h4 class="text-xs font-bold text-emerald-900 mb-3">شبكة التقويم وتوزيع النقاط المعتمدة:</h4>
            <ul class="space-y-2.5">
              ${markingScheme.map(item => `
                <li class="text-xs sm:text-sm text-slate-800 flex items-start gap-2.5">
                  <svg class="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  <span class="font-medium">${item}</span>
                </li>
              `).join('')}
            </ul>
          </div>
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-500 leading-relaxed">
            <strong>ملاحظة هامة للمترشح:</strong> كل إجابة منظمة مدعومة بالأمثلة الفلسفية أو البراهين الرياضية الدقيقة تُعطى الأولوية في التقييم لدى لجان تصحيح البكالوريا.
          </div>
        </div>
      `;
    } else {
      solutionPane.innerHTML = `
        <div class="p-8 rounded-3xl bg-slate-50 border border-slate-200 text-center">
          <p class="text-sm font-bold text-slate-600">الحل النموذجي غير مطلوب أو غير متوفر لهذا المورد بشكل منفصل.</p>
        </div>
      `;
    }
  } else {
    // Case B: حل المصدر المعتمد
    const solUrl = (res.solution && res.solution.url) || (res.source && res.source.url) || '#';
    const sourceTitle = isOfficial ? 'الديوان الوطني للامتحانات والمسابقات / DzExams' : (res.source.name || 'المصدر المعتمد');
    if (res.solution && res.solution.available) {
      const vSolutions = res.videoSolutions || (res.solution && res.solution.videoSolutions) || [];
      let videoSolutionsSection = '';
      if (Array.isArray(vSolutions) && vSolutions.length > 0) {
        videoSolutionsSection = `
          <div class="mt-8 text-right border-t border-slate-200 pt-6">
            <div class="flex items-center gap-2 mb-4">
              <span class="w-2.5 h-2.5 rounded-full bg-red-600"></span>
              <h4 class="text-sm font-bold text-slate-900">حلول مرئية معتمدة من نخبة الأساتذة (${vSolutions.length} حل موثق):</h4>
            </div>
            <div class="space-y-3">
              ${vSolutions.map(v => `
                <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-slate-300 transition-colors">
                  <div class="space-y-1">
                    <div class="flex items-center gap-2">
                      <span class="text-[10px] font-bold px-2 py-0.5 rounded-md bg-rose-100 text-rose-800 border border-rose-200">BEM ${v.year || '2024'}</span>
                      <span class="text-xs font-bold text-slate-800">${v.title}</span>
                    </div>
                    <div class="text-[11px] text-slate-500">
                      <span>الأستاذ / القناة: <strong>${v.teacher || v.channel}</strong></span>
                      <span class="mx-1">•</span>
                      <span>المدة: ${v.duration || 'N/A'}</span>
                    </div>
                  </div>
                  <a href="${v.url}" target="_blank" rel="noopener" class="px-3.5 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-all shadow-xs inline-flex items-center gap-1.5 self-start sm:self-center shrink-0 cursor-pointer">
                    <svg class="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/></svg>
                    <span>مشاهدة الحل</span>
                  </a>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      }

      solutionPane.innerHTML = `
        <div class="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm text-center">
          <div class="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-700 border border-emerald-100 flex items-center justify-center mx-auto mb-4 shadow-xs">
            <svg class="w-8 h-8 stroke-current stroke-[2]" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          </div>
          <span class="text-xs font-bold px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 mb-3 inline-block">
            الإجابة النموذجية المعتمدة
          </span>
          <h3 class="text-lg sm:text-xl font-bold text-slate-900 font-heading mb-2">
            الحل وسلالم التنقيط - ${res.title}
          </h3>
          <p class="text-xs sm:text-sm text-slate-500 max-w-lg mx-auto leading-relaxed mb-6">
            التصحيح النموذجي وسلم التنقيط الوزاري الصادر عن وزارة التربية متوفر للاطلاع والتحميل عبر (${sourceTitle}).
          </p>
          <div class="flex flex-wrap items-center justify-center gap-3">
            <a href="${solUrl}" target="_blank" rel="noopener" class="px-6 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm transition-all shadow-md flex items-center gap-2 cursor-pointer">
              <svg class="w-4 h-4 stroke-current stroke-[2]" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                <polyline points="15 3 21 3 21 9"></polyline>
                <line x1="10" y1="14" x2="21" y2="3"></line>
              </svg>
              <span>الانتقال إلى المصدر للاطلاع على الحل وسلم التنقيط</span>
            </a>
          </div>
          ${videoSolutionsSection}
        </div>
      `;
    } else {
      solutionPane.innerHTML = `
        <div class="p-8 rounded-3xl bg-slate-50 border border-slate-200 text-center">
          <p class="text-sm font-bold text-slate-600">الحل النموذجي غير متاح لهذا المورد حالياً.</p>
        </div>
      `;
    }
  }
}

/**
 * التبديل السلس بين تبويبي الموضوع والحل في صفحة عارض المورد
 */
function switchViewerTab(tabName) {
  appState.currentViewerTab = tabName;
  const tabProblem = document.getElementById('viewer-tab-problem');
  const tabSolution = document.getElementById('viewer-tab-solution');
  const paneProblem = document.getElementById('viewer-pane-problem');
  const paneSolution = document.getElementById('viewer-pane-solution');

  if (!tabProblem || !tabSolution || !paneProblem || !paneSolution) return;

  if (tabName === 'problem') {
    tabProblem.className = 'px-6 py-2.5 rounded-xl font-bold text-sm transition-all border-2 border-brand-700 bg-brand-700 text-white shadow-xs cursor-pointer flex items-center gap-2';
    tabSolution.className = 'px-6 py-2.5 rounded-xl font-bold text-sm transition-all border-2 border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50 cursor-pointer flex items-center gap-2';
    paneProblem.classList.remove('hidden');
    paneSolution.classList.add('hidden');
  } else {
    tabSolution.className = 'px-6 py-2.5 rounded-xl font-bold text-sm transition-all border-2 border-emerald-700 bg-emerald-700 text-white shadow-xs cursor-pointer flex items-center gap-2';
    tabProblem.className = 'px-6 py-2.5 rounded-xl font-bold text-sm transition-all border-2 border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50 cursor-pointer flex items-center gap-2';
    paneSolution.classList.remove('hidden');
    paneProblem.classList.add('hidden');
  }

  try {
    if (window.history && window.history.replaceState) {
      window.history.replaceState({
        screen: 'resource-viewer',
        resourceId: appState.currentResource ? appState.currentResource.id : null,
        tab: tabName,
        subject: appState.currentSubject
      }, '');
    }
  } catch (e) {}
}

function closeCategoryModal() {
  const modal = document.getElementById('category-modal');
  if (modal) modal.classList.add('hidden');
}

function hideAllScreens() {
  // تدمير المشغّل قبل أي انتقال لمنع استمرار التشغيل خلفياً
  destroyCurrentVideoPlayer();

  const screenOnboarding = document.getElementById('screen-onboarding');
  if (screenOnboarding) screenOnboarding.classList.add('hidden');

  wizardContainer.classList.add('hidden');
  screenUnavailable.classList.add('hidden');
  screenDashboard.classList.add('hidden');
  screenSubjectDetail.classList.add('hidden');
  screenLessonsIndex.classList.add('hidden');
  screenLessonHub.classList.add('hidden');
  screenLessonVideos.classList.add('hidden');
  screenVideoPlayer.classList.add('hidden');
  screenLessonExercises.classList.add('hidden');
  if (screenResourceIndex) screenResourceIndex.classList.add('hidden');
  if (screenResourceViewer) screenResourceViewer.classList.add('hidden');
  if (screenGradeCalcHub) screenGradeCalcHub.classList.add('hidden');
  if (screenGradeCalcTrimester) screenGradeCalcTrimester.classList.add('hidden');
  if (screenGradeCalcBem) screenGradeCalcBem.classList.add('hidden');
  if (screenLevelGradeCalc) screenLevelGradeCalc.classList.add('hidden');
}

// ============================================================
// 5. مسار التوجيه والاختيار (Wizard Steps)
// ============================================================

function selectStage(stageName) {
  appState.stage = stageName;
  document.querySelectorAll('[data-stage]').forEach(card => {
    if (card.getAttribute('data-stage') === stageName) card.classList.add('active');
    else card.classList.remove('active');
  });
  btnNext.removeAttribute('disabled');
}

function selectYear(yearName) {
  appState.year = yearName;
  document.querySelectorAll('[data-year]').forEach(card => {
    if (card.getAttribute('data-year') === yearName) card.classList.add('active');
    else card.classList.remove('active');
  });
  btnNext.removeAttribute('disabled');
}

function selectBranch(branchName) {
  appState.branch = branchName;
  document.querySelectorAll('[data-branch]').forEach(card => {
    if (card.getAttribute('data-branch') === branchName) card.classList.add('active');
    else card.classList.remove('active');
  });
  btnNext.removeAttribute('disabled');
}

function handleNextStep() {
  if (appState.currentStep === 1) {
    if (!appState.stage) return;
    if (appState.stage === 'متوسط') {
      _obSelectedLevel = '4am';
      resetToHome();
      return;
    }
    appState.currentStep = 2;
    updateStepUI();
    return;
  }

  if (appState.currentStep === 2) {
    if (!appState.year) return;
    if (appState.year === 'الأولى ثانوي') {
      _obSelectedLevel = '1as';
      resetToHome();
      return;
    }
    if (appState.year === 'الثانية ثانوي') {
      showUnavailableScreen('عذراً، محتوى (الثانية ثانوي) قيد الإعداد والتحديث. يمكنك حالياً اختيار أي طور من الطور المتوسط (1AM–4AM) أو الأولى ثانوي آداب أو الثالثة ثانوي.');
      appState.lastStepBeforeUnavailable = 2;
      return;
    }
    appState.currentStep = 3;
    updateStepUI();
    return;
  }

  if (appState.currentStep === 3) {
    if (!appState.branch) return;
    if (appState.branch === 'آداب وفلسفة') {
      showDashboard();
      return;
    } else {
      showUnavailableScreen(`عذراً، محتوى شعبة (${appState.branch}) قيد الإعداد والتجهيز. المنصة متاحة حالياً لشعبة "آداب وفلسفة".`);
      appState.lastStepBeforeUnavailable = 3;
      return;
    }
  }
}

function handlePrevStep() {
  if (appState.currentStep > 1) {
    appState.currentStep -= 1;
    updateStepUI();
  }
}

function updateStepUI() {
  hideAllScreens();
  wizardContainer.classList.remove('hidden');

  stepView1.classList.add('hidden');
  stepView2.classList.add('hidden');
  stepView3.classList.add('hidden');

  if (appState.currentStep === 1) {
    btnPrev.setAttribute('disabled', 'true');
  } else {
    btnPrev.removeAttribute('disabled');
  }

  resetIndicators();

  if (appState.currentStep === 1) {
    stepView1.classList.remove('hidden');
    stepView1.classList.add('animate-fadeIn');
    setIndicatorActive(stepIndicator1);
    btnNextText.textContent = 'التالي';
    if (!appState.stage) btnNext.setAttribute('disabled', 'true');
    else btnNext.removeAttribute('disabled');
  } else if (appState.currentStep === 2) {
    stepView2.classList.remove('hidden');
    stepView2.classList.add('animate-fadeIn');
    setIndicatorCompleted(stepIndicator1);
    setIndicatorActive(stepIndicator2);
    stepLine1.style.width = '100%';
    btnNextText.textContent = 'التالي';
    if (!appState.year) btnNext.setAttribute('disabled', 'true');
    else btnNext.removeAttribute('disabled');
  } else if (appState.currentStep === 3) {
    stepView3.classList.remove('hidden');
    stepView3.classList.add('animate-fadeIn');
    setIndicatorCompleted(stepIndicator1);
    setIndicatorCompleted(stepIndicator2);
    setIndicatorActive(stepIndicator3);
    stepLine1.style.width = '100%';
    stepLine2.style.width = '100%';
    btnNextText.textContent = 'دخول المنصة';
    if (!appState.branch) btnNext.setAttribute('disabled', 'true');
    else btnNext.removeAttribute('disabled');
  }
}

function resetIndicators() {
  [stepIndicator1, stepIndicator2, stepIndicator3].forEach(ind => {
    ind.className = 'w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm bg-white text-slate-400 border-2 border-slate-200 transition-all duration-300';
  });
  stepLine1.style.width = '0%';
  stepLine2.style.width = '0%';
}

function setIndicatorActive(el) {
  el.className = 'w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm bg-brand-700 text-white shadow-md shadow-brand-700/30 transition-all duration-300';
}

function setIndicatorCompleted(el) {
  el.className = 'w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm bg-emerald-600 text-white shadow-md shadow-emerald-600/20 transition-all duration-300';
  el.innerHTML = `<svg class="w-5 h-5 stroke-current stroke-[2.5]" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
}

function showUnavailableScreen(reasonText) {
  hideAllScreens();
  screenUnavailable.classList.remove('hidden');
  screenUnavailable.classList.add('animate-fadeIn');
  if (reasonText && unavailableReason) unavailableReason.textContent = reasonText;
}

function goBackToEdit() {
  hideAllScreens();
  wizardContainer.classList.remove('hidden');
  appState.currentStep = appState.lastStepBeforeUnavailable || 1;
  updateStepUI();
}

function shortcutToPhilosophy() {
  appState.stage = 'ثانوي';
  appState.year = 'الثالثة ثانوي';
  appState.branch = 'آداب وفلسفة';
  showDashboard();
}

function setActiveHeaderTab(tabName) {
  if (typeof document === 'undefined') return;
  const tabSubjects = document.getElementById('tab-subjects');
  const tabAccount = document.getElementById('tab-account');
  const tabSubs = document.getElementById('tab-subs');

  if (tabSubjects) tabSubjects.classList.remove('active');
  if (tabAccount) tabAccount.classList.remove('active');
  if (tabSubs) tabSubs.classList.remove('active');

  if (tabName === 'subjects' && tabSubjects) tabSubjects.classList.add('active');
  else if (tabName === 'account' && tabAccount) tabAccount.classList.add('active');
  else if (tabName === 'subs' && tabSubs) tabSubs.classList.add('active');
}

function updateActiveSubjectCardUI() {
  if (typeof document === 'undefined' || !document.querySelectorAll) return;
  const cards = document.querySelectorAll('[data-subject]');
  if (!cards || !cards.forEach) return;
  cards.forEach(card => {
    if (card.getAttribute('data-subject') === appState.currentSubject) {
      card.classList.add('is-active-subject');
    } else {
      card.classList.remove('is-active-subject');
    }
  });
}

/**
 * تنسيق عدد الدروس بقواعد الجموع العربية السليمة
 */
function formatLessonCount(count) {
  if (count === 1) return 'درس واحد';
  if (count === 2) return 'درسان';
  if (count >= 3 && count <= 10) return `${count} دروس`;
  return `${count} درساً`;
}

/**
 * تحديث بيانات بطاقات المواد في الشاشة العامة ديناميكياً من PlatformStore
 * (DATA -> UI) لحساب عدد الدروس الفعلي والمعامل دون أرقام ثابتة
 */
function updateSubjectCardsDynamicData() {
  if (typeof document === 'undefined' || !document.querySelectorAll) return;
  const cards = document.querySelectorAll('[data-subject]');
  if (!cards || !cards.forEach) return;

  cards.forEach(card => {
    const subjectName = card.getAttribute('data-subject');
    if (!subjectName) return;
    const subjId = card.getAttribute('data-subject-id');
    const explicitLvl = card.getAttribute('data-level');
    let lvl = explicitLvl || '3as';
    if (!explicitLvl) {
      if (card.closest && card.closest('#dashboard-subjects-1am')) lvl = '1am';
      else if (card.closest && card.closest('#dashboard-subjects-2am')) lvl = '2am';
      else if (card.closest && card.closest('#dashboard-subjects-3am')) lvl = '3am';
      else if (card.closest && card.closest('#dashboard-subjects-1as')) lvl = '1as';
      else if (subjId || (card.closest && card.closest('#dashboard-subjects-4am'))) lvl = '4am';
    }
    // عدم مسح بيانات بطاقات الأطوار غير المحملة بعد في التحميل الكسول
    if (typeof window !== 'undefined' && window.LevelLoader && !window.LevelLoader.isLoaded(lvl)) {
      return;
    }
    const subj = PlatformStore.getSubject(subjId || subjectName, lvl);
    if (!subj) return;
    const lessons = PlatformStore.getLessons(subjId || subjectName, lvl);
    const coeff = (typeof subj.coefficient === 'number') ? subj.coefficient : 2;
    const lessonCount = (lessons && lessons.length) ? lessons.length : ((subj && subj.lessons) ? subj.lessons.length : 0);
    const completedCount = LearningProgress.getSubjectCompletedCount(lvl, subj.id || subjectName, lessons);

    const metaEl = card.querySelector('[data-subject-meta]');
    if (metaEl) {
      metaEl.textContent = completedCount > 0
        ? `معامل ${coeff} • ${formatLessonCount(lessonCount)} • ${completedCount}/${lessonCount} مكتمل`
        : `معامل ${coeff} • ${formatLessonCount(lessonCount)}`;
    }
  });
}

// دعم إمكانية الوصول والتنقل عبر لوحة المفاتيح لبطاقات المواد (Enter / Space)
if (typeof document !== 'undefined' && document.addEventListener) {
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const activeEl = document.activeElement;
      if (activeEl && activeEl.matches && activeEl.matches('.subject-card[tabindex="0"], .mordix-subject-card[tabindex="0"]')) {
        e.preventDefault();
        activeEl.click();
      }
    }
  });
}

function showDashboard(isPopState = false) {
  if (typeof document !== 'undefined' && document.body && document.body.classList) {
    document.body.classList.remove('onboarding-active');
  }
  hideAllScreens();
  screenDashboard.classList.remove('hidden');
  screenDashboard.classList.add('animate-fadeIn');

  const profile = StudentProfile.load();
  if (profile) {
    StudentProfile.applyToUI(profile);
  }

  setActiveHeaderTab('subjects');
  updateActiveSubjectCardUI();
  updateSubjectCardsDynamicData();
  renderContinueLearningBanner();

  if (!isPopState) {
    pushNavigationState('dashboard');
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showAccountNotice() {
  openStudentSettings();
}

function showSubscriptionsNotice() {
  setActiveHeaderTab('subs');
  openNoticeModal('اشتراكاتي', 'أنت مسجل في باقة التحضير السنوية الكاملة لشعبة آداب وفلسفة - بكالوريا 2026.');
}

function openNoticeModal(title, message) {
  const modal = document.getElementById('notice-modal');
  if (!modal) return;
  document.getElementById('notice-title').textContent = title;
  document.getElementById('notice-text').textContent = message;
  modal.classList.remove('hidden');
}

function closeNoticeModal() {
  const modal = document.getElementById('notice-modal');
  if (modal) modal.classList.add('hidden');
  setActiveHeaderTab('subjects');
}

function resetToHome() {
  const profile = StudentProfile.load();
  const nameInput = document.getElementById('onboarding-name-input');
  if (nameInput && profile && profile.name) {
    nameInput.value = profile.name;
  }
  _obSelectedLevel = (profile && profile.level) || _obSelectedLevel || '4am';
  _obSelectedBranch = (profile && profile.branch) || _obSelectedBranch || 'آداب وفلسفة';

  showOnboardingScreen();
  onboardingValidate();
  if (typeof window !== 'undefined' && window.scrollTo) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

// مستمعي النقر خارج النوافذ المنبثقة لإغلاقها
const catModalEl = document.getElementById('category-modal');
if (catModalEl && catModalEl.addEventListener) {
  catModalEl.addEventListener('click', (e) => {
    if (e.target.id === 'category-modal') closeCategoryModal();
  });
}

const exModalEl = document.getElementById('exercise-detail-modal');
if (exModalEl && exModalEl.addEventListener) {
  exModalEl.addEventListener('click', (e) => {
    if (e.target.id === 'exercise-detail-modal') closeExerciseModal();
  });
}

const notModalEl = document.getElementById('notice-modal');
if (notModalEl && notModalEl.addEventListener) {
  notModalEl.addEventListener('click', (e) => {
    if (e.target.id === 'notice-modal') closeNoticeModal();
  });
}

const setModalEl = document.getElementById('student-settings-modal');
if (setModalEl && setModalEl.addEventListener) {
  setModalEl.addEventListener('click', (e) => {
    if (e.target.id === 'student-settings-modal') closeStudentSettings();
  });
}

// ============================================================
// إدارة تاريخ المتصفح والتنقل السلس (Browser History & Navigation)
// ============================================================

function pushNavigationState(screenName, extraData = {}) {
  try {
    if (window.history && window.history.pushState) {
      window.history.pushState({
        screen: screenName,
        subject: appState.currentSubject,
        lesson: appState.currentLesson,
        video: appState.currentVideo,
        channel: appState.currentChannel,
        ...extraData
      }, '');
    }
  } catch (e) {
    // تجاوز أي قيود في البيئات المحلية الصارمة
  }
}

function handleNavigationPop(state) {
  const currentState = state || (window.history ? window.history.state : null);
  if (currentState && currentState.screen) {
    if (currentState.subject) {
      appState.currentSubject = currentState.subject;
      sessionStorage.setItem('currentSubject', appState.currentSubject);
    }
    if (currentState.lesson) {
      appState.currentLesson = currentState.lesson;
      sessionStorage.setItem('currentLesson', appState.currentLesson);
    }
    if (currentState.video) appState.currentVideo = currentState.video;
    if (currentState.channel) appState.currentChannel = currentState.channel;

    switch (currentState.screen) {
      case 'dashboard':
        showDashboard(true);
        break;
      case 'subject':
        openSubjectDetail(appState.currentSubject, true);
        break;
      case 'lessons':
        openLessonsIndex(appState.currentSubject, true);
        break;
      case 'hub':
        openLessonHub(appState.currentLesson, true);
        break;
      case 'videos':
        openLessonVideos(appState.currentLesson, true);
        break;
      case 'exercises':
        openLessonExercises(appState.currentLesson, true);
        break;
      case 'player':
        playVideoLesson(appState.currentVideo, appState.currentChannel, true);
        break;
      case 'resource-index':
        openResourceIndex(currentState.type || 'all', appState.currentSubject, true);
        break;
      case 'resource-viewer':
        openResourceViewer(currentState.resourceId, currentState.tab || 'problem', true);
        break;
      case 'grade-calculator-hub':
        openGradeCalculatorHub(true);
        break;
      case 'grade-calculator-trimester':
        openTrimesterCalculator(true);
        break;
      case 'grade-calculator-bem':
        openBemCalculator(true);
        break;
      case 'level-grade-calculator':
        openLevelGradeCalculator(currentState.level || appState.level || '3am', true);
        break;
      default:
        showDashboard(true);
    }
  } else {
    showDashboard(true);
  }
}

window.addEventListener('popstate', (e) => {
  // تأكيد تدمير المشغّل عند التنقل عبر أزرار المتصفح (back/forward)
  destroyCurrentVideoPlayer();
  handleNavigationPop(e.state || (window.history ? window.history.state : null));
});

// إتاحة كافة الدوال العامة للتفاعل المباشر من واجهة HTML
window.backToCurrentSubject = backToCurrentSubject;
window.backToCurrentLessons = backToCurrentLessons;
window.backToCurrentLessonHub = backToCurrentLessonHub;
window.backToSubjects = backToSubjects;
window.openSubjectDetail = openSubjectDetail;
window.openLessonsIndex = openLessonsIndex;
window.openLessonHub = openLessonHub;
window.openLessonVideos = openLessonVideos;
window.openLessonExercises = openLessonExercises;
window.playVideoLesson = playVideoLesson;
window.showDashboard = showDashboard;
window.openCategoryContent = openCategoryContent;
window.openResourceIndex = openResourceIndex;
window.openResourceViewer = openResourceViewer;
window.switchViewerTab = switchViewerTab;
window.filterResourceIndex = filterResourceIndex;
window.backToResourceIndex = backToResourceIndex;
window.openPhilosophyLessonsIndex = openPhilosophyLessonsIndex;
window.pushNavigationState = pushNavigationState;
window.handleNavigationPop = handleNavigationPop;
window.selectStage = selectStage;
window.selectYear = selectYear;
window.selectBranch = selectBranch;
window.closeLessonModal = closeLessonModal;
window.closeCategoryModal = closeCategoryModal;
window.closeExerciseModal = closeExerciseModal;
window.closeNoticeModal = closeNoticeModal;
window.showAccountNotice = showAccountNotice;
window.showSubscriptionsNotice = showSubscriptionsNotice;
window.playYouTubeEmbed = playYouTubeEmbed;
window.buildYouTubeEmbedUrl = buildYouTubeEmbedUrl;
window.handleYouTubePlayerError = handleYouTubePlayerError;
window.initYouTubeErrorListener = initYouTubeErrorListener;
window.destroyCurrentVideoPlayer = destroyCurrentVideoPlayer;
window.resetPlayerFrames = resetPlayerFrames;
window.openExerciseModal = openExerciseModal;
window.resetToHome = resetToHome;
window.goBackToEdit = goBackToEdit;
window.shortcutToPhilosophy = shortcutToPhilosophy;
window.StudentProfile = StudentProfile;
window.bootWithStudentProfile = bootWithStudentProfile;
window.showOnboardingScreen = showOnboardingScreen;
window.handleBrandLogoClick = handleBrandLogoClick;
window.onboardingSelectBranch = onboardingSelectBranch;
window.onboardingValidate = onboardingValidate;
window.onboardingSubmit = onboardingSubmit;
window.openStudentSettings = openStudentSettings;
window.closeStudentSettings = closeStudentSettings;
window.saveStudentSettings = saveStudentSettings;
window.confirmResetStudentProfile = confirmResetStudentProfile;
window.setActiveHeaderTab = setActiveHeaderTab;

// ============================================================
// 15. منظومة حساب معدلي الرسمية لطور 4AM (Grade & BEM Calculator)
// ============================================================

const SUBJECTS_4AM_SPECS = [
  { id: 'arabic_4am', name: 'اللغة العربية', coef: 5, icon: 'assets/subjects/Arabic.png' },
  { id: 'math_4am', name: 'الرياضيات', coef: 4, icon: 'assets/subjects/Mathematics.png' },
  { id: 'history_geography_4am', name: 'التاريخ والجغرافيا', coef: 3, icon: 'assets/subjects/History_Geography.png' },
  { id: 'french_4am', name: 'اللغة الفرنسية', coef: 3, icon: 'assets/subjects/French.png' },
  { id: 'english_4am', name: 'اللغة الإنجليزية', coef: 2, icon: 'assets/subjects/English.png' },
  { id: 'physics_4am', name: 'العلوم الفيزيائية والتكنولوجيا', coef: 2, icon: 'assets/subjects/Physics.png' },
  { id: 'science_4am', name: 'علوم الطبيعة والحياة', coef: 2, icon: 'assets/subjects/Natural_Sciences.png' },
  { id: 'islamic_4am', name: 'التربية الإسلامية', coef: 2, icon: 'assets/subjects/Islamic_Education.png' },
  { id: 'civics_4am', name: 'التربية المدنية', coef: 1, icon: 'assets/subjects/Civic_Education.png' },
  { id: 'pe_4am', name: 'التربية البدنية والرياضية', coef: 1, icon: 'assets/subjects/Physical_Education.png' },
  { id: 'art_4am', name: 'التربية التشكيلية (الرسم)', coef: 1, icon: 'assets/subjects/Art_Education.svg' },
];

/**
 * فتح بوابة حاسبة المعدل لطور 4AM
 */
function openGradeCalculatorHub(isPopState = false) {
  hideAllScreens();
  if (screenGradeCalcHub) {
    screenGradeCalcHub.classList.remove('hidden');
    screenGradeCalcHub.classList.add('animate-fadeIn');
  }
  if (!isPopState) {
    pushNavigationState('grade-calculator-hub');
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/**
 * فتح حاسبة المعدل الفصلي
 */
function openTrimesterCalculator(isPopState = false) {
  hideAllScreens();
  if (screenGradeCalcTrimester) {
    screenGradeCalcTrimester.classList.remove('hidden');
    screenGradeCalcTrimester.classList.add('animate-fadeIn');
  }
  if (!isPopState) {
    pushNavigationState('grade-calculator-trimester');
  }
  recomputeTrimesterOverall();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/**
 * فتح حاسبة معدل شهادة BEM
 */
function openBemCalculator(isPopState = false) {
  hideAllScreens();
  if (screenGradeCalcBem) {
    screenGradeCalcBem.classList.remove('hidden');
    screenGradeCalcBem.classList.add('animate-fadeIn');
  }
  if (!isPopState) {
    pushNavigationState('grade-calculator-bem');
  }
  recomputeBemOverall();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/**
 * معالجة وتدقيق مدخلات العلامات (0 إلى 20) مع دعم النقطة والفاصلة
 */
function parseGradeInput(val) {
  if (val === null || val === undefined) {
    return { valid: true, empty: true, value: null };
  }
  const str = String(val).trim().replace(',', '.');
  if (str === '') {
    return { valid: true, empty: true, value: null };
  }
  const num = parseFloat(str);
  if (isNaN(num) || num < 0 || num > 20) {
    return { valid: false, empty: false, value: null, isOutOfRange: true };
  }
  return { valid: true, empty: false, value: Math.round(num * 100) / 100 };
}

/**
 * سلم التقديرات والملاحظات للمعدل الفصلي
 */
function getTrimesterAppreciation(avg) {
  if (avg >= 18) return { text: 'ممتاز (لوحة شرف مع تهنئة)', cls: 'bg-emerald-600 text-white' };
  if (avg >= 16) return { text: 'جيد جداً (لوحة شرف مع تشجيع)', cls: 'bg-emerald-500 text-slate-950 font-bold' };
  if (avg >= 14) return { text: 'جيد (لوحة شرف)', cls: 'bg-sky-500 text-slate-950 font-bold' };
  if (avg >= 12) return { text: 'قريب من الجيد', cls: 'bg-blue-600 text-white' };
  if (avg >= 10) return { text: 'مقبول', cls: 'bg-slate-700 text-slate-200' };
  return { text: 'دون المتوسط (بحاجة لمزيد من المجهود والاستدراك)', cls: 'bg-rose-700 text-white' };
}

/**
 * سلم التقديرات الرسمي لشهادة التعليم المتوسط (ONEC)
 */
function getBemAppreciation(avg) {
  if (avg >= 18) return { text: 'ممتاز', cls: 'bg-emerald-600 text-white' };
  if (avg >= 16) return { text: 'جيد جداً', cls: 'bg-emerald-500 text-slate-950 font-bold' };
  if (avg >= 14) return { text: 'جيد', cls: 'bg-sky-500 text-slate-950 font-bold' };
  if (avg >= 12) return { text: 'قريب من الجيد', cls: 'bg-blue-600 text-white' };
  if (avg >= 10) return { text: 'مقبول', cls: 'bg-slate-700 text-slate-200' };
  return { text: 'دون المعدل المطلوب', cls: 'bg-rose-700 text-white' };
}

/**
 * عند تغيير أي مدخل في حاسبة المعدل الفصلي
 */
function onTrimesterInputChange(subjectId) {
  const evalInput = document.getElementById('trim-eval-' + subjectId);
  const quiz1Input = document.getElementById('trim-quiz1-' + subjectId);
  const quiz2Input = document.getElementById('trim-quiz2-' + subjectId);
  const examInput = document.getElementById('trim-exam-' + subjectId);
  const subavgEl = document.getElementById('trim-subavg-' + subjectId);
  const subptsEl = document.getElementById('trim-subpts-' + subjectId);

  const pEval = parseGradeInput(evalInput ? evalInput.value : '');
  const pQuiz1 = parseGradeInput(quiz1Input ? quiz1Input.value : '');
  const pQuiz2 = parseGradeInput(quiz2Input ? quiz2Input.value : '');
  const pExam = parseGradeInput(examInput ? examInput.value : '');

  // تطبيق كلاس الخطأ في حال كانت العلامة خارج النطاق أو غير رقمية
  if (evalInput) evalInput.classList.toggle('calc-input-error', !pEval.valid);
  if (quiz1Input) quiz1Input.classList.toggle('calc-input-error', !pQuiz1.valid);
  if (quiz2Input) quiz2Input.classList.toggle('calc-input-error', !pQuiz2.valid);
  if (examInput) examInput.classList.toggle('calc-input-error', !pExam.valid);

  const spec = SUBJECTS_4AM_SPECS.find(s => s.id === subjectId);
  const coef = spec ? spec.coef : 1;

  // الحساب الفصلي للمادة يتطلب: التقويم والفرض 1 والاختبار
  const hasBaseFields = pEval.valid && !pEval.empty &&
                        pQuiz1.valid && !pQuiz1.empty &&
                        pExam.valid && !pExam.empty &&
                        pQuiz2.valid;

  if (hasBaseFields) {
    let quizAvg = pQuiz1.value;
    if (!pQuiz2.empty && pQuiz2.valid) {
      quizAvg = (pQuiz1.value + pQuiz2.value) / 2;
    }
    const monitoringAvg = (pEval.value + quizAvg) / 2;
    const subjectAvg = (monitoringAvg + (pExam.value * 2)) / 3;
    const points = subjectAvg * coef;

    if (subavgEl) subavgEl.textContent = subjectAvg.toFixed(2);
    if (subptsEl) subptsEl.textContent = points.toFixed(2);
  } else {
    if (subavgEl) subavgEl.textContent = '—';
    if (subptsEl) subptsEl.textContent = '—';
  }

  recomputeTrimesterOverall();
}

/**
 * حساب النتيجة الإجمالية للفصل عبر جميع المواد الـ 11
 */
function recomputeTrimesterOverall() {
  let completedCount = 0;
  let totalPoints = 0;
  let completedCoef = 0;
  const totalMaxCoef = 26;
  const totalSubjectsCount = SUBJECTS_4AM_SPECS.length; // 11

  SUBJECTS_4AM_SPECS.forEach(spec => {
    const evalInput = document.getElementById('trim-eval-' + spec.id);
    const quiz1Input = document.getElementById('trim-quiz1-' + spec.id);
    const quiz2Input = document.getElementById('trim-quiz2-' + spec.id);
    const examInput = document.getElementById('trim-exam-' + spec.id);

    const pEval = parseGradeInput(evalInput ? evalInput.value : '');
    const pQuiz1 = parseGradeInput(quiz1Input ? quiz1Input.value : '');
    const pQuiz2 = parseGradeInput(quiz2Input ? quiz2Input.value : '');
    const pExam = parseGradeInput(examInput ? examInput.value : '');

    if (pEval.valid && !pEval.empty &&
        pQuiz1.valid && !pQuiz1.empty &&
        pExam.valid && !pExam.empty &&
        pQuiz2.valid) {
      let quizAvg = pQuiz1.value;
      if (!pQuiz2.empty && pQuiz2.valid) {
        quizAvg = (pQuiz1.value + pQuiz2.value) / 2;
      }
      const monitoringAvg = (pEval.value + quizAvg) / 2;
      const subjectAvg = (monitoringAvg + (pExam.value * 2)) / 3;
      const points = subjectAvg * spec.coef;

      totalPoints += points;
      completedCoef += spec.coef;
      completedCount++;
    }
  });

  const avgEl = document.getElementById('trim-total-average');
  const ptsEl = document.getElementById('trim-total-points');
  const coefEl = document.getElementById('trim-total-coef');
  const appEl = document.getElementById('trim-appreciation');
  const progEl = document.getElementById('trim-progress-text');

  if (completedCount === totalSubjectsCount) {
    const finalAvg = totalPoints / totalMaxCoef;
    if (avgEl) avgEl.textContent = finalAvg.toFixed(2);
    if (ptsEl) ptsEl.textContent = totalPoints.toFixed(2) + ' / 520';
    if (coefEl) coefEl.textContent = '26';
    if (progEl) progEl.textContent = 'اكتمل إدخال جميع المواد (11 من 11)';

    if (appEl) {
      const app = getTrimesterAppreciation(finalAvg);
      appEl.textContent = app.text;
      appEl.className = 'inline-block text-xs font-bold px-3 py-1 rounded-full ' + app.cls;
    }
  } else if (completedCount > 0) {
    const partialAvg = totalPoints / completedCoef;
    if (avgEl) avgEl.textContent = partialAvg.toFixed(2);
    if (ptsEl) ptsEl.textContent = totalPoints.toFixed(2) + ' / ' + (completedCoef * 20);
    if (coefEl) coefEl.textContent = completedCoef.toString();
    if (progEl) progEl.textContent = 'تم ملء ' + completedCount + ' من 11 مادة (معدل جزئي)';

    if (appEl) {
      appEl.textContent = 'حساب جزئي — يرجى ملء باقي المواد';
      appEl.className = 'inline-block text-xs font-bold px-3 py-1 rounded-full bg-slate-800 text-amber-300 border border-amber-500/40';
    }
  } else {
    if (avgEl) avgEl.textContent = '—';
    if (ptsEl) ptsEl.textContent = '— / 520';
    if (coefEl) coefEl.textContent = '26';
    if (progEl) progEl.textContent = 'تم ملء 0 من 11 مادة';
    if (appEl) {
      appEl.textContent = 'بانتظار إدخال العلامات';
      appEl.className = 'inline-block text-xs font-bold px-3 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700';
    }
  }
}

/**
 * تفريغ حاسبة الفصل وإعادة ضبطها
 */
function resetTrimesterCalculator() {
  SUBJECTS_4AM_SPECS.forEach(spec => {
    ['eval', 'quiz1', 'quiz2', 'exam'].forEach(f => {
      const el = document.getElementById('trim-' + f + '-' + spec.id);
      if (el) {
        el.value = '';
        el.classList.remove('calc-input-error');
      }
    });
    const subavgEl = document.getElementById('trim-subavg-' + spec.id);
    const subptsEl = document.getElementById('trim-subpts-' + spec.id);
    if (subavgEl) subavgEl.textContent = '—';
    if (subptsEl) subptsEl.textContent = '—';
  });
  recomputeTrimesterOverall();
}

/**
 * ملء تجريبي بعلامات فصلية واقعية
 */
function fillSampleTrimesterGrades() {
  const sample = {
    arabic_4am: { eval: '17', quiz1: '16.5', quiz2: '', exam: '16' },
    math_4am: { eval: '18', quiz1: '17', quiz2: '18.5', exam: '17.5' },
    history_geography_4am: { eval: '16', quiz1: '15', quiz2: '', exam: '15.5' },
    french_4am: { eval: '15.5', quiz1: '14', quiz2: '', exam: '15' },
    english_4am: { eval: '17', quiz1: '16', quiz2: '', exam: '16.5' },
    physics_4am: { eval: '16.5', quiz1: '16', quiz2: '', exam: '16' },
    science_4am: { eval: '17', quiz1: '15.5', quiz2: '', exam: '16.5' },
    islamic_4am: { eval: '19', quiz1: '18.5', quiz2: '', exam: '18.5' },
    civics_4am: { eval: '18', quiz1: '17', quiz2: '', exam: '17' },
    pe_4am: { eval: '18', quiz1: '18', quiz2: '', exam: '18.5' },
    art_4am: { eval: '17.5', quiz1: '17', quiz2: '', exam: '17' },
  };

  SUBJECTS_4AM_SPECS.forEach(spec => {
    const s = sample[spec.id];
    if (s) {
      const evalEl = document.getElementById('trim-eval-' + spec.id);
      const q1El = document.getElementById('trim-quiz1-' + spec.id);
      const q2El = document.getElementById('trim-quiz2-' + spec.id);
      const examEl = document.getElementById('trim-exam-' + spec.id);
      if (evalEl) evalEl.value = s.eval;
      if (q1El) q1El.value = s.quiz1;
      if (q2El) q2El.value = s.quiz2;
      if (examEl) examEl.value = s.exam;
      onTrimesterInputChange(spec.id);
    }
  });
}

/**
 * عند تغيير أي مدخل في حاسبة BEM
 */
function onBemInputChange(subjectId) {
  const markInput = document.getElementById('bem-mark-' + subjectId);
  const subptsEl = document.getElementById('bem-subpts-' + subjectId);
  const pMark = parseGradeInput(markInput ? markInput.value : '');

  if (markInput) markInput.classList.toggle('calc-input-error', !pMark.valid);

  const spec = SUBJECTS_4AM_SPECS.find(s => s.id === subjectId);
  const coef = spec ? spec.coef : 1;

  if (pMark.valid && !pMark.empty) {
    const pts = pMark.value * coef;
    if (subptsEl) subptsEl.textContent = pts.toFixed(2) + ' / ' + (coef * 20);
  } else {
    if (subptsEl) subptsEl.textContent = '— / ' + (coef * 20);
  }

  recomputeBemOverall();
}

/**
 * حساب النتيجة الإجمالية لامتحان BEM
 */
function recomputeBemOverall() {
  let completedCount = 0;
  let totalPoints = 0;
  let completedCoef = 0;
  const totalMaxCoef = 26;
  const totalSubjectsCount = SUBJECTS_4AM_SPECS.length; // 11

  SUBJECTS_4AM_SPECS.forEach(spec => {
    const markInput = document.getElementById('bem-mark-' + spec.id);
    const pMark = parseGradeInput(markInput ? markInput.value : '');
    if (pMark.valid && !pMark.empty) {
      totalPoints += pMark.value * spec.coef;
      completedCoef += spec.coef;
      completedCount++;
    }
  });

  const avgEl = document.getElementById('bem-total-average');
  const ptsEl = document.getElementById('bem-total-points');
  const coefEl = document.getElementById('bem-total-coef');
  const decEl = document.getElementById('bem-decision-banner');
  const appEl = document.getElementById('bem-appreciation');
  const progEl = document.getElementById('bem-progress-text');

  if (completedCount === totalSubjectsCount) {
    const finalAvg = totalPoints / totalMaxCoef;
    if (avgEl) avgEl.textContent = finalAvg.toFixed(2);
    if (ptsEl) ptsEl.textContent = totalPoints.toFixed(2) + ' / 520';
    if (coefEl) coefEl.textContent = '26';
    if (progEl) progEl.textContent = 'اكتمل إدخال علامات جميع المواد الـ 11';

    const isPass = finalAvg >= 10.0;
    if (decEl) {
      decEl.textContent = isPass ? 'ناجح في شهادة التعليم المتوسط (BEM)' : 'غير ناجح في شهادة التعليم المتوسط';
      decEl.className = 'inline-block text-xs font-bold px-3 py-1 rounded-full ' +
        (isPass ? 'bg-emerald-500 text-slate-950 font-bold' : 'bg-rose-600 text-white font-bold');
    }

    if (appEl) {
      appEl.classList.remove('hidden');
      const app = getBemAppreciation(finalAvg);
      appEl.textContent = 'التقدير: ' + app.text;
      appEl.className = 'inline-block text-xs font-bold px-3 py-1 rounded-full ' + app.cls;
    }
  } else if (completedCount > 0) {
    const partialAvg = totalPoints / completedCoef;
    if (avgEl) avgEl.textContent = partialAvg.toFixed(2);
    if (ptsEl) ptsEl.textContent = totalPoints.toFixed(2) + ' / ' + (completedCoef * 20);
    if (coefEl) coefEl.textContent = completedCoef.toString();
    if (progEl) progEl.textContent = 'تم ملء ' + completedCount + ' من 11 مادة (معدل جزئي)';

    if (decEl) {
      decEl.textContent = 'حساب جزئي بانتظار إكمال باقي المواد';
      decEl.className = 'inline-block text-xs font-bold px-3 py-1 rounded-full bg-slate-800 text-amber-300 border border-amber-500/40';
    }
    if (appEl) {
      appEl.classList.add('hidden');
    }
  } else {
    if (avgEl) avgEl.textContent = '—';
    if (ptsEl) ptsEl.textContent = '— / 520';
    if (coefEl) coefEl.textContent = '26';
    if (progEl) progEl.textContent = 'تم ملء 0 من 11 مادة';
    if (decEl) {
      decEl.textContent = 'بانتظار إدخال العلامات';
      decEl.className = 'inline-block text-xs font-bold px-3 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700';
    }
    if (appEl) {
      appEl.classList.add('hidden');
    }
  }
}

/**
 * تفريغ حاسبة BEM
 */
function resetBemCalculator() {
  SUBJECTS_4AM_SPECS.forEach(spec => {
    const markInput = document.getElementById('bem-mark-' + spec.id);
    const subptsEl = document.getElementById('bem-subpts-' + spec.id);
    if (markInput) {
      markInput.value = '';
      markInput.classList.remove('calc-input-error');
    }
    if (subptsEl) subptsEl.textContent = '— / ' + (spec.coef * 20);
  });
  recomputeBemOverall();
}

/**
 * ملء تجريبي بعلامات BEM واقعية
 */
function fillSampleBemGrades() {
  const sample = {
    arabic_4am: '16.5',
    math_4am: '17.5',
    history_geography_4am: '15',
    french_4am: '15',
    english_4am: '16.5',
    physics_4am: '16',
    science_4am: '16.5',
    islamic_4am: '18.5',
    civics_4am: '17.5',
    pe_4am: '18',
    art_4am: '17.5',
  };

  SUBJECTS_4AM_SPECS.forEach(spec => {
    const val = sample[spec.id];
    if (val) {
      const el = document.getElementById('bem-mark-' + spec.id);
      if (el) {
        el.value = val;
        onBemInputChange(spec.id);
      }
    }
  });
}

// Window exposures for Calculator
window.openGradeCalculatorHub = openGradeCalculatorHub;
window.openTrimesterCalculator = openTrimesterCalculator;
window.openBemCalculator = openBemCalculator;
window.parseGradeInput = parseGradeInput;
window.getTrimesterAppreciation = getTrimesterAppreciation;
window.getBemAppreciation = getBemAppreciation;
window.onTrimesterInputChange = onTrimesterInputChange;
window.recomputeTrimesterOverall = recomputeTrimesterOverall;
window.resetTrimesterCalculator = resetTrimesterCalculator;
window.fillSampleTrimesterGrades = fillSampleTrimesterGrades;
window.onBemInputChange = onBemInputChange;
window.recomputeBemOverall = recomputeBemOverall;
window.resetBemCalculator = resetBemCalculator;
window.fillSampleBemGrades = fillSampleBemGrades;
window.SUBJECTS_4AM_SPECS = SUBJECTS_4AM_SPECS;


window.updateActiveSubjectCardUI = updateActiveSubjectCardUI;
window.updateSubjectCardsDynamicData = updateSubjectCardsDynamicData;
window.formatLessonCount = formatLessonCount;

// تسجيل الحالة الابتدائية في سجل المتصفح
try {
  if (window.history && window.history.replaceState) {
    window.history.replaceState({
      screen: 'dashboard',
      subject: appState.currentSubject,
      lesson: appState.currentLesson
    }, '');
  }
} catch (e) {}


// ==================== FLOATING WHATSAPP BUTTON ====================
(function () {
  'use strict';

  var STORAGE_KEY = 'mordix_whatsapp_dismissed';
  var _tooltipOpen = false;
  var _dismissed = false;

  function getTooltipEl() { return document.getElementById('whatsapp-tooltip'); }
  function getBadgeEl()   { return document.querySelector('.whatsapp-fab-badge'); }

  function openWhatsappTooltip() {
    var t = getTooltipEl();
    if (!t) return;
    t.classList.add('is-open');
    _tooltipOpen = true;
    // إخفاء الشارة بمجرد الفتح
    var badge = getBadgeEl();
    if (badge) badge.classList.add('hidden');
  }

  function closeWhatsappTooltip() {
    var t = getTooltipEl();
    if (!t) return;
    t.classList.remove('is-open');
    _tooltipOpen = false;
    _dismissed = true;
    try { localStorage.setItem(STORAGE_KEY, '1'); } catch(e) {}
  }
  window.closeWhatsappTooltip = closeWhatsappTooltip;

  function toggleWhatsappTooltip() {
    if (_tooltipOpen) {
      closeWhatsappTooltip();
    } else {
      openWhatsappTooltip();
    }
  }
  window.toggleWhatsappTooltip = toggleWhatsappTooltip;

  function trackWhatsappClick() {
    // إغلاق التوليب بعد النقر على الرابط
    setTimeout(closeWhatsappTooltip, 300);
  }
  window.trackWhatsappClick = trackWhatsappClick;

  // إغلاق عند النقر خارج البطاقة
  document.addEventListener('click', function (e) {
    if (!_tooltipOpen) return;
    var container = document.getElementById('whatsapp-float');
    if (container && !container.contains(e.target)) {
      closeWhatsappTooltip();
    }
  });

  // فتح تلقائي بعد 4 ثوانٍ على الشاشات الكبيرة فقط (لا يزعج مستخدمي الهواتف)
  window.addEventListener('load', function () {
    if (typeof window !== 'undefined' && window.innerWidth < 1024) return;
    try {
      if (localStorage.getItem(STORAGE_KEY) === '1') return;
    } catch(e) {}
    setTimeout(function () {
      if (!_dismissed && !_tooltipOpen && window.innerWidth >= 1024) {
        openWhatsappTooltip();
      }
    }, 4000);
  });

})();
// ==================== / FLOATING WHATSAPP BUTTON ====================

// ============================================================
// 16. منظومة حساب المعدل الرسمية لطورَي 3AM و 1AS آداب + التصدير والطباعة
// ============================================================

const LEVEL_CALC_SPECS = {
  '1am': {
    title: 'حاسبة المعدل الرسمية — السنة الأولى متوسط (1AM)',
    badge: 'التعليم المتوسط — الجيل الثاني',
    formulaNote: 'قانون التعليم المتوسط: معدل المادة = [(التقويم المستمر + معدل الفروض) ÷ 2 + (الاختبار × 2)] ÷ 3',
    mode: 'middle',
    subjects: [
      { id: 'arabic_1am', name: 'اللغة العربية', coef: 2, optional: false, active: true },
      { id: 'math_1am', name: 'الرياضيات', coef: 2, optional: false, active: true },
      { id: 'history_geography_1am', name: 'التاريخ والجغرافيا', coef: 2, optional: false, active: true },
      { id: 'french_1am', name: 'اللغة الفرنسية', coef: 1, optional: false, active: true },
      { id: 'english_1am', name: 'اللغة الإنجليزية', coef: 1, optional: false, active: true },
      { id: 'physics_1am', name: 'العلوم الفيزيائية', coef: 1, optional: false, active: true },
      { id: 'science_1am', name: 'علوم الطبيعة والحياة', coef: 1, optional: false, active: true },
      { id: 'islamic_1am', name: 'التربية الإسلامية', coef: 1, optional: false, active: true },
      { id: 'civics_1am', name: 'التربية المدنية', coef: 1, optional: false, active: true },
      { id: 'pe_1am', name: 'التربية البدنية والرياضية', coef: 1, optional: true, active: true },
      { id: 'art_1am', name: 'التربية التشكيلية / الموسيقية', coef: 1, optional: true, active: true }
    ]
  },
  '2am': {
    title: 'حاسبة المعدل الرسمية — السنة الثانية متوسط (2AM)',
    badge: 'التعليم المتوسط — الجيل الثاني',
    formulaNote: 'قانون التعليم المتوسط: معدل المادة = [(التقويم المستمر + معدل الفروض) ÷ 2 + (الاختبار × 2)] ÷ 3',
    mode: 'middle',
    subjects: [
      { id: 'arabic_2am', name: 'اللغة العربية', coef: 3, optional: false, active: true },
      { id: 'math_2am', name: 'الرياضيات', coef: 3, optional: false, active: true },
      { id: 'french_2am', name: 'اللغة الفرنسية', coef: 2, optional: false, active: true },
      { id: 'english_2am', name: 'اللغة الإنجليزية', coef: 1, optional: false, active: true },
      { id: 'physics_2am', name: 'العلوم الفيزيائية', coef: 2, optional: false, active: true },
      { id: 'science_2am', name: 'علوم الطبيعة والحياة', coef: 2, optional: false, active: true },
      { id: 'history_geography_2am', name: 'التاريخ والجغرافيا', coef: 2, optional: false, active: true },
      { id: 'islamic_2am', name: 'التربية الإسلامية', coef: 1, optional: false, active: true },
      { id: 'civics_2am', name: 'التربية المدنية', coef: 1, optional: false, active: true },
      { id: 'pe_2am', name: 'التربية البدنية والرياضية', coef: 1, optional: true, active: true },
      { id: 'art_2am', name: 'التربية التشكيلية / الموسيقية', coef: 1, optional: true, active: true }
    ]
  },
  '3am': {
    title: 'حاسبة المعدل الرسمية — السنة الثالثة متوسط (3AM)',
    badge: 'التعليم المتوسط — الجيل الثاني',
    formulaNote: 'قانون التعليم المتوسط: معدل المادة = [(التقويم المستمر + معدل الفروض) ÷ 2 + (الاختبار × 2)] ÷ 3',
    mode: 'middle',
    subjects: [
      { id: 'arabic_3am', name: 'اللغة العربية', coef: 3, optional: false, active: true },
      { id: 'math_3am', name: 'الرياضيات', coef: 3, optional: false, active: true },
      { id: 'french_3am', name: 'اللغة الفرنسية', coef: 2, optional: false, active: true },
      { id: 'english_3am', name: 'اللغة الإنجليزية', coef: 2, optional: false, active: true },
      { id: 'physics_3am', name: 'العلوم الفيزيائية', coef: 2, optional: false, active: true },
      { id: 'science_3am', name: 'علوم الطبيعة والحياة', coef: 2, optional: false, active: true },
      { id: 'history_geography_3am', name: 'التاريخ والجغرافيا', coef: 2, optional: false, active: true },
      { id: 'islamic_3am', name: 'التربية الإسلامية', coef: 1, optional: false, active: true },
      { id: 'civics_3am', name: 'التربية المدنية', coef: 1, optional: false, active: true },
      { id: 'pe_3am', name: 'التربية البدنية والرياضية', coef: 1, optional: true, active: true },
      { id: 'art_3am', name: 'التربية التشكيلية / الموسيقية', coef: 1, optional: true, active: true }
    ]
  },
  '1as': {
    title: 'حاسبة المعدل الرسمية — الأولى ثانوي جذع مشترك آداب (1AS)',
    badge: 'التعليم الثانوي — جذع مشترك آداب',
    formulaNote: 'قانون التعليم الثانوي: معدل المادة = [التقويم + معدل الفروض + (الاختبار × 2)] ÷ 4 (أو ÷ 5 مع الأعمال التطبيقية TP)',
    mode: 'secondary',
    subjects: [
      { id: 'arabic_1as', name: 'اللغة العربية وآدابها', coef: 5, optional: false, active: true, hasTp: false },
      { id: 'history_geography_1as', name: 'التاريخ والجغرافيا', coef: 3, optional: false, active: true, hasTp: false },
      { id: 'french_1as', name: 'اللغة الفرنسية', coef: 3, optional: false, active: true, hasTp: false },
      { id: 'english_1as', name: 'اللغة الإنجليزية', coef: 3, optional: false, active: true, hasTp: false },
      { id: 'islamic_1as', name: 'العلوم الإسلامية', coef: 2, optional: false, active: true, hasTp: false },
      { id: 'math_1as', name: 'الرياضيات', coef: 2, optional: false, active: true, hasTp: false },
      { id: 'physics_1as', name: 'العلوم الفيزيائية', coef: 2, optional: false, active: true, hasTp: true },
      { id: 'science_1as', name: 'علوم الطبيعة والحياة', coef: 2, optional: false, active: true, hasTp: true },
      { id: 'informatics_1as', name: 'الإعلام الآلي', coef: 2, optional: false, active: true, hasTp: true },
      { id: 'pe_1as', name: 'التربية البدنية والرياضية', coef: 1, optional: true, active: true, hasTp: false }
    ]
  }
};

let _activeLevelCalc = '3am';

function calculateMiddleSubjectAvg(evalMark, quiz1, quiz2, examMark) {
  const quizAvg = (quiz2 !== null && quiz2 !== undefined && !isNaN(quiz2)) ? (quiz1 + quiz2) / 2 : quiz1;
  const monitoring = (evalMark + quizAvg) / 2;
  return (monitoring + (examMark * 2)) / 3;
}

function calculateSecondarySubjectAvg(evalMark, quiz1, quiz2, examMark, tpMark) {
  const quizAvg = (quiz2 !== null && quiz2 !== undefined && !isNaN(quiz2)) ? (quiz1 + quiz2) / 2 : quiz1;
  if (tpMark !== null && tpMark !== undefined && !isNaN(tpMark)) {
    return (evalMark + quizAvg + tpMark + (examMark * 2)) / 5;
  }
  return (evalMark + quizAvg + (examMark * 2)) / 4;
}

function openActiveLevelCalculator() {
  if (appState.level === '4am') {
    openGradeCalculatorHub();
  } else if (LEVEL_CALC_SPECS[appState.level]) {
    openLevelGradeCalculator(appState.level);
  } else {
    openLevelGradeCalculator('1as');
  }
}

function openLevelGradeCalculator(level, isPopState = false) {
  _activeLevelCalc = LEVEL_CALC_SPECS[level] ? level : '3am';
  const cfg = LEVEL_CALC_SPECS[_activeLevelCalc];

  const titleEl = document.getElementById('level-calc-title');
  const badgeEl = document.getElementById('level-calc-badge');
  const noteEl = document.getElementById('level-calc-formula-note');
  if (titleEl) titleEl.textContent = cfg.title;
  if (badgeEl) badgeEl.textContent = cfg.badge;
  if (noteEl) noteEl.textContent = cfg.formulaNote;

  renderLevelCalculatorUI();
  recomputeLevelCalculator();
  recomputeAnnualSimulator();

  hideAllScreens();
  if (screenLevelGradeCalc) {
    screenLevelGradeCalc.classList.remove('hidden');
    screenLevelGradeCalc.classList.add('animate-fadeIn');
  }
  if (!isPopState) {
    pushNavigationState('level-grade-calculator', { level: _activeLevelCalc });
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderLevelCalculatorUI() {
  const cfg = LEVEL_CALC_SPECS[_activeLevelCalc];
  const optContainer = document.getElementById('level-calc-optionals');
  const rowsContainer = document.getElementById('level-calc-rows');

  if (optContainer) {
    const optSubjects = cfg.subjects.filter(s => s.optional);
    optContainer.innerHTML = `<span class="font-bold text-slate-600 ml-2">المواد الاختيارية / المعفى منها:</span>` + optSubjects.map(s => `
      <label class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border ${s.active ? 'bg-brand-50 border-brand-300 text-brand-900' : 'bg-white border-slate-200 text-slate-500'} font-bold cursor-pointer select-none">
        <input type="checkbox" ${s.active ? 'checked' : ''} onchange="toggleLevelOptionalSubject('${s.id}')" class="accent-brand-700 w-4 h-4" />
        <span>${s.name} (معامل ${s.coef})</span>
      </label>
    `).join('');
  }

  if (rowsContainer) {
    const activeSubjects = cfg.subjects.filter(s => s.active);
    rowsContainer.innerHTML = activeSubjects.map(s => `
      <div class="calc-subject-row p-3.5 sm:p-4 rounded-2xl bg-white border border-slate-200 flex flex-col gap-3">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2 min-w-0">
            <span class="text-sm font-extrabold text-slate-900 truncate">${s.name}</span>
            <span class="text-[11px] font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 border border-slate-200 shrink-0">معامل ${s.coef}</span>
          </div>
          <div class="flex items-center gap-2 text-xs font-bold shrink-0">
            <span class="text-slate-400">المعدل:</span>
            <span id="lcalc-avg-${s.id}" class="text-brand-700 tabular-nums text-sm">—</span>
            <span class="text-slate-300">|</span>
            <span id="lcalc-pts-${s.id}" class="text-emerald-700 tabular-nums">—</span>
          </div>
        </div>
        <div class="grid ${s.hasTp ? 'grid-cols-2 sm:grid-cols-5' : 'grid-cols-2 sm:grid-cols-4'} gap-2">
          <div>
            <label class="block text-[11px] font-semibold text-slate-500 mb-1" for="lcalc-eval-${s.id}">التقويم</label>
            <input id="lcalc-eval-${s.id}" type="text" inputmode="decimal" placeholder="0-20" oninput="onLevelCalcInputChange('${s.id}')" class="calc-input w-full px-2.5 py-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 font-bold text-center" />
          </div>
          <div>
            <label class="block text-[11px] font-semibold text-slate-500 mb-1" for="lcalc-q1-${s.id}">الفرض 1</label>
            <input id="lcalc-q1-${s.id}" type="text" inputmode="decimal" placeholder="0-20" oninput="onLevelCalcInputChange('${s.id}')" class="calc-input w-full px-2.5 py-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 font-bold text-center" />
          </div>
          <div>
            <label class="block text-[11px] font-semibold text-slate-500 mb-1" for="lcalc-q2-${s.id}">الفرض 2 (اختياري)</label>
            <input id="lcalc-q2-${s.id}" type="text" inputmode="decimal" placeholder="—" oninput="onLevelCalcInputChange('${s.id}')" class="calc-input w-full px-2.5 py-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 font-bold text-center" />
          </div>
          ${s.hasTp ? `
          <div>
            <label class="block text-[11px] font-semibold text-slate-500 mb-1" for="lcalc-tp-${s.id}">أعمال تطبيقية TP</label>
            <input id="lcalc-tp-${s.id}" type="text" inputmode="decimal" placeholder="اختياري" oninput="onLevelCalcInputChange('${s.id}')" class="calc-input w-full px-2.5 py-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 font-bold text-center" />
          </div>
          ` : ''}
          <div>
            <label class="block text-[11px] font-semibold text-brand-700 mb-1" for="lcalc-exam-${s.id}">الاختبار (×2)</label>
            <input id="lcalc-exam-${s.id}" type="text" inputmode="decimal" placeholder="0-20" oninput="onLevelCalcInputChange('${s.id}')" class="calc-input w-full px-2.5 py-2 rounded-xl border border-brand-200 bg-brand-50/40 text-slate-900 font-bold text-center" />
          </div>
        </div>
      </div>
    `).join('');
  }
}

function toggleLevelOptionalSubject(subjectId) {
  const cfg = LEVEL_CALC_SPECS[_activeLevelCalc];
  const subj = cfg.subjects.find(s => s.id === subjectId);
  if (subj && subj.optional) {
    subj.active = !subj.active;
    renderLevelCalculatorUI();
    recomputeLevelCalculator();
  }
}

function onLevelCalcInputChange(subjectId) {
  const cfg = LEVEL_CALC_SPECS[_activeLevelCalc];
  const spec = cfg.subjects.find(s => s.id === subjectId);
  if (!spec) return;

  const evalEl = document.getElementById('lcalc-eval-' + subjectId);
  const q1El = document.getElementById('lcalc-q1-' + subjectId);
  const q2El = document.getElementById('lcalc-q2-' + subjectId);
  const tpEl = document.getElementById('lcalc-tp-' + subjectId);
  const examEl = document.getElementById('lcalc-exam-' + subjectId);

  const pEval = parseGradeInput(evalEl ? evalEl.value : '');
  const pQ1 = parseGradeInput(q1El ? q1El.value : '');
  const pQ2 = parseGradeInput(q2El ? q2El.value : '');
  const pTp = parseGradeInput(tpEl ? tpEl.value : '');
  const pExam = parseGradeInput(examEl ? examEl.value : '');

  if (evalEl) evalEl.classList.toggle('calc-input-error', !pEval.valid);
  if (q1El) q1El.classList.toggle('calc-input-error', !pQ1.valid);
  if (q2El) q2El.classList.toggle('calc-input-error', !pQ2.valid);
  if (tpEl) tpEl.classList.toggle('calc-input-error', !pTp.valid);
  if (examEl) examEl.classList.toggle('calc-input-error', !pExam.valid);

  const avgEl = document.getElementById('lcalc-avg-' + subjectId);
  const ptsEl = document.getElementById('lcalc-pts-' + subjectId);

  if (pEval.valid && !pEval.empty && pQ1.valid && !pQ1.empty && pExam.valid && !pExam.empty && pQ2.valid && pTp.valid) {
    const avg = cfg.mode === 'middle'
      ? calculateMiddleSubjectAvg(pEval.value, pQ1.value, pQ2.empty ? null : pQ2.value, pExam.value)
      : calculateSecondarySubjectAvg(pEval.value, pQ1.value, pQ2.empty ? null : pQ2.value, pExam.value, pTp.empty ? null : pTp.value);
    const pts = avg * spec.coef;
    if (avgEl) avgEl.textContent = avg.toFixed(2);
    if (ptsEl) ptsEl.textContent = pts.toFixed(2);
  } else {
    if (avgEl) avgEl.textContent = '—';
    if (ptsEl) ptsEl.textContent = '—';
  }
  recomputeLevelCalculator();
}

function recomputeLevelCalculator() {
  const cfg = LEVEL_CALC_SPECS[_activeLevelCalc];
  const activeSubjects = cfg.subjects.filter(s => s.active);
  const maxCoef = activeSubjects.reduce((acc, s) => acc + s.coef, 0);

  let completed = 0;
  let totalPoints = 0;
  let completedCoef = 0;
  const subjectAverages = {};

  activeSubjects.forEach(s => {
    const pEval = parseGradeInput((document.getElementById('lcalc-eval-' + s.id) || {}).value || '');
    const pQ1 = parseGradeInput((document.getElementById('lcalc-q1-' + s.id) || {}).value || '');
    const pQ2 = parseGradeInput((document.getElementById('lcalc-q2-' + s.id) || {}).value || '');
    const pTp = parseGradeInput((document.getElementById('lcalc-tp-' + s.id) || {}).value || '');
    const pExam = parseGradeInput((document.getElementById('lcalc-exam-' + s.id) || {}).value || '');

    if (pEval.valid && !pEval.empty && pQ1.valid && !pQ1.empty && pExam.valid && !pExam.empty && pQ2.valid && pTp.valid) {
      const avg = cfg.mode === 'middle'
        ? calculateMiddleSubjectAvg(pEval.value, pQ1.value, pQ2.empty ? null : pQ2.value, pExam.value)
        : calculateSecondarySubjectAvg(pEval.value, pQ1.value, pQ2.empty ? null : pQ2.value, pExam.value, pTp.empty ? null : pTp.value);
      subjectAverages[s.id] = avg;
      totalPoints += avg * s.coef;
      completedCoef += s.coef;
      completed++;
    }
  });

  const avgEl = document.getElementById('level-calc-average');
  const ptsEl = document.getElementById('level-calc-points');
  const coefEl = document.getElementById('level-calc-coef');
  const progEl = document.getElementById('level-calc-progress');
  const appEl = document.getElementById('level-calc-appreciation');

  if (completed === activeSubjects.length && maxCoef > 0) {
    const finalAvg = totalPoints / maxCoef;
    if (avgEl) avgEl.textContent = finalAvg.toFixed(2);
    if (ptsEl) ptsEl.textContent = `${totalPoints.toFixed(2)} / ${maxCoef * 20}`;
    if (coefEl) coefEl.textContent = String(maxCoef);
    if (progEl) progEl.textContent = `اكتمل إدخال جميع المواد (${completed} من ${activeSubjects.length})`;
    if (appEl) {
      const app = getTrimesterAppreciation(finalAvg);
      appEl.textContent = app.text;
      appEl.className = 'inline-block text-xs font-bold px-3 py-1.5 rounded-full ' + app.cls;
    }
  } else if (completed > 0) {
    const partial = totalPoints / completedCoef;
    if (avgEl) avgEl.textContent = partial.toFixed(2);
    if (ptsEl) ptsEl.textContent = `${totalPoints.toFixed(2)} / ${completedCoef * 20}`;
    if (coefEl) coefEl.textContent = `${completedCoef} / ${maxCoef}`;
    if (progEl) progEl.textContent = `تم ملء ${completed} من ${activeSubjects.length} مادة (معدل جزئي)`;
    if (appEl) {
      appEl.textContent = 'حساب جزئي — أكمل باقي المواد';
      appEl.className = 'inline-block text-xs font-bold px-3 py-1.5 rounded-full bg-slate-800 text-amber-300 border border-amber-500/40';
    }
  } else {
    if (avgEl) avgEl.textContent = '—';
    if (ptsEl) ptsEl.textContent = `— / ${maxCoef * 20}`;
    if (coefEl) coefEl.textContent = String(maxCoef);
    if (progEl) progEl.textContent = `تم ملء 0 من ${activeSubjects.length} مادة`;
    if (appEl) {
      appEl.textContent = 'أدخل علاماتك لحساب المعدل';
      appEl.className = 'inline-block text-xs font-bold px-3 py-1.5 rounded-full bg-slate-800 text-slate-200 border border-slate-700';
    }
  }

  // مؤشر التوجيه لطور 1AS آداب
  const orientBox = document.getElementById('annual-orientation-box');
  if (orientBox) {
    if (_activeLevelCalc === '1as' && subjectAverages['arabic_1as'] && subjectAverages['french_1as'] && subjectAverages['english_1as']) {
      const litScore = ((subjectAverages['arabic_1as'] * 5) + ((subjectAverages['history_geography_1as'] || subjectAverages['arabic_1as']) * 3)) / 8;
      const langScore = ((subjectAverages['french_1as'] * 3) + (subjectAverages['english_1as'] * 3) + (subjectAverages['arabic_1as'] * 2)) / 8;
      const bestStream = langScore > litScore ? 'شعبة لغات أجنبية' : 'شعبة آداب وفلسفة';
      orientBox.innerHTML = `<strong>مؤشر التوجيه التقديري نحو السنة الثانية ثانوي (2AS):</strong> معدل محور الآداب والفلسفة: <strong>${litScore.toFixed(2)}</strong> | معدل محور اللغات الأجنبية: <strong>${langScore.toFixed(2)}</strong> — المسار الأنسب حالياً: <span class="text-indigo-700 font-extrabold">${bestStream}</span>.`;
      orientBox.classList.remove('hidden');
    } else {
      orientBox.classList.add('hidden');
    }
  }
}

function recomputeAnnualSimulator() {
  const t1 = parseGradeInput((document.getElementById('annual-t1') || {}).value || '');
  const t2 = parseGradeInput((document.getElementById('annual-t2') || {}).value || '');
  const t3 = parseGradeInput((document.getElementById('annual-t3') || {}).value || '');
  const avgEl = document.getElementById('annual-result-avg');
  const statusEl = document.getElementById('annual-result-status');

  if (t1.valid && !t1.empty && t2.valid && !t2.empty && t3.valid && !t3.empty) {
    const annual = (t1.value + t2.value + t3.value) / 3;
    if (avgEl) avgEl.textContent = annual.toFixed(2);
    if (statusEl) {
      const nextGradeMap = {
        '1am': 'السنة الثانية متوسط',
        '2am': 'السنة الثالثة متوسط',
        '3am': 'السنة الرابعة متوسط (BEM)',
        '1as': 'السنة الثانية ثانوي'
      };
      const nextGrade = nextGradeMap[_activeLevelCalc] || 'المستوى الموالي';
      if (annual >= 10) {
        statusEl.textContent = `ناجح ومنتقل إلى ${nextGrade}`;
        statusEl.className = 'text-xs font-bold px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200';
      } else {
        statusEl.textContent = 'دون معدل الانتقال (10/20) — يُنصح بالاستدراك';
        statusEl.className = 'text-xs font-bold px-3 py-1 rounded-full bg-rose-100 text-rose-800 border border-rose-200';
      }
    }
  } else {
    if (avgEl) avgEl.textContent = '—';
    if (statusEl) {
      statusEl.textContent = 'أدخل معدلات الفصول الثلاثة';
      statusEl.className = 'text-xs font-bold px-3 py-1 rounded-full bg-slate-200 text-slate-700';
    }
  }
}

function fillSampleLevelGrades() {
  const cfg = LEVEL_CALC_SPECS[_activeLevelCalc];
  cfg.subjects.filter(s => s.active).forEach((s, idx) => {
    const base = 14 + (idx % 4);
    const evalEl = document.getElementById('lcalc-eval-' + s.id);
    const q1El = document.getElementById('lcalc-q1-' + s.id);
    const q2El = document.getElementById('lcalc-q2-' + s.id);
    const tpEl = document.getElementById('lcalc-tp-' + s.id);
    const examEl = document.getElementById('lcalc-exam-' + s.id);
    if (evalEl) evalEl.value = String(base + 1);
    if (q1El) q1El.value = String(base);
    if (q2El) q2El.value = idx % 2 === 0 ? String(base + 0.5) : '';
    if (tpEl) tpEl.value = String(base + 1);
    if (examEl) examEl.value = String(base + 0.5);
    onLevelCalcInputChange(s.id);
  });
  const t1 = document.getElementById('annual-t1');
  const t2 = document.getElementById('annual-t2');
  const t3 = document.getElementById('annual-t3');
  if (t1) t1.value = '14.75';
  if (t2) t2.value = '15.25';
  if (t3) t3.value = '15.80';
  recomputeAnnualSimulator();
}

function resetLevelCalculator() {
  const cfg = LEVEL_CALC_SPECS[_activeLevelCalc];
  cfg.subjects.forEach(s => {
    ['eval', 'q1', 'q2', 'tp', 'exam'].forEach(f => {
      const el = document.getElementById('lcalc-' + f + '-' + s.id);
      if (el) { el.value = ''; el.classList.remove('calc-input-error'); }
    });
    const avgEl = document.getElementById('lcalc-avg-' + s.id);
    const ptsEl = document.getElementById('lcalc-pts-' + s.id);
    if (avgEl) avgEl.textContent = '—';
    if (ptsEl) ptsEl.textContent = '—';
  });
  ['annual-t1', 'annual-t2', 'annual-t3'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  recomputeLevelCalculator();
  recomputeAnnualSimulator();
}

function printOrExportExercise() {
  if (typeof window !== 'undefined' && typeof window.print === 'function') {
    window.print();
  }
}

function printCurrentResource() {
  if (typeof window !== 'undefined' && typeof window.print === 'function') {
    window.print();
  }
}

window.LEVEL_CALC_SPECS = LEVEL_CALC_SPECS;
window.calculateMiddleSubjectAvg = calculateMiddleSubjectAvg;
window.calculateSecondarySubjectAvg = calculateSecondarySubjectAvg;
window.openActiveLevelCalculator = openActiveLevelCalculator;
window.openLevelGradeCalculator = openLevelGradeCalculator;
window.toggleLevelOptionalSubject = toggleLevelOptionalSubject;
window.onLevelCalcInputChange = onLevelCalcInputChange;
window.recomputeLevelCalculator = recomputeLevelCalculator;
window.recomputeAnnualSimulator = recomputeAnnualSimulator;
window.fillSampleLevelGrades = fillSampleLevelGrades;
window.resetLevelCalculator = resetLevelCalculator;
window.printOrExportExercise = printOrExportExercise;
window.printCurrentResource = printCurrentResource;
window.onboardingSelectLevel = onboardingSelectLevel;
window.onSettingsLevelChange = onSettingsLevelChange;
