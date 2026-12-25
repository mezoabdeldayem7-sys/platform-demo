(function (global) {
  'use strict';
  var KEY = 'platform_demo_v1';
  var SKEY = 'platform_demo_session_v1';
  var DAY = 86400000;

  function seed() {
    var now = Date.now();
    return {
      students: [
        { id: 's1', name: 'أحمد محمود', phone: '01012345678', track: 'علمي', plan: 'الباقة الكاملة', sub: 'active', until: '2027-01-31' },
        { id: 's2', name: 'سارة إبراهيم', phone: '01198765432', track: 'علمي', plan: 'بنك الأسئلة', sub: 'active', until: '2026-12-30' },
        { id: 's3', name: 'يوسف علي', phone: '01234567890', track: 'أدبي', plan: 'مجاني', sub: 'expired', until: '2026-12-10' },
        { id: 's4', name: 'منة خالد', phone: '01555667788', track: 'علمي', plan: 'الباقة الكاملة', sub: 'active', until: '2027-02-15' }
      ],
      assignments: [
        {
          id: 'a1', title: 'واجب ١ — الحركة في خط مستقيم', subject: 'فيزياء',
          due: new Date(now + 3 * DAY).toISOString(),
          questions: [
            { q: 'سيارة تسير بسرعة ثابتة ٢٠ م/ث لمدة ١٠ ثوانٍ. ما المسافة التي قطعتها؟', choices: ['٢٠٠ م', '٢ م', '٣٠ م', '١٠ م'], correct: 0, why: 'المسافة = السرعة × الزمن = ٢٠ × ١٠ = ٢٠٠ متر.' },
            { q: 'جسم يتحرك بعجلة ثابتة، أي كمية تظل ثابتة؟', choices: ['السرعة', 'العجلة', 'الإزاحة', 'المسافة'], correct: 1, why: 'في الحركة بعجلة ثابتة تتغير السرعة بمعدل ثابت، أما العجلة نفسها فثابتة.' },
            { q: 'وحدة قياس العجلة في النظام الدولي هي:', choices: ['م/ث', 'م/ث²', 'نيوتن', 'جول'], correct: 1, why: 'العجلة = تغير السرعة ÷ الزمن، ووحدتها متر لكل ثانية تربيع.' },
            { q: 'السرعة المتوسطة لجسم قطع ٩٠ مترًا في ٣٠ ثانية تساوي:', choices: ['٣ م/ث', '٩٠ م/ث', '٣٠ م/ث', '٦٠ م/ث'], correct: 0, why: '٩٠ ÷ ٣٠ = ٣ متر لكل ثانية.' }
          ]
        },
        {
          id: 'a2', title: 'واجب ٢ — قوانين نيوتن', subject: 'فيزياء',
          due: new Date(now - 1 * DAY).toISOString(),
          questions: [
            { q: 'القانون الأول لنيوتن يُعرف باسم قانون:', choices: ['القصور الذاتي', 'الجذب العام', 'بقاء الطاقة', 'الفعل ورد الفعل'], correct: 0, why: 'القانون الأول هو قانون القصور الذاتي: الجسم الساكن يبقى ساكنًا ما لم تؤثر عليه قوة.' },
            { q: 'قوة مقدارها ١٠ نيوتن تؤثر على كتلة ٢ كجم. العجلة تساوي:', choices: ['٥ م/ث²', '٢٠ م/ث²', '٠٫٢ م/ث²', '١٢ م/ث²'], correct: 0, why: 'من القانون الثاني: ق = ك × ت، إذن ت = ١٠ ÷ ٢ = ٥ م/ث².' },
            { q: 'عندما تدفع حائطًا فإن الحائط يدفعك بقوة مساوية ومضادة. هذا مثال على:', choices: ['القانون الأول', 'القانون الثاني', 'القانون الثالث', 'قانون الجذب'], correct: 2, why: 'القانون الثالث: لكل فعل رد فعل مساوٍ له في المقدار ومضاد له في الاتجاه.' }
          ]
        },
        {
          id: 'a3', title: 'واجب ٣ — الشغل والطاقة', subject: 'فيزياء',
          due: new Date(now + 7 * DAY).toISOString(),
          questions: [
            { q: 'الشغل المبذول عند رفع جسم وزنه ٥٠ نيوتن لمسافة ٢ متر رأسياً يساوي:', choices: ['١٠٠ جول', '٥٢ جول', '٢٥ جول', '٥٠ جول'], correct: 0, why: 'الشغل = القوة × الإزاحة = ٥٠ × ٢ = ١٠٠ جول.' },
            { q: 'وحدة قياس القدرة هي:', choices: ['الجول', 'الواط', 'النيوتن', 'الكيلوجرام'], correct: 1, why: 'القدرة = الشغل ÷ الزمن، ووحدتها الواط (جول/ثانية).' },
            { q: 'طاقة جسم متحرك تتناسب مع:', choices: ['السرعة فقط', 'مربع السرعة', 'الارتفاع فقط', 'الزمن'], correct: 1, why: 'طاقة الحركة = ½ الكتلة × مربع السرعة، فهي تتناسب مع مربع السرعة.' }
          ]
        }
      ],
      results: {}
    };
  }

  function load() {
    var raw = localStorage.getItem(KEY);
    if (raw) {
      try { var s = JSON.parse(raw); if (s && s.assignments && s.students) return s; } catch (e) {}
    }
    var fresh = seed();
    localStorage.setItem(KEY, JSON.stringify(fresh));
    return fresh;
  }
  function save(s) { localStorage.setItem(KEY, JSON.stringify(s)); }
  function reset() { localStorage.removeItem(KEY); localStorage.removeItem(SKEY); }

  function session() {
    try { return JSON.parse(localStorage.getItem(SKEY) || 'null'); } catch (e) { return null; }
  }
  function setSession(v) {
    if (v) localStorage.setItem(SKEY, JSON.stringify(v)); else localStorage.removeItem(SKEY);
  }
  function me(s) {
    var ses = session();
    if (!ses || !ses.studentId) return null;
    for (var i = 0; i < s.students.length; i++) if (s.students[i].id === ses.studentId) return s.students[i];
    return null;
  }
  function login(s, name) {
    name = (name || '').trim();
    if (!name) name = 'طالب تجريبي';
    var found = null;
    for (var i = 0; i < s.students.length; i++) if (s.students[i].name.trim() === name) found = s.students[i];
    if (!found) {
      found = {
        id: 's' + (Date.now() % 100000), name: name, phone: '', track: 'علمي',
        plan: 'مجاني', sub: 'trial', until: ''
      };
      s.students.push(found);
      save(s);
    }
    setSession({ studentId: found.id, at: Date.now() });
    return found;
  }
  function logout() { setSession(null); }
  function studentById(s, id) {
    for (var i = 0; i < s.students.length; i++) if (s.students[i].id === id) return s.students[i];
    return null;
  }
  function assignmentById(s, id) {
    for (var i = 0; i < s.assignments.length; i++) if (s.assignments[i].id === id) return s.assignments[i];
    return null;
  }
  function resultFor(s, sid, aid) { return s.results[sid + ':' + aid] || null; }
  function statusOf(s, sid, a) {
    if (resultFor(s, sid, a.id)) return 'done';
    return Date.now() > new Date(a.due).getTime() ? 'late' : 'open';
  }
  function statusLabel(st) {
    if (st === 'done') return { text: 'تم', cls: 'ok' };
    if (st === 'late') return { text: 'متأخر', cls: 'bad' };
    return { text: 'متاح', cls: 'brand' };
  }
  function fmtDate(iso) {
    var d = new Date(iso);
    try {
      return new Intl.DateTimeFormat('ar-EG-u-nu-latn', { day: 'numeric', month: 'long', year: 'numeric' }).format(d);
    } catch (e) { return d.toLocaleDateString(); }
  }
  function fmtDateTime(iso) {
    var d = new Date(iso);
    try {
      return new Intl.DateTimeFormat('ar-EG-u-nu-latn', { day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit' }).format(d);
    } catch (e) { return d.toLocaleString(); }
  }
  function pct(r) { return r && r.total ? Math.round((r.score / r.total) * 100) : 0; }
  function subLabel(st) {
    if (st === 'active') return { text: 'مشترك', cls: 'ok' };
    if (st === 'trial') return { text: 'تجريبي', cls: 'warn' };
    return { text: 'منتهي', cls: 'bad' };
  }
  function gradeWord(p) {
    if (p >= 90) return 'ممتاز';
    if (p >= 75) return 'جيد جدًا';
    if (p >= 60) return 'جيد';
    if (p >= 50) return 'مقبول';
    return 'محتاج مراجعة';
  }

  function qCount(n) {
    if (n === 1) return 'سؤال واحد';
    if (n === 2) return 'سؤالين';
    return n + ' أسئلة';
  }

  function el(html) {
    var t = document.createElement('template');
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  }

  global.P = {
    KEY: KEY, load: load, save: save, reset: reset, seed: seed,
    session: session, setSession: setSession, me: me, login: login, logout: logout,
    studentById: studentById, assignmentById: assignmentById, resultFor: resultFor,
    statusOf: statusOf, statusLabel: statusLabel, fmtDate: fmtDate, fmtDateTime: fmtDateTime,
    pct: pct, subLabel: subLabel, gradeWord: gradeWord, el: el, qCount: qCount
  };
})(window);
