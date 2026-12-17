/**
 * Comprehensive Validator for 3AM, 1AS Lettres, Grade Calculators, Mobile UX & Legal Compliance
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');

const baseDir = path.resolve(__dirname, '../..');
let passed = 0;
let failed = 0;

function check(cond, msg) {
  if (cond) {
    passed++;
  } else {
    failed++;
    console.error('  [FAIL]', msg);
  }
}

console.log('====================================================');
console.log('  1AM + 2AM + 3AM + 1AS LETTRES + MOBILE + LEGAL');
console.log('====================================================');

// 1. Legal & File Existence Checks
check(fs.existsSync(path.join(baseDir, 'LICENSE')), 'LICENSE file exists');
check(fs.existsSync(path.join(baseDir, 'LEGAL_AUDIT.md')), 'LEGAL_AUDIT.md exists');
check(fs.existsSync(path.join(baseDir, 'assets/subjects/Informatics.svg')), 'Original Informatics.svg exists');
check(fs.existsSync(path.join(baseDir, 'assets/brand-avatar.jfif')), 'Moved brand-avatar.jfif exists in assets/');
check(fs.existsSync(path.join(baseDir, 'data/level_loader.js')), 'Dynamic lazy LevelLoader data/level_loader.js exists');

const serverCode = fs.readFileSync(path.join(baseDir, 'server.js'), 'utf8');
check(!serverCode.includes('ELMED') && !serverCode.includes('ألماد'), 'server.js contains zero ELMED references');

const indexHtml = fs.readFileSync(path.join(baseDir, 'index.html'), 'utf8');
check(indexHtml.includes('id="dashboard-subjects-1am"'), 'index.html contains 1AM subject grid');
check(indexHtml.includes('id="dashboard-subjects-2am"'), 'index.html contains 2AM subject grid');
check(indexHtml.includes('id="dashboard-subjects-3am"'), 'index.html contains 3AM subject grid');
check(indexHtml.includes('id="dashboard-subjects-1as"'), 'index.html contains 1AS Lettres subject grid');
check(indexHtml.includes('id="screen-level-grade-calculator"'), 'index.html contains unified 3AM/1AS grade calculator');
check(indexHtml.includes('id="mobile-bottom-nav"'), 'index.html contains mobile bottom navigation bar');
check(indexHtml.includes('id="lesson-written-study-card"'), 'index.html contains written study note card container');
check(indexHtml.includes('id="continue-learning-banner"'), 'index.html contains continue-learning banner');
check(indexHtml.includes('id="lesson-videos-toolbar"'), 'index.html contains lesson video filter toolbar');
check(indexHtml.includes('id="player-playlist-container"'), 'index.html contains in-player playlist switcher');
check(indexHtml.includes('id="player-lesson-nav-bar"'), 'index.html contains in-player prev/next lesson bar');
check(indexHtml.includes('id="video-error-next-btn"'), 'index.html contains error-fallback next-teacher button');
check(indexHtml.includes('src="data/level_loader.js"'), 'index.html loads dynamic level_loader.js');
check(!indexHtml.includes('<script src="data/one_am.js">'), 'index.html does NOT eagerly load one_am.js');
check(!indexHtml.includes('<script src="data/two_am.js">'), 'index.html does NOT eagerly load two_am.js');
check(!indexHtml.includes('<script src="data/four_am.js">'), 'index.html does NOT eagerly load four_am.js');
check(!indexHtml.includes('<script src="data/three_am.js">'), 'index.html does NOT eagerly load three_am.js');
check(!indexHtml.includes('<script src="data/one_as_lettres.js">'), 'index.html does NOT eagerly load one_as_lettres.js');
check(!indexHtml.includes('<script src="data/registry_1am.js">'), 'index.html does NOT eagerly load registry_1am.js');
check(!indexHtml.includes('<script src="data/registry_2am.js">'), 'index.html does NOT eagerly load registry_2am.js');
check(!indexHtml.includes('<script src="data/registry_4am.js">'), 'index.html does NOT eagerly load registry_4am.js');
check(!indexHtml.includes('src="images.jfif"'), 'index.html no longer references root images.jfif');
check(
  indexHtml.indexOf('id="channels-videos-container"') < indexHtml.indexOf('id="lesson-written-study-card"'),
  'YouTube videos container appears BEFORE written study card in index.html'
);
check(indexHtml.includes('onclick="printOrExportExercise()"'), 'Exercise modal PDF button is wired to printOrExportExercise()');
check(indexHtml.includes('غير تابعة لوزارة التربية الوطنية'), 'Footer contains clear independence legal disclaimer');
check(!indexHtml.includes('كل الحقوق محفوظة'), 'Contradictory all-rights-reserved notice removed from footer');

const stylesCss = fs.readFileSync(path.join(baseDir, 'styles.css'), 'utf8');
check(stylesCss.includes('overflow-x: clip'), 'styles.css guards against horizontal overflow');
check(stylesCss.includes('@media print'), 'styles.css includes @media print rules');
check(stylesCss.includes('font-size: 16px !important'), 'styles.css prevents iOS Safari zoom on input focus');

// 2. Load all data modules & store in VM sandbox
const sandbox = {
  window: {},
  document: {
    getElementById: () => null,
    querySelectorAll: () => [],
    addEventListener: () => {}
  },
  localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
  sessionStorage: { getItem: () => null, setItem: () => {} },
  history: { state: null, pushState: () => {}, replaceState: () => {} },
  scrollTo: () => {},
  addEventListener: () => {},
  console
};
sandbox.window = sandbox;
vm.createContext(sandbox);

const filesToLoad = [
  'data/store.js',
  'data/philosophy.js', 'data/islamic.js', 'data/history.js', 'data/english.js',
  'data/french.js', 'data/arabic.js', 'data/math.js',
  'data/one_am.js', 'data/two_am.js', 'data/four_am.js', 'data/three_am.js', 'data/one_as_lettres.js',
  'data/registry.js', 'data/registry_1am.js', 'data/registry_2am.js', 'data/registry_4am.js', 'data/registry_3am.js', 'data/registry_1as_lettres.js',
  'app.js'
];

for (const rel of filesToLoad) {
  const code = fs.readFileSync(path.join(baseDir, rel), 'utf8');
  vm.runInContext(code, sandbox, { filename: rel });
}

const store = sandbox.PlatformStore;

// 3. Validate 1AM, 2AM, 3AM Subjects, Official Coefficients & Deep 108-Lesson Curricula
const emojiRegex = /[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1F1E6}-\u{1F1FF}\u{1F600}-\u{1F64F}\u{1F680}-\u{1F6FF}]/u;
const expected1AM = {
  arabic_1am: 2, math_1am: 2, history_geography_1am: 2, french_1am: 1, english_1am: 1,
  physics_1am: 1, science_1am: 1, islamic_1am: 1, civics_1am: 1
};
const expected2AM = {
  arabic_2am: 3, math_2am: 3, french_2am: 2, english_2am: 1,
  physics_2am: 2, science_2am: 2, history_geography_2am: 2, islamic_2am: 1, civics_2am: 1
};
const expected3AM = {
  arabic_3am: 3, math_3am: 3, french_3am: 2, english_3am: 2,
  physics_3am: 2, science_3am: 2, history_geography_3am: 2, islamic_3am: 1, civics_3am: 1
};
const subjs1am = store.getAllSubjects('1am');
const subjs2am = store.getAllSubjects('2am');
const subjs3am = store.getAllSubjects('3am');

for (const [lvl, subjs, expected] of [['1am', subjs1am, expected1AM], ['2am', subjs2am, expected2AM], ['3am', subjs3am, expected3AM]]) {
  check(subjs.length === 9, `${lvl.toUpperCase()} has 9 core subjects (got ${subjs.length})`);
  for (const [id, coef] of Object.entries(expected)) {
    const s = store.getSubject(id, lvl);
    check(s && s.levelId === lvl && s.coefficient === coef, `${lvl.toUpperCase()} subject ${id} has exact official coef ${coef}`);
    check(Array.isArray(s.lessons) && s.lessons.length === 12, `${lvl.toUpperCase()} subject ${id} has exact 12 structured lessons (got ${s && s.lessons ? s.lessons.length : 0})`);
    const terms = new Set((s.lessons || []).map(l => l.term));
    check(terms.has(1) && terms.has(2) && terms.has(3), `${lvl.toUpperCase()} subject ${id} covers all 3 trimesters`);
    for (const l of s.lessons) {
      check(
        l.studyNote && l.studyNote.summary && Array.isArray(l.studyNote.keyRules) && l.studyNote.keyRules.length >= 3 &&
        l.studyNote.example && Array.isArray(l.studyNote.commonMistakes) && l.studyNote.commonMistakes.length >= 2,
        `${lvl.toUpperCase()} lesson ${l.lessonId} has deep original studyNote with commonMistakes`
      );
      check(!emojiRegex.test(JSON.stringify(l)), `${lvl.toUpperCase()} lesson ${l.lessonId} has zero emojis`);
    }
  }
}

// 4. Validate 1AS Lettres Subjects, Official Coefficients & Deep 108-Lesson Curriculum
const expected1AS = {
  arabic_1as: 5, history_geography_1as: 3, french_1as: 3, english_1as: 3,
  islamic_1as: 2, math_1as: 2, physics_1as: 2, science_1as: 2, informatics_1as: 2
};
const subjs1as = store.getAllSubjects('1as');
check(subjs1as.length === 9, `1AS Lettres has 9 study subjects (got ${subjs1as.length})`);
for (const [id, coef] of Object.entries(expected1AS)) {
  const s = store.getSubject(id, '1as');
  check(s && s.levelId === '1as' && s.coefficient === coef, `1AS subject ${id} has exact official coef ${coef}`);
  check(Array.isArray(s.lessons) && s.lessons.length === 12, `1AS subject ${id} has exact 12 structured lessons (got ${s && s.lessons ? s.lessons.length : 0})`);
  const terms = new Set((s.lessons || []).map(l => l.term));
  check(terms.has(1) && terms.has(2) && terms.has(3), `1AS subject ${id} covers all 3 trimesters`);
  for (const l of s.lessons) {
    check(
      l.studyNote && l.studyNote.summary && Array.isArray(l.studyNote.keyRules) && l.studyNote.keyRules.length >= 3 &&
      l.studyNote.example && Array.isArray(l.studyNote.commonMistakes) && l.studyNote.commonMistakes.length >= 2,
      `1AS lesson ${l.lessonId} has deep original studyNote with commonMistakes`
    );
    check(!emojiRegex.test(JSON.stringify(l)), `1AS lesson ${l.lessonId} has zero emojis`);
  }
}

// 5. Validate Registries, 20/20 Marking Schemes, Legal Cleanliness & Strict Isolation
const reg1am = store.getAllResources('1am');
const reg2am = store.getAllResources('2am');
const reg3am = store.getAllResources('3am');
const reg1as = store.getAllResources('1as');
check(reg1am.length === 126, `1AM registry has 126 rich original items (got ${reg1am.length})`);
check(reg2am.length === 126, `2AM registry has 126 rich original items (got ${reg2am.length})`);
check(reg3am.length === 126, `3AM registry has 126 rich original items (got ${reg3am.length})`);
check(reg1as.length === 126, `1AS registry has 126 rich original items (got ${reg1as.length})`);
for (const [lvl, reg, expected] of [['1AM', reg1am, expected1AM], ['2AM', reg2am, expected2AM], ['3AM', reg3am, expected3AM], ['1AS', reg1as, expected1AS]]) {
  for (const id of Object.keys(expected)) {
    const sRes = reg.filter(r => r.subjectId === id);
    check(sRes.filter(r => r.type === 'summary').length === 3, `${lvl} ${id} has 3 trimester summaries`);
    check(sRes.filter(r => r.type === 'exercise').length === 6, `${lvl} ${id} has 6 solved exercise series`);
    check(sRes.filter(r => r.type === 'exam').length === 3, `${lvl} ${id} has 3 trimester exams (T1/T2/T3)`);
    check(sRes.filter(r => r.type === 'review').length === 2, `${lvl} ${id} has 2 review/methodology guides`);
  }
}

function sumMarkingSchemePoints(scheme) {
  let sum = 0;
  for (const line of scheme) {
    const m = String(line).match(/\[(\d+(?:\.\d+)?)\s*(?:نقاط|نقطة)\]/);
    if (m) sum += parseFloat(m[1]);
  }
  return sum;
}

for (const r of [...reg1am, ...reg2am, ...reg3am, ...reg1as]) {
  check(r.contentCase === 'A', `New resource ${r.id} is inline Case A`);
  check(r.source && r.source.type === 'original', `New resource ${r.id} has original source attribution`);
  check(!JSON.stringify(r).includes('dzexams.com'), `New resource ${r.id} has zero dzexams.com URLs`);
  check(!JSON.stringify(r).includes('ELMED'), `New resource ${r.id} has zero ELMED references`);
  if (r.type === 'exam' || r.type === 'exercise') {
    const pts = sumMarkingSchemePoints(r.solution.markingScheme || []);
    check(Math.abs(pts - 20) < 0.001, `Resource ${r.id} markingScheme sums to 20 (got ${pts})`);
  }
}

// Strict isolation check: 3AS and 4AM untouched
check(store.getAllSubjects('3as').length === 7, '3AS still has exact 7 subjects');
check(store.getAllSubjects('4am').length === 9, '4AM still has exact 9 subjects');
check(store.getAllResources('3as').every(r => !['1am', '2am', '3am', '1as'].includes(r.levelId)), 'Zero 1AM/2AM/3AM/1AS leakage into 3AS');
check(store.getAllResources('4am').every(r => r.levelId === '4am'), 'Zero 1AM/2AM/3AM/1AS leakage into 4AM');

// 6. Validate Verified YouTube Videos in 1AM, 2AM, 3AM & 1AS Lettres (100% 432/432 Lesson Coverage)
const ytIdRegex = /^[A-Za-z0-9_-]{11}$/;
for (const [lvl, subjs, minTotal] of [['1am', subjs1am, 300], ['2am', subjs2am, 300], ['3am', subjs3am, 350], ['1as', subjs1as, 350]]) {
  let lvlVideoCount = 0;
  for (const s of subjs) {
    for (const l of s.lessons || []) {
      const chs = (s.channelsData && s.channelsData[l.title]) || [];
      const lessonVidCount = chs.reduce((acc, c) => acc + (c.videos ? c.videos.length : 0), 0);
      check(lessonVidCount >= 2, `${lvl} lesson ${l.lessonId} has >= 2 verified YouTube videos (got ${lessonVidCount})`);
    }
    for (const [lessonTitle, channels] of Object.entries(s.channelsData || {})) {
      for (const ch of channels || []) {
        check(!emojiRegex.test(ch.channel || ''), `${lvl} channel "${ch.channel}" has zero emojis`);
        for (const v of ch.videos || []) {
          lvlVideoCount++;
          check(ytIdRegex.test(v.youtubeId || ''), `${lvl} video in ${s.id} has valid 11-char youtubeId`);
          check(v.videoId === v.youtubeId && v.id === v.youtubeId, `${lvl} video ${v.youtubeId} has matching id/videoId/youtubeId`);
          check(v.url === `https://www.youtube.com/watch?v=${v.youtubeId}`, `${lvl} video ${v.youtubeId} has direct watch URL`);
          check(!String(v.url).includes('search_query'), `${lvl} video ${v.youtubeId} is not a search URL`);
          check(!emojiRegex.test(v.title || ''), `${lvl} video ${v.youtubeId} title has zero emojis`);
        }
      }
    }
  }
  check(lvlVideoCount >= minTotal, `${lvl.toUpperCase()} has >= ${minTotal} verified YouTube video links (got ${lvlVideoCount})`);
}

// 7. Validate Grade Calculator Math Formulas
// 3AM Middle School: eval=16, q1=14, q2=null, exam=15 -> mon=(16+14)/2=15, avg=(15+30)/3=15.00
check(Math.abs(sandbox.calculateMiddleSubjectAvg(16, 14, null, 15) - 15) < 1e-6, '3AM single-quiz formula exact');
// 3AM Middle School with 2 quizzes: eval=18, q1=14, q2=16 -> qAvg=15, mon=16.5, exam=15 -> (16.5+30)/3=15.5
check(Math.abs(sandbox.calculateMiddleSubjectAvg(18, 14, 16, 15) - 15.5) < 1e-6, '3AM two-quiz formula exact');
// 1AS Secondary without TP: eval=16, q1=14, q2=null, exam=15 -> (16+14+30)/4 = 15.00
check(Math.abs(sandbox.calculateSecondarySubjectAvg(16, 14, null, 15, null) - 15) < 1e-6, '1AS secondary formula without TP exact');
// 1AS Secondary with 2 quizzes + TP: eval=16, q1=12, q2=16 (qAvg=14), tp=15, exam=15 -> (16+14+15+30)/5 = 15.00
check(Math.abs(sandbox.calculateSecondarySubjectAvg(16, 12, 16, 15, 15) - 15) < 1e-6, '1AS secondary formula with 2 quizzes + TP exact');

console.log(`\nRESULT: ${passed} checks passed, ${failed} failed.`);
if (failed > 0) process.exit(1);
console.log('ALL 1AM, 2AM, 3AM, 1AS LETTRES, CALCULATOR, MOBILE & LEGAL CHECKS PASSED 100%!');
