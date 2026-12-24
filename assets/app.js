/* 细胞生物学自学网页 — 学习/答题/错题本/手写/统计/备份
   纯前端，localStorage 本地存储。 */
(function () {
  "use strict";

  /* ---------- constants ---------- */
  var CAUSES = [
    ["concept", "概念不清"],
    ["memory", "记忆错误"],
    ["understand", "理解偏差"],
    ["careless", "审题失误"],
    ["other", "其他"]
  ];
  var PREFIX = "cellbio_";
  var CHAPTER_TEST_MODE = false;
  var ASSET_V = "20261018az";
  function imgSrc(u) {
    if (!u) return u;
    if (/^(data:|blob:|https?:)/.test(u)) return u;
    return u + (u.indexOf("?") >= 0 ? "&" : "?") + "v=" + ASSET_V;
  }
  var HISTORY = {
    ch01: { kind: "科学家", name: "达尔文", stages: ["启航", "远航", "观察", "犹豫", "发表", "论战", "传世"], msgs: [
      "1831年，达尔文登上小猎犬号，开始五年环球航行。",
      "在加拉帕戈斯群岛，他记录下不同岛屿雀鸟的差异。",
      "回国后，他用二十多年整理标本与笔记。",
      "他迟迟没有发表，担心引发巨大争议。",
      "1859年，《物种起源》终于出版。",
      "面对宗教与学界论战，他用证据回应。",
      "进化论成为现代生物学的基础。"
    ] },
    ch02: { kind: "物理学家", name: "法拉第", stages: ["装订", "自学", "实验", "电磁", "质疑", "确立", "传承"], msgs: [
      "法拉第出身贫寒，13岁到书店当装订学徒。",
      "他靠读书和听讲座自学科学。",
      "1821年，他开始研究电与磁的关系。",
      "1831年，他发现电磁感应现象。",
      "当时许多权威不相信他的“力线”想法。",
      "他用一系列实验确立电磁感应定律。",
      "他的发现后来催生了发电机与电动机。"
    ] },
    ch03: { kind: "政治家", name: "孙中山", stages: ["立志", "上书", "起义", "流亡", "坚持", "建国", "传承"], msgs: [
      "少年孙中山立志“振兴中华”。",
      "1894年，他上书李鸿章，提出改革主张。",
      "上书未果后，他转向革命，组织多次起义。",
      "起义失败，他被迫流亡海外。",
      "流亡中他继续宣传革命、筹集力量。",
      "1911年辛亥革命成功，他推动建立共和。",
      "他“天下为公”的理想影响至今。"
    ] },
    ch04: { kind: "物理学家", name: "吴健雄", stages: ["求学", "实验", "β衰变", "质疑", "验证", "确立", "传承"], msgs: [
      "吴健雄赴美求学，从精密测量做起。",
      "她在实验室里以严谨和耐心著称。",
      "1956年，她着手检验β衰变中的宇称问题。",
      "当时“宇称守恒”被普遍视为铁律。",
      "她用极低温和强磁场完成高难度实验。",
      "实验结果证实宇称不守恒，震动物理学界。",
      "她被称为“核物理女王”。"
    ] },
    ch05: { kind: "科学家", name: "童第周", stages: ["求学", "实验", "核移植", "质疑", "坚持", "验证", "传承"], msgs: [
      "童第周少年时成绩并不突出，却坚持苦读。",
      "他在简陋条件下做胚胎实验。",
      "他尝试把细胞核移植到去核卵中。",
      "有人质疑中国学者能否做出原创工作。",
      "他反复改进实验，长期坚持。",
      "他的核移植与胚胎学研究获得验证。",
      "他成为中国实验胚胎学奠基人之一。"
    ] },
    ch06: { kind: "科学家", name: "麦克林托克", stages: ["观察", "异例", "冷遇", "坚持", "转座", "承认", "传奇"], msgs: [
      "麦克林托克在玉米田里观察遗传性状。",
      "她发现一些结果无法用经典遗传学解释。",
      "她提出“转座子”概念，却长期被冷遇。",
      "她仍坚持在田间和显微镜下积累证据。",
      "几十年后，转座子机制被广泛证实。",
      "1983年，她获得诺贝尔生理学或医学奖。",
      "她成为坚持独立思考的传奇。"
    ] },
    ch07: { kind: "军事家", name: "韩信", stages: ["受辱", "投军", "献策", "背水", "坚持", "立功", "传承"], msgs: [
      "韩信年轻时曾受胯下之辱。",
      "他投奔项梁、项羽，却未受重用。",
      "转投刘邦后，他多次献计。",
      "井陉之战，他背水列阵，置之死地而后生。",
      "他坚持自己的兵法判断，最终大破赵军。",
      "他成为刘邦夺取天下的关键将领。",
      "“背水一战”成为后世坚持与决断的典故。"
    ] },
    ch08: { kind: "物理学家", name: "居里夫人", stages: ["求学", "贫困", "提炼", "镭", "质疑", "诺奖", "传承"], msgs: [
      "玛丽·居里年轻时生活贫困，仍坚持求学。",
      "她在简陋棚屋里处理成吨沥青铀矿。",
      "她反复溶解、结晶、分离。",
      "1898年，她与皮埃尔发现镭。",
      "当时有人质疑女性能否做原创研究。",
      "她两次获得诺贝尔奖，用成果回应质疑。",
      "她的坚持成为科学精神的象征。"
    ] },
    ch09: { kind: "政治家", name: "华盛顿", stages: ["剑桥", "长岛", "特伦顿", "萨拉托加", "福吉谷", "约克镇", "建国"], msgs: [
      "1775年，华盛顿在剑桥接手缺枪少弹的民兵。",
      "长岛战败后，他保存力量，没有解散军队。",
      "圣诞夜渡特拉华河，特伦顿小胜扭转士气。",
      "萨拉托加大捷让战争迎来转折。",
      "福吉谷寒冬缺衣少食，他仍坚持训练军队。",
      "约克镇合围，他把力量集中到最后一点。",
      "1783年和约签订，1787年制宪，美国建国。"
    ] },
    ch10: { kind: "政治家", name: "丘吉尔", stages: ["受挫", "写作", "警告", "孤立", "坚持", "胜利", "传承"], msgs: [
      "丘吉尔青年时多次考试失利，仍坚持从军写作。",
      "他通过写作和演讲积累影响力。",
      "1930年代，他反复警告纳粹德国的威胁。",
      "当时很多人主张绥靖，他一度被孤立。",
      "他坚持自己的判断，不随波逐流。",
      "二战中他领导英国坚持抵抗。",
      "他的演讲成为危难中鼓舞人心的力量。"
    ] },
    ch11: { kind: "政治家", name: "林肯", stages: ["失败", "经商", "竞选", "分裂", "坚持", "统一", "传承"], msgs: [
      "林肯年轻时经商失败，债务缠身。",
      "他多次竞选公职，屡败屡战。",
      "1858年，他与道格拉斯辩论奴隶制。",
      "南北矛盾激化，国家面临分裂。",
      "他坚持反对奴隶制扩张。",
      "1865年，他推动废除奴隶制并维护联邦统一。",
      "他成为美国历史上最受敬重的总统之一。"
    ] },
    ch12: { kind: "历史学家", name: "司马迁", stages: ["立志", "游历", "著史", "受刑", "忍辱", "成书", "传世"], msgs: [
      "司马迁少年立志，要写一部贯通古今的史书。",
      "他游历各地，搜集遗闻旧事。",
      "父亲去世后，他继承遗志开始著史。",
      "因李陵事件，他遭受宫刑。",
      "他忍辱负重，把痛苦转化为写作动力。",
      "他最终完成《史记》。",
      "《史记》成为“史家之绝唱”。"
    ] },
    ch13: { kind: "科学家", name: "屠呦呦", stages: ["立项", "筛选", "失败", "古方", "低温", "临床", "诺奖"], msgs: [
      "1969年，屠呦呦承担抗疟药物研究任务。",
      "她筛选上百种草药，经历大量失败。",
      "她从《肘后备急方》得到低温提取的启发。",
      "她改用乙醚低温提取青蒿素。",
      "实验显示青蒿素对疟原虫有强效。",
      "她带头试药并推动临床验证。",
      "2015年，她获得诺贝尔生理学或医学奖。"
    ] },
    tb03: { kind: "历史学家", name: "修昔底德", stages: ["从军", "战败", "流亡", "采访", "考证", "著史", "传世"], msgs: [
      "修昔底德曾作为雅典将领参加伯罗奔尼撒战争。",
      "他因战败被流放。",
      "流亡期间，他走访双方阵营。",
      "他采访亲历者，比较不同说法。",
      "他坚持用证据核对事实。",
      "他写成《伯罗奔尼撒战争史》。",
      "他被视为实证史学的奠基人之一。"
    ] },
    tb06: { kind: "物理学家", name: "爱因斯坦", stages: ["求学", "求职", "专利局", "思考", "质疑", "相对论", "传世"], msgs: [
      "爱因斯坦求学时不喜欢死记硬背。",
      "毕业后他一度找不到教职。",
      "他在伯尔尼专利局做小职员。",
      "工作之余，他持续思考物理问题。",
      "他质疑绝对时空观。",
      "1905年，他提出狭义相对论。",
      "相对论改变了现代物理学。"
    ] },
    tb11: { kind: "历史学家", name: "希罗多德", stages: ["游历", "采访", "记录", "质疑", "比较", "著史", "传世"], msgs: [
      "希罗多德年轻时广泛游历。",
      "他走访埃及、波斯、希腊各地。",
      "他记录不同民族的风俗与传说。",
      "他对听到的说法保持追问。",
      "他比较多方记载，不盲目相信。",
      "他写成《历史》。",
      "他被称为“历史之父”。"
    ] },
    tb12: { kind: "历史学家", name: "司马光", stages: ["立志", "读书", "编年", "争议", "坚持", "资治", "传世"], msgs: [
      "司马光少年立志读书，勤学不辍。",
      "他长期研读史书，想编一部简明通史。",
      "他采用编年体，按年逐月整理。",
      "编书过程中他面对大量争议与取舍。",
      "他坚持十九年，反复修改。",
      "他完成《资治通鉴》。",
      "这部史书成为后世治国理政的重要参考。"
    ] },
    tb13: { kind: "军事家", name: "孙武", stages: ["研究", "兵法", "吴宫", "练兵", "争议", "伐楚", "传世"], msgs: [
      "孙武长期研究战争规律。",
      "他写成《孙子兵法》十三篇。",
      "他带着兵法见吴王阖闾。",
      "吴宫练兵，他坚持军令如山。",
      "他的做法一度引发争议。",
      "后来他辅佐吴国伐楚取胜。",
      "《孙子兵法》成为兵学经典。"
    ] },
    tb15: { kind: "军事家", name: "拿破仑", stages: ["求学", "炮兵", "战役", "流亡", "百日", "滑铁卢", "传承"], msgs: [
      "拿破仑少年求学，专攻炮兵。",
      "法国大革命中，他凭战功崛起。",
      "他指挥多次战役，横扫欧洲。",
      "远征失败后，他被流放。",
      "他仍不放弃，重返巴黎发动“百日王朝”。",
      "滑铁卢战败，他再次退场。",
      "他的军事与法典影响深远。"
    ] },
    tb17: { kind: "军事家", name: "亚历山大", stages: ["求学", "远征", "解结", "东征", "坚持", "帝国", "传承"], msgs: [
      "亚历山大少年师从亚里士多德。",
      "他二十岁即位，开始远征。",
      "面对戈尔迪乌姆之结，他挥剑斩开。",
      "他率军东征波斯、埃及、印度。",
      "远征途中，他坚持推进目标。",
      "他建立横跨欧亚的帝国。",
      "他的远征促进东西方交流。"
    ] }
  };
  var DEFAULT_HISTORY = { kind: "政治家", name: "华盛顿", stages: ["剑桥集结", "长岛撤退", "特伦顿", "萨拉托加", "福吉谷", "约克镇", "建国"], msg: "1775年，华盛顿在剑桥接手一支缺枪少弹的民兵。别等状态完美，先拿下这一页。" };


  /* ---------- storage ---------- */
  function jget(k, def) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : def; } catch (e) { return def; } }
  function jset(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { console.warn("存储失败", e); } }
  function skey(cid, kind) { return PREFIX + kind + ":" + cid; }
  function touch(cid) { jset(skey(cid, "last"), Date.now()); }

  function mcqStore(cid) { return jget(skey(cid, "mcq"), {}); }
  function judgeStore(cid) { return jget(skey(cid, "judge"), {}); }
  function fillStore(cid) { return jget(skey(cid, "fill"), {}); }
  function selfStore(cid) { return jget(skey(cid, "self"), {}); }
  function seenStore(cid) { return jget(skey(cid, "seen"), {}); }
  function textStore(cid) { return jget(skey(cid, "text"), {}); }
  function saveText(cid, qid, val) {
    var s = textStore(cid); s[qid] = val; jset(skey(cid, "text"), s); touch(cid);
  }
  function wrongList(cid) { return jget(skey(cid, "wrong"), []); }
  function setWrong(cid, arr) { jset(skey(cid, "wrong"), arr); }

  function addWrong(cid, entry) {
    var all = wrongList(cid);
    var prev = all.filter(function (e) { return e.id === entry.id; })[0];
    var arr = all.filter(function (e) { return e.id !== entry.id; });
    entry.wrongCount = ((prev && prev.wrongCount) || 0) + 1;
    entry.firstWrong = (prev && (prev.firstWrong || prev.ts)) || entry.ts;
    entry.lastWrong = entry.ts;
    arr.push(entry);
    setWrong(cid, arr);
  }
  function clearWrong(cid, id) {
    setWrong(cid, wrongList(cid).filter(function (e) { return e.id !== id; }));
  }
  function toggleMastered(cid, id) {
    var arr = wrongList(cid);
    for (var i = 0; i < arr.length; i++) if (arr[i].id === id) { arr[i].mastered = !arr[i].mastered; break; }
    setWrong(cid, arr);
    return arr.filter(function (e) { return e.id === id; })[0];
  }

  /* ---------- 不懂 / 待问 ---------- */
  function confusedStore(cid) { return jget(skey(cid, "confused"), {}); }
  function setConfusedStore(cid, o) { jset(skey(cid, "confused"), o); }
  function isConfused(cid, kp) { return !!confusedStore(cid)[kp]; }
  function toggleConfused(cid, kp, note) {
    var o = confusedStore(cid);
    if (o[kp]) { delete o[kp]; }
    else { o[kp] = { note: note || "", ts: Date.now() }; }
    setConfusedStore(cid, o);
    return !!o[kp];
  }
  function confusedCount(cid) { return Object.keys(confusedStore(cid)).length; }
  function confusedAll() {
    var out = {};
    (window.MANIFEST || []).forEach(function (m) {
      var cs = confusedStore(m.id);
      Object.keys(cs).forEach(function (kp) { out[kp] = cs[kp]; });
    });
    return out;
  }

  /* ---------- 间隔复习 / 掌握度 / 打卡 状态层 ---------- */
  var SRS_KEY = PREFIX + "srs", KPS_KEY = PREFIX + "kpStats",
    STREAK_KEY = PREFIX + "streak", TASK_KEY = PREFIX + "tasks";
  var DAY = 86400000;

  function srsAll() { return jget(SRS_KEY, {}); }
  function srsSave(o) { jset(SRS_KEY, o); }
  function srsGet(id) { return srsAll()[id]; }
  /* rating: 2=会 1=模糊 0=不会 */
  function srsRate(id, rating) {
    if (!id) return null;
    var o = srsAll();
    var c = o[id] || { ease: 2.5, ivl: 0, reps: 0, lapses: 0, due: 0, last: 0 };
    var now = Date.now();
    if (rating >= 2) {
      c.reps = (c.reps || 0) + 1;
      if (c.reps <= 1) c.ivl = 1;
      else if (c.reps === 2) c.ivl = 3;
      else c.ivl = Math.round((c.ivl || 1) * (c.ease || 2.5));
      c.ease = Math.min(2.8, (c.ease || 2.5) + 0.1);
    } else if (rating === 1) {
      c.ivl = Math.max(1, Math.round((c.ivl || 1) * 0.6));
      c.ease = Math.max(1.3, (c.ease || 2.5) - 0.15);
    } else {
      c.reps = 0; c.ivl = 0; c.lapses = (c.lapses || 0) + 1;
      c.ease = Math.max(1.3, (c.ease || 2.5) - 0.2);
    }
    c.last = now; c.due = now + c.ivl * DAY;
    o[id] = c; srsSave(o);
    bumpTask("review");
    return c;
  }
  function srsDue() {
    var now = Date.now(), o = srsAll(), out = [];
    for (var k in o) if (o[k] && o[k].due <= now) out.push(k);
    return out;
  }
  function srsCount() { return Object.keys(srsAll()).length; }

  /* ---------- 闪卡作答记录 ---------- */
  function fcAnsAll() { return jget(PREFIX + "fcans", {}); }
  function fcAnsGet(id) { return fcAnsAll()[id]; }
  function fcAnsSave(id, mode, input, ok) {
    var o = fcAnsAll(), c = o[id] || { n: 0, okN: 0, attempts: [] };
    c.n++; if (ok) c.okN++;
    c.last = input; c.lastOk = ok; c.lastTs = Date.now(); c.lastMode = mode;
    c.attempts.push({ ts: Date.now(), mode: mode, input: input, ok: ok });
    if (c.attempts.length > 10) c.attempts.shift();
    o[id] = c; jset(PREFIX + "fcans", o);
  }

  function kpAll() { return jget(KPS_KEY, {}); }
  function kpRecord(kp, correct) {
    if (!kp) return;
    var o = kpAll(), c = o[kp] || { ok: 0, n: 0 };
    if (c.first === undefined) c.first = !!correct;
    c.lastOk = !!correct;
    c.n++; if (correct) c.ok++;
    o[kp] = c; jset(KPS_KEY, o);
    bumpTask("practice");
    if (typeof window.__refreshHeat === "function") window.__refreshHeat();
    try { document.dispatchEvent(new Event("cellprogress")); } catch (e) { }
  }
  /* 0~1 掌握度：正确率(0.6) + 复习强度(0.4) */
  function kpMastery(kp) {
    var c = kpAll()[kp], s = srsGet(kp);
    var acc = (c && c.n) ? c.ok / c.n : null;
    var strength = s ? Math.min(1, (s.reps || 0) / 4) : 0;
    if (acc == null) return strength;
    return 0.6 * acc + 0.4 * strength;
  }
  /* ---------- 章末通关测记录 ---------- */
  function passedAll() { return jget(PREFIX + "passed", {}); }
  function passedGet(cid) { return passedAll()[cid] || null; }
  function passedSet(cid, rec) { var o = passedAll(); o[cid] = rec; jset(PREFIX + "passed", o); }

  function todayStr(d) { d = d || new Date(); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }
  function isoWeek(d) {
    d = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
    var day = d.getUTCDay() || 7; d.setUTCDate(d.getUTCDate() + 4 - day);
    var y = d.getUTCFullYear(), start = new Date(Date.UTC(y, 0, 1));
    return y + "-W" + Math.ceil(((d - start) / 86400000 + 1) / 7);
  }
  function bumpTask(kind) {
    var all = jget(TASK_KEY, {}), t = todayStr();
    if (!all[t]) all[t] = { read: 0, review: 0, practice: 0 };
    all[t][kind] = (all[t][kind] || 0) + 1;
    jset(TASK_KEY, all);
    var st = jget(STREAK_KEY, { days: {}, last: "" });
    if (!st.days[t]) st.days[t] = 1; else st.days[t]++;
    st.last = t; jset(STREAK_KEY, st);
  }
  function taskState() {
    var all = jget(TASK_KEY, {}), t = todayStr();
    return all[t] || { read: 0, review: 0, practice: 0 };
  }
  function streakCount() {
    var st = jget(STREAK_KEY, { days: {} }), n = 0, d = new Date();
    for (var i = 0; i < 3650; i++) {
      if (st.days[todayStr(d)]) { n++; d.setDate(d.getDate() - 1); } else break;
    }
    return n;
  }

  /* ---------- helpers ---------- */
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (m) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[m]; }); }
  /* 参考难度（按题型分层）：客观→基础、填空/名词/简答→中等、论述/计算/设计→提高 */
  function diffTag(kind) {
    var m = { mcq: ["基础", 1], judge: ["基础", 1], fill: ["中等", 2], term: ["中等", 2], short: ["中等", 2], calc: ["提高", 3] };
    var x = m[kind]; if (!x) return "";
    return '<span class="diff d' + x[1] + '" title="参考难度（按题型分层）">' + x[0] + "</span>";
  }
  function freqTag(q) {
    return q && q.freq ? ' <span class="src">[' + esc(q.freq) + ']</span>' : '';
  }
  function reqTag(q) {
    return q && q.req ? ' <span class="req">[' + esc(q.req) + ']</span>' : '';
  }

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  function lev(a, b) {
    a = String(a); b = String(b);
    if (a === b) return 0; if (!a.length) return b.length; if (!b.length) return a.length;
    var prev = [], i, j;
    for (j = 0; j <= b.length; j++) prev[j] = j;
    for (i = 1; i <= a.length; i++) {
      var cur = [i];
      for (j = 1; j <= b.length; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      prev = cur;
    }
    return prev[b.length];
  }
  function ratio(a, b) { a = String(a); b = String(b); var m = Math.max(a.length, b.length); return m ? 1 - lev(a, b) / m : 1; }

  function norm(s) {
    return String(s).toLowerCase()
      .replace(/[，,、;；\/|]+/g, " ")
      .replace(/[（）()【】\[\]{}“”"'’·:：.。\-—_~!！?？]/g, "")
      .replace(/\s+/g, " ").trim();
  }
  function tokens(s) { return norm(s).split(" ").filter(Boolean); }

  /* fuzzy match: exact / all-token-contained / per-token similarity */
  function fuzzyMatch(expected, user) {
    if (!user || !String(user).trim()) return false;
    var e = tokens(expected), u = norm(user), ut = u.split(" ").filter(Boolean);
    if (norm(expected) === u) return true;
    if (e.length && e.every(function (t) { return u.indexOf(t) >= 0; })) return true;
    if (e.length === ut.length && e.every(function (t, i) {
      return ratio(t, ut[i]) >= 0.8 || t.indexOf(ut[i]) >= 0 || ut[i].indexOf(t) >= 0;
    })) return true;
    // single-answer long string
    if (e.length === 1 && ratio(e[0], u) >= 0.82) return true;
    return false;
  }

  /* ================= handwriting ================= */
  /* 手写：矢量笔画（归一化坐标）。
     iPad/Apple Pencil 兼容：不用 setPointerCapture，整笔用 window 级 pointermove/up 跟踪，
     抬笔后再落笔也能写；逐段增量绘制（不再每个点全量重绘/重设画布）；保存防抖；
     书写期锁定选区，避免弹出系统“拷贝/查询/翻译”菜单。 */
  var HW_SAVE_T = null, HW_RO = null, HW_IO = null, HW_CVS = [], HW_PEN_T = 0, HW_THEME_OBS = null;
  function hwSetWriting(on) {
    window.__hwWriting = !!on;
    try { document.documentElement.classList.toggle("hw-writing", !!on); } catch (e) { }
  }
  function hwInk() { try { if (document.documentElement.getAttribute("data-theme") === "dark") return "#e8eef6"; } catch (e) { } return "#1a2b45"; }
  function hwW(e) { var pr = (e && typeof e.pressure === "number" && e.pressure > 0 && e.pressure <= 1) ? e.pressure : 0.5; return Math.max(1.1, Math.min(6.5, 2.2 * (0.45 + 1.25 * pr))); }
  function hwRedrawAll() { for (var i = 0; i < HW_CVS.length; i++) { var c = HW_CVS[i]; if (c && c._redraw && c.isConnected && c.offsetWidth) c._redraw(); } }
  function hwObserveTheme() {
    if (HW_THEME_OBS || !window.MutationObserver) return;
    HW_THEME_OBS = new MutationObserver(function () { hwRedrawAll(); });
    try { HW_THEME_OBS.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] }); } catch (e) { }
  }
  function hwRegister(c) {
    if (HW_CVS.indexOf(c) < 0) HW_CVS.push(c);
    hwObserveTheme();
    if (!HW_RO && window.ResizeObserver) { HW_RO = new ResizeObserver(function (es) { es.forEach(function (en) { var x = en.target; if (x._redraw && x.offsetWidth) x._redraw(); }); }); }
    try { if (HW_RO) HW_RO.observe(c); } catch (e) { }
  }
  function hwPenRecent() { return Date.now() - HW_PEN_T < 5000; }
  document.addEventListener("pointerdown", function (e) { if (e.pointerType === "pen") HW_PEN_T = Date.now(); }, true);
  function hwCSS() {
    if (document.getElementById("hwSetCSS")) return;
    var s = document.createElement("style"); s.id = "hwSetCSS";
    s.textContent = "html.hw-writing{-webkit-user-select:none!important;user-select:none!important;-webkit-touch-callout:none!important}";
    document.head.appendChild(s);
  }
  var HW = {
    data: {}, cid: null,
    init: function (cid) { this.cid = cid; this.data = jget(skey(cid, "hw"), {}); hwCSS(); },
    save: function () { jset(skey(this.cid, "hw"), this.data); },
    get: function (key) { return this.data[key] || []; },
    set: function (key, strokes) { this.data[key] = strokes; this.save(); },
    attach: function (canvas, key) {
      var self = this;
      canvas.dataset.key = key;
      var ctx = null, dpr = 1, RW = 0, RH = 0, rect = null, act = null;
      function ensure() {
        dpr = window.devicePixelRatio || 1;
        var r = canvas.getBoundingClientRect();
        if (!r.width) return false;
        RW = r.width; RH = r.height;
        var w = Math.max(1, Math.round(RW * dpr)), h = Math.max(1, Math.round(RH * dpr));
        if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
        ctx = canvas.getContext("2d");
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        return true;
      }
      function drawStrokes() {
        if (!ensure()) return;
        var col = hwInk();
        ctx.clearRect(0, 0, RW, RH);
        ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineCap = "round"; ctx.lineJoin = "round";
        self.get(key).forEach(function (st) {
          if (!st || !st.length) return;
          if (st.length === 1) { ctx.beginPath(); ctx.arc(st[0][0] * RW, st[0][1] * RH, (st[0][2] || 2) / 2, 0, 7); ctx.fill(); return; }
          for (var i = 1; i < st.length - 1; i++) { quad(st[i - 1], st[i], st[i + 1]); }
          tailline(st[st.length - 2], st[st.length - 1]);
        });
      }
      function quad(a, b, c) {
        if (!ctx) return;
        var m1x = (a[0] + b[0]) / 2, m1y = (a[1] + b[1]) / 2, m2x = (b[0] + c[0]) / 2, m2y = (b[1] + c[1]) / 2;
        ctx.strokeStyle = hwInk(); ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.lineWidth = (b[2] || 2);
        ctx.beginPath(); ctx.moveTo(m1x * RW, m1y * RH); ctx.quadraticCurveTo(b[0] * RW, b[1] * RH, m2x * RW, m2y * RH); ctx.stroke();
      }
      function tailline(a, b) {
        if (!ctx) return;
        var mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
        ctx.strokeStyle = hwInk(); ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.lineWidth = (((a[2] || 2) + (b[2] || 2)) / 2);
        ctx.beginPath(); ctx.moveTo(mx * RW, my * RH); ctx.lineTo(b[0] * RW, b[1] * RH); ctx.stroke();
      }
      function dotOn(p) { if (!ctx) return; ctx.fillStyle = hwInk(); ctx.beginPath(); ctx.arc(p[0] * RW, p[1] * RH, (p[2] || 2) / 2, 0, 7); ctx.fill(); }
      function pos(e) { var p = (e.touches && e.touches[0]) || e; return [(p.clientX - rect.left) / rect.width, (p.clientY - rect.top) / rect.height, hwW(e)]; }
      function eraserOn() { return canvas.dataset.eraser === "1"; }
      function eraseAt(p) {
        self.data[key] = self.get(key).filter(function (st) {
          return !st.some(function (q) { return Math.abs(q[0] - p[0]) < 0.03 && Math.abs(q[1] - p[1]) < 0.05; });
        });
      }
      function scheduleSave() { if (HW_SAVE_T) clearTimeout(HW_SAVE_T); HW_SAVE_T = setTimeout(function () { self.save(); }, 400); }
      function down(e) {
        if (e.pointerType === "touch" && hwPenRecent()) return;
        if (!ensure()) return;
        rect = canvas.getBoundingClientRect();
        hwSetWriting(true);
        act = { pid: (e.pointerId != null ? e.pointerId : null), cur: null };
        var p = pos(e);
        if (eraserOn()) { eraseAt(p); scheduleSave(); drawStrokes(); return; }
        var cur = [p]; var arr = self.get(key).slice(); arr.push(cur); self.data[key] = arr; act.cur = cur; dotOn(p);
        window.addEventListener("pointermove", move, true);
        window.addEventListener("pointerup", end, true);
        window.addEventListener("pointercancel", end, true);
      }
      function move(e) {
        if (!act) return;
        if (act.pid != null && e.pointerId != null && e.pointerId !== act.pid) return;
        var evs = [e]; try { if (e.getCoalescedEvents) { var ce = e.getCoalescedEvents(); if (ce && ce.length) evs = ce; } } catch (x) { }
        for (var i = 0; i < evs.length; i++) {
          var p = pos(evs[i]);
          if (eraserOn()) { eraseAt(p); drawStrokes(); continue; }
          if (act.cur) { var _st = act.cur; _st.push(p); var _n = _st.length; if (_n >= 3) quad(_st[_n - 3], _st[_n - 2], _st[_n - 1]); }
        }
      }
      function end(e) {
        if (!act) return;
        if (act.pid != null && e && e.pointerId != null && e.pointerId !== act.pid) return;
        if (act.cur && act.cur.length >= 2) { try { tailline(act.cur[act.cur.length - 2], act.cur[act.cur.length - 1]); } catch (x) { } }
        act = null;
        window.removeEventListener("pointermove", move, true);
        window.removeEventListener("pointerup", end, true);
        window.removeEventListener("pointercancel", end, true);
        hwSetWriting(false);
        scheduleSave();
      }
      function setup() {
        canvas.addEventListener("pointerdown", down);
        canvas.addEventListener("touchstart", function (e) { try { e.preventDefault(); } catch (x) { } }, { passive: false });
        canvas.addEventListener("touchmove", function (e) { if (act) { try { e.preventDefault(); } catch (x) { } } }, { passive: false });
        canvas._redraw = drawStrokes;
        hwRegister(canvas);
        drawStrokes();
      }
      if ("IntersectionObserver" in window) {
        if (!HW_IO) {
          HW_IO = new IntersectionObserver(function (es) {
            es.forEach(function (en) { if (en.isIntersecting) { HW_IO.unobserve(en.target); var f = en.target.__hwSetup; if (f) { en.target.__hwSetup = null; f(); } } });
          }, { rootMargin: "500px 0px" });
        }
        canvas.__hwSetup = setup; HW_IO.observe(canvas);
      } else setup();
    },
    erase: function (key, p) {
      var arr = this.get(key).filter(function (st) {
        return !st.some(function (q) { return Math.abs(q[0] - p[0]) < 0.03 && Math.abs(q[1] - p[1]) < 0.05; });
      });
      this.data[key] = arr; this.save();
    },
    undo: function (key) { var arr = this.get(key); arr.pop(); this.data[key] = arr; this.save(); }
  };
  document.addEventListener("contextmenu", function (e) { if (window.__hwWriting) { try { e.preventDefault(); } catch (x) { } } }, true);
  document.addEventListener("selectstart", function (e) { if (window.__hwWriting) { try { e.preventDefault(); } catch (x) { } } }, true);
  window.addEventListener("pagehide", function () { if (HW_SAVE_T) { clearTimeout(HW_SAVE_T); HW_SAVE_T = null; HW.save(); } });
  document.addEventListener("visibilitychange", function () { if (document.hidden && HW_SAVE_T) { clearTimeout(HW_SAVE_T); HW_SAVE_T = null; HW.save(); } });

  function hwBox(cid, key, tall) {
    var box = el("div", "hwbox");
    var bar = el("div", "hwbar");
    bar.appendChild(el("span", "lbl", "✍️ 手写作答/批注（触控笔/手指）"));
    var bEr = el("button", "", "橡皮：关"), bUn = el("button", "", "撤销"), bCl = el("button", "", "清空");
    bar.appendChild(bEr); bar.appendChild(bUn); bar.appendChild(bCl);
    var cv = el("canvas", "hw" + (tall ? " tall" : ""));
    box.appendChild(bar); box.appendChild(cv);
    bEr.onclick = function () {
      var on = cv.dataset.eraser === "1"; cv.dataset.eraser = on ? "0" : "1";
      bEr.textContent = "橡皮：" + (on ? "关" : "开"); bEr.classList.toggle("on", !on);
    };
    bUn.onclick = function () { HW.undo(key); if (cv._redraw) cv._redraw(); };
    bCl.onclick = function () { if (confirm("清空本框手写？")) { HW.set(key, []); if (cv._redraw) cv._redraw(); } };
    setTimeout(function () { HW.attach(cv, key); }, 0);
    return box;
  }

  /* ================= error-cause selector ================= */
  function causeBox(cid, qid, onPick) {
    var box = el("div", "causes"); box.style.display = "none";
    box.appendChild(el("span", "lab", "错因："));
    var entry = wrongList(cid).filter(function (e) { return e.id === qid; })[0];
    CAUSES.forEach(function (c) {
      var b = el("button", "", c[1]);
      if (entry && entry.cause === c[0]) b.classList.add("on");
      b.onclick = function () {
        Array.prototype.forEach.call(box.querySelectorAll("button"), function (x) { x.classList.remove("on"); });
        b.classList.add("on");
        var arr = wrongList(cid);
        arr.forEach(function (e) { if (e.id === qid) e.cause = c[0]; });
        setWrong(cid, arr);
        if (onPick) onPick(c[0]);
      };
      box.appendChild(b);
    });
    return box;
  }

  /* ================= MCQ ================= */
  function optsExplain(q) {
    if (!q || !q.oe || !q.oe.length) return "";
    var correct = String(q.a).trim();
    var h = '<div class="oe-list">';
    (q.o || []).forEach(function (o, i) {
      var L = String(o).trim().charAt(0);
      var ok = (L === correct);
      h += '<div class="oe ' + (ok ? "ok" : "no") + '"><b>' + (ok ? "✔" : "✘") + " " + esc(L) + "</b> " + esc(q.oe[i] || "") + "</div>";
    });
    h += "</div>";
    return h;
  }
  function fillExplain(q) {
    if (!q || !q.oe || !q.oe.length) return "";
    var marks = "①②③④⑤⑥⑦⑧⑨⑩⑪⑫";
    var h = '<div class="oe-list">';
    q.oe.forEach(function (r, i) {
      h += '<div class="oe"><b>' + (q.oe.length > 1 ? (marks.charAt(i) || ((i + 1) + ".")) : "解析") + "</b> " + esc(r) + "</div>";
    });
    return h + "</div>";
  }
  function cellKnowledgeBlock(q) {
    if (!CHAPTER_TEST_MODE || !q || !q.knowledge) return null;
    var d = el("div", "q-knowledge");
    d.innerHTML = "<b>🎯 本题考查知识点（先学懂再做）：</b>" + esc(String(q.knowledge).replace(/\s+/g, " ").trim());
    return d;
  }
  function renderMCQ(cid, q, idx) {
    var box = el("div", "q"); box.id = "q_" + q.id;
    box.appendChild(el("p", "qq", "第 " + idx + " 题 " + diffTag("mcq") + " " + freqTag(q) + reqTag(q) + esc(q.q) + (q.mod ? '<span class="src">[' + esc(q.mod) + "]</span>" : "")));
    var kbc0 = cellKnowledgeBlock(q); if (kbc0) box.appendChild(kbc0);
    var opts = el("div", "mcq");
    q.o.forEach(function (o) {
      var letter = o.trim().charAt(0);
      var b = el("button", "mopt", esc(o));
      b.dataset.l = letter;
      b.onclick = function () { gradeMCQ(cid, q, box, letter); };
      opts.appendChild(b);
    });
    box.appendChild(opts);
    var res = el("div", "mres"); res.style.display = "none"; box.appendChild(res);
    var cb = causeBox(cid, q.id); box.appendChild(cb);
    box._cause = cb; box._res = res;
    box._showRedo = function (text) {
      showQRedo(box, text, function () {
        clearQRec(cid, "mcq", q.id);
        resetQuestionBox(box, opts, res, cb);
      });
    };
    var _rec = mcqStore(cid)[q.id];
    if (_rec && _rec.last != null) {
      var _ok = String(_rec.last) === String(q.a).trim();
      Array.prototype.forEach.call(opts.children, function (b) { if (b.dataset.l === String(_rec.last)) b.classList.add(_ok ? "right" : "wrong"); });
      var _bt = (_ok ? "上次作答：✅ 正确" : "上次作答：❌ 错误") + "（你选 " + _rec.last + "）";
      box._showRedo(_bt);
    }
    return box;
  }

  function gradeMCQ(cid, q, box, chosen) {
    var correct = String(q.a).trim();
    var ok = chosen === correct;
    var store = mcqStore(cid);
    var rec = store[q.id] || { ok: 0, miss: 0 };
    if (rec.first === undefined) rec.first = ok;
    rec.n = (rec.n || 0) + 1;
    rec.last = chosen;
    if (ok) { rec.ok++; rec.miss = Math.max(0, rec.miss - 1); } else { rec.miss++; rec.ok = Math.max(0, rec.ok - 1); }
    store[q.id] = rec; jset(skey(cid, "mcq"), store); touch(cid);

    Array.prototype.forEach.call(box.querySelectorAll(".mopt"), function (b) {
      b.classList.remove("sel", "right", "wrong");
      if (b.dataset.l === chosen) b.classList.add(ok ? "right" : "wrong");
      if (!ok && b.dataset.l === correct) b.classList.add("right");
      if (b.dataset.l === chosen) b.classList.add("sel");
    });
    var res = box._res; res.style.display = "block";
    res.innerHTML = (ok ? '<span class="ok">✔ 正确</span>' : '<span class="no">✘ 错误</span>（正确答案：<b>' + esc(correct) + "</b>）") +
      '<div style="margin-top:4px">解析：' + esc(q.e || "") + "</div>" + optsExplain(q);
    box._cause.style.display = ok ? "none" : "flex";
    if (!ok) {
      addWrong(cid, { id: q.id, type: "mcq", q: q.q, correct: correct, chosen: chosen, cause: "", ts: Date.now() });
    } else {
      clearWrong(cid, q.id);
    }
    kpRecord(q.kp, ok);
    if (!ok) srsRate(q.id, 0); else if (srsGet(q.id)) srsRate(q.id, 2);
    if (box._showRedo) box._showRedo((ok ? "本次作答：✅ 正确" : "本次作答：❌ 错误") + "（你选 " + chosen + "）");
  }

  /* ================= 判断题 ================= */
  function renderJudge(cid, q, idx) {
    var box = el("div", "q"); box.id = "q_" + q.id;
    box.appendChild(el("p", "qq", "第 " + idx + " 题（判断对错） " + diffTag("judge") + " " + freqTag(q) + reqTag(q) + esc(q.q)));
    var kbc1 = cellKnowledgeBlock(q); if (kbc1) box.appendChild(kbc1);
    var opts = el("div", "mcq");
    ["对", "错"].forEach(function (v) {
      var b = el("button", "mopt", v); b.dataset.l = v;
      b.onclick = function () { gradeJudge(cid, q, box, v); };
      opts.appendChild(b);
    });
    box.appendChild(opts);
    var res = el("div", "mres"); res.style.display = "none"; box.appendChild(res);
    var cb = causeBox(cid, q.id); box.appendChild(cb);
    box._cause = cb; box._res = res;
    box._showRedo = function (text) {
      showQRedo(box, text, function () {
        clearQRec(cid, "judge", q.id);
        resetQuestionBox(box, opts, res, cb);
      });
    };
    var _jr = judgeStore(cid)[q.id];
    if (_jr && _jr.last != null) {
      var _jok = String(_jr.last) === String(q.a).trim();
      Array.prototype.forEach.call(opts.children, function (b) { if (b.dataset.l === String(_jr.last)) b.classList.add(_jok ? "right" : "wrong"); });
      var _jt = (_jok ? "上次作答：✅ 正确" : "上次作答：❌ 错误") + "（你选 " + _jr.last + "）";
      box._showRedo(_jt);
    }
    return box;
  }
  function gradeJudge(cid, q, box, chosen) {
    var correct = String(q.a).trim();
    var ok = chosen === correct;
    var store = judgeStore(cid);
    var rec = store[q.id] || { ok: 0, miss: 0 };
    if (rec.first === undefined) rec.first = ok;
    rec.n = (rec.n || 0) + 1;
    rec.last = chosen;
    if (ok) { rec.ok++; rec.miss = Math.max(0, rec.miss - 1); } else { rec.miss++; rec.ok = Math.max(0, rec.ok - 1); }
    store[q.id] = rec; jset(skey(cid, "judge"), store); touch(cid);
    Array.prototype.forEach.call(box.querySelectorAll(".mopt"), function (b) {
      b.classList.remove("sel", "right", "wrong");
      if (b.dataset.l === chosen) b.classList.add(ok ? "right" : "wrong");
      if (!ok && b.dataset.l === correct) b.classList.add("right");
      if (b.dataset.l === chosen) b.classList.add("sel");
    });
    var res = box._res; res.style.display = "block";
    res.innerHTML = (ok ? '<span class="ok">✔ 正确</span>' : '<span class="no">✘ 错误</span>（正确答案：<b>' + esc(correct) + "</b>）") +
      '<div style="margin-top:4px">解析：' + esc(q.e || "") + "</div>" + optsExplain({ o: ["对", "错"], a: q.a, oe: q.oe });
    box._cause.style.display = ok ? "none" : "flex";
    if (!ok) addWrong(cid, { id: q.id, type: "judge", q: q.q, correct: correct, chosen: chosen, cause: "", ts: Date.now() });
    else clearWrong(cid, q.id);
    kpRecord(q.kp, ok);
    if (!ok) srsRate(q.id, 0); else if (srsGet(q.id)) srsRate(q.id, 2);
    if (box._showRedo) box._showRedo((ok ? "本次作答：✅ 正确" : "本次作答：❌ 错误") + "（你选 " + chosen + "）");
  }

  /* ================= fill ================= */
  function renderFill(cid, q, idx) {
    var box = el("div", "q"); box.id = "q_" + q.id;
    box.appendChild(el("p", "qq", "第 " + idx + " 题 " + diffTag("fill") + " " + freqTag(q) + reqTag(q) + esc(q.q)));
    var kbc2 = cellKnowledgeBlock(q); if (kbc2) box.appendChild(kbc2);
    var inp = el("input", "ans"); inp.placeholder = "输入答案（多个空用逗号分隔）"; box.appendChild(inp);
    var bar = el("div", "self");
    var bChk = el("button", "ok", "检查"), bShow = el("button", "", "显示答案");
    bar.appendChild(bChk); bar.appendChild(bShow); box.appendChild(bar);
    var det = el("details", "sol");
    det.innerHTML = '<summary>参考答案</summary><div class="ansbox"><b>' + esc(q.a) + "</b>" + fillExplain(q) + "</div>";
    box.appendChild(det);
    var res = el("div", "mres"); res.style.display = "none"; box.appendChild(res);
    var cb = causeBox(cid, q.id); box.appendChild(cb);
    box.appendChild(hwBox(cid, q.id));

    box._showRedo = function (text) {
      showQRedo(box, text, function () {
        clearQRec(cid, "fill", q.id);
        resetQuestionBox(box, null, res, cb, inp);
      });
    };
    box._check = function () {
      var ok = fuzzyMatch(q.a, inp.value);
      var store = fillStore(cid); var rec = store[q.id] || { ok: 0, miss: 0 };
      if (rec.first === undefined) rec.first = ok;
      rec.n = (rec.n || 0) + 1;
      rec.last = inp.value;
      if (ok) { rec.ok++; rec.miss = Math.max(0, rec.miss - 1); } else { rec.miss++; rec.ok = Math.max(0, rec.ok - 1); }
      store[q.id] = rec; jset(skey(cid, "fill"), store); touch(cid);
      inp.classList.remove("right", "wrong"); inp.classList.add(ok ? "right" : "wrong");
      res.style.display = "block";
      res.innerHTML = (ok ? '<span class="ok">✔ 正确</span>' : '<span class="no">✘ 与参考答案不完全一致</span>，可点“显示答案”核对。') + fillExplain(q);
      cb.style.display = ok ? "none" : "flex";
      if (ok) { clearWrong(cid, q.id); } else { addWrong(cid, { id: q.id, type: "fill", q: q.q, correct: q.a, chosen: inp.value, cause: "", ts: Date.now() }); }
      kpRecord(q.kp, ok);
      if (!ok) srsRate(q.id, 0); else if (srsGet(q.id)) srsRate(q.id, 2);
      box._showRedo((ok ? "本次作答：✅ 正确" : "本次作答：❌ 错误") + "（你填 " + inp.value + "）");
    };
    bChk.onclick = box._check;
    bShow.onclick = function () { det.open = true; };
    var _fr = fillStore(cid)[q.id];
    if (_fr && _fr.last != null) {
      var _fok = fuzzyMatch(q.a, _fr.last);
      inp.value = _fr.last; inp.classList.add(_fok ? "right" : "wrong");
      var _ft = (_fok ? "上次作答：✅ 正确" : "上次作答：❌ 错误") + "（你填 " + _fr.last + "）";
      box._showRedo(_ft);
    }
    return box;
  }

  /* ================= 语音作答 + 本地踩分点自查 ================= */
  function speechRecognitionCtor() {
    return window.SpeechRecognition || window.webkitSpeechRecognition || null;
  }
  function normAnswer(s) {
    return String(s || "").toLowerCase()
      .replace(/[，,、;；\/|]+/g, " ")
      .replace(/[（）()【】\[\]{}“”"'’·:：.。\-—_~!！?？]/g, "")
      .replace(/\s+/g, " ").trim();
  }
  function answerBigrams(s) {
    s = normAnswer(s).replace(/\s+/g, "");
    var set = {};
    for (var i = 0; i < s.length - 1; i++) set[s.substr(i, 2)] = 1;
    return set;
  }
  function answerSim(a, b) {
    var A = answerBigrams(a), B = answerBigrams(b), na = 0, nb = 0, hit = 0;
    for (var k in A) na++;
    for (var j in B) { nb++; if (A[j]) hit++; }
    return (na && nb) ? hit / Math.sqrt(na * nb) : 0;
  }
  function answerReference(q, kind) {
    return String(kind === "term" ? (q.def || q.a) : (kind === "calc" ? (q.steps || q.a) : q.a) || "");
  }
  function answerPoints(q, kind) {
    var ref = answerReference(q, kind);
    var pts = ref.split(/[。；;\n]+/).map(function (x) { return x.trim(); }).filter(function (x) { return x.length >= 6; });
    // 长段落继续按逗号/冒号拆成可核对的小要点
    var out = [];
    pts.forEach(function (x) {
      if (x.length > 28) {
        x.split(/[，,：:]/).forEach(function (y) {
          y = y.trim().replace(/^[①②③④⑤⑥⑦⑧⑨⑩\s]+/, "");
          if (y.length >= 5) out.push(y);
        });
      } else out.push(x.replace(/^[①②③④⑤⑥⑦⑧⑨⑩\s]+/, ""));
    });
    return out.slice(0, 14);
  }
  function answerKeys(point) {
    var chunks = String(point).split(/[、，,；;：:\/\s]+/).map(function (x) { return x.trim(); }).filter(Boolean);
    var out = [];
    chunks.forEach(function (x) {
      x = x.replace(/^[①②③④⑤⑥⑦⑧⑨⑩]+/, "").replace(/^(定义|机制|过程|特点|分类|意义|作用|举例|应用|结论)\s*/, "");
      if (x.length >= 2 && x.length <= 18) out.push(x);
    });
    return out;
  }
  function answerAnalysis(q, kind, text) {
    var user = normAnswer(text);
    var pts = answerPoints(q, kind);
    if (!user) return { empty: true };
    var matched = [], missing = [], hits = [];
    pts.forEach(function (p) {
      var hit = false;
      answerKeys(p).forEach(function (k) {
        var nk = normAnswer(k);
        if (nk.length >= 2 && user.indexOf(nk) >= 0) { hit = true; if (hits.indexOf(k) < 0) hits.push(k); }
      });
      if (!hit && answerSim(p, text) >= 0.22) hit = true;
      (hit ? matched : missing).push(p);
    });
    var total = pts.length || 1;
    var pct = Math.round(matched.length * 100 / total);
    var lengthNote = user.length < 12 ? "答案偏短，建议补充定义、机制或例子。" : (user.length > 500 ? "内容较长，注意分点作答，避免覆盖不足。" : "");
    return { empty: false, matched: matched, missing: missing, hits: hits, pct: pct, total: total, lengthNote: lengthNote, kps: String(q.kps || "").trim() };
  }
  function answerTools(cid, q, kind, ta) {
    var wrap = el("div", "answer-tools");
    var row = el("div", "voice-row");
    var SR = speechRecognitionCtor();
    var voiceBtn = el("button", "voice-btn", SR ? "🎙 语音输入" : "🎙 语音输入（当前浏览器不支持）");
    voiceBtn.type = "button";
    if (!SR) { voiceBtn.disabled = true; voiceBtn.title = "建议使用 Chrome / Edge，并通过 https 或 localhost 打开"; }
    var vstat = el("span", "voice-status", "");
    var analyzeBtn = el("button", "analyze-btn", "🔎 分析我的答案");
    analyzeBtn.type = "button";
    row.appendChild(voiceBtn); row.appendChild(analyzeBtn); row.appendChild(vstat);
    wrap.appendChild(row);
    var out = el("div", "analysis-box", "");
    out.style.display = "none";
    wrap.appendChild(out);
    function render() {
      var a = answerAnalysis(q, kind, ta.value);
      out.style.display = "block";
      if (a.empty) { out.innerHTML = '<div class="analysis-head">先写或说出你的答案，再点分析。</div>'; return; }
      var cls = a.pct >= 75 ? "good" : a.pct >= 45 ? "mid" : "low";
      var label = a.pct >= 75 ? "要点较完整" : a.pct >= 45 ? "覆盖了一部分" : "缺口较大";
      var h = '<div class="analysis-head ' + cls + '">' + label + ' · 踩分点覆盖 ' + a.matched.length + '/' + a.total + '（约 ' + a.pct + '%）</div>';
      if (a.matched.length) h += '<div class="analysis-row ok"><b>已覆盖：</b>' + a.matched.map(esc).join("；") + '</div>';
      if (a.missing.length) h += '<div class="analysis-row miss"><b>可能遗漏：</b>' + a.missing.map(esc).join("；") + '</div>';
      if (a.hits.length) h += '<div class="analysis-hits"><b>命中关键词：</b>' + a.hits.slice(0, 8).map(esc).join("、") + '</div>';
      if (a.kps) h += '<div class="analysis-kps"><b>踩分点：</b>' + esc(a.kps) + '</div>';
      if (a.lengthNote) h += '<div class="analysis-note">' + esc(a.lengthNote) + '</div>';
      h += '<div class="analysis-disclaimer">本地规则自查：按关键词和踩分点匹配，不做真正语义判分，仅供复习参考。</div>';
      out.innerHTML = h;
    }
    analyzeBtn.onclick = render;
    if (SR) {
      var rec = null, base = "", spoken = "", listening = false;
      function stop() {
        listening = false; voiceBtn.classList.remove("on");
        voiceBtn.textContent = "🎙 语音输入";
        vstat.textContent = "";
        try { if (rec) rec.stop(); } catch (e) { }
      }
      voiceBtn.onclick = function () {
        if (listening) { stop(); return; }
        try {
          rec = new SR();
          rec.lang = "zh-CN"; rec.interimResults = true; rec.continuous = false; rec.maxAlternatives = 1;
          base = String(ta.value || "").trim(); spoken = "";
          listening = true; voiceBtn.classList.add("on"); voiceBtn.textContent = "🔴 正在听…"; vstat.textContent = "请直接说答案，说完会自动转成文字";
          rec.onresult = function (ev) {
            var finalText = "", interim = "";
            for (var i = ev.resultIndex; i < ev.results.length; i++) {
              var r = ev.results[i];
              if (r.isFinal) finalText += r[0].transcript;
              else interim += r[0].transcript;
            }
            if (finalText) spoken += finalText;
            ta.value = (base ? base + " " : "") + spoken + (interim ? interim : "");
            saveText(cid, q.id, ta.value);
            ta.dispatchEvent(new Event("input", { bubbles: true }));
          };
          rec.onerror = function (ev) {
            saveText(cid, q.id, ta.value);
            vstat.textContent = ev.error === "not-allowed" ? "麦克风权限被拒绝" : "没有识别到清晰语音，请重试";
          };
          rec.onend = function () {
            listening = false; voiceBtn.classList.remove("on"); voiceBtn.textContent = "🎙 语音输入";
            saveText(cid, q.id, ta.value);
            if (String(ta.value || "").trim()) { vstat.textContent = "语音已转成文字并保存"; render(); }
            else vstat.textContent = "未识别到内容";
          };
          rec.start();
        } catch (e) {
          listening = false; voiceBtn.classList.remove("on"); voiceBtn.textContent = "🎙 语音输入";
          vstat.textContent = "无法启动语音识别，请检查浏览器权限";
        }
      };
    }
    return wrap;
  }

  /* ================= self-assessed (short/calc/term) ================= */
  function renderSelf(cid, q, idx, kind) {
    var box = el("div", "q"); box.id = "q_" + q.id;
    var title, answerHTML, kps = "";
    if (kind === "term") {
      title = "名词解释 " + idx + "：" + freqTag(q) + reqTag(q) + esc(q.term);
      answerHTML = "<b>标准定义：</b><br>" + esc(q.def).replace(/\n/g, "<br>");
      kps = q.kps || "";
    } else {
      title = (kind === "short" ? "简答题 " : (kind === "calc" ? (q.subtype || "论述/推导") : "论述/推导")) + " " + idx + "：" + diffTag(kind) + " " + freqTag(q) + reqTag(q) + esc(q.q) + (q.type ? ' <span class="src">[' + esc(q.type) + "]</span>" : "") + (q.src ? ' <span class="src">[' + esc(q.src) + "]</span>" : "");
      answerHTML = "<b>参考答案：</b><br>" + esc(kind === "calc" ? (q.steps || q.a) : q.a).replace(/\n/g, "<br>");
      kps = q.kps || "";
    }
    box.appendChild(el("p", "qq", title));
    var kbc3 = cellKnowledgeBlock(q); if (kbc3) box.appendChild(kbc3);
    var tmpl = el("details", "tmpl");
    tmpl.innerHTML = "<summary>📝 答题模板（先看结构再作答）</summary><div class='tmpl-body'>" +
      (kind === "term"
        ? "【名词解释模板】定义（属 + 种差）＋ 1–2 条关键特征 ＋（可选）实例/意义。力求准确、简练，一般 3–5 分。"
        : "【简答/论述答题模板】<br>① <b>点名概念</b>：先给核心名词下定义（是什么）。<br>② <b>分步机制/过程</b>：按顺序或分类，用“首先/其次/此外”写清环节（怎么发生）。<br>③ <b>举例或证据</b>：给出典型实验、实例或数据支持。<br>④ <b>结论/意义</b>：一句话总结作用、意义或应用。") +
      "</div>";
    box.appendChild(tmpl);
    var ta = el("textarea", "ta");
    ta.placeholder = (kind === "term")
      ? "在此用键盘输入你的定义（先自己写，再展开标准定义核对；内容会自动保存）"
      : "在此用键盘输入你的答案要点（先自己写，再展开参考答案核对；内容会自动保存）";
    ta.rows = 5;
    ta.value = textStore(cid)[q.id] || "";
    ta.addEventListener("input", function () { saveText(cid, q.id, ta.value); });
    box.appendChild(ta);
    box.appendChild(answerTools(cid, q, kind, ta));
    var tbar = el("div", "self");
    var bClr = el("button", "", "清空输入");
    bClr.onclick = function () { if (confirm("清空已输入的答案？")) { ta.value = ""; saveText(cid, q.id, ""); } };
    tbar.appendChild(bClr);
    var bRedo = el("button", "navbtn", "🔁 重做"); bRedo.style.width = "auto";
    bRedo.onclick = function () {
      ta.value = ""; saveText(cid, q.id, "");
      det.open = false;
      [bOk, bPart, bNo].forEach(function (x) { x.classList.remove("on"); });
      cb.style.display = "none";
      var st = selfStore(cid); delete st[q.id]; jset(skey(cid, "self"), st); touch(cid);
    };
    tbar.appendChild(bRedo);
    box.appendChild(tbar);
    var det = el("details", "sol");
    det.innerHTML = '<summary>参考答案 / 踩分点</summary><div class="ansbox">' + answerHTML + "</div>" +
      (kps ? '<div class="kps">' + esc(kps) + "</div>" : "");
    box.appendChild(det);
    var bar = el("div", "self");
    bar.appendChild(el("span", "rubric", "自评：对照“踩分点”，要点完整=掌握；漏 1–2 个要点=部分；写不出或方向错=不会。"));
    var bOk = el("button", "ok", "✓ 掌握"), bPart = el("button", "part", "△ 部分"), bNo = el("button", "no", "✗ 不会");
    bar.appendChild(bOk); bar.appendChild(bPart); bar.appendChild(bNo); box.appendChild(bar);
    var cb = causeBox(cid, q.id); box.appendChild(cb);
    box.appendChild(hwBox(cid, q.id, kind !== "term"));

    function mark(state) {
      var store = selfStore(cid); var rec = store[q.id] || { ok: 0, miss: 0 };
      if (state === "ok") { rec.ok++; rec.miss = Math.max(0, rec.miss - 1); }
      else if (state === "part") { rec.part = (rec.part || 0) + 1; }
      else { rec.miss++; rec.ok = Math.max(0, rec.ok - 1); }
      rec.state = state; store[q.id] = rec; jset(skey(cid, "self"), store); touch(cid);
      bOk.classList.toggle("on", state === "ok"); bPart.classList.toggle("on", state === "part"); bNo.classList.toggle("on", state === "no");
      cb.style.display = state === "no" ? "flex" : "none";
      if (state === "no") {
        addWrong(cid, { id: q.id, type: kind, q: (kind === "term" ? q.term : q.q), correct: (kind === "term" ? q.def : (kind === "calc" ? (q.steps || q.a) : q.a)), chosen: "(自评不会)", cause: "", ts: Date.now() });
      } else { clearWrong(cid, q.id); }
      kpRecord(q.kp, state === "ok");
      if (state === "no") srsRate(q.id, 0); else if (state === "part") srsRate(q.id, 1); else if (srsGet(q.id)) srsRate(q.id, 2);
    }
    bOk.onclick = function () { mark("ok"); };
    bPart.onclick = function () { mark("part"); };
    bNo.onclick = function () { mark("no"); };
    var st = selfStore(cid)[q.id];
    if (st && st.state) { bOk.classList.toggle("on", st.state === "ok"); bPart.classList.toggle("on", st.state === "part"); bNo.classList.toggle("on", st.state === "no"); if (st.state === "no") cb.style.display = "flex"; }
    return box;
  }

  /* ================= stats ================= */
  /* 统一「按题」正确率：每题最多计 1 次；优先首次作答，旧记录回退到最近一次作答。
     计入：章节选择/判断/填空 + 本页自测。主观题（自评）不计入正确率。 */
  function chapterStats(cid, ch) {
    var seen = seenStore(cid);
    var totalSlides = 0; ch.modules.forEach(function (m) { totalSlides += m.slides.length; });
    var seenN = 0; ch.modules.forEach(function (m) { m.slides.forEach(function (s) { if (seen[cid + "_s" + m.i + "_" + s.i]) seenN++; }); });
    var mc = mcqStore(cid), jg = judgeStore(cid), fi = fillStore(cid);
    var n = 0, ok = 0;
    (ch.mcq || []).forEach(function (q) {
      var r = mc[q.id]; if (!r) return; n++;
      var good = (r.first !== undefined) ? r.first : (String(r.last) === String(q.a));
      if (good) ok++;
    });
    (ch.judge || []).forEach(function (q) {
      var r = jg[q.id]; if (!r) return; n++;
      var good = (r.first !== undefined) ? r.first : (String(r.last) === String(q.a));
      if (good) ok++;
    });
    (ch.fill || []).forEach(function (q) {
      var r = fi[q.id]; if (!r) return; n++;
      var good = (r.first !== undefined) ? r.first : fuzzyMatch(q.a, r.last);
      if (good) ok++;
    });
    var kps = kpAll();
    ch.modules.forEach(function (m) {
      m.slides.forEach(function (s) {
        if (!s.check) return;
        var c = kps[cid + "_s" + m.i + "_" + s.i]; if (!c) return; n++;
        var good = (c.first !== undefined) ? c.first : (c.ok === c.n);
        if (good) ok++;
      });
    });
    var cumOk = 0, cumMiss = 0;
    [mc, jg, fi, selfStore(cid)].forEach(function (st) { Object.keys(st).forEach(function (k) { cumOk += st[k].ok || 0; cumMiss += st[k].miss || 0; }); });
    var wb = wrongList(cid);
    /* 分母 = 全部客观题（章节选择/判断/填空）+ 本页自测；未做的按未得分计 */
    var checkTotal = 0;
    ch.modules.forEach(function (m) { m.slides.forEach(function (s) { if (s.check) checkTotal++; }); });
    var totalQ = (ch.mcq || []).length + (ch.judge || []).length + (ch.fill || []).length + checkTotal;
    var rate = totalQ ? Math.round(ok * 100 / totalQ) : null;
    var rateCum = (cumOk + cumMiss) ? Math.round(cumOk * 100 / (cumOk + cumMiss)) : null;
    return { slides: totalSlides, seen: seenN, wrong: wb.length, answered: n, totalQ: totalQ, ok: ok,
             firstN: n, firstOK: ok, rate: rate, rateFirst: rate, rateCum: rateCum };
  }

  function renderStats(cid, ch, host) {
    var s = chapterStats(cid, ch);
    host.innerHTML =
      '<h3 style="margin-top:0">📊 本章学习统计</h3>' +
      '<p><span class="pill">概念页 ' + s.seen + "/" + s.slides + '</span>' +
      '<span class="pill">正确率 ' + (s.rate == null ? "—" : s.rate + "%") + '</span>' +
      '<span class="pill">已作答 ' + (s.answered || 0) + "/" + (s.totalQ || 0) + ' 题</span>' +
      '<span class="pill">累计正确率 ' + (s.rateCum == null ? "—" : s.rateCum + "%") + '</span>' +
      '<span class="pill">错题本 ' + s.wrong + " 题</span></p>" +
      '<p class="hint" style="margin:6px 0 0">正确率分母 = <b>本章全部客观题（选择/判断/填空）+ 本页自测</b>，<b>没做的按未得分计</b>；每题只算一次（优先首次作答，旧记录取最近一次）。主观题自评不计入。</p>';
  }

  /* ================= 每章课后习题（主观题集中栏） ================= */
  var CELL_CTS_TYPES = [["mcq", "选择题"], ["adv", "进阶真题（各校考研题）"], ["judge", "判断题"], ["fill", "填空题"], ["term", "名词解释"], ["short", "简答题"], ["calc", "论述/推导/计算"]];
  function cellTestStatus(cid, q, kind) {
    if (kind === "mcq" || kind === "adv") {
      var r = mcqStore(cid)[q.id]; if (!r || r.last == null || r.last === "") return { done: false, ok: false };
      return { done: true, ok: String(r.last) === String(q.a || "").trim() };
    }
    if (kind === "judge") {
      var r2 = judgeStore(cid)[q.id]; if (!r2 || r2.last == null || r2.last === "") return { done: false, ok: false };
      return { done: true, ok: String(r2.last) === String(q.a || "").trim() };
    }
    if (kind === "fill") {
      var r3 = fillStore(cid)[q.id]; if (!r3 || r3.last == null || r3.last === "") return { done: false, ok: false };
      return { done: true, ok: fuzzyMatch(q.a, r3.last) };
    }
    var r4 = selfStore(cid)[q.id];
    if (!r4 || !r4.state) return { done: false, ok: false };
    return { done: true, ok: r4.state === "ok" };
  }
  function renderChapterTestStats(cid, ch, host) {
    if (!host) return;
    var t = ch.chapterTest || { mcq: [], judge: [], fill: [], term: [], short: [], calc: [] };
    var rows = [], total = 0, done = 0, okN = 0, byType = {};
    CELL_CTS_TYPES.forEach(function (tt) {
      byType[tt[0]] = { label: tt[1], total: 0, done: 0, ok: 0 };
      (t[tt[0]] || []).forEach(function (q) {
        var st = cellTestStatus(cid, q, tt[0]);
        total++; byType[tt[0]].total++;
        if (st.done) { done++; byType[tt[0]].done++; if (st.ok) { okN++; byType[tt[0]].ok++; } }
        rows.push({ label: tt[1], q: q, done: st.done, ok: st.ok });
      });
    });
    var rate = done ? Math.round(okN * 100 / done) : null;
    var html = '<h3 style="margin-top:0">📊 本章章节测试 · 做题记录与知识点掌握度</h3>' +
      '<p><span class="pill">已做 ' + done + "/" + total + '</span>' +
      '<span class="pill">答对 ' + okN + '</span>' +
      '<span class="pill">答错 ' + (done - okN) + '</span>' +
      '<span class="pill">未做 ' + (total - done) + '</span>' +
      '<span class="pill">正确率 ' + (rate == null ? "—" : rate + "%") + '</span></p>';
    html += '<table class="tbl"><thead><tr><th>题型</th><th>已做/总数</th><th>答对</th><th>正确率</th></tr></thead><tbody>';
    CELL_CTS_TYPES.forEach(function (tt) {
      var b = byType[tt[0]]; if (!b.total) return;
      html += '<tr><td>' + esc(b.label) + '</td><td>' + b.done + "/" + b.total + '</td><td>' + b.ok + '</td><td>' + (b.done ? Math.round(b.ok * 100 / b.done) + "%" : "—") + '</td></tr>';
    });
    html += '</tbody></table><h4 style="margin:12px 0 6px;color:var(--blue)">🎯 知识点掌握度（按题）</h4><div class="cts-kps">';
    rows.forEach(function (it, idx) {
      var cls = it.done ? (it.ok ? "cts-ok" : "cts-bad") : "cts-todo";
      var st = it.done ? (it.ok ? "已掌握" : "待巩固") : "未做";
      var kp = String(it.q.knowledge || it.q.e || it.q.def || it.q.q || "").replace(/\s+/g, " ");
      if (kp.length > 74) kp = kp.slice(0, 74) + "…";
      html += '<a class="cts-kp ' + cls + '" href="#ut_q_' + esc(it.q.id) + '" title="' + esc(kp) + '"><span class="cts-idx">' + (idx + 1) + '</span><span class="cts-tag">' + esc(it.label) + '</span><span class="cts-state">' + st + '</span><span class="cts-txt">' + esc(kp) + '</span></a>';
    });
    html += '</div><p class="hint" style="margin-top:8px">点任一行可跳到该题；状态按最近一次作答统计。未做题显示“未做”。</p>';
    host.innerHTML = html;
  }
  function pptMustRank(q) {
    var n = 0;
    if (q.prio === "S") n += 100; else if (q.prio === "A") n += 50;
    if (q.req === "掌握") n += 30; else if (q.req === "理解") n += 10;
    if (q.freq === "高频") n += 20; else if (q.freq === "常考") n += 8;
    return n;
  }
  var CELL_EXAM_MCQ_OVERRIDE = {
    ch01: [
      {id:"ch01_ppt_mcq_1",q:"关于细胞生物学发展简史，下列叙述正确的是（　）",o:["A. 胡克于1665年首次观察活细胞并命名cell","B. 细胞学经典时期指1900—1953年","C. 细胞学说由Schleiden、Schwann和Virchow于1838—1858年建立","D. 分子细胞生物学阶段始于1900年"],a:"C",e:"细胞学说由Schleiden、Schwann和Virchow在1838—1858年间建立；胡克观察的是软木塞死细胞壁，经典时期为1875—1900年，分子细胞生物学始于1953年。"},
      {id:"ch01_ppt_mcq_3",q:"关于原核细胞与真核细胞，下列叙述正确的是（　）",o:["A. 细菌属于原核细胞，最早的原核细胞约出现于35亿年前","B. 细菌属于真核细胞，其核膜出现早于内膜系统","C. 最早的真核细胞出现于35亿年前，与原核细胞同期","D. 原核与真核的划分只依据细胞大小，无分类学意义"],a:"A",e:"细菌属于原核细胞，原核细胞约在35亿年前出现；真核细胞出现更晚，原核与真核的划分有重要分类学意义。"},
      {id:"ch01_ppt_mcq_4",q:"关于模式生物，下列叙述正确的是（　）",o:["A. 模式生物之间不存在共同祖先，研究结果不能外推","B. 重要功能基因在进化上高度保守，便于跨物种比较","C. 模式生物只限于细菌，真核生物不能作为模式生物","D. 模式生物研究只适用于形态观察，不能用于基因功能分析"],a:"B",e:"模式生物的重要功能基因在进化上高度保守，研究结果可外推到其他生物；细菌、酵母、线虫、果蝇、小鼠等均可作为模式生物。"},
      {id:"ch01_ppt_mcq_6",q:"胡克在软木塞切片中看到并命名为“cell”的蜂窝状小室，其本质是（　）",o:["A. 生活细胞中央的细胞核","B. 细胞质中储藏的营养颗粒","C. 死细胞残留的细胞壁","D. 细胞表面富含脂质的膜"],a:"C",e:"胡克观察软木塞切片时看到的是死细胞残留的细胞壁围成的小室，并非活细胞结构。"},
      {id:"ch01_ppt_mcq_7",q:"关于细胞功能上的共性，下列叙述正确的是（　）",o:["A. 都能利用光能制造有机物维持生命活动","B. 所有细胞的能量均来自线粒体氧化磷酸化","C. 都能通过有丝分裂产生两个相同的子细胞","D. 都能进行新陈代谢，且反应主要由酶催化"],a:"D",e:"细胞共同的代谢特征是以酶催化化学反应进行新陈代谢；并非所有细胞都光合、有丝分裂或依赖线粒体。"},
      {id:"ch01_ppt_mcq_9",q:"关于大肠杆菌作为模式生物的特点，下列说法正确的是（　）",o:["A. 营养充足时约20—30分钟繁殖一代","B. 基因组约4288个基因，DNA量大于人类细胞","C. 仅用于重组蛋白表达，不能用于DNA复制研究","D. 其DNA含量约为人类细胞的600倍"],a:"A",e:"大肠杆菌营养充足时约20—30分钟繁殖一代；其基因组约4288个基因，DNA量远小于人类细胞，广泛用于DNA复制、转录和表达研究。"},
      {id:"ch01_ppt_mcq_10",q:"关于列文虎克的贡献，下列说法正确的是（　）",o:["A. 首次提出细胞学说并命名细胞","B. 观察软木塞切片发现死细胞壁","C. 用自制高倍显微镜首先观察到活细胞","D. 首次发现细胞核并描述其结构"],a:"C",e:"列文虎克用自制高倍显微镜首先观察到活细胞；胡克观察软木塞死细胞壁并命名cell，细胞学说由Schleiden和Schwann等建立。"},
      {id:"ch01_ppt_mcq_12",q:"关于原核细胞的基本特点，下列叙述正确的是（　）",o:["A. 只有拟核，没有核膜和核仁","B. 具有真正的细胞核和核膜","C. 遗传信息量比人细胞多","D. 分化出以膜为基础的多种细胞器"],a:"A",e:"原核细胞没有核膜包被的细胞核，只有拟核，也无核仁和膜性细胞器；遗传信息量通常小于真核细胞。"},
      {id:"ch01_ppt_mcq_13",q:"关于啤酒酵母作为模式生物，下列说法正确的是（　）",o:["A. 其核DNA含量约为大肠杆菌的25倍","B. 只以二倍体形态生长，不利于遗传分析","C. 基因组编码约6200种蛋白质，1996年公布完整基因组","D. 几乎不含与人细胞同源的蛋白"],a:"C",e:"啤酒酵母基因组约编码6200种蛋白质，1996年完成基因组测序；其核DNA约为大肠杆菌的2.5倍，单倍体和二倍体均可生长，含大量与人同源的蛋白。"},
      {id:"ch01_ppt_mcq_15",q:"关于细胞与细胞器大小的测量，下列说法正确的是（　）",o:["A. 线粒体长约20μm","B. 1μm=10^-9m","C. 细胞大小通常以毫米为单位测量","D. 细胞核直径约5—10μm"],a:"D",e:"细胞核直径约5—10μm；线粒体长约1μm左右，1μm=10^-6m，细胞大小通常以微米为单位。"},
      {id:"ch01_ppt_mcq_16",q:"关于原核细胞的两个亚门，下列说法正确的是（　）",o:["A. 支原体属于古细菌","B. 古细菌都生活在温和的正常环境","C. 已知最小的细胞是支原体，属于真细菌","D. 产甲烷菌属于真细菌"],a:"C",e:"支原体是已知最小的细胞，属于真细菌；古细菌多生活在极端环境，产甲烷菌属于古细菌。"},
      {id:"ch01_ppt_mcq_18",q:"依据细胞学说，下列叙述正确的是（　）",o:["A. 细胞可由无机物自然发生","B. 新细胞只能由已存在的细胞分裂产生","C. 病毒具有完整的细胞结构","D. 细胞是能够独立生活的唯一形态单位"],a:"B",e:"细胞学说指出新细胞由已存在的细胞分裂产生；病毒无细胞结构，细胞不是唯一形态单位。"},
      {id:"ch01_ppt_mcq_19",q:"人类卵细胞是人体最大的细胞之一，其直径约为（　）",o:["A. 2μm","B. 20μm","C. 200μm","D. 2mm"],a:"C",e:"人类卵细胞直径约200μm，是人体最大的细胞之一。"},
      {id:"ch01_ppt_mcq_21",q:"关于秀丽隐杆线虫，下列说法正确的是（　）",o:["A. 成体共有1090个体细胞","B. 发育中131个细胞发生凋亡，成体959个体细胞","C. 体壁不透明，须染色才能观察","D. 世代时间长，不利于遗传分析"],a:"B",e:"线虫发育过程中131个细胞发生凋亡，成体959个体细胞；体壁透明、世代时间短，是优良的遗传模式生物。"},
      {id:"ch01_ppt_mcq_22",q:"细胞生物学经典时期的两大发现是（　）",o:["A. 细胞学说的提出与完善","B. 细胞分裂现象与细胞器的发现","C. 显微镜的发明与细胞命名","D. DNA双螺旋与遗传密码的阐明"],a:"B",e:"细胞学经典时期（1875—1900年）主要发现细胞分裂现象和多种细胞器；细胞学说建立更早，DNA双螺旋属于分子生物学时期。"},
      {id:"ch01_ppt_mcq_24",q:"关于原核与真核细胞基因表达的比较，下列说法正确的是（　）",o:["A. 原核细胞转录和翻译在空间上完全分开","B. 真核细胞有核膜包被的细胞核，可边转录边翻译","C. 真核细胞没有内膜系统的区域化","D. 原核细胞无核膜，可边转录边翻译"],a:"D",e:"原核细胞无核膜，转录未完成即可进行翻译；真核细胞有核膜和内膜系统分隔，转录与翻译在空间和时间上分开。"},
      {id:"ch01_ppt_mcq_25",q:"关于黑腹果蝇，下列说法正确的是（　）",o:["A. 最早用于发现细胞膜的流动性","B. 基因组约13600 Kb","C. 基因组全长约1.8×10^5 Kb，约13600个基因","D. 对胚胎发育遗传机制没有价值"],a:"C",e:"黑腹果蝇基因组全长约1.8×10^5 Kb，约13600个基因，是研究胚胎发育和遗传机制的重要模式生物。"},
      {id:"ch01_ppt_mcq_27",q:"关于原核与真核细胞遗传物质的形式与数量，下列说法正确的是（　）",o:["A. 真核细胞DNA与蛋白质组成染色体","B. 原核细胞具有多条线状染色体","C. 原核细胞DNA含量比真核细胞多","D. 酵母细胞编码约10万种蛋白质"],a:"A",e:"真核细胞DNA与组蛋白等蛋白质组成染色体；原核细胞多为一条环状DNA，DNA含量通常少于真核细胞，酵母约编码6200种蛋白质。"},
      {id:"ch01_ppt_mcq_28",q:"关于小鼠作为哺乳动物模式生物，下列说法正确的是（　）",o:["A. 在进化上远离人类","B. 胚胎发育约需6个月","C. 无法用于建立人类疾病模型","D. 约20天完成胚胎发育，出生后6周性成熟"],a:"D",e:"小鼠约20天完成胚胎发育，出生后约6周性成熟，与人类亲缘关系较近，常用于建立人类疾病模型。"},
      {id:"ch01_ppt_mcq_30",q:"关于原核细胞与真核细胞的差异，下列叙述正确的是（　）",o:["A. 真核有膜包被的细胞器与细胞骨架，原核没有","B. 两者的核糖体大小完全相同","C. 原核细胞通过有丝分裂进行繁殖","D. 两者的鞭毛蛋白组成与运动机制相同"],a:"A",e:"真核细胞具有膜包被的细胞器和细胞骨架，原核细胞没有；两者核糖体大小、分裂方式和鞭毛组成均不同。"}
    ],
    ch02: [
      {id:"ch02_ppt_mcq_1",q:"关于质膜与生物膜，下列说法正确的是（　）",o:["A. 生物膜仅指质膜，内膜系统不属于生物膜","B. 病毒具有典型质膜，可作为细胞生物的分界","C. 质膜的形成是非细胞生命与细胞生物的重要分界点","D. 内膜系统与进化程度无关，原核真核基本相同"],a:"C",e:"质膜的形成是非细胞生命（病毒）与细胞生物的重要分界点；生物膜包括质膜和细胞内膜系统，内膜系统的发展反映细胞由低等到高等的进化。"},
      {id:"ch02_ppt_mcq_3",q:"下列属于质膜基本功能的是（　）",o:["A. 作为主要场所合成ATP并储存能量","B. 储存和复制遗传物质并控制细胞性状","C. 合成细胞所需的全部蛋白质并加工","D. 控制物质进出并参与信息传递"],a:"D",e:"质膜的基本功能是控制物质进出、参与信息传递和细胞识别；ATP合成主要在线粒体/叶绿体，遗传物质主要在细胞核或拟核。"},
      {id:"ch02_ppt_mcq_4",q:"被动运输与主动运输最本质的区别是（　）",o:["A. 被动运输顺浓度梯度不耗能，主动运输逆浓度梯度耗能","B. 被动运输只运输水，主动运输只运输离子","C. 被动运输需载体蛋白，主动运输不需任何蛋白","D. 两者都逆浓度梯度进行，只是所需载体不同"],a:"A",e:"被动运输顺浓度梯度、不需要细胞代谢能；主动运输逆浓度梯度、需要载体蛋白并消耗能量。"},
      {id:"ch02_ppt_mcq_6",q:"下列物质中最容易通过人工脂双层的是（　）",o:["A. 葡萄糖等较大极性分子","B. O2、CO2等非极性小分子","C. K+等带电荷的离子","D. 蔗糖等二糖分子"],a:"B",e:"O2、CO2等非极性小分子可自由扩散通过脂双层；带电荷离子和较大极性分子需要膜蛋白协助。"},
      {id:"ch02_ppt_mcq_7",q:"关于脂筏模型，下列说法正确的是（　）",o:["A. 均匀分布于质膜，不参与信号转导","B. 由大量糖脂构成，完全不含胆固醇","C. 非离子去垢剂不能将其与膜其他部分分离","D. 胆固醇、鞘磷脂等富集形成相对独立的微区域"],a:"D",e:"脂筏是胆固醇、鞘磷脂等富集形成的相对独立膜微区，可被非离子去垢剂分离，参与信号转导和膜泡运输。"},
      {id:"ch02_ppt_mcq_9",q:"膜脂中含量最多、被视为膜脂基本成分的是（　）",o:["A. 胆固醇","B. 糖脂","C. 中性脂肪","D. 甘油磷脂"],a:"D",e:"甘油磷脂是膜脂中含量最多、构成生物膜基本骨架的膜脂成分。"},
      {id:"ch02_ppt_mcq_10",q:"关于通道蛋白，下列说法正确的是（　）",o:["A. 运输时需与运输分子紧密结合","B. 可参与主动运输并消耗ATP","C. 转运速率比载体蛋白慢","D. 形成跨膜亲水通道，只参与被动运输"],a:"D",e:"通道蛋白形成跨膜亲水通道，允许特定离子或小分子顺浓度梯度快速通过，属于被动运输，转运速率通常比载体蛋白快。"},
      {id:"ch02_ppt_mcq_12",q:"红细胞摄取葡萄糖所通过的运输方式是（　）",o:["A. 直接以简单扩散方式自由穿过脂双层","B. 经GLUT1载体蛋白介导的协助扩散","C. 经Na+/K+泵介导的主动运输","D. 经水通道蛋白AQP1顺浓度梯度运输"],a:"B",e:"红细胞通过GLUT1载体蛋白顺浓度梯度摄取葡萄糖，属于载体介导的协助扩散。"},
      {id:"ch02_ppt_mcq_13",q:"甘油磷脂分子的结构特点是（　）",o:["A. 一个极性头部和两条疏水尾部","B. 两个极性头部和一条疏水尾部","C. 头部与尾部均具有极性","D. 由三个脂肪酸与甘油组成"],a:"A",e:"甘油磷脂具有一个亲水极性头部和两条疏水脂肪酸尾部，头部朝向水相、尾部避开水相形成脂双层。"},
      {id:"ch02_ppt_mcq_15",q:"关于鞘脂，下列说法正确的是（　）",o:["A. 以甘油为骨架，主要在内质网合成","B. 以鞘氨醇为骨架，主要在高尔基体合成","C. 只含有非极性尾部，不含极性头部","D. 不含脂肪酸，仅由糖类与蛋白质组成"],a:"B",e:"鞘脂以鞘氨醇为骨架，主要在高尔基体合成，具有极性头部和疏水尾部，是膜脂的重要成分。"},
      {id:"ch02_ppt_mcq_16",q:"证明AQP1是水通道的关键实验是（　）",o:["A. 用GFP标记AQP1后观察其在细胞内的定位","B. 将AQP1 mRNA注入爪蟾卵母细胞，低渗下卵母细胞迅速膨胀破裂","C. 将AQP1 mRNA注入卵母细胞后低渗下细胞形态不变","D. 在细菌中敲除AQP1基因后水的转运明显增强"],a:"B",e:"将AQP1 mRNA注入爪蟾卵母细胞后，卵母细胞表达AQP1，在低渗溶液中迅速吸水膨胀破裂，证明AQP1是水通道。"},
      {id:"ch02_ppt_mcq_18",q:"关于静息K+通道的结构，叙述正确的是（　）",o:["A. 由4个亚基组成但只允许Na+通过","B. 由4个亚基围成中央孔道并含选择性滤器","C. 由2个α亚基和2个β亚基组成，无选择性滤器","D. 由单条多肽链折叠形成的简单通道"],a:"B",e:"静息K+通道由4个亚基围成中央孔道，孔道入口含选择性滤器，特异选择K+通过。"},
      {id:"ch02_ppt_mcq_19",q:"关于膜脂的不对称性，下列说法正确的是（　）",o:["A. 糖脂主要位于细胞质侧","B. 胆固醇在两侧膜中严格均匀分布","C. 糖蛋白的糖基位于质膜外侧","D. 同一种膜脂在两侧的比例完全相同"],a:"C",e:"膜脂和膜蛋白分布不对称；糖蛋白的糖基位于质膜外侧，糖脂也主要位于外侧，胆固醇和不同膜脂在两侧分布不均。"},
      {id:"ch02_ppt_mcq_21",q:"膜脂最基本的运动方式是（　）",o:["A. 同一单层内的侧向运动","B. 双层分子间的翻转运动","C. 尾部摆动","D. 绕轴心自旋"],a:"A",e:"膜脂在同一单层内的侧向运动最常见、最基本；跨层翻转运动需要翻转酶参与且较慢。"},
      {id:"ch02_ppt_mcq_22",q:"哺乳动物细胞内外离子分布的典型特点是（　）",o:["A. 胞内高Na+低K+，胞外高K+低Na+","B. 胞内高K+低Na+，胞外高Na+高Cl-低K+","C. 胞内高Na+高Cl-，胞外高K+低Na+","D. 细胞内外的离子浓度基本相同"],a:"B",e:"哺乳动物细胞胞内高K+、低Na+，胞外高Na+、高Cl-、低K+，这一梯度由Na+/K+-ATPase等维持。"},
      {id:"ch02_ppt_mcq_24",q:"下列属于离子泵的典型实例是（　）",o:["A. 质膜上的GLUT1与AQP1","B. 钾泄漏通道与电压门控钾通道","C. 动物细胞质膜上的Na+/K+泵与Ca2+泵","D. 简单扩散与协助扩散"],a:"C",e:"Na+/K+泵和Ca2+泵均直接水解ATP、逆浓度梯度转运离子，属于离子泵；GLUT1、AQP1和钾通道属于被动运输。"},
      {id:"ch02_ppt_mcq_25",q:"膜脂在水溶液中自发形成脂双层的驱动力是（　）",o:["A. 头部之间形成共价键交联","B. 疏水尾部避开水相，使体系能量上更有利","C. 尾部之间形成氢键网络","D. 靠ATP水解提供能量"],a:"B",e:"膜脂双亲性使其在水溶液中自发排列，疏水尾部避开水相、极性头部朝向水相，主要由疏水相互作用驱动，不需要ATP。"},
      {id:"ch02_ppt_mcq_27",q:"关于脂质体，下列说法正确的是（　）",o:["A. 其直径均小于1nm","B. 只能由蛋白质组装而成","C. 纯磷脂加入水中可自我装配成封闭球形小泡，直径25nm—1mm","D. 不能用于研究生物膜"],a:"C",e:"脂质体是纯磷脂在水相中自组装形成的封闭球形小泡，直径约25nm—1mm，可用于研究生物膜和药物递送。"},
      {id:"ch02_ppt_mcq_28",q:"关于载体蛋白介导的协同运输，叙述正确的是（　）",o:["A. 协同运输均属于顺浓度梯度的被动运输","B. 同向协同运输的两物质运输方向相反","C. 同向协同运输的过程完全不消耗任何能量","D. 同向协同运输两物质同方向，反向协同运输两物质方向相反"],a:"D",e:"同向协同运输两物质同方向转运，反向协同运输两物质方向相反；协同运输通常利用一种物质的电化学梯度驱动另一种物质转运。"},
      {id:"ch02_ppt_mcq_30",q:"关于Na+/K+-ATPase，下列说法正确的是（　）",o:["A. 每水解一个ATP泵出2个Na+、输入3个K+","B. 不消耗ATP，属于协助扩散","C. 每水解一个ATP泵出3个Na+、输入2个K+","D. 使胞内Na+高、K+低"],a:"C",e:"Na+/K+-ATPase每水解1个ATP泵出3个Na+、泵入2个K+，维持胞内高K+、低Na+的离子梯度。"}
    ],
    ch03: [
      {id:"ch03_ppt_mcq_1",q:"本章所述蛋白质定向转运的方式包括（　）",o:["A. 自由扩散、协助扩散与主动运输","B. 膜泡运输、跨膜运输与核孔运输","C. 复制、转录与翻译等中心法则过程","D. 有丝分裂、减数分裂与无丝分裂"],a:"B",e:"真核细胞蛋白质定向转运主要包括膜泡运输、跨膜运输和核孔运输三条途径。"},
      {id:"ch03_ppt_mcq_3",q:"高尔基体作为分选站将蛋白运往不同目的地，主要依赖（　）",o:["A. 细胞质基质中蛋白质的随机扩散运动","B. 核糖体对mRNA的重新翻译与修饰过程","C. 溶酶体酸性水解酶的催化降解作用","D. 蛋白的信号序列与相应受体之间的相互作用"],a:"D",e:"高尔基体通过蛋白质信号序列与受体识别，将不同蛋白分选到溶酶体、分泌泡或质膜等目的地。"},
      {id:"ch03_ppt_mcq_4",q:"关于细胞质基质(cytosol)的功能，下列叙述正确的是（　）",o:["A. 只起填充作用，不参与细胞代谢活动","B. 糖酵解等代谢及蛋白质合成在此进行","C. 是生物膜的主要组成部分并形成膜相","D. 只用于储存DNA并维持遗传信息稳定"],a:"B",e:"细胞质基质是多种代谢反应（如糖酵解）和蛋白质合成的场所，并非仅起填充或储存作用。"},
      {id:"ch03_ppt_mcq_6",q:"蛋白质发生N-连接糖基化的识别位点（序列）通常是（　）",o:["A. Lys-X-Arg 三肽序列","B. Asn-X-Ser/Thr 三肽序列","C. Ser-X-Asn 三肽序列","D. Gly-X-Gly 三肽序列"],a:"B",e:"N-连接糖基化发生在共有序列Asn-X-Ser/Thr的天冬酰胺残基上。"},
      {id:"ch03_ppt_mcq_7",q:"关于溶酶体，下列叙述正确的是（　）",o:["A. 不含水解酶，主要功能是储存Ca²⁺","B. 双层膜，含多种最适pH呈碱性的水解酶","C. 单层膜，含多种最适pH约5的酸性水解酶，是细胞的消化系统","D. 仅存在于植物细胞，动物细胞中不含溶酶体"],a:"C",e:"溶酶体为单层膜细胞器，含多种酸性水解酶，最适pH约5，是细胞内的消化系统。"},
      {id:"ch03_ppt_mcq_9",q:"关于N-连接与O-连接糖基化，下列叙述正确的是（　）",o:["A. N-连接连接Ser/Thr；O-连接连接Asn残基","B. 两者都起始于高尔基体并最终完成于内质网","C. N-连接起始于粗面内质网、连接Asn；O-连接在高尔基体、连接Ser/Thr","D. O-连接来自同一寡糖前体，N-连接逐个添加单糖"],a:"C",e:"N-连接起始于粗面内质网并连接Asn；O-连接主要在高尔基体中逐个添加单糖并连接Ser/Thr。"},
      {id:"ch03_ppt_mcq_10",q:"关于初级溶酶体与次级溶酶体的叙述，正确的是（　）",o:["A. 次级溶酶体不含水解酶，不能进行消化","B. 初级溶酶体正在消化底物，含大量残余小体","C. 残余小体是最初形成、尚未参与消化的溶酶体","D. 初级溶酶体只含酸性水解酶，尚无消化作用"],a:"D",e:"初级溶酶体刚形成，含酸性水解酶但尚未与底物融合；次级溶酶体正在消化底物，残余小体是消化后的残余结构。"},
      {id:"ch03_ppt_mcq_12",q:"下列属于蛋白质糖基化生物学功能的是（　）",o:["A. 为蛋白质合成提供氨基酸原料与能量","B. 直接为细胞生命活动提供大量ATP能量","C. 促进折叠、影响稳定性、参与识别与M6P分选","D. 作为遗传信息的储存形式并参与复制"],a:"C",e:"糖基化可促进蛋白质正确折叠、提高稳定性、参与细胞识别，并通过甘露糖-6-磷酸(M6P)标记指导溶酶体酶分选。"},
      {id:"ch03_ppt_mcq_13",q:"溶酶体消化细胞自身衰老细胞器(如线粒体)的过程称为（　）",o:["A. 胞饮作用(pinocytosis)摄入胞外液体","B. 受体介导的内吞摄取大分子物质","C. 吞噬作用(phagocytosis)摄入颗粒物质","D. 自噬作用(autophagy)降解自身细胞器"],a:"D",e:"细胞通过自噬体包裹衰老细胞器并与溶酶体融合降解，称为自噬作用。"},
      {id:"ch03_ppt_mcq_15",q:"ER腔内新生多肽折叠装配时，二硫键的形成属于（　）",o:["A. 丝氨酸羟基被磷酸化的修饰过程","B. 两个赖氨酸氨基之间的缩合反应","C. 两个半胱氨酸巯基氧化为Cys-S-S-Cys","D. 天冬酰胺残基连接寡糖链的糖基化"],a:"C",e:"二硫键由两个半胱氨酸残基的巯基氧化形成Cys-S-S-Cys，主要在内质网腔内由PDI催化。"},
      {id:"ch03_ppt_mcq_16",q:"溶酶体酸性水解酶活性最高的pH及维持其酸性的机制是（　）",o:["A. pH≈7.2，由细胞质中的缓冲对维持","B. pH≈9，由细胞膜上的钠钾泵维持","C. pH≈5，由核孔复合体维持腔内酸性","D. pH≈5，由溶酶体膜上的质子泵维持"],a:"D",e:"溶酶体腔内pH约5，由膜上的V型质子泵消耗ATP泵入H+维持，适合酸性水解酶发挥作用。"},
      {id:"ch03_ppt_mcq_18",q:"真核细胞中二硫键形成的场所及催化酶分别是（　）",o:["A. 细胞质基质，由蛋白激酶催化形成","B. 细胞核内，由DNA连接酶催化形成","C. 内质网腔，由二硫键异构酶(PDI)催化","D. 线粒体基质，由细胞色素氧化酶催化"],a:"C",e:"二硫键主要在内质网腔形成，由蛋白二硫键异构酶(PDI)催化形成与重排。"},
      {id:"ch03_ppt_mcq_19",q:"溶酶体膜上质子泵的作用及膜的保护机制是（　）",o:["A. 泵入Ca2+维持中性环境，膜蛋白不含糖","B. 泵出H+使内部呈碱性，膜脂双层致密","C. 泵入H+维持内部pH≈5，膜蛋白高度糖基化防止自身消化","D. 泵入H+使内部pH≈7，膜蛋白为脂类"],a:"C",e:"溶酶体膜质子泵泵入H+维持酸性环境；膜蛋白高度糖基化，可保护膜不被自身水解酶消化。"},
      {id:"ch03_ppt_mcq_21",q:"关于蛋白二硫键异构酶(PDI)的叙述，正确的是（　）",o:["A. 是溶酶体酶，负责降解错误折叠蛋白","B. 是胞质游离蛋白，仅催化二硫键断裂","C. 是ER驻留蛋白，催化二硫键形成与重排","D. 是核内蛋白，参与DNA复制与修复"],a:"C",e:"PDI是内质网驻留蛋白，催化二硫键形成、断裂与重排，帮助新生多肽正确折叠。"},
      {id:"ch03_ppt_mcq_22",q:"溶酶体的“清道夫”功能主要体现为（　）",o:["A. 清除无用的生物大分子、衰老细胞器及吞噬的营养颗粒","B. 复制DNA并分配染色体，维持遗传稳定性","C. 合成蛋白质并分泌到胞外，参与细胞通讯","D. 合成ATP为细胞供能，维持离子梯度"],a:"A",e:"溶酶体负责降解细胞自身衰老细胞器、生物大分子以及吞噬的颗粒，被称为细胞的清道夫。"},
      {id:"ch03_ppt_mcq_24",q:"Bip蛋白的主要功能是（　）",o:["A. 将H+泵入溶酶体，维持腔内酸性","B. 识别错误折叠或未组装蛋白，防止聚集并帮助折叠","C. 在糖链上加上甘露糖-6-磷酸标志，分选溶酶体酶","D. 催化二硫键的形成与重排，维持ER氧化环境"],a:"B",e:"Bip属于Hsp70家族分子伴侣，能识别错误折叠或未组装蛋白，防止其聚集并协助正确折叠。"},
      {id:"ch03_ppt_mcq_25",q:"真核细胞调节蛋白质存量的两条主要降解途径是（　）",o:["A. 糖酵解途径与三羧酸循环途径","B. 转录途径与翻译途径及其调控","C. 泛素-蛋白酶体途径与溶酶体途径","D. 有氧呼吸与无氧呼吸两条供能途径"],a:"C",e:"真核细胞主要通过泛素-蛋白酶体途径和溶酶体途径降解蛋白质，维持蛋白质稳态。"},
      {id:"ch03_ppt_mcq_27",q:"关于分子伴侣的叙述，正确的是（　）",o:["A. 仅存在于原核细胞，真核细胞中没有","B. 是最终产物蛋白的组成亚基，不可解离","C. 帮助新生多肽折叠装配，但不构成最终产物的一部分","D. 直接决定蛋白质的氨基酸序列和空间构象"],a:"C",e:"分子伴侣协助多肽折叠、装配和转运，但不构成最终功能蛋白的一部分，也不决定氨基酸序列。"},
      {id:"ch03_ppt_mcq_28",q:"细胞自噬降解细胞内物质的基本过程是（　）",o:["A. 自噬体直接与细胞膜融合将物质排出胞外","B. 自噬相关基因调控下形成自噬体，与溶酶体融合后降解","C. 自噬体进入细胞核内，由核酶降解内容物","D. 自噬体与线粒体融合，产生ATP供细胞利用"],a:"B",e:"自噬发生时，自噬相关基因调控形成双层膜自噬体，包裹底物后与溶酶体融合形成自噬溶酶体并降解。"},
      {id:"ch03_ppt_mcq_30",q:"体现分子伴侣结构高度保守性的典型例子是（　）",o:["A. 血红蛋白仅在红细胞中表达，其他细胞没有","B. Hsp70广泛存在于细菌、酵母、果蝇、哺乳动物中且同源性高","C. 网格蛋白只存在于哺乳动物，其他生物没有同源物","D. 抗体分子可变区高度可变，不同个体差异很大"],a:"B",e:"Hsp70在细菌、酵母、果蝇和哺乳动物中广泛存在且序列高度保守，体现分子伴侣的进化保守性。"}
    ],
    ch04: [
      {id:"ch04_ppt_mcq_1",q:"线粒体、叶绿体、过氧化物酶体的蛋白质输入方式属于（　）",o:["A. 胞吞作用摄入胞外物质","B. 囊泡运输小泡运送","C. 跨膜运输直接穿过膜","D. 核孔运输通过核孔复合体"],a:"C",e:"线粒体、叶绿体和过氧化物酶体的蛋白主要由翻译后跨膜运输进入。"},
      {id:"ch04_ppt_mcq_3",q:"下列蛋白运输途径与对应靶区室的匹配，正确的是（　）",o:["A. 核孔运输→细胞核","B. 核孔运输→溶酶体","C. 膜泡运输→线粒体","D. 跨膜运输→细胞核"],a:"A",e:"核孔运输把蛋白运入细胞核；溶酶体酶经膜泡运输，线粒体蛋白经跨膜运输。"},
      {id:"ch04_ppt_mcq_4",q:"Sar蛋白在COPII包被组装中的作用是（　）",o:["A. 作为酸性水解酶降解货物蛋白","B. 作为分子马达沿微管运输小泡","C. Sar-GTP结合ER膜并经构型变化诱导COPII亚单位组装","D. 作为SNARE介导小泡与靶膜融合"],a:"C",e:"Sar-GTP结合ER膜后发生构型变化，招募COPII亚单位组装包被。"},
      {id:"ch04_ppt_mcq_6",q:"启动COPII小泡组装的关键事件是（　）",o:["A. Sar-GTP水解为Sar-GDP","B. Sar蛋白被泛素化降解","C. Sar蛋白被磷酸化后进入细胞核","D. Sar-GDP转变为Sar-GTP并与ER膜结合"],a:"D",e:"Sar-GDP经鸟苷酸交换变为Sar-GTP并结合ER膜，启动COPII包被组装。"},
      {id:"ch04_ppt_mcq_7",q:"下列哪组蛋白质主要通过翻译后转移途径运入细胞器（　）",o:["A. 线粒体、叶绿体、过氧化物酶体蛋白","B. 细胞核内的组蛋白","C. 分泌到胞外的蛋白","D. 溶酶体酶和质膜蛋白"],a:"A",e:"线粒体、叶绿体和过氧化物酶体蛋白主要在胞质合成后经跨膜运输进入；核蛋白经核孔，分泌蛋白经膜泡运输。"},
      {id:"ch04_ppt_mcq_9",q:"对细胞囊泡运输调节机制的研究主要揭示了（　）",o:["A. 货物蛋白如何被准确分选、运送与释放","B. 遗传密码的阅读规则与翻译起始","C. 光合作用的电子传递链与光反应","D. 细胞周期的检验点调控机制"],a:"A",e:"囊泡运输研究揭示了货物分选、包被小泡形成、停靠、锚定与融合的调控机制。"},
      {id:"ch04_ppt_mcq_10",q:"使驻留蛋白保留在ER或Golgi内的两种机制是（　）",o:["A. 转运小泡根据信号留下驻留蛋白；逃逸蛋白经回收信号被回收","B. 所有蛋白随机分布，不存在保留机制","C. 驻留蛋白被泛素化后运入细胞核","D. 驻留蛋白被送入溶酶体降解"],a:"A",e:"驻留蛋白通过信号被保留，逃逸蛋白通过回收信号经COPI小泡回收到ER。"},
      {id:"ch04_ppt_mcq_12",q:"逃逸到高尔基体的ER驻留蛋白被回收回ER，所依靠的是（　）",o:["A. 多聚泛素链被26S蛋白酶体识别并回收","B. N端信号肽被SRP识别后原路返回内质网","C. M6P标志被M6P受体识别后运回内质网","D. C端回收信号(如KDEL)被KDEL受体识别，经COPI小泡回收"],a:"D",e:"ER驻留蛋白C端KDEL等回收信号被高尔基体KDEL受体识别，经COPI小泡回收到ER。"},
      {id:"ch04_ppt_mcq_13",q:"介导内质网到高尔基体顺行运输的小泡是（　）",o:["A. COPII有被小泡","B. 分泌小泡","C. COPI有被小泡","D. 网格蛋白有被小泡"],a:"A",e:"COPII有被小泡介导ER到高尔基体的顺行运输；COPI主要介导高尔基体到ER的逆向回收。"},
      {id:"ch04_ppt_mcq_15",q:"内膜系统中膜泡转运的两条主要途径是（　）",o:["A. 向外的分泌途径和向内的胞吞途径","B. 核孔运输和跨膜运输","C. 仅胞吞途径","D. 仅分泌途径"],a:"A",e:"膜泡转运包括分泌途径（ER→Golgi→质膜/胞外）和胞吞途径（质膜→胞内体→溶酶体）。"},
      {id:"ch04_ppt_mcq_16",q:"网格蛋白介导由TGN向质膜、胞内体或溶酶体的运输时，参与的小G蛋白是（　）",o:["A. SAR","B. ARF","C. Ran","D. Ras"],a:"B",e:"ARF参与网格蛋白包被小泡在TGN上的组装；SAR参与COPII，Ran参与核运输。"},
      {id:"ch04_ppt_mcq_18",q:"小泡运输中，小泡长距离运输到目的地主要依靠（　）",o:["A. 随细胞质环流随机漂移","B. 核孔复合体的主动转运","C. 细胞骨架和马达蛋白的运输","D. 单纯依靠自由扩散运动"],a:"C",e:"小泡长距离运输主要沿微管等细胞骨架由马达蛋白驱动。"},
      {id:"ch04_ppt_mcq_19",q:"网格蛋白三脚复合体(triskelion)的组成是（　）",o:["A. 由一个20S核心与19S调节帽组成","B. 由30S与50S两个亚基组成","C. 3条重链和3条轻链组成的三脚蛋白复合体","D. 由6条重链构成的六聚体"],a:"C",e:"网格蛋白三脚复合体由3条重链和3条轻链组成，可组装成网格蛋白笼。"},
      {id:"ch04_ppt_mcq_21",q:"网格蛋白有被小泡的组成中，起中介接头作用的是（　）",o:["A. 衔接蛋白(AP)","B. 发动蛋白","C. 货物受体","D. 网格蛋白"],a:"A",e:"衔接蛋白(AP)连接货物受体与网格蛋白外被，起接头作用；发动蛋白参与小泡颈部缢裂。"},
      {id:"ch04_ppt_mcq_22",q:"小泡运输中货物蛋白被正确选择装载，主要依赖（　）",o:["A. 小泡内ATP浓度的高低","B. 货物蛋白信号序列与受体间的特异分子相互作用","C. 货物蛋白的分子量大小","D. 货物蛋白所带净电荷的多少"],a:"B",e:"货物蛋白分选信号与膜上特异受体结合，保证货物被选择性装载。"},
      {id:"ch04_ppt_mcq_24",q:"在膜泡运输中，Rab蛋白与SNARE蛋白的主要功能分别是（　）",o:["A. Rab介导膜融合，SNARE控制小泡停靠","B. Rab控制小泡的识别、锚定与停靠，SNARE介导膜融合","C. 两者均介导膜融合，Rab仅提供能量","D. Rab负责小泡出芽，SNARE负责货物分选"],a:"B",e:"Rab负责小泡识别、锚定和停靠；SNARE介导小泡与靶膜融合。"},
      {id:"ch04_ppt_mcq_25",q:"网格蛋白有被小泡从高尔基体TGN向外的运输去向是（　）",o:["A. 线粒体","B. 细胞核","C. 质膜、溶酶体","D. 过氧化物酶体"],a:"C",e:"TGN来源的网格蛋白小泡主要运往质膜、胞内体或溶酶体。"},
      {id:"ch04_ppt_mcq_27",q:"关于网格蛋白参与受体介导的内吞作用，正确的是（　）",o:["A. 胞外生物大分子(如LDL)与质膜受体结合后，经网格蛋白小泡内吞","B. 胞外物质先进入细胞核，被核内受体识别","C. 内吞过程不需要受体参与，靠自由扩散完成","D. 网格蛋白将货物直接运送到内质网腔中"],a:"A",e:"LDL等胞外配体与质膜受体结合后，经网格蛋白有被小泡内吞进入细胞。"},
      {id:"ch04_ppt_mcq_28",q:"每种Rab主要定位于特定膜或区室，其选择性分布的重要意义是（　）",o:["A. 决定膜的脂质双分子层流动性","B. 直接催化膜脂的合成","C. 为膜融合提供ATP能量","D. 使Rab成为区分不同膜身份的分子标志"],a:"D",e:"Rab蛋白在特定膜区室定位，作为膜身份的分子标志，保证小泡定向运输。"},
      {id:"ch04_ppt_mcq_30",q:"在膜泡定向运输中，Rab与SNARE的分工可概括为（　）",o:["A. Rab介导融合，SNARE引导定向","B. Rab引导小泡到正确靶膜，SNARE介导融合","C. 两者都只负责小泡出芽","D. Rab负责解离SNARE复合物"],a:"B",e:"Rab引导小泡识别并停靠正确靶膜，SNARE组装成复合体介导膜融合。"}
    ],
    ch05: [
      {id:"ch05_ppt_mcq_1",q:"关于线粒体、叶绿体蛋白质的合成与运输，正确的是（　）",o:["A. 绝大多数蛋白由自身基因组编码并在细胞器内合成","B. 全部蛋白由粗面内质网附着核糖体合成后经膜泡转运","C. 绝大多数蛋白由核基因编码、细胞质游离核糖体合成后转运","D. 蛋白无需信号序列可直接在细胞器内合成"],a:"C",e:"线粒体和叶绿体绝大多数蛋白由核基因编码，在细胞质游离核糖体合成后经跨膜运输进入。"},
      {id:"ch05_ppt_mcq_3",q:"关于过氧化物酶体，下列叙述正确的是（　）",o:["A. 单层膜围绕，又称微体，含多种氧化酶和过氧化氢酶","B. 由双层膜包被，含多种酸性水解酶，是细胞消化系统","C. 是合成ATP的主要场所，含完整氧化磷酸化酶系","D. 不含酶，仅起机械支撑作用并维持细胞形态"],a:"A",e:"过氧化物酶体为单层膜包被的微体，含氧化酶和过氧化氢酶，参与脂肪酸氧化和H2O2分解。"},
      {id:"ch05_ppt_mcq_4",q:"线粒体蛋白质定向运输的特点之一是（　）",o:["A. 属于后转运的跨膜运输，蛋白合成后转运","B. 属于共翻译转运，需信号识别颗粒SRP","C. 全部在线粒体内合成，无需从胞质转运","D. 仅由线粒体自身基因编码，核基因不参与"],a:"A",e:"线粒体蛋白在胞质合成后经跨膜运输进入，属于翻译后转运，不需要SRP共翻译转运。"},
      {id:"ch05_ppt_mcq_6",q:"关于过氧化物酶体的生物发生，正确的是（　）",o:["A. 所有蛋白均由内质网附着核糖体合成后转运","B. 蛋白质全部在线粒体合成后转运至过氧化物酶体","C. 只能由已有过氧化物酶体分裂形成，不能从头形成","D. 蛋白质主要在胞质游离核糖体合成，部分膜蛋白Pex3/Pex16来自内质网"],a:"D",e:"过氧化物酶体基质蛋白在胞质游离核糖体合成后转入，部分膜蛋白Pex3/Pex16来自内质网，可从头形成或由已有细胞器分裂。"},
      {id:"ch05_ppt_mcq_7",q:"线粒体蛋白定向运输的要点，下列正确的是（　）",o:["A. N端导肽先与线粒体膜上受体识别","B. 前体蛋白可在线粒体膜任意位置进入基质","C. 导肽位于C端，进入基质后保留","D. 转运不需要能量，蛋白以折叠状态进入"],a:"A",e:"线粒体前体蛋白的N端导肽先被TOM/TIM受体识别，解折叠后转运进入基质并被切除，过程需要能量。"},
      {id:"ch05_ppt_mcq_9",q:"新过氧化物酶体形成的两种途径是（　）",o:["A. 仅由内质网从头形成，不能分裂","B. ①从头形成（由ER出芽）②由已有过氧化物酶体分裂","C. 仅由线粒体分裂形成","D. 由高尔基体直接产生"],a:"B",e:"过氧化物酶体既可由ER出芽从头形成，也可由已有过氧化物酶体分裂增殖。"},
      {id:"ch05_ppt_mcq_10",q:"线粒体前体蛋白转运进入基质的位置是（　）",o:["A. 线粒体嵴的膜间隙","B. 内外膜相互靠近的接触点","C. 线粒体DNA所在的拟核区","D. 外膜任意位置"],a:"B",e:"线粒体前体蛋白通过内膜与外膜接触点处的TOM/TIM复合体进入基质。"},
      {id:"ch05_ppt_mcq_12",q:"线粒体膜上的蛋白转运子及其分工是（　）",o:["A. TOM为外膜转运子，TIM为内膜转运子，前体经TOM再经TIM进基质","B. TOM位于内膜，TIM位于外膜，二者功能相反","C. TOM与TIM均位于外膜，只负责外膜蛋白插入","D. TIM负责进入外膜，TOM负责进入基质"],a:"A",e:"TOM位于线粒体外膜、TIM位于内膜，前体蛋白先经TOM再经TIM进入基质。"},
      {id:"ch05_ppt_mcq_13",q:"核孔复合体的物质运输功能特点是（　）",o:["A. 只允许亲核蛋白入核，不允许RNA或蛋白出核","B. 双向运输，亲核蛋白（含NLS）入核、其他分子出核","C. 被动扩散，不耗能、无选择性","D. 只运输RNA出核，不运输蛋白质"],a:"B",e:"核孔复合体具有双向运输功能，含NLS的亲核蛋白入核，RNA和含NES的蛋白等出核。"},
      {id:"ch05_ppt_mcq_15",q:"关于核孔复合体的双功能，下列叙述正确的是（　）",o:["A. 所有蛋白质都能自由扩散通过核孔","B. 约40~60kDa以下的小分子物质可自由扩散出入核","C. 大分子不依赖NLS/NES即可主动转运","D. 离子和小分子代谢产物不能通过NPC"],a:"B",e:"核孔复合体允许小分子自由扩散，大分子则需NLS/NES介导的主动转运；约40~60kDa以下可自由通过。"},
      {id:"ch05_ppt_mcq_16",q:"线粒体基质蛋白的导入过程中，关于其N端导肽的叙述正确的是（　）",o:["A. 导肽与TOM结合后直接穿过外膜进入基质，不依赖TIM","B. 导肽位于N端，与TOM受体结合后经TIM进入基质并被切除","C. 导肽位于蛋白C端，进入基质后仍保留","D. 导肽位于N端，其切除发生在与TOM受体结合之前"],a:"B",e:"N端导肽与TOM受体识别，前体经TOM/TIM进入基质后导肽被切除。"},
      {id:"ch05_ppt_mcq_18",q:"线粒体前体蛋白被导入前，其在细胞质基质中的变化是（　）",o:["A. 与Hsp70结合并水解ATP，解折叠为松散结构","B. 与Hsp70结合后折叠得更紧密","C. Hsp70使其磷酸化后进入线粒体","D. 前体蛋白无需解折叠即可直接导入"],a:"A",e:"胞质Hsp70结合前体蛋白并水解ATP，使其保持解折叠状态，便于跨膜转运。"},
      {id:"ch05_ppt_mcq_19",q:"关于核定位信号(NLS)与核输出信号(NES)，下列叙述正确的是（　）",o:["A. NLS是引导蛋白入核的氨基酸序列","B. NLS引导核内蛋白出核","C. NES引导细胞质蛋白入核","D. NLS与NES均为脂类信号分子"],a:"A",e:"NLS引导蛋白入核，NES引导核内物质出核，二者均为氨基酸序列信号。"},
      {id:"ch05_ppt_mcq_21",q:"关于核蛋白（亲核蛋白）的叙述，正确的是（　）",o:["A. 在细胞核内合成并在核内发挥功能","B. 在细胞质中合成后进入细胞核内发挥功能","C. 在细胞质中合成并在细胞质中发挥功能","D. 合成后直接扩散入核，不依赖任何信号"],a:"B",e:"亲核蛋白在细胞质核糖体合成后，通过NLS介导进入细胞核发挥功能。"},
      {id:"ch05_ppt_mcq_22",q:"叶绿体蛋白的分选具有多层次性，下列符合其分选途径的是（　）",o:["A. 类囊体膜蛋白不需转运肽引导即可插入","B. 叶绿体基质蛋白导入后其转运肽被切除","C. 类囊体腔蛋白的转运肽被切割后即停止，不再跨膜","D. 叶绿体蛋白只能分选到叶绿体基质一个部位"],a:"B",e:"叶绿体基质蛋白经转运肽导入后信号被切除；类囊体蛋白还需第二段信号进一步分选。"},
      {id:"ch05_ppt_mcq_24",q:"定位于叶绿体类囊体腔的蛋白质，其转运肽的特点是（　）",o:["A. 只含一段导向细胞质的序列","B. 位于蛋白C端且不可切除","C. 分为两区：N端导向基质序列和导向类囊体腔序列","D. 直接导向线粒体基质"],a:"C",e:"类囊体腔蛋白的转运肽分两段：N端基质导向序列和后续类囊体腔导向序列。"},
      {id:"ch05_ppt_mcq_25",q:"NLS引导蛋白进入细胞核的机制中，正确的是（　）",o:["A. NLS被核输出受体识别，介导蛋白出核","B. NLS在发挥作用后被立即切除，只能使用一次","C. NLS被输入蛋白（importin）识别，介导货物经核孔入核","D. NLS直接为入核提供ATP"],a:"C",e:"NLS被importin识别形成复合体，经核孔进入细胞核；NLS通常不被切除，可重复使用。"},
      {id:"ch05_ppt_mcq_27",q:"亲核蛋白通过核孔复合体进入细胞核的过程是（　）",o:["A. 自由扩散，不需要NLS","B. 被动运输，但需NLS","C. 胞吞作用，形成囊泡入核","D. 主动运输过程，需要NLS且消耗能量"],a:"D",e:"亲核蛋白入核需要NLS、importin并消耗能量，属于主动转运过程。"},
      {id:"ch05_ppt_mcq_28",q:"关于核输出信号（NES），下列叙述正确的是（　）",o:["A. 引导胞质蛋白入核，通常富含碱性氨基酸","B. 位于蛋白质N端，出核后被切除","C. 引导核内物质输出细胞核，通常富含亮氨酸","D. 与NLS完全相同，二者可互换"],a:"C",e:"NES通常富含亮氨酸，被输出受体识别，介导核内物质输出细胞核。"},
      {id:"ch05_ppt_mcq_30",q:"关于Ran-GTP在核质运输中的作用，正确的是（　）",o:["A. Ran-GTP结合货物蛋白，使其进入核孔","B. Ran是ATP酶，结合ATP后释放货物","C. Ran-GTP（主要在核内）结合输入蛋白，使其释放货物蛋白","D. Ran-GTP使输入蛋白与货物结合更牢固"],a:"C",e:"核内高浓度Ran-GTP结合importin，使importin与货物蛋白解离并释放货物；Ran是GTP酶。"}
    ],
    ch06: [
      {id:"ch06_ppt_mcq_1",q:"细胞骨架是由蛋白纤维构成的网架体系，下列哪组属于其主要成分（　）",o:["A. 微管、微丝、核纤层","B. 微管、微丝、中间纤维","C. 微管、核糖体、中间纤维","D. 微丝、中心体、染色质"],a:"B",e:"细胞骨架主要由微管、微丝和中间纤维三类蛋白纤维构成。"},
      {id:"ch06_ppt_mcq_3",q:"关于微管蛋白上的两个GTP结合位点，下列叙述正确的是（　）",o:["A. α、β亚基的GTP位点均可水解GTP","B. β-tubulin上的E-site可交换并可水解GTP","C. E-site位于α-tubulin且不可交换","D. α-tubulin上的N-site可交换且可水解GTP"],a:"B",e:"β亚基上的E-site可交换GTP并可水解，α亚基上的N-site结合GTP但不可交换、不水解。"},
      {id:"ch06_ppt_mcq_4",q:"关于微管的极性，下列叙述正确的是（　）",o:["A. αβ二聚体头对头相接，两端完全等同","B. αβ二聚体头尾相接构成结构极性，正极聚合速率通常比负极快","C. 负极聚合速率比正极快","D. 微管无极性，两端聚合速率相同"],a:"B",e:"微管由αβ二聚体头尾相接形成结构极性，正极聚合速率通常快于负极。"},
      {id:"ch06_ppt_mcq_6",q:"紫杉醇(taxol)处理肝上皮细胞后微管组织被打乱，其作用机制是（　）",o:["A. 与微管蛋白结合并促进微管解聚，使微管消失","B. 促进微管蛋白水解GTP，加速微管的踏车运动","C. 与微管结合并稳定微管，抑制其解聚，打乱微管的正常动态与排布","D. 抑制微管组织中心复制，使微管无法成核"],a:"C",e:"紫杉醇结合并稳定微管、抑制解聚，使微管动态失衡，从而打乱微管组织。"},
      {id:"ch06_ppt_mcq_7",q:"微管结合蛋白(MAPs)是指（　）",o:["A. 位于微管组织中心、启动微管成核的γ-微管蛋白","B. 具有ATP酶活性、沿微管定向行走的马达蛋白","C. 能结合单体及多聚体状态的微管蛋白并调节微管功能的蛋白质","D. 构成微管壁的α/β微管蛋白异二聚体"],a:"C",e:"MAPs能结合微管蛋白单体或多聚体，调节微管的组装、稳定性和功能。"},
      {id:"ch06_ppt_mcq_9",q:"关于微管的功能，下列叙述正确的是（　）",o:["A. 微管不能作为膜泡运输的轨道","B. 鞭毛、纤毛轴心为“9+2”排列，靠相邻二联体相对滑动运动","C. 微管不参与维持细胞形态","D. 染色体向两极运动与纺锤体微管无关"],a:"B",e:"鞭毛和纤毛轴丝为9+2排列，运动由二联体微管滑动产生；微管还参与运输、形态维持和纺锤体运动。"},
      {id:"ch06_ppt_mcq_10",q:"植物细胞壁中纤维素微纤丝的定向沉积，其排列方向主要由什么决定（　）",o:["A. 细胞核的朝向","B. 胞内微管的排列方向","C. 高尔基体的位置","D. 微丝的排列方向"],a:"B",e:"植物细胞中微管排列方向指导纤维素微纤丝的定向沉积。"},
      {id:"ch06_ppt_mcq_12",q:"神经元轴突运输中，顺向运输和逆向运输分别由哪种马达蛋白驱动（　）",o:["A. 顺向与逆向运输均由kinesin驱动","B. 顺向运输由dynein驱动，逆向运输由kinesin驱动","C. 顺向与逆向运输均由dynein驱动","D. 顺向运输由kinesin驱动，逆向运输由dynein驱动"],a:"D",e:"kinesin通常介导微管正端方向的顺向运输，dynein介导负端方向的逆向运输。"},
      {id:"ch06_ppt_mcq_13",q:"关于鞭毛、纤毛的微管骨架及其运动，下列叙述正确的是（　）",o:["A. 其微管骨架具有显著的动态不稳定性","B. 运动由肌球蛋白沿微丝滑动驱动","C. 弯曲运动主要靠轴丝中dynein动力臂带动微管滑动","D. 每次运动后微管骨架完全解聚"],a:"C",e:"纤毛鞭毛轴丝中的dynein动力臂驱动相邻二联体微管滑动，产生弯曲运动，骨架保持稳定。"},
      {id:"ch06_ppt_mcq_15",q:"关于细胞骨架在细胞信号转导中的作用，下列叙述正确的是（　）",o:["A. 骨架蛋白可感受机械刺激并调节离子通道活性","B. 信号分子向核运输与骨架无关","C. 细胞骨架不参与信号分子的细胞定位","D. 细胞骨架与细胞凋亡无关"],a:"A",e:"细胞骨架可感受机械刺激、调节离子通道和信号分子定位，并参与凋亡等过程。"},
      {id:"ch06_ppt_mcq_16",q:"维持细胞形态并支撑轴突、微绒毛等特化突起的主要结构是（　）",o:["A. 细胞外被","B. 细胞骨架","C. 核被膜","D. 中心体"],a:"B",e:"细胞骨架维持细胞形态并支撑轴突、微绒毛等特化结构。"},
      {id:"ch06_ppt_mcq_18",q:"微管的基本亚基及其聚合方式是（　）",o:["A. 肌动蛋白单体双螺旋排列成中空管","B. α、β-微管蛋白异二聚体串成原纤维，多条围成中空微管","C. 由单一α微管蛋白聚合而成","D. 由中间纤维四聚体围成中空管"],a:"B",e:"微管由α/β微管蛋白异二聚体串成原纤维，通常13根原纤维围成中空微管。"},
      {id:"ch06_ppt_mcq_19",q:"微管生长的主要特点及负端状态是（　）",o:["A. tubulin亚基优先加到负端，正端锚定MTOC","B. tubulin亚基优先加到正端，负端相对稳定并常锚定在MTOC","C. 两端同时等速生长，无优先端","D. 正端稳定不动，负端最活跃"],a:"B",e:"微管蛋白优先加到正端，负端相对稳定并常锚定在微管组织中心(MTOC)。"},
      {id:"ch06_ppt_mcq_21",q:"关于微管特异性药物的作用，下列叙述正确的是（　）",o:["A. 紫杉醇促进微管聚合并稳定已聚合的微管","B. 秋水仙素促进微管聚合并稳定已聚合微管","C. 紫杉醇结合游离微管蛋白二聚体，阻止微管聚合","D. 秋水仙素与紫杉醇均能稳定微管"],a:"A",e:"紫杉醇促进微管聚合、稳定微管；秋水仙素结合微管蛋白并抑制微管聚合。"},
      {id:"ch06_ppt_mcq_22",q:"实验中微管结合蛋白(MAPs)可与微管“共纯化(co-purify)”，这一现象最直接说明（　）",o:["A. MAPs可水解ATP驱动微管滑动","B. MAPs与微管紧密结合，可随微管一起被分离出来","C. MAPs只结合游离的微管蛋白单体","D. MAPs是微管的组成亚基，决定微管的直径"],a:"B",e:"共纯化说明MAPs与微管紧密结合，能随微管一起被分离。"},
      {id:"ch06_ppt_mcq_24",q:"kinesin经kinesin受体结合囊泡后沿微管运输，其移动方向和能量来源是（　）",o:["A. 由微管正端走向负端，需GTP供能","B. 由微管负端走向正端，需ATP供能","C. 由微管正端走向负端，需ATP供能","D. 由微管负端走向正端，不需消耗能量"],a:"B",e:"kinesin沿微管由负端向正端运输，水解ATP供能。"},
      {id:"ch06_ppt_mcq_25",q:"真核细胞纤毛横切面的微管排列方式是（　）",o:["A. 13根原纤维呈纵向平行排列","B. 9组二联体微管，无中央微管","C. 外围9组二联体微管环绕中央2根单微管，即“9+2”","D. 外围9组单微管环绕中央2根二联体，即“9+2”"],a:"C",e:"运动纤毛横切面为9组二联体微管环绕中央2根单微管，即9+2排列。"},
      {id:"ch06_ppt_mcq_27",q:"细胞骨架的三类纤维是（　）",o:["A. 微丝、微管、中间纤维","B. 微丝、核纤层、胶原纤维","C. 微管、肌动蛋白、中心体","D. 中间纤维、纺锤体、质膜"],a:"A",e:"细胞骨架包括微丝、微管和中间纤维三类。"},
      {id:"ch06_ppt_mcq_28",q:"关于微管的形态与类型，下列叙述正确的是（　）",o:["A. 细胞中大部分为单管，由13根原纤维围成中空结构","B. 微管外径约7nm，由9根原纤维构成","C. 鞭毛、纤毛中的微管为三联体","D. 中心体和基体中的微管为二联体"],a:"A",e:"细胞中大部分微管为单管，由13根原纤维围成中空管；鞭毛纤毛为二联体，中心体基体为三联体。"},
      {id:"ch06_ppt_mcq_30",q:"下列微管结合蛋白与其功能对应正确的是（　）",o:["A. XMAP215促进微管解聚，tau促进微管切断","B. stathmin稳定微管，kinesin-13促进成核，katanin使微管成束","C. stathmin阻止微管组装，kinesin-13促进灾变，katanin切断微管","D. plectin切断微管，+TIPs结合微管负端"],a:"C",e:"stathmin阻止微管组装，kinesin-13促进微管灾变，katanin可切断微管。"}
    ],
    ch07: [
      {id:"ch07_ppt_mcq_1",q:"关于微丝的组成，下列叙述正确的是（　）",o:["A. 微丝又称肌动蛋白纤维，直径约7nm，由G-actin组装而成","B. 微丝直径约24nm，由微管蛋白异二聚体组装而成","C. β、γ-actin只存在于非肌细胞，α-actin在两类细胞均表达","D. 微丝由α-actin单一类型构成，仅存在于肌细胞"],a:"A",e:"微丝又称肌动蛋白纤维，直径约7nm，由球状肌动蛋白G-actin聚合形成。"},
      {id:"ch07_ppt_mcq_3",q:"关于微丝结合蛋白(ABP)的功能，下列叙述正确的是（　）",o:["A. 交联蛋白使多个微丝交联形成网络或束状结构","B. 封端蛋白可延长微丝并促进其生长","C. 单体隔离蛋白促进G-actin聚合为微丝","D. 割断蛋白稳定微丝结构"],a:"A",e:"交联蛋白可把多条微丝交联成网络或束状；封端蛋白抑制延伸，单体隔离蛋白阻止聚合，割断蛋白促进解聚。"},
      {id:"ch07_ppt_mcq_4",q:"关于微丝特异性药物的作用，下列叙述正确的是（　）",o:["A. 鬼笔环肽只与F-actin结合，稳定微丝、抑制解聚，可标记微丝","B. 细胞松弛素促进actin聚合并形成网络","C. 细胞松弛素可稳定微丝、抑制解聚","D. 鬼笔环肽只与G-actin结合"],a:"A",e:"鬼笔环肽特异结合F-actin并稳定微丝，可用于标记；细胞松弛素抑制微丝聚合。"},
      {id:"ch07_ppt_mcq_6",q:"圆柱形巨大藻类的胞质环流(cytoplasmic streaming)主要依赖（　）",o:["A. 微管与驱动蛋白的相互作用","B. 微丝与肌球蛋白的相互作用","C. 中间纤维的伸缩变形","D. 鞭毛的规律性摆动"],a:"B",e:"胞质环流主要依靠微丝与肌球蛋白相互作用产生流动。"},
      {id:"ch07_ppt_mcq_7",q:"关于依赖actin与myosin相互作用的收缩，下列叙述正确的是（　）",o:["A. 许多细胞运动(从细胞移动到细胞内成分运动)都依赖actin与myosin的相互作用","B. 心肌和平滑肌收缩与actin、myosin无关","C. 骨骼肌收缩与肌球蛋白无关","D. 只有骨骼肌收缩依赖actin与myosin的相互作用"],a:"A",e:"骨骼肌、心肌、平滑肌收缩及许多细胞运动均依赖actin与myosin相互作用。"},
      {id:"ch07_ppt_mcq_9",q:"关于肌肉收缩的兴奋-收缩偶联过程，下列顺序正确的是（　）",o:["A. 肌质网先回收Ca2+，再引起肌动蛋白与肌球蛋白结合","B. 神经冲动→肌膜去极化→肌质网释放Ca2+→解除Tm抑制→肌动蛋白与肌球蛋白结合","C. 肌钙蛋白直接水解ATP驱动粗细丝滑行","D. 横小管释放Ca2+，肌质网负责传导动作电位"],a:"B",e:"动作电位经横小管传至肌质网，引起Ca2+释放，Ca2+解除原肌球蛋白抑制，肌动蛋白与肌球蛋白结合滑动。"},
      {id:"ch07_ppt_mcq_10",q:"关于应力纤维(stress fiber)的叙述，下列正确的是（　）",o:["A. 属于中间纤维的一种","B. 由微丝沿细胞长轴排列并与质膜的黏着斑连接，在细胞形态建成与运动中起作用","C. 与质膜的黏着斑无关","D. 由微管沿细胞长轴排列构成"],a:"B",e:"应力纤维由微丝等组成，沿细胞长轴排列并与黏着斑连接，参与细胞形态建成和运动。"},
      {id:"ch07_ppt_mcq_12",q:"关于胞质分裂的收缩环(contractile ring)，下列叙述正确的是（　）",o:["A. 由微管和动力蛋白构成","B. 由微丝和肌球蛋白II在细胞膜下聚集形成，缢缩产生分裂沟","C. 仅由肌动蛋白构成，不含肌球蛋白","D. 收缩环与分裂沟方向无关"],a:"B",e:"收缩环由微丝和肌球蛋白II组成，位于细胞膜下，收缩产生分裂沟完成胞质分裂。"},
      {id:"ch07_ppt_mcq_13",q:"关于细菌中的MreB和Mbl，下列叙述正确的是（　）",o:["A. 它们与真核肌动蛋白无同源性，功能也不同","B. 它们是细菌中与真核肌动蛋白(actin)同源的蛋白，参与维持细胞形状","C. 它们是细菌的中间纤维蛋白","D. 它们是细菌中的微管蛋白，构成鞭毛"],a:"B",e:"MreB和Mbl是细菌中与真核肌动蛋白同源的蛋白，参与维持细胞形状。"},
      {id:"ch07_ppt_mcq_15",q:"下列微丝结合蛋白与其功能对应正确的是（　）",o:["A. profilin阻止组装，cofilin稳定微丝，gelsolin促延伸","B. thymosin加速延伸，profilin阻止组装","C. capping protein促进正端组装，tropomyosin解聚微丝","D. profilin结合亚基加速延伸，cofilin促解聚，gelsolin切断微丝"],a:"D",e:"profilin结合肌动蛋白亚基促进延伸，cofilin促进微丝解聚，gelsolin可切断微丝。"},
      {id:"ch07_ppt_mcq_16",q:"心肌细胞中构成细肌丝和粗肌丝的蛋白分别是（　）",o:["A. 肌动蛋白、肌球蛋白","B. 肌球蛋白、肌动蛋白","C. 微管蛋白、肌动蛋白","D. 角蛋白、肌球蛋白"],a:"A",e:"细肌丝主要由肌动蛋白构成，粗肌丝主要由肌球蛋白构成。"},
      {id:"ch07_ppt_mcq_18",q:"骨骼肌中肌质网(sarcoplasmic reticulum)的主要作用是（　）",o:["A. 合成ATP","B. 储存并释放神经递质","C. 调节细胞质中的Ca²⁺水平","D. 合成肌动蛋白"],a:"C",e:"肌质网特化储存和释放Ca2+，调节肌细胞质中Ca2+浓度。"},
      {id:"ch07_ppt_mcq_19",q:"培养成纤维细胞中应力纤维(stress fiber)的组成及功能是（　）",o:["A. 仅由微管构成，参与纺锤体的形成","B. 含actin、myosin、Tm、filamin等，经黏着斑参与黏附","C. 由中间纤维构成，抵抗机械张力","D. 由角蛋白构成，负责连接桥粒"],a:"B",e:"应力纤维含actin、myosin、原肌球蛋白和filamin等，经黏着斑参与细胞黏附与张力维持。"},
      {id:"ch07_ppt_mcq_21",q:"果蝇精母细胞胞质分裂时，F-actin浓集于何处（　）",o:["A. 细胞两极的中心体","B. 分裂沟内一个环形的赤道带","C. 细胞核的核纤层","D. 纺锤体两极的星射线"],a:"B",e:"胞质分裂时F-actin在分裂沟处浓集形成环形赤道带，构成收缩环。"},
      {id:"ch07_ppt_mcq_22",q:"关于微丝的极性，下列叙述正确的是（　）",o:["A. 肌动蛋白单体无极性，微丝也无极性","B. 微丝正极只能装配不能去装配","C. G-actin只加到微丝负极","D. 装配时头尾相接使微丝具极性，正极装配快、负极去装配快"],a:"D",e:"G-actin头尾相接使微丝具有极性，正极装配快，负极去装配快。"},
      {id:"ch07_ppt_mcq_24",q:"心肌肌球蛋白基因点突变（如Arg403→Gln）可导致（　）",o:["A. 家族性肥厚型心肌病，心房显著增大","B. 红细胞镰状化贫血","C. 囊性纤维化，肺部黏液增多","D. 血友病，凝血因子缺乏"],a:"A",e:"心肌肌球蛋白基因点突变可导致家族性肥厚型心肌病。"},
      {id:"ch07_ppt_mcq_25",q:"关于典型骨骼肌细胞（肌纤维）的结构描述，正确的是（　）",o:["A. 呈球形、单核、无横纹","B. 细胞核位于细胞中央，仅一个","C. 质膜称为肌质网，内含Ca2+","D. 圆柱形多核长细胞，胞质含成束肌原纤维"],a:"D",e:"骨骼肌纤维呈圆柱形、多核长细胞，胞质含成束肌原纤维；肌质网是特化的内质网。"},
      {id:"ch07_ppt_mcq_27",q:"血小板在凝血过程中由静止态变为伸出丝状伪足，其形态改变主要源于（　）",o:["A. 肌动蛋白细胞骨架的复杂重排","B. 微管的解聚与重装配","C. 中间纤维的大量降解","D. 细胞核染色质的凝集"],a:"A",e:"血小板激活伸出伪足主要依赖肌动蛋白细胞骨架的快速重排。"},
      {id:"ch07_ppt_mcq_28",q:"巨噬细胞伸出丝状伪足捕捉并吞噬细菌，该过程需要哪些结构协同（　）",o:["A. 仅靠细胞骨架即可完成","B. 细胞骨架、质膜与溶酶体协同","C. 仅靠质膜内吞，与细胞骨架无关","D. 仅靠溶酶体分泌消化酶即可"],a:"B",e:"巨噬细胞伸出伪足需肌动蛋白骨架驱动，吞噬后与溶酶体融合降解，涉及细胞骨架、质膜和溶酶体协同。"},
      {id:"ch07_ppt_mcq_30",q:"关于微丝的结构极性，下列叙述正确的是（　）",o:["A. (+)端又称尖头端，(−)端又称倒钩端","B. 微丝极性由微管蛋白决定","C. 微丝两端结构不同，分为(+)端(倒钩端)和(−)端(尖头端)","D. 微丝两端结构相同，不具有极性"],a:"C",e:"微丝两端结构不同，正端为倒钩端，负端为尖头端。"}
    ],
    ch08: [
      {id:"ch08_ppt_mcq_1",q:"关于中间纤维(IFs)的特点，下列叙述正确的是（　）",o:["A. 具有极性，装配过程需要GTP供能","B. 直径约10nm，单体为纤维状蛋白，装配不需要核苷酸","C. 所有真核细胞都必需，且能与核苷酸结合","D. 直径约7nm，单体为球形蛋白"],a:"B",e:"中间纤维直径约10nm，单体为纤维状蛋白，装配不需要核苷酸，也无极性。"},
      {id:"ch08_ppt_mcq_2",q:"中间纤维的组成蛋白具有组织特异性，下列对应关系正确的是（　）",o:["A. 神经胶质蛋白—上皮细胞；角蛋白—神经胶质细胞","B. 角蛋白—间质细胞；波形蛋白—上皮细胞","C. 核纤层蛋白—细胞质微丝；结蛋白—神经元","D. 结蛋白—肌细胞；神经丝蛋白—神经元轴突"],a:"D",e:"结蛋白主要分布于肌细胞，神经丝蛋白分布于神经元轴突；角蛋白在上皮细胞，波形蛋白在间质细胞。"},
      {id:"ch08_ppt_mcq_4",q:"关于中间纤维(IF)特点的叙述，正确的是（　）",o:["A. 由60多个基因编码，表达具严格组织特异性","B. 与微管一样具有内在极性","C. 直接参与细胞运动和伪足形成","D. 由单一微管蛋白tubulin聚合而成"],a:"A",e:"中间纤维由60多种基因编码，表达具有严格组织特异性，无极性，不直接驱动细胞运动。"},
      {id:"ch08_ppt_mcq_5",q:"关于中间纤维装配的叙述，正确的是（　）",o:["A. 一种IF由多种单体混合装配而成","B. 装配主干由球形单体堆叠而成","C. 两个亚基的α-螺旋区缠绕形成双股α超螺旋","D. 核纤层蛋白与IF蛋白无任何同源性"],a:"C",e:"中间纤维单体以α-螺旋区相互缠绕形成二聚体，进而反向平行组装成四聚体。"},
      {id:"ch08_ppt_mcq_6",q:"关于中间纤维结合蛋白(IFAP)的叙述，正确的是（　）",o:["A. IFAP只存在于上皮细胞且与分化无关","B. 网蛋白只能交联微管与微丝，不能连接中间丝","C. IFAP的判定标准是能水解ATP供能","D. 网蛋白可将波形蛋白纤维集束并与微管微丝交联"],a:"D",e:"网蛋白等IFAP可将中间纤维集束，并与微管、微丝交联，参与细胞骨架整体整合。"},
      {id:"ch08_ppt_mcq_8",q:"中间纤维在细胞连接与机械支持中的主要功能是（　）",o:["A. 直接产生收缩力驱动细胞运动","B. 参与桥粒、半桥粒连接，赋予细胞机械强度","C. 作为纺锤体主要成分牵引染色体","D. 催化ATP合成，为细胞供能"],a:"B",e:"中间纤维参与桥粒和半桥粒，连接细胞间或细胞与基质，提供机械强度。"},
      {id:"ch08_ppt_mcq_9",q:"关于中间纤维表达与细胞分化的关系，正确的是（　）",o:["A. 微管和微丝的组成蛋白在不同细胞中差异极大","B. 所有组织的中间纤维蛋白种类完全相同","C. 胚胎细胞IF按角蛋白、波形纤维蛋白、神经丝顺序替换","D. IF表达与细胞分化无直接关系"],a:"C",e:"胚胎发育和细胞分化过程中中间纤维表达具有阶段性，如角蛋白、波形蛋白、神经丝等按顺序出现。"},
      {id:"ch08_ppt_mcq_10",q:"新月柄杆菌素(crescentin)的研究提示（　）",o:["A. 原核细胞不存在任何细胞骨架蛋白","B. 它属于微管蛋白家族成员","C. 原核细胞已具有含真核中间纤维结构域的蛋白","D. 它属于肌动蛋白家族成员"],a:"C",e:"新月柄杆菌素含真核中间纤维样结构域，提示原核细胞也具有中间纤维相关骨架蛋白。"},
      {id:"ch08_ppt_mcq_12",q:"根据中间丝蛋白的类型与组织分布，下列对应正确的是（　）",o:["A. 核纤层蛋白—核膜下","B. 角蛋白—神经细胞","C. 神经丝蛋白—上皮细胞","D. 结蛋白—上皮细胞"],a:"A",e:"核纤层蛋白位于核膜内侧下方；角蛋白在上皮细胞，神经丝在神经细胞，结蛋白在肌细胞。"},
      {id:"ch08_ppt_mcq_13",q:"中间纤维组装的基本亚单位（四聚体）是如何形成的（　）",o:["A. 两条单体反向平行形成二聚体","B. 两条单体同向平行形成二聚体","C. 两个异源二聚体首尾相连而成","D. 两个二聚体反向平行缔合成四聚体"],a:"D",e:"两个中间纤维二聚体以反向平行、半重叠方式缔合成四聚体，四聚体是组装的基本亚单位。"},
      {id:"ch08_ppt_mcq_14",q:"单根中间纤维被拉伸3倍以上且拉伸段变细，提示其变形机制是（　）",o:["A. 纤维被拉断成两段","B. 亚基被降解","C. 亚基之间可相互滑动","D. 纤维被重新组装"],a:"C",e:"中间纤维拉伸时变细而不易断裂，说明亚基之间可相互滑动，具有高抗张性。"},
      {id:"ch08_ppt_mcq_15",q:"关于核纤层(nuclear lamina)，下列叙述正确的是（　）",o:["A. 位于核膜内层下方，由lamin蛋白构成纤维网络","B. 由肌动蛋白和肌球蛋白构成","C. 位于质膜下方，形成收缩环","D. 由微管蛋白聚合而成"],a:"A",e:"核纤层位于核膜内层下方，由核纤层蛋白(lamin)构成纤维网络，支撑核膜和染色质。"},
      {id:"ch08_ppt_mcq_17",q:"培养上皮细胞中相邻细胞的角蛋白纤维通过什么结构间接相连（　）",o:["A. 紧密连接","B. 间隙连接","C. 黏着斑","D. 桥粒（desmosome）"],a:"D",e:"相邻上皮细胞的角蛋白纤维通过桥粒间接相连，形成机械连续的细胞网络。"},
      {id:"ch08_ppt_mcq_18",q:"关于神经丝(neurofilaments)与胶质纤维(glial filaments)的描述，正确的是（　）",o:["A. 二者均位于细胞核内","B. 前者位于神经细胞轴突，后者位于胶质细胞且光滑少横桥","C. 二者均为微管，具有动态不稳定性","D. 前者由角蛋白构成，后者由结蛋白构成"],a:"B",e:"神经丝位于神经细胞轴突，胶质纤维位于胶质细胞且表面光滑、横桥少，二者均属中间纤维。"},
      {id:"ch08_ppt_mcq_19",q:"中间纤维四聚体不具极性的结构原因是（　）",o:["A. 单体呈球形，本身无方向性","B. 组装过程消耗ATP改变了方向","C. 两个二聚体以反向平行方式排列，指向相反","D. 四聚体由三条单体随机缠绕而成"],a:"C",e:"两个二聚体反向平行排列，使四聚体两端结构对称，因而不具极性。"},
      {id:"ch08_ppt_mcq_21",q:"关于细胞骨架的马达蛋白与特异性药物，对应正确的是（　）",o:["A. 微管—肌球蛋白，药物为细胞松弛素B","B. 微丝—驱动蛋白，药物为秋水仙素","C. 微管—驱动蛋白/动力蛋白，药物为秋水仙素/紫杉醇","D. 中间纤维—动力蛋白，药物为鬼笔环肽"],a:"C",e:"微管的马达蛋白为驱动蛋白和动力蛋白，特异药物有秋水仙素、紫杉醇；微丝药物为细胞松弛素和鬼笔环肽。"},
      {id:"ch08_ppt_mcq_22",q:"皮肤上皮细胞中含量丰富的中间纤维是（　）",o:["A. 角蛋白","B. 波形蛋白","C. 神经纤维蛋白","D. 核纤层蛋白(lamin)"],a:"A",e:"皮肤上皮细胞中含量最丰富的中间纤维是角蛋白。"},
      {id:"ch08_ppt_mcq_23",q:"中间纤维的组装层次依次是（　）",o:["A. 二聚体→四聚体→原纤维→成熟纤维","B. 单体→微管→原纤维→成熟纤维","C. 三聚体→原纤维→微管→成熟纤维","D. 四聚体→二聚体→原纤维→成熟纤维"],a:"A",e:"中间纤维装配顺序为二聚体→四聚体→原纤维→成熟纤维。"},
      {id:"ch08_ppt_mcq_25",q:"关于中间纤维动态装配特点的叙述，正确的是（　）",o:["A. 细胞内游离的IF单体数量很多","B. 不表现典型脚踏车行为，也不需要ATP/GTP","C. 必须水解ATP才能完成装配","D. IF是静态结构，从不组装去组装"],a:"B",e:"中间纤维装配不需要ATP/GTP，不表现典型踏车行为，但并非完全静态。"},
      {id:"ch08_ppt_mcq_26",q:"细胞周期中核纤层的动态变化是（　）",o:["A. 分裂期核纤层蛋白去磷酸化，核被膜解体","B. 核纤层在整个细胞周期中始终完整不变","C. 分裂期核纤层蛋白磷酸化解聚，核被膜崩解","D. 间期核纤层解聚，分裂期重新组装"],a:"C",e:"分裂期核纤层蛋白被磷酸化而解聚，核被膜崩解；分裂末期去磷酸化并重新组装。"}
    ],
    ch09: [
      {id:"ch09_ppt_mcq_1",q:"细胞周期调控的正调控与负调控机制分别是（　）",o:["A. 正调控为检验点，负调控为CDKs/cyclins","B. 正调控为CDKs/cyclins，负调控为检验点","C. 正、负调控均由检验点完成","D. 正、负调控均由CDKs/cyclins完成"],a:"B",e:"CDKs/cyclins提供推动周期运行的正调控，检验点起负调控和监控作用。"},
      {id:"ch09_ppt_mcq_3",q:"关于细胞周期检验点(checkpoint)的叙述，正确的是（　）",o:["A. 检验点是细胞周期的引擎，驱动周期运行","B. 检验点蛋白多不参与正常周期事件，异常时才被动员","C. 检验点在DNA损伤时促进细胞继续分裂","D. 检验点只存在于G1期"],a:"B",e:"检验点蛋白在正常周期中多不活跃，遇到DNA损伤、未完成复制等异常时被动员，阻止周期继续。"},
      {id:"ch09_ppt_mcq_4",q:"MPF是指由下列哪两者组成的复合物（　）",o:["A. cyclin D与CDK4","B. DNA聚合酶与PCNA","C. cyclin B与CDK1","D. p53与p21"],a:"C",e:"MPF（成熟促进因子）由cyclin B与CDK1组成。"},
      {id:"ch09_ppt_mcq_6",q:"关于CDK激酶，下列叙述正确的是（　）",o:["A. 与cyclin结合并以cyclin为调节亚基才表现蛋白激酶活性","B. cyclin是CDK的催化亚基，直接催化底物磷酸化","C. 芽殖酵母中存在多种功能各异的CDK","D. 裂殖酵母中不含任何CDK"],a:"A",e:"CDK是催化亚基，cyclin是调节亚基；二者结合后CDK才具有蛋白激酶活性。"},
      {id:"ch09_ppt_mcq_7",q:"驱动细胞周期的“引擎”CDK活性受多方面调控，不包括下列哪项（　）",o:["A. cyclin结合","B. Cdk磷酸化状态","C. Cdk抑制物(CKI)","D. 核糖体的组装"],a:"D",e:"CDK活性主要受cyclin结合、磷酸化/去磷酸化和CKI抑制等调控，核糖体组装不属于直接调控机制。"},
      {id:"ch09_ppt_mcq_9",q:"关于细胞周期检验点的作用，下列叙述正确的是（　）",o:["A. 检验点是细胞分裂能否进行的基本条件","B. 检验点确保各时相事件有序、全部完成并与外界环境因素相联系","C. 检验点与基因和基因组的稳定性无关","D. 检验点只存在于G1期，其他时相没有"],a:"B",e:"检验点保证各时相事件按序完成，并监测DNA损伤、复制完成、纺锤体连接等，维持基因组稳定。"},
      {id:"ch09_ppt_mcq_10",q:"M期细胞与间期细胞融合诱导PCC现象说明（　）",o:["A. 间期细胞质中含有促凝集因子","B. 染色质凝集与细胞质因子无关","C. PCC是DNA复制异常的结果","D. M期细胞质中存在使染色质提前凝集的因子(MPF)"],a:"D",e:"M期细胞质含MPF等因子，可使间期细胞染色质提前凝集，形成早熟染色体凝集(PCC)。"},
      {id:"ch09_ppt_mcq_12",q:"直接驱动哺乳动物细胞周期进程的主要CDK是（　）",o:["A. Cdk7、Cdk8、Cdk9、Cdk10","B. Cdk3、Cdk5、Cdk11、Cdk8","C. PCTAIRE、PFTAIRE、PITSLRE、CHED","D. Cdk1、Cdk2、Cdk4、Cdk6"],a:"D",e:"哺乳动物细胞周期主要驱动CDK为Cdk1、Cdk2、Cdk4和Cdk6，分别与不同cyclin配合。"},
      {id:"ch09_ppt_mcq_13",q:"只有当所有染色体都连接纺锤体后APC才有活性，其机制是（　）",o:["A. Mad2激活APC，促进后期提前启动","B. Mad2与Cdc20结合抑制APC，染色体连接后Mad2解离解除抑制","C. Cdc20降解Mad2后APC被激活","D. Cdk1抑制securin从而激活APC"],a:"B",e:"未连接纺锤体的染色体使Mad2与Cdc20结合抑制APC；全部连接后Mad2解离，APC被激活。"},
      {id:"ch09_ppt_mcq_15",q:"下列哪项是G2检验点主要监控的内容（　）",o:["A. 营养与生长因子是否充足","B. 染色体是否附着于纺锤体","C. 细胞大小与DNA复制是否完成","D. DNA是否发生损伤"],a:"C",e:"G2/M检验点主要监控细胞大小、DNA复制是否完成以及DNA损伤。"},
      {id:"ch09_ppt_mcq_16",q:"将各期人细胞与M期细胞融合诱导早熟染色体凝集，S期细胞的染色质表现为（　）",o:["A. 细单线状","B. 粉末状或颗粒状","C. 双线染色体","D. 环状"],a:"B",e:"S期染色质正在复制，与M期细胞融合后呈粉末状或颗粒状PCC。"},
      {id:"ch09_ppt_mcq_18",q:"关于CDK1活性的调节，下列叙述正确的是（　）",o:["A. CDK1活性与cyclin B含量无关","B. cyclin B始终大量存在且不被降解","C. CDK1活性首先依赖于cyclin B含量的积累并与其结合","D. CDK1只在G1期具有活性"],a:"C",e:"CDK1活性依赖cyclin B积累并结合形成MPF，cyclin B降解后CDK1失活。"},
      {id:"ch09_ppt_mcq_19",q:"关于细胞周期各时相的叙述，正确的是（　）",o:["A. S期主要合成ATP和RNA","B. 细胞周期长短的差别主要在G1期","C. G2期是DNA合成期","D. M期只进行核分裂，不含胞质分裂"],a:"B",e:"不同细胞周期长短差异主要在G1期；S期合成DNA和组蛋白，M期包括核分裂和胞质分裂。"},
      {id:"ch09_ppt_mcq_21",q:"早熟染色体凝集(PCC)中，M期细胞质使G1期细胞发生的变化是（　）",o:["A. 核膜增厚，染色体完全解凝","B. 核膜回缩进入内质网而消失，染色体部分凝集","C. 细胞立即完成DNA复制","D. 细胞质分裂提前完成"],a:"B",e:"G1期细胞与M期细胞融合后，核膜回缩消失，染色质部分凝集形成细单线状PCC。"},
      {id:"ch09_ppt_mcq_22",q:"关于CDK对细胞周期的调控，下列叙述正确的是（　）",o:["A. 所有cyclin-CDK复合物在整个周期持续保持高活性","B. 不同cyclin与不同CDK结合，在不同时期表现活性","C. 一种CDK只能结合一种cyclin且活性恒定","D. CDK活性高低与细胞周期时相无关"],a:"B",e:"不同cyclin在特定时相积累并与相应CDK结合，使CDK活性呈周期性变化。"},
      {id:"ch09_ppt_mcq_24",q:"关于细胞周期各时相的物质合成，下列叙述正确的是（　）",o:["A. 组蛋白在G2期合成","B. G1期完成全部DNA复制","C. M期大量合成ATP为S期作准备","D. S期合成DNA，新的组蛋白也在此期合成"],a:"D",e:"S期完成DNA复制并合成新的组蛋白，形成核小体。"},
      {id:"ch09_ppt_mcq_25",q:"关于DNA损伤后检验点的反应，下列叙述正确的是（　）",o:["A. 损伤细胞一定立即进入S期","B. G1期检验点阻止损伤细胞进入S期，并启动DNA修复","C. 检验点只存在于M期","D. 损伤后细胞必然直接坏死，不进行修复"],a:"B",e:"DNA损伤会激活G1期检验点，阻止细胞进入S期并启动修复；修复失败可诱导凋亡。"},
      {id:"ch09_ppt_mcq_27",q:"芽殖酵母和裂殖酵母细胞周期调控的共同特点是（　）",o:["A. 都有多种CDK且各自对应一种cyclin","B. 都不需要cyclin即可发挥激酶活性","C. 都只有一种CDK，其活性由不同cyclin控制","D. 都以cyclin B为细胞周期中唯一的周期蛋白"],a:"C",e:"芽殖酵母和裂殖酵母均主要只有一种CDK，通过与不同cyclin结合调控不同时相。"},
      {id:"ch09_ppt_mcq_28",q:"在裂殖酵母MPF活化中，Wee1激酶和Cdc25磷酸酶的作用分别是（　）",o:["A. Wee1加抑制性磷酸，Cdc25去除该磷酸","B. Wee1去除抑制性磷酸，Cdc25加上磷酸","C. 两者都通过磷酸化激活MPF","D. 两者都通过去磷酸化抑制MPF"],a:"A",e:"Wee1激酶给CDK1加上抑制性磷酸，Cdc25磷酸酶去除该磷酸，从而激活MPF。"},
      {id:"ch09_ppt_mcq_30",q:"细胞周期检验点(checkpoint)的主要作用是（　）",o:["A. 加速带损伤DNA细胞的增殖","B. 直接降解所有细胞周期蛋白","C. 阻止带有损伤DNA的细胞继续进入细胞周期","D. 只在细胞分裂末期起作用"],a:"C",e:"检验点监控DNA损伤、复制和纺锤体连接等，阻止异常细胞继续进入下一时相。"}
    ],
    ch10: [
      {id:"ch10_ppt_mcq_1",q:"关于细胞通讯，下列叙述正确的是（　）",o:["A. 细胞间或细胞内精确高效接收信息并级联放大，引起相应反应","B. 细胞通讯仅指神经细胞之间的信息传递","C. 细胞通讯只引起快速生理反应，不影响基因活动","D. 单细胞生物不存在任何形式的细胞通讯"],a:"A",e:"细胞通讯是细胞接收信号后经转导级联放大并产生反应，可快可慢；单细胞生物也有通讯。"},
      {id:"ch10_ppt_mcq_3",q:"下列信号分子中，属于旁分泌（局部介质）的是（　）",o:["A. 胰岛素、肾上腺素、甲状腺素","B. 生长因子、前列腺素、NO","C. 乙酰胆碱等神经递质","D. 类固醇激素"],a:"B",e:"生长因子、前列腺素和NO等通过局部扩散作用于邻近靶细胞，属于旁分泌。"},
      {id:"ch10_ppt_mcq_4",q:"关于气体信号分子（如NO、CO）进入细胞的方式，下列叙述正确的是（　）",o:["A. 可自由扩散进入细胞","B. 需与膜受体结合后经G蛋白进入","C. 通过主动运输逆浓度进入","D. 通过胞饮作用进入"],a:"A",e:"NO、CO为脂溶性小分子，可自由扩散穿过细胞膜。"},
      {id:"ch10_ppt_mcq_6",q:"关于NO信号分子的叙述，正确的是（　）",o:["A. 是亲水性大分子，不能通过细胞膜","B. 半衰期很长，可远距离运输发挥作用","C. 具脂溶性，可快速扩散透过细胞膜作用于邻近靶细胞","D. 主要由红细胞大量产生"],a:"C",e:"NO为脂溶性小分子，半衰期短，可快速扩散到邻近靶细胞发挥作用。"},
      {id:"ch10_ppt_mcq_7",q:"关于三类细胞膜表面受体的叙述，正确的是（　）",o:["A. G蛋白偶联受体是单次跨膜蛋白","B. 酶联受体本身不具有酶活性","C. 离子通道受体需G蛋白偶联才能发挥作用","D. 离子通道偶联受体反应快，常见于可兴奋细胞突触信号传递"],a:"D",e:"离子通道偶联受体直接门控通道，反应快，见于神经肌肉等可兴奋细胞。"},
      {id:"ch10_ppt_mcq_9",q:"关于G蛋白偶联受体信号转导中的异三聚体G蛋白，叙述正确的是（　）",o:["A. 其激活与失活通过亚基的磷酸化与去磷酸化实现","B. 由单一多肽链组成，分子量约20～30kDa","C. 由α、β、γ三个亚基组成，α亚基具有内在的GTP水解酶活性","D. 结合GTP时为静止态，结合GDP时为激活态"],a:"C",e:"异三聚体G蛋白由α、β、γ组成，α亚基具GTP酶活性；结合GTP为激活态，结合GDP为失活态。"},
      {id:"ch10_ppt_mcq_10",q:"下列哪项不属于细胞通讯的基本过程（　）",o:["A. 信号分子的合成与释放","B. 信号分子运输至靶细胞","C. 靶细胞识别受体并转导信号","D. 靶细胞随机吞噬信号分子"],a:"D",e:"细胞通讯包括信号合成释放、运输、受体识别和信号转导，不包括随机吞噬信号分子。"},
      {id:"ch10_ppt_mcq_12",q:"下列全部属于常见胞内第二信使的一组是（　）",o:["A. ATP、ADP、AMP、腺苷","B. 胰岛素、胰高血糖素、肾上腺素","C. GDP、GTP、NAD+、FAD","D. cAMP、cGMP、IP3、Ca2+"],a:"D",e:"cAMP、cGMP、IP3和Ca2+是常见胞内第二信使。"},
      {id:"ch10_ppt_mcq_13",q:"关于受体化学本质的叙述，正确的是（　）",o:["A. 绝大多数受体是蛋白质且多为糖蛋白，少数为糖脂","B. 所有受体都是核酸","C. 受体均位于细胞膜表面","D. 促甲状腺素受体由纯脂质构成"],a:"A",e:"绝大多数受体是蛋白质（多为糖蛋白），少数为糖脂；受体可位于膜表面或细胞内。"},
      {id:"ch10_ppt_mcq_15",q:"关于G蛋白偶联受体的叙述，正确的是（　）",o:["A. 七次跨膜，与信号分子结合后通过G蛋白激活下游效应器","B. 单次跨膜，受体本身即具酶活性","C. 属于细胞内受体","D. 与配体结合后直接进入细胞核"],a:"A",e:"GPCR为七次跨膜受体，与配体结合后通过激活异三聚体G蛋白调节下游效应器。"},
      {id:"ch10_ppt_mcq_16",q:"关于视紫红质信号通路的叙述，正确的是（　）",o:["A. 光激活视紫红质使cGMP升高，阳离子通道开放","B. 视紫红质属于酶联受体，本身具激酶活性","C. 光激活视紫红质使cGMP水平下降，阳离子通道关闭，膜超极化","D. 视紫红质激活导致视杆细胞膜去极化"],a:"C",e:"光激活视紫红质，激活转导蛋白和磷酸二酯酶，cGMP下降，阳离子通道关闭，膜超极化。"},
      {id:"ch10_ppt_mcq_18",q:"细胞外信号改变靶细胞行为可快可慢，下列属于快速反应的是（　）",o:["A. 调控基因表达促进细胞分化","B. 离子通道开放、代谢酶活性改变","C. 促进细胞增殖","D. 诱导细胞长期分化"],a:"B",e:"离子通道开放、代谢酶活性改变属于快速反应，不依赖基因表达。"},
      {id:"ch10_ppt_mcq_19",q:"下列信号分子中属于亲水性、不能自由穿过细胞膜的是（　）",o:["A. 多肽类激素","B. 类固醇激素","C. 甲状腺素","D. 视黄酸（类维生素A）"],a:"A",e:"多肽类激素亲水，不能自由穿过细胞膜，需作用于膜受体；类固醇、甲状腺素和视黄酸为脂溶性。"},
      {id:"ch10_ppt_mcq_21",q:"温度与机械压力被感知并转化为神经冲动的机制，主要涉及（　）",o:["A. 通过G蛋白偶联受体产生cAMP","B. 通过胞吞将刺激物摄入神经元","C. 通过DNA转录变化直接产生冲动","D. 离子通道被物理刺激门控，将物理信号转换为电信号"],a:"D",e:"温度和机械刺激可门控离子通道，将物理信号转换为电信号。"},
      {id:"ch10_ppt_mcq_22",q:"视杆细胞受弱光刺激后，胞内cGMP水平及膜电位的变化是（　）",o:["A. cGMP升高，细胞膜超极化","B. cGMP降低，细胞膜超极化","C. cGMP升高，细胞膜去极化","D. cGMP降低，细胞膜去极化"],a:"B",e:"弱光激活视紫红质通路使cGMP降低，阳离子通道关闭，膜超极化。"},
      {id:"ch10_ppt_mcq_24",q:"关于信号分子与受体关系的叙述，正确的是（　）",o:["A. 同一信号分子在不同细胞可引起不同生理效应","B. 信号与受体严格一对一，一种信号只有一种受体","C. 受体与配体结合只靠非特异性疏水作用","D. 不同受体在同一细胞应答结果一定相同"],a:"A",e:"同一信号分子在不同细胞因受体亚型、下游通路不同可产生不同效应；信号与受体并非严格一对一。"},
      {id:"ch10_ppt_mcq_25",q:"Furchgott实验发现，乙酰胆碱扩张血管的前提是（　）",o:["A. 血管平滑肌细胞完整","B. 血管内皮细胞完整","C. 血液中存在高浓度NO","D. 血管神经末梢完整"],a:"B",e:"Furchgott发现乙酰胆碱扩张血管依赖完整血管内皮细胞释放EDRF（NO）。"},
      {id:"ch10_ppt_mcq_27",q:"关于G蛋白偶联受体(GPCR)的结构特征，下列叙述正确的是（　）",o:["A. 七次跨膜，是最大的膜受体家族之一","B. 单次跨膜","C. 是细胞内受体","D. 不含跨膜结构域"],a:"A",e:"GPCR具有七次跨膜结构，是最大的膜受体家族之一。"},
      {id:"ch10_ppt_mcq_28",q:"乙酰胆碱使心肌细胞K+通道开放、膜超极化的过程中，直接打开K+通道的是（　）",o:["A. 激活的腺苷酸环化酶","B. 激活的βγ亚基","C. 激活的α亚基","D. 激活的PKA"],a:"B",e:"乙酰胆碱激活Gi，Gβγ亚基直接结合并打开K+通道，使心肌细胞膜超极化。"},
      {id:"ch10_ppt_mcq_30",q:"Ignarro证明EDRF本质的实验依据是（　）",o:["A. EDRF可自身分解为硝酸根","B. EDRF与前列环素结构相同","C. EDRF与NO作用于血红蛋白的吸收曲线位移完全相同","D. EDRF能激活腺苷酸环化酶"],a:"C",e:"Ignarro等证明EDRF与NO对血红蛋白吸收光谱的影响一致，从而确定EDRF本质为NO。"}
    ],
    ch11: [
      {id:"ch11_ppt_mcq_1",q:"以腺苷酸环化酶为效应器的cAMP-PKA信号通路，其反应链是（　）",o:["A. 激素→受体酪氨酸激酶→Ras→cAMP→PKA","B. 激素→受体→磷脂酶C→IP3→Ca2+","C. 激素→G蛋白偶联受体→G蛋白→腺苷酸环化酶→cAMP→PKA→基因调控蛋白","D. 激素→受体→鸟苷酸环化酶→cGMP→PKG"],a:"C",e:"cAMP-PKA通路：配体结合GPCR，激活G蛋白和腺苷酸环化酶，产生cAMP并激活PKA，进而调节靶蛋白和基因表达。"},
      {id:"ch11_ppt_mcq_3",q:"酶联受体传导的信号主要与下列哪项有关（　）",o:["A. 血糖的快速分解","B. 细胞生长、分裂繁殖","C. 肌肉收缩","D. 视觉光信号感受"],a:"B",e:"酶联受体主要调控细胞生长、增殖、分化和存活等过程。"},
      {id:"ch11_ppt_mcq_4",q:"关于细胞内Ca2+的分布，叙述正确的是（　）",o:["A. 静息时胞质Ca2+高于细胞外液","B. Ca2+浓度过高与细胞死亡无关","C. 胞内钙库浓度低于胞质溶胶","D. 静息时胞质溶胶Ca2+低于10-7M，ER等钙库浓度高"],a:"D",e:"静息时胞质游离Ca2+极低（<10^-7 M），内质网和线粒体等钙库浓度高，细胞外液也高。"},
      {id:"ch11_ppt_mcq_6",q:"关于钙调素(CaM)的叙述，正确的是（　）",o:["A. 是细胞膜上的Ca2+通道","B. 存在于真核细胞胞质，Ca2+浓度升高时与其形成复合物","C. 只存在于原核细胞中","D. 本身即为一种蛋白激酶"],a:"B",e:"CaM广泛存在于真核细胞胞质，Ca2+升高时结合Ca2+形成复合物并调节靶蛋白；它本身不是激酶。"},
      {id:"ch11_ppt_mcq_7",q:"关于细胞信号转导的收敛、发散与crosstalking，叙述正确的是（　）",o:["A. 收敛的典型例子是受体酪氨酸激酶信号转导","B. 发散指同一信号经受体作用后分成几条不同途径传播","C. 收敛指同一信号分成多条途径分别传递","D. 信号通路彼此独立，相互之间不存在crosstalking"],a:"B",e:"发散是同一信号经受体后分成多条途径传播；收敛是不同信号汇聚于同一效应；通路间存在交叉对话。"},
      {id:"ch11_ppt_mcq_9",q:"肝脏、肌肉细胞应答肾上腺素、胰高血糖素时，cAMP-PKA通路的作用是（　）",o:["A. 经腺苷酸环化酶产生cAMP，激活PKA使特定蛋白磷酸化，分解糖原生成葡萄糖","B. 直接分解糖原，无需PKA参与","C. 抑制腺苷酸环化酶，减少cAMP生成","D. 使cAMP直接进入细胞核调控基因转录"],a:"A",e:"肾上腺素/胰高血糖素激活Gs-腺苷酸环化酶-cAMP-PKA通路，PKA磷酸化并激活糖原分解相关酶，促进糖原分解。"},
      {id:"ch11_ppt_mcq_10",q:"关于肌醇磷脂信号通路中DAG与IP3的作用，正确的是（　）",o:["A. DAG留在膜上激活PKC，IP3促进内质网释放Ca2+","B. 两者都留在膜上激活PKC","C. DAG促进内质网释放Ca2+，IP3留在膜上激活PKC","D. 两者都进入胞质促进Ca2+释放"],a:"A",e:"磷脂酶C水解PIP2生成DAG和IP3；DAG留在膜上激活PKC，IP3扩散至胞质促进内质网释放Ca2+。"},
      {id:"ch11_ppt_mcq_12",q:"真核细胞将胞质游离Ca2+维持在极低水平的主要方式是（　）",o:["A. 让Ca2+自由扩散进入细胞核储存","B. 将Ca2+转化为不溶钙盐沉淀于胞质","C. 靠胞质内游离Ca2+自然降解","D. 将Ca2+主动泵出胞质到细胞外"],a:"D",e:"细胞通过质膜钙泵和Na+/Ca2+交换器将Ca2+主动排出，并将Ca2+泵入内质网等钙库，维持胞质低钙。"},
      {id:"ch11_ppt_mcq_13",q:"钙调蛋白（CaM）发挥调节作用的结构基础是（　）",o:["A. 含1个Ca2+结合位点，以酶活性直接水解靶蛋白","B. 含4个Ca2+结合位点，结合Ca2+后环绕靶蛋白螺旋改变其活性","C. 是一种GTP结合蛋白，通过GTP水解调节靶蛋白","D. 位于线粒体内膜，通过传递电子调节靶蛋白"],a:"B",e:"CaM含4个Ca2+结合位点，结合Ca2+后构象改变，环绕靶蛋白螺旋并调节其活性。"},
      {id:"ch11_ppt_mcq_15",q:"Notch受体激活后进入细胞核发挥作用的物质是（　）",o:["A. 整条Notch受体","B. 胞内段NICD","C. β-catenin","D. Ran-GTP"],a:"B",e:"Notch与配体结合后经蛋白酶切割释放胞内段NICD，NICD入核调控基因表达。"},
      {id:"ch11_ppt_mcq_16",q:"在多细胞动物以cAMP为第二信使的信号通路中，PKA的激活方式是（　）",o:["A. cAMP结合PKA的催化亚基使其磷酸化","B. cAMP结合PKA的调节亚基，释放催化亚基","C. cAMP使PKA的调节亚基磷酸化后激活","D. cAMP促进PKA基因转录出更多PKA"],a:"B",e:"cAMP结合PKA调节亚基，使催化亚基解离释放并激活。"},
      {id:"ch11_ppt_mcq_18",q:"关于受体酪氨酸激酶(RTK)亚家族的描述，正确的是（　）",o:["A. 所有RTK的胞外配体结合域和配体完全相同","B. RTK亚家族间无任何结构相似性","C. RTK不属于酶联受体","D. 不同RTK可依胞外配体结合结构域等差异分为若干亚家族"],a:"D",e:"RTK可依据胞外配体结合域等结构差异分为多个亚家族，各亚家族配体不同。"},
      {id:"ch11_ppt_mcq_19",q:"细胞内Ca2+调控概览中，细胞排出Ca2+并维持低胞质钙依靠（　）",o:["A. 靠细胞核大量吸收Ca2+以降低胞质浓度","B. 质膜钙泵与Na+/Ca2+交换器排钙，内质网和线粒体作钙库","C. 仅靠线粒体钙库储存，质膜不参与","D. 仅靠内质网钙泵，与质膜无关"],a:"B",e:"质膜钙泵和Na+/Ca2+交换器排出Ca2+，内质网和线粒体等作为钙库参与维持低胞质钙。"},
      {id:"ch11_ppt_mcq_21",q:"哺乳动物主要信号转导通路简图概括了下列哪些通路（　）",o:["A. 仅RTK-Ras-MAPK通路","B. 仅核受体介导的基因表达通路","C. 仅G蛋白偶联受体通路","D. RTK-Ras-MAPK通路及G蛋白、第二信使(cAMP、IP3/DAG、Ca2+)通路"],a:"D",e:"主要信号通路包括RTK-Ras-MAPK通路以及G蛋白偶联受体介导的cAMP、IP3/DAG和Ca2+等通路。"},
      {id:"ch11_ppt_mcq_22",q:"NF-κB通路中，使NF-κB得以入核的关键事件是（　）",o:["A. IκB被磷酸化并降解","B. cAMP升高","C. K+外流","D. β-catenin入核"],a:"A",e:"NF-κB通常与IκB结合留在胞质；IκB被磷酸化泛素化降解后，NF-κB释放并入核。"},
      {id:"ch11_ppt_mcq_24",q:"关于蛋白激酶C(PKC)的特性，正确的是（　）",o:["A. 未受刺激时游离于胞质，DAG和Ca2+共同作用后成为质膜结合蛋白","B. 是一种能与DNA直接结合的转录因子","C. 始终结合在质膜上，无需DAG和Ca2+","D. 只磷酸化靶蛋白的酪氨酸残基"],a:"A",e:"PKC静息时多在胞质，DAG和Ca2+共同作用后转位到质膜并被激活，磷酸化靶蛋白丝/苏氨酸残基。"},
      {id:"ch11_ppt_mcq_25",q:"受体酪氨酸激酶(RTK)被配体激活的关键步骤是（　）",o:["A. 受体使cAMP磷酸化而被激活","B. 受体二聚化并相互磷酸化(自磷酸化)","C. 受体单体化后与G蛋白结合","D. 受体被蛋白酶切割释放胞内域"],a:"B",e:"配体结合诱导RTK二聚化，胞内激酶域相互自磷酸化而被激活。"},
      {id:"ch11_ppt_mcq_27",q:"肾上腺素使肝细胞血糖升高时，PKA对糖原代谢的调节是（　）",o:["A. 激活糖原磷酸化酶激酶，抑制糖原合成酶","B. 同时激活糖原磷酸化酶激酶和糖原合成酶","C. 对两者均无影响","D. 抑制糖原磷酸化酶激酶，激活糖原合成酶"],a:"A",e:"PKA磷酸化激活糖原磷酸化酶激酶、抑制糖原合成酶，从而促进糖原分解并抑制糖原合成。"},
      {id:"ch11_ppt_mcq_28",q:"蛋白激酶C(PKC)的活化依赖于（　）",o:["A. 仅cAMP升高","B. Ca2+与DAG两者同时升高","C. 仅cGMP升高","D. IP3单独作用"],a:"B",e:"PKC活化需要Ca2+和DAG共同作用，DAG使其结合膜，Ca2+促进其激活。"},
      {id:"ch11_ppt_mcq_30",q:"在肾上腺素刺激骨骼肌糖原分解的级联中，被PKA磷酸化激活的是（　）",o:["A. 糖原磷酸化酶激酶(GPK)","B. 糖原合成酶","C. Gs蛋白α亚基","D. 腺苷酸环化酶"],a:"A",e:"PKA磷酸化激活糖原磷酸化酶激酶，进而激活糖原磷酸化酶促进糖原分解；糖原合成酶则被抑制。"}
    ],
    ch12: [
      {id:"ch12_ppt_mcq_1",q:"细胞衰老在文献中的英文表述是（　）",o:["A. contact inhibition","B. Hayflick limitation","C. cell senescence（细胞衰老）","D. apoptosis"],a:"C",e:"细胞衰老的英文表述为cell senescence；apoptosis为细胞凋亡。"},
      {id:"ch12_ppt_mcq_3",q:"关于线粒体DNA（mtDNA）突变与衰老，叙述正确的是（　）",o:["A. mtDNA突变可减少自由基堆积，延缓衰老进程","B. mtDNA有组蛋白保护且修复系统完善，不易发生突变","C. 催化mtDNA复制的DNA聚合酶γ具有校正功能，复制错误率低","D. mtDNA裸露于基质缺乏蛋白保护，DNA聚合酶γ无校正功能，易突变"],a:"D",e:"mtDNA裸露在基质中、缺乏组蛋白保护，DNA聚合酶γ无校正功能，复制错误率高，易积累突变。"},
      {id:"ch12_ppt_mcq_4",q:"关于端粒与端粒时钟学说，叙述正确的是（　）",o:["A. 端粒位于染色体着丝粒区，保证姐妹染色单体分离","B. 端粒是染色体末端富含鸟嘌呤的短串联重复序列，由端粒酶合成添加","C. 端粒DNA由DNA聚合酶连续复制合成，不依赖端粒酶","D. 端粒随细胞分裂逐渐延长，导致细胞永生化"],a:"B",e:"端粒位于染色体末端，是富含G的短串联重复序列，由端粒酶延伸维持；随分裂逐渐缩短。"},
      {id:"ch12_ppt_mcq_6",q:"关于caspase（天冬氨酸特异性半胱氨酸蛋白酶）的叙述，正确的是（　）",o:["A. 相当于线虫中的ced-9，主要抑制凋亡","B. 属丝氨酸蛋白酶，在底物赖氨酸残基之后切割","C. 活性依赖催化位点的半胱氨酸，在底物天冬氨酸残基之后切割","D. 激活后可将细胞内所有蛋白完全降解"],a:"C",e:"caspase活性依赖催化位点半胱氨酸，在天冬氨酸残基后切割底物，是凋亡的关键执行分子。"},
      {id:"ch12_ppt_mcq_7",q:"caspase激活后作用于多种底物，下列对应关系正确的是（　）",o:["A. 切割核纤层蛋白使核纤层解体、核被膜浓缩","B. 切割黏着斑激酶FAK促进细胞与基质黏着","C. 切割核纤层蛋白导致细胞膜流动性增强","D. 切割iCAD后抑制核酸酶活性，保护DNA"],a:"A",e:"caspase切割核纤层蛋白使核纤层解体、染色质浓缩；切割FAK使细胞脱离基质；切割iCAD释放CAD降解DNA。"},
      {id:"ch12_ppt_mcq_9",q:"关于自噬，下列叙述正确的是（　）",o:["A. 自噬体是单层膜","B. 自噬体与溶酶体融合降解内容物","C. 自噬只在病理条件下发生","D. 自噬与营养状态无关"],a:"B",e:"自噬体为双层膜，与溶酶体融合形成自噬溶酶体降解内容物；自噬可生理发生并受营养状态调节。"},
      {id:"ch12_ppt_mcq_10",q:"1958年Leonard Hayflick的重要发现是（　）",o:["A. 细胞衰老由细胞外的环境因素决定","B. 大多数正常体细胞只能进行有限次数的分裂，即Hayflick界限","C. 体细胞在体外培养条件下能够无限增殖","D. 癌变细胞与正常细胞一样具有有限的增殖能力"],a:"B",e:"Hayflick发现正常二倍体细胞体外分裂次数有限，称为Hayflick界限。"},
      {id:"ch12_ppt_mcq_12",q:"端粒DNA序列是染色体三个功能元件之一，另外两个是（　）",o:["A. 内含子和外显子","B. 复制起点和着丝粒","C. 核糖体和中心体","D. 组蛋白和核小体"],a:"B",e:"染色体三个功能元件是复制起点、着丝粒和端粒。"},
      {id:"ch12_ppt_mcq_13",q:"关于细胞凋亡与坏死的形态学区别，正确的是（　）",o:["A. 凋亡细胞膜完整并形成凋亡小体，坏死细胞膜失去完整性而破裂","B. 凋亡时细胞膜失去完整性，坏死时细胞膜完整","C. 凋亡时溶酶体破坏，坏死时溶酶体完整","D. 凋亡引起严重炎症，坏死无炎症反应"],a:"A",e:"凋亡时细胞膜保持完整并形成凋亡小体，不引起炎症；坏死时细胞膜破裂、内容物外溢并引起炎症。"},
      {id:"ch12_ppt_mcq_15",q:"免疫反应的两大类是（　）",o:["A. 主动免疫和被动免疫","B. 细胞免疫和体液免疫","C. 天然免疫和人工免疫","D. 固有免疫和适应性免疫"],a:"D",e:"免疫反应分为固有免疫和适应性免疫两大类。"},
      {id:"ch12_ppt_mcq_16",q:"关于Hayflick界限，下列叙述正确的是（　）",o:["A. 细胞衰老由细胞质而非细胞核决定","B. 改善培养条件可使正常二倍体细胞无限增殖","C. 物种寿命与培养细胞的传代次数呈负相关","D. 培养的正常二倍体细胞增殖能力有限，衰老由细胞核决定"],a:"D",e:"正常二倍体细胞增殖能力有限，细胞衰老主要由细胞核决定，物种寿命与传代次数正相关。"},
      {id:"ch12_ppt_mcq_18",q:"关于端粒酶的叙述，正确的是（　）",o:["A. 是一种DNA聚合酶，以DNA为模板合成端粒DNA","B. 是核糖核蛋白复合物，以自身RNA为模板逆转录合成端粒DNA","C. 正常体细胞端粒酶活性很高，故端粒不缩短","D. 生殖细胞和癌细胞内端粒酶活性很低或缺失"],a:"B",e:"端粒酶是核糖核蛋白复合物，以自身RNA为模板逆转录合成端粒DNA；正常体细胞活性低，生殖细胞和癌细胞活性高。"},
      {id:"ch12_ppt_mcq_19",q:"凋亡细胞不损伤邻近细胞、不引起炎症的原因是（　）",o:["A. 细胞碎裂成凋亡小体，不把内容物喷涌到细胞外","B. 凋亡细胞迅速释放大量溶酶体酶","C. 凋亡细胞直接破裂使胞浆外溢","D. 凋亡细胞诱导强烈的免疫反应"],a:"A",e:"凋亡细胞形成膜包被的凋亡小体，被吞噬清除，不释放内容物，因而不引起炎症。"},
      {id:"ch12_ppt_mcq_21",q:"外源凋亡途径中，TRADD、FADD等接头蛋白通过什么结构与死亡受体结合（　）",o:["A. 死亡结构域(death domain)","B. SH2结构域","C. 锌指结构","D. SH3结构域"],a:"A",e:"TRADD、FADD等接头蛋白通过死亡结构域与死亡受体胞内段结合，形成DISC。"},
      {id:"ch12_ppt_mcq_22",q:"下列属于衰老细胞特点的是（　）",o:["A. 细胞周期负调节因子如p21表达下调","B. 细胞质膜胆固醇/磷脂比值降低，流动性增强","C. 线粒体体积缩小但数量增多","D. 细胞不可逆地停止分裂，β-半乳糖苷酶活性升高"],a:"D",e:"衰老细胞不可逆地停止分裂，衰老相关β-半乳糖苷酶活性升高，p21等负调节因子表达上调。"},
      {id:"ch12_ppt_mcq_24",q:"关于端粒与端粒酶的叙述，正确的是（　）",o:["A. 端粒缩短会直接损伤编码区","B. 端粒酶以自身RNA为模板逆转录出端粒DNA","C. 端粒酶是普通DNA聚合酶，可从头合成DNA","D. 端粒酶以DNA为模板合成端粒DNA"],a:"B",e:"端粒酶以自身RNA为模板逆转录合成端粒DNA，延长染色体末端端粒重复序列。"},
      {id:"ch12_ppt_mcq_25",q:"细胞凋亡的概念是（　）",o:["A. 细胞随机裂解的病理过程","B. 由外界损伤导致的被动细胞死亡","C. 细胞因缺氧而发生的肿胀破裂","D. 一个主动的、由基因决定的自动结束生命的过程"],a:"D",e:"细胞凋亡是主动的、由基因决定的有序死亡过程，与被动坏死不同。"},
      {id:"ch12_ppt_mcq_27",q:"在外源凋亡途径中，DISC指的是（　）",o:["A. 动力蛋白诱导复合体","B. 死亡诱导信号复合体","C. 死亡抑制复合体","D. DNA损伤诱导复合体"],a:"B",e:"DISC即死亡诱导信号复合体，由死亡受体、接头蛋白和procaspase-8等组成。"},
      {id:"ch12_ppt_mcq_28",q:"端粒酶延伸端粒的机制是（　）",o:["A. 切除端粒重复序列以缩短染色体","B. 结合母链5′端，以DNA为模板添加AACCC重复","C. 直接连接两个DNA片段，无需模板","D. 结合母链3′端，以自身RNA为模板添加TTGGGG重复"],a:"D",e:"端粒酶结合DNA母链3′端，以自身RNA为模板添加端粒重复序列（如TTGGGG）。"},
      {id:"ch12_ppt_mcq_30",q:"教材图18-5b(MBoC)通常用于说明凋亡的哪一内容（　）",o:["A. 端粒酶延伸端粒的过程","B. 细胞周期G1/S转换","C. 凋亡caspase的级联激活或线粒体途径","D. 细胞坏死的形态变化"],a:"C",e:"该图通常展示凋亡信号转导中caspase级联激活或线粒体途径。"}
    ],
    ch13: [
      {id:"ch13_ppt_mcq_1",q:"具有转移能力的肿瘤称为（　）",o:["A. 良性肿瘤","B. 原位癌","C. 恶性肿瘤","D. 息肉"],a:"C",e:"具有浸润和转移能力的肿瘤称为恶性肿瘤；良性肿瘤通常不转移。"},
      {id:"ch13_ppt_mcq_3",q:"下列致瘤病毒与所诱导肿瘤的对应关系，正确的是（　）",o:["A. EBV——宫颈癌","B. RSV——白血病","C. HTLV——肉瘤","D. HPV——宫颈癌"],a:"D",e:"HPV与宫颈癌相关；EBV与伯基特淋巴瘤/鼻咽癌相关，RSV诱导肉瘤，HTLV与成人T细胞白血病相关。"},
      {id:"ch13_ppt_mcq_4",q:"肿瘤抑制基因促进癌症发生的方式是（　）",o:["A. 其存在或激活","B. 其缺失或失活","C. 其点突变激活","D. 其过量表达"],a:"B",e:"抑癌基因功能缺失或失活后，细胞增殖失控，促进肿瘤发生；原癌基因则通过激活或过表达致癌。"},
      {id:"ch13_ppt_mcq_6",q:"关于癌基因与原癌基因的关系，正确的是（　）",o:["A. 癌基因是正常细胞基因组固有的基因","B. 原癌基因由癌基因突变而来","C. 两者是同一基因的不同名称","D. 癌基因多由原癌基因突变而来"],a:"D",e:"原癌基因是正常细胞基因组固有的基因，癌基因多由原癌基因突变或异常表达而来。"},
      {id:"ch13_ppt_mcq_7",q:"目前p53基因治疗面临的主要问题是（　）",o:["A. 野生型p53不能抑制肿瘤生长","B. 载体不能高效地将替代基因传递到肿瘤细胞","C. 病毒无法感染培养细胞","D. p53会使正常细胞癌变"],a:"B",e:"p53基因治疗的主要瓶颈是载体递送效率不足，难以高效将野生型p53导入肿瘤细胞。"},
      {id:"ch13_ppt_mcq_9",q:"与正常子宫颈鳞状上皮细胞相比，癌变（浸润前癌）细胞最显著的形态改变是（　）",o:["A. 核质比显著降低","B. 细胞核变小且形状一致","C. 细胞完全失去细胞核","D. 核质比显著升高，可达1:1"],a:"D",e:"癌细胞核增大、核质比显著升高，可达1:1左右，常伴核形态不规则。"},
      {id:"ch13_ppt_mcq_10",q:"该页说明致癌物引起基因改变的方式是（　）",o:["A. 致癌物只改变染色体数目","B. 所有致癌物都只引起基因缺失","C. 每种致癌物都引起一种不同的碱基置换","D. 致癌物不改变DNA的序列"],a:"C",e:"不同致癌物可诱导不同类型的碱基置换或DNA损伤，导致原癌基因激活或抑癌基因失活。"},
      {id:"ch13_ppt_mcq_12",q:"关于Rb基因与视网膜母细胞瘤，叙述正确的是（　）",o:["A. Rb基因只需一个拷贝突变即可引发肿瘤","B. Rb是原癌基因，其过度表达导致视网膜母细胞瘤","C. 视网膜母细胞瘤由Rb蛋白过量表达引起","D. Rb是首个被发现的抑癌基因，两个拷贝均丢失致视网膜细胞过度增殖"],a:"D",e:"Rb是首个被发现的抑癌基因，需两个拷贝均失活才导致视网膜母细胞瘤。"},
      {id:"ch13_ppt_mcq_13",q:"原癌基因转变为癌基因的途径可包括（　）",o:["A. 只能通过染色体数目加倍","B. 必须丢失两个等位基因","C. 只能通过病毒感染","D. 改变蛋白编码区或改变其表达"],a:"D",e:"原癌基因可通过点突变改变蛋白编码区，或通过扩增、染色体易位、启动子改变等改变表达而成为癌基因。"},
      {id:"ch13_ppt_mcq_15",q:"巴氏涂片(Pap smear)检测宫颈癌的细胞取材方式是（　）",o:["A. 抽取外周血细胞","B. 穿刺骨髓","C. 收集尿液沉淀细胞","D. 刮取子宫颈表面细胞"],a:"D",e:"巴氏涂片通过刮取子宫颈表面细胞进行细胞学检查，用于宫颈癌筛查。"},
      {id:"ch13_ppt_mcq_16",q:"阳光紫外线导致DNA损伤的主要形式是（　）",o:["A. 相邻胸腺嘧啶形成二聚体","B. 嘌呤环开环","C. 磷酸二酯键断裂","D. 碱基甲基化"],a:"A",e:"紫外线主要诱导相邻胸腺嘧啶形成嘧啶二聚体，造成DNA损伤。"},
      {id:"ch13_ppt_mcq_18",q:"关于Rb蛋白调控G1/S转换的机制，叙述正确的是（　）",o:["A. Rb直接结合DNA，启动S期相关基因的转录","B. G1期Rb结合E2F阻止转录，Rb被Cdk磷酸化后释放E2F启动S期基因表达","C. E2F被Rb磷酸化后激活，促进S期基因表达","D. Rb蛋白始终抑制E2F，细胞因而不能进入S期"],a:"B",e:"G1期Rb结合E2F抑制转录；Cyclin-CDK磷酸化Rb后释放E2F，启动S期基因表达。"},
      {id:"ch13_ppt_mcq_19",q:"下列均属原癌基因编码产物类别，其中myc属于（　）",o:["A. 核内转录因子","B. 生长因子","C. 受体酪氨酸激酶","D. G蛋白"],a:"A",e:"myc编码核内转录因子；生长因子如sis，受体酪氨酸激酶如EGFR，G蛋白如Ras。"},
      {id:"ch13_ppt_mcq_21",q:"下列关于癌细胞基本特征的描述，错误的是（　）",o:["A. 具有较高端粒酶活性而“永生”","B. 体外培养仍保留正常接触抑制","C. 常出现非整倍体等染色体异常","D. 细胞间黏着降低并具浸润性"],a:"B",e:"癌细胞丧失接触抑制，可在培养皿中多层堆叠生长，并具浸润转移能力。"},
      {id:"ch13_ppt_mcq_22",q:"基因的稳定性主要取决于下列哪一过程（　）",o:["A. DNA复制速度","B. 转录效率","C. DNA修复","D. 翻译保真度"],a:"C",e:"DNA修复系统能纠正复制和损伤导致的DNA错误，是维持基因稳定性的关键。"},
      {id:"ch13_ppt_mcq_24",q:"G1–S期转换（限制点）调控中，E2F转录因子被释放是由于（　）",o:["A. Cyclin D–CDK4/6磷酸化RB","B. p16抑制CDK4/6","C. CDK1-cyclinB磷酸化RB","D. p53被降解"],a:"A",e:"Cyclin D–CDK4/6磷酸化Rb，使E2F释放并启动S期基因转录。"},
      {id:"ch13_ppt_mcq_25",q:"在原癌基因产物对应关系中，myc编码的蛋白属于（　）",o:["A. 转录因子","B. 生长因子","C. G蛋白","D. 受体酪氨酸激酶"],a:"A",e:"myc编码核内转录因子，参与细胞增殖和周期调控。"},
      {id:"ch13_ppt_mcq_27",q:"正常细胞在培养皿中长满单层后停止分裂的现象称为（　）",o:["A. 锚定依赖","B. 接触抑制","C. 血清依赖","D. 密度梯度离心"],a:"B",e:"正常细胞长满单层后停止分裂的现象称为接触抑制；癌细胞丧失接触抑制。"},
      {id:"ch13_ppt_mcq_28",q:"关于HPV感染与宫颈癌，下列描述正确的是（　）",o:["A. 所有HPV感染均在2年内发展为癌","B. 病毒DNA整合入宿主细胞DNA是恶变的关键","C. HPV只感染宫颈表层已分化细胞","D. 病毒感染后即刻形成浸润癌"],a:"B",e:"高危型HPV的DNA整合入宿主基因组，导致E6/E7持续表达，是宫颈癌恶变的关键事件。"},
      {id:"ch13_ppt_mcq_30",q:"转基因小鼠实验中的“癌基因协同作用”说明（　）",o:["A. 任一癌基因单独即可稳定致瘤","B. 癌基因只与化学致癌物协同致癌","C. 癌基因协同作用与肿瘤发生无关","D. 单个癌基因往往不足以致瘤，需多个癌基因协同"],a:"D",e:"肿瘤发生常需多个癌基因激活和抑癌基因失活的协同作用，单个癌基因往往不足以致瘤。"}
    ]
  };
  function enrichChapterTestFromPPT(ch) {
    var t = ch && ch.chapterTest; if (!t) return;
    t.adv = (ch.jyq || []).filter(function (q) { return q && q.kind === "mcq" && q.o && q.o.length; }).map(function (q) { return Object.assign({}, q, { kind: "mcq" }); });
    var ov = CELL_EXAM_MCQ_OVERRIDE[ch.id];
    if (ov && t.mcq) t.mcq.forEach(function (q) { ov.forEach(function (r) { if (r.id === q.id) { Object.assign(q, r); q.oe = null; } }); });
    ["term", "short"].forEach(function (kind) {
      t[kind] = t[kind] || [];
      var limit = 3, have = {}, need = Math.max(0, limit - t[kind].length);
      t[kind].forEach(function (q) { have[q.id] = 1; });
      var pool = (ch[kind] || []).map(function (q, i) { return { q: q, i: i }; })
        .filter(function (x) { return x.q && x.q.id && !have[x.q.id]; })
        .sort(function (a, b) { return pptMustRank(b.q) - pptMustRank(a.q) || a.i - b.i; });
      pool.slice(0, need).forEach(function (x) {
        var q = Object.assign({}, x.q);
        if (!q.knowledge) q.knowledge = kind === "term" ? (q.def || q.term || "") : (q.a || q.q || "");
        t[kind].push(q);
      });
    });
  }
  function renderChapterTest(cid, ch) {
    enrichChapterTestFromPPT(ch);
    var t = ch.chapterTest;
    if (!t) return null;
    var counts = { mcq: (t.mcq || []).length, adv: (t.adv || []).length, judge: (t.judge || []).length, fill: (t.fill || []).length, term: (t.term || []).length, short: (t.short || []).length, calc: (t.calc || []).length };
    var total = counts.mcq + counts.adv + counts.judge + counts.fill + counts.term + counts.short + counts.calc;
    if (!total) return null;
    var sec = el("section", "chapter-test"); sec.id = "chapter-test";
    sec.appendChild(el("h2", "", "📝 本章章节测试（老师PPT重点 · 按题型分类）"));
    sec.appendChild(el("p", "hint", "按老师PPT逐页考点 + 教材深度题出题；共 " + total + " 题。答错自动进入错题本。"));
    var prev = CHAPTER_TEST_MODE; CHAPTER_TEST_MODE = true;
    var box = el("details", "test-wrap"); box.open = false;
    box.appendChild(el("summary", "", "展开本章章节测试（" + total + " 题）"));
    function ut(node) { if (node && node.id) node.id = "ut_" + node.id; return node; }
    var no = 0;
    function hn(text) { return el("h3", "", ["一", "二", "三", "四", "五", "六", "七"][no++] + "、" + text); }
    if (counts.mcq) { box.appendChild(hn("选择题（老师PPT逐页考点）")); t.mcq.forEach(function (q, i) { box.appendChild(ut(renderMCQ(cid, q, i + 1))); }); }
    if (counts.adv) { box.appendChild(hn("进阶真题（各校考研题 · 提高区分度）")); t.adv.forEach(function (q, i) { box.appendChild(ut(renderMCQ(cid, q, i + 1))); }); }
    if (counts.judge) { box.appendChild(hn("判断题（老师PPT重点）")); t.judge.forEach(function (q, i) { box.appendChild(ut(renderJudge(cid, q, i + 1))); }); }
    if (counts.fill) { box.appendChild(hn("填空题（老师PPT重点）")); t.fill.forEach(function (q, i) { box.appendChild(ut(renderFill(cid, q, i + 1))); }); }
    if (counts.term) { box.appendChild(hn("名词解释（教材深度题）")); t.term.forEach(function (q, i) { box.appendChild(ut(renderSelf(cid, q, i + 1, "term"))); }); }
    if (counts.short) { box.appendChild(hn("简答题（教材深度题）")); t.short.forEach(function (q, i) { box.appendChild(ut(renderSelf(cid, q, i + 1, "short"))); }); }
    if (counts.calc) { box.appendChild(hn("论述 / 推导 / 计算题（教材深度题）")); t.calc.forEach(function (q, i) { box.appendChild(ut(renderSelf(cid, q, i + 1, "calc"))); }); }
    CHAPTER_TEST_MODE = prev;
    sec.appendChild(box);
    var bar = el("div", "navbtns");
    var wb = el("button", "navbtn", "📕 打开本章错题本"); wb.onclick = function () { openWrongDrawer(cid, ch); }; bar.appendChild(wb);
    var top = el("a", "navbtn", "↑ 回到本章开头"); top.href = "#main"; top.style.cssText = "width:auto;display:inline-block;text-decoration:none"; bar.appendChild(top);
    sec.appendChild(bar);
    var tshost = el("div", "statsbox chapter-test-stats"); tshost.id = "chapter-test-stats";
    sec.appendChild(tshost);
    function drawStats() { renderChapterTestStats(cid, ch, tshost); }
    drawStats(); window.__refreshChapterTestStats = drawStats;
    return sec;
  }
  function renderAfterClass(cid, ch) {
    var sh = ch.short || [], ca = ch.calc || [], te = ch.term || [];
    var sec = el("section"); sec.id = "afterclass";
    sec.appendChild(el("h2", "", "📚 课后习题（简答 / 论述 / 名词解释）"));
    var total = sh.length + ca.length + te.length + (ch.jyq || []).length;
    var box = el("div", "statsbox");
    box.innerHTML = '<p class="hint" style="margin:0">先自己<b>默写</b>答案，再展开「参考答案 / 踩分点」核对——<b>主观题必须自己输出才算真正消化</b>。本章共 ' + total + ' 题。</p>';
    sec.appendChild(box);
    function block(id, title, arr, kind) {
      if (!arr.length) return;
      var h = el("h3", "", title); h.id = id; sec.appendChild(h);
      arr.forEach(function (q, i) { sec.appendChild(renderSelf(cid, q, i + 1, kind)); });
    }
    block("afterclass-term", "一、名词解释（含踩分点）", te, "term");
    block("afterclass-short", "二、简答题", sh, "short");
    block("afterclass-calc", "三、论述 / 实验 / 计算题", ca, "calc");
    var jyq = ch.jyq || [];
    if (jyq.length) {
      var hj = el("h3", "", "四、姜益泉《辅导与习题集》（各校真题 / 课后题）"); hj.id = "afterclass-jyq"; sec.appendChild(hj);
      [["mcq", "选择题"], ["judge", "判断题"], ["fill", "填空题"], ["short", "简答 / 问答"]].forEach(function (kk) {
        var arr = jyq.filter(function (x) { return (x.kind || "short") === kk[0]; });
        if (!arr.length) return;
        sec.appendChild(el("h4", "", kk[1] + "（" + arr.length + " 题）"));
        arr.forEach(function (q, i) {
          var node = kk[0] === "mcq" ? renderMCQ(cid, q, i + 1)
            : kk[0] === "judge" ? renderJudge(cid, q, i + 1)
              : kk[0] === "fill" ? renderFill(cid, q, i + 1)
                : renderSelf(cid, q, i + 1, "short");
          if (q.doubt) {
            var w = el("div", "doubtwrap");
            w.appendChild(el("div", "doubtbadge", "⚠ 原书答案存疑，以下解析按事实说明（请对照原书核对）"));
            w.appendChild(node);
            sec.appendChild(w);
          } else sec.appendChild(node);
        });
      });
    }
    if (!total && !jyq.length) sec.appendChild(el("p", "empty", "本章暂无课后习题。"));
    return sec;
  }

  /* ================= 章末通关测（随机客观题，≥80% 通过） ================= */
  function renderChapterExam(cid, ch) {
    var host = el("div", "statsbox"); host.id = "chexam";
    function pool() {
      var arr = [];
      ch.modules.forEach(function (m) {
        (m.mcq || []).forEach(function (q) { arr.push({ k: "mcq", q: q }); });
        (m.judge || []).forEach(function (q) { arr.push({ k: "judge", q: q }); });
        (m.fill || []).forEach(function (q) { arr.push({ k: "fill", q: q }); });
      });
      return arr;
    }
    function isCorrect(it) {
      var q = it.q, r;
      if (it.k === "mcq") { r = mcqStore(cid)[q.id]; return r && r.last === String(q.a); }
      if (it.k === "judge") { r = judgeStore(cid)[q.id]; return r && r.last === String(q.a); }
      r = fillStore(cid)[q.id]; return r && fuzzyMatch(q.a, r.last);
    }
    function draw() {
      var p = passedGet(cid), n = pool().length;
      host.innerHTML =
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">' +
        '<h3 style="margin:0">🏁 本章通关测 <span class="hint">随机 20 题 · 正确率 ≥80% 通过</span></h3>' +
        '<span class="pill" id="chexamBadge"></span></div>' +
        '<p class="hint" style="margin:6px 0">从本章选择题 / 判断题 / 填空题（共 ' + n + ' 题）中随机抽 20 题，交卷后自动统计。达标后本章标记「已通关」。</p>' +
        '<button class="navbtn" style="width:auto;margin:0" id="chexamStart">开始通关测</button>' +
        '<div id="chexamBody"></div>';
      var badge = host.querySelector("#chexamBadge");
      if (p && p.passed) badge.innerHTML = "✅ 已通关（最佳 " + (p.best != null ? p.best : p.pct) + "%）";
      else if (p) badge.innerHTML = "未通关（上次 " + p.pct + "%）";
      else badge.textContent = "未开始";
      host.querySelector("#chexamStart").onclick = start;
    }
    function start() {
      var all = pool();
      if (all.length < 5) { alert("本章客观题不足，无法进行通关测。"); return; }
      for (var i = all.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = all[i]; all[i] = all[j]; all[j] = t; }
      var picks = all.slice(0, 20);
      var body = host.querySelector("#chexamBody"); body.innerHTML = "";
      host.querySelector("#chexamStart").disabled = true;
      picks.forEach(function (it, i) {
        var wrap = el("div", "ex-item");
        wrap.appendChild(el("div", "ex-num", "第 " + (i + 1) + " 题 · " + ({ mcq: "选择", judge: "判断", fill: "填空" }[it.k])));
        var c = it.k === "mcq" ? renderMCQ(cid, it.q, i + 1) : (it.k === "judge" ? renderJudge(cid, it.q, i + 1) : renderFill(cid, it.q, i + 1));
        wrap.appendChild(c); body.appendChild(wrap);
      });
      var bar = el("div", "ex-bar"); var bs = el("button", "navbtn", "📋 交卷判分");
      bs.onclick = function () { submit(picks); }; bar.appendChild(bs); body.appendChild(bar);
    }
    function submit(picks) {
      var ok = 0; picks.forEach(function (it) { if (isCorrect(it)) ok++; });
      var n = picks.length, pct = Math.round(ok * 100 / n);
      var prev = passedGet(cid) || {};
      var best = Math.max(pct, prev.best || 0);
      var passed = pct >= 80 || !!prev.passed;
      passedSet(cid, { score: ok, n: n, pct: pct, best: best, passed: passed, ts: Date.now() });
      var badge = host.querySelector("#chexamBadge");
      if (badge) badge.innerHTML = passed ? ("✅ 已通关（最佳 " + best + "%）") : ("未通关（上次 " + pct + "%）");
      var box = el("div", "statsbox");
      box.innerHTML = '<h3 style="margin:0">📊 成绩</h3><p>正确 <b>' + ok + " / " + n + "</b>（" + pct + "%）" +
        (pct >= 80 ? '　<span style="color:#1a7f37;font-weight:700">✅ 通过（≥80%）</span>' : '　<span style="color:#b42318">未通过，建议复习后重测</span>') +
        '</p><button class="navbtn" style="width:auto;margin:0" id="chexamAgain">🔁 重新测一次</button>';
      host.querySelector("#chexamBody").appendChild(box);
      host.querySelector("#chexamAgain").onclick = function () { draw(); start(); };
    }
    draw();
    return host;
  }

  /* ================= wrong book (chapter drawer) ================= */
  function openWrongDrawer(cid, ch) {
    var old = document.getElementById("wbd"); if (old) old.remove();
    var d = el("div", "statsbox"); d.id = "wbd";
    d.style.cssText = "position:fixed;top:0;right:0;bottom:0;width:min(420px,94vw);overflow:auto;z-index:1500;box-shadow:-4px 0 16px rgba(0,0,0,.18);border-radius:0;margin:0";
    var head = el("div", "");
    head.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center"><b style="color:var(--blue)">📕 错题本</b><button class="navbtn" style="width:auto;margin:0" id="wbClose">关闭</button></div>';
    d.appendChild(head);
    var list = wrongList(cid);
    var qmap = {};
    ["mcq", "judge", "fill", "short", "calc", "term"].forEach(function (k) {
      (ch[k] || []).forEach(function (q) { qmap[q.id] = q; });
      if (ch.chapterTest) (ch.chapterTest[k] || []).forEach(function (q) { qmap[q.id] = q; });
    });
    if (!list.length) { d.appendChild(el("p", "empty", "暂无错题，继续加油！")); }
    list.slice().reverse().forEach(function (e) {
      var item = el("div", "wb-entry" + (e.mastered ? " mastered" : ""));
      var q = qmap[e.id];
      item.innerHTML = '<div class="wq">' + esc(e.q) + '<span class="pill">' + esc(kindName(e.type)) + "</span>" +
        '<span class="pill wb-wrong-count">错 ' + (e.wrongCount || 1) + ' 次</span>' +
        (e.mastered ? '<span class="pill wb-mastered-badge">已掌握</span>' : "") +
        (e.cause ? '<span class="cause-tag">' + esc((CAUSES.filter(function (c) { return c[0] === e.cause; })[0] || ["", "其他"])[1]) + "</span>" : "") + "</div>" +
        (q && q.o ? '<div style="margin-top:4px">选项：' + q.o.map(esc).join("　") + "</div>" : "");
      if (q) { var rd = wrongRedo(cid, e, q, item); if (rd) item.appendChild(rd); }
      item.appendChild(wrongAnswerDetails(e, q));
      var act = el("div", "act");
      var bm = el("button", "", e.mastered ? "↩ 取消已掌握" : "✅ 标记已掌握");
      bm.onclick = function () {
        var z = toggleMastered(cid, e.id);
        if (z) {
          item.classList.toggle("mastered", !!z.mastered);
          bm.textContent = z.mastered ? "↩ 取消已掌握" : "✅ 标记已掌握";
          var badge = item.querySelector(".wb-mastered-badge");
          if (z.mastered && !badge) {
            var sp = el("span", "pill wb-mastered-badge", "已掌握"); item.querySelector(".wq").appendChild(sp);
          } else if (!z.mastered && badge) badge.remove();
        }
      };
      var br = el("button", "", "移出错题本");
      br.onclick = function () { clearWrong(cid, e.id); item.remove(); };
      act.appendChild(bm); act.appendChild(br); item.appendChild(act);
      d.appendChild(item);
    });
    document.body.appendChild(d);
    document.getElementById("wbClose").onclick = function () { d.remove(); };
  }

  /* ================= backup / restore ================= */
  function backupChapter(cid) {
    var out = {};
    ["mcq", "judge", "fill", "self", "seen", "text", "wrong", "hw", "last"].forEach(function (k) {
      var v = jget(skey(cid, k), null); if (v != null) out[skey(cid, k)] = v;
    });
    var blob = new Blob([JSON.stringify({ v: 1, cid: cid, data: out }, null, 1)], { type: "application/json" });
    var a = el("a"); a.href = URL.createObjectURL(blob); a.download = cid + "-backup.json"; a.click();
  }
  function restoreFile(cid, file) {
    var r = new FileReader();
    r.onload = function () {
      try {
        var obj = JSON.parse(r.result); var d = obj.data || obj;
        Object.keys(d).forEach(function (k) { if (k.indexOf(PREFIX) === 0) jset(k, d[k]); });
        alert("恢复成功，页面将刷新。"); location.reload();
      } catch (e) { alert("文件解析失败：" + e.message); }
    };
    r.readAsText(file);
  }

  /* ================= 自动快照（防丢） ================= */
  var AUTO_KEY = PREFIX + "autobak", AUTO2_KEY = PREFIX + "autobak2";
  function cellbioKeys() {
    var keys = [];
    try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k && k.indexOf(PREFIX) === 0 && k !== AUTO_KEY && k !== AUTO2_KEY) keys.push(k); } } catch (e) { }
    return keys;
  }
  function autoSnapshot(force) {
    try {
      var last = jget(AUTO_KEY, null), now = Date.now();
      if (!force && last && last.ts && (now - last.ts) < 6 * 3600 * 1000) return false;
      var data = {}; cellbioKeys().forEach(function (k) { var v = localStorage.getItem(k); if (v != null && v.length < 200000) data[k] = v; });
      if (!Object.keys(data).length) return false;
      if (last) { try { localStorage.setItem(AUTO2_KEY, JSON.stringify(last)); } catch (e) { } }
      localStorage.setItem(AUTO_KEY, JSON.stringify({ ts: now, n: Object.keys(data).length, data: data }));
      return true;
    } catch (e) { return false; }
  }
  function autoInfo() {
    var a = jget(AUTO_KEY, null), b = jget(AUTO2_KEY, null);
    return { latest: a ? { ts: a.ts, n: a.n } : null, prev: b ? { ts: b.ts, n: b.n } : null };
  }
  function restoreAuto(which) {
    var s = jget(which === "prev" ? AUTO2_KEY : AUTO_KEY, null);
    if (!s || !s.data) { alert("暂无自动快照可恢复。"); return false; }
    Object.keys(s.data).forEach(function (k) { try { localStorage.setItem(k, s.data[k]); } catch (e) { } });
    return true;
  }

  /* ================= export PDF (questions + student answers) ================= */
  var PRINT_CSS =
    "*{box-sizing:border-box}" +
    "body{font-family:'Microsoft YaHei','PingFang SC',sans-serif;color:#111;font-size:12px;line-height:1.65;margin:0}" +
    "h1{font-size:20px;color:#1f5c8b;border-bottom:2px solid #1f5c8b;padding-bottom:6px;margin:0 0 6px}" +
    "h2{font-size:16px;color:#7a2a24;border-left:5px solid #c0392b;padding-left:8px;margin:0 0 8px}" +
    "h3{font-size:13.5px;color:#1f5c8b;margin:14px 0 6px}" +
    ".meta{color:#666;font-size:11px;margin:4px 0 14px}" +
    "section.module{page-break-before:always}" +
    "section.module:first-of-type{page-break-before:avoid}" +
    ".q{border:1px solid #ccc;border-radius:6px;padding:8px 10px;margin:8px 0;page-break-inside:avoid}" +
    ".qt{font-weight:700;margin-bottom:4px}" +
    ".opts{margin:2px 0 4px}" +
    ".stu{color:#0a6b2e;margin-top:3px}" +
    ".ans{color:#b0301f;margin-top:3px}" +
    ".exp{color:#555;font-size:11px;margin-top:3px}" +
    ".hwimg{max-width:100%;border:1px solid #ddd;border-radius:4px;margin-top:4px}" +
    "@media print{@page{size:A4;margin:14mm}}";

  function strokesToDataURL(strokes, w, h) {
    if (!strokes || !strokes.length) return null;
    var cv = document.createElement("canvas");
    cv.width = w; cv.height = h;
    var ctx = cv.getContext("2d");
    ctx.fillStyle = "#fffdf7"; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#1a2b45"; ctx.lineWidth = 2; ctx.lineCap = "round"; ctx.lineJoin = "round";
    strokes.forEach(function (st) {
      if (!st.length) return;
      if (st.length === 1) { ctx.beginPath(); ctx.arc(st[0][0] * w, st[0][1] * h, 1.6, 0, 7); ctx.fill(); return; }
      ctx.beginPath();
      st.forEach(function (p, i) { var x = p[0] * w, y = p[1] * h; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); });
      ctx.stroke();
    });
    return cv.toDataURL("image/png");
  }

  function buildChapterDoc(cid, ch) {
    var mc = mcqStore(cid), fi = fillStore(cid), se = selfStore(cid), tx = textStore(cid), jg = judgeStore(cid);
    var hw = jget(skey(cid, "hw"), {});
    var P = [];
    P.push('<h1>' + esc(ch.title) + '</h1>');
    P.push('<p class="meta">题目与我的作答 ｜ 导出时间：' + esc(new Date().toLocaleString("zh-CN")) + '</p>');
    ch.modules.forEach(function (m) {
      P.push('<section class="module">');
      P.push('<h2>' + esc(m.name) + '</h2>');
      if (m.mcq && m.mcq.length) {
        P.push('<h3>一、选择题</h3>');
        m.mcq.forEach(function (q, i) {
          var rec = mc[q.id] || {};
          P.push('<div class="q"><div class="qt">' + (i + 1) + '. ' + esc(q.q) + '</div>');
          P.push('<div class="opts">' + q.o.map(function (o) { return '<div>' + esc(o) + '</div>'; }).join('') + '</div>');
          P.push('<div class="stu">我的作答：<b>' + esc(rec.last || "（未作答）") + '</b></div>');
          P.push('<div class="ans">正确答案：' + esc(q.a) + '</div>');
          if (q.e) P.push('<div class="exp">解析：' + esc(q.e) + '</div>');
          var im = strokesToDataURL(hw[q.id], 900, 150);
          if (im) P.push('<img class="hwimg" src="' + im + '">');
          P.push('</div>');
        });
      }
      if (m.judge && m.judge.length) {
        P.push('<h3>二、判断题</h3>');
        m.judge.forEach(function (q, i) {
          var rec = jg[q.id] || {};
          P.push('<div class="q"><div class="qt">' + (i + 1) + '. ' + esc(q.q) + '</div>');
          P.push('<div class="stu">我的作答：<b>' + esc(rec.last || "（未作答）") + '</b></div>');
          P.push('<div class="ans">正确答案：' + esc(q.a) + '</div>');
          if (q.e) P.push('<div class="exp">解析：' + esc(q.e) + '</div>');
          P.push('</div>');
        });
      }
      if (m.fill && m.fill.length) {
        P.push('<h3>三、填空题</h3>');
        m.fill.forEach(function (q, i) {
          var rec = fi[q.id] || {};
          P.push('<div class="q"><div class="qt">' + (i + 1) + '. ' + esc(q.q) + '</div>');
          P.push('<div class="stu">我的作答：<b>' + esc(rec.last || tx[q.id] || "（未作答）") + '</b></div>');
          P.push('<div class="ans">参考答案：' + esc(q.a) + '</div>');
          var im = strokesToDataURL(hw[q.id], 900, 150);
          if (im) P.push('<img class="hwimg" src="' + im + '">');
          P.push('</div>');
        });
      }
      function selfSec(title, arr, kind) {
        if (!arr || !arr.length) return;
        P.push('<h3>' + title + '</h3>');
        arr.forEach(function (q, i) {
          var st = se[q.id] || {};
          var qtext = kind === "term" ? q.term : q.q;
          var ans = kind === "term" ? q.def : (kind === "calc" ? (q.steps || q.a) : q.a);
          P.push('<div class="q"><div class="qt">' + (i + 1) + '. ' + esc(qtext) + '</div>');
          P.push('<div class="stu">我的作答：<br>' + esc(tx[q.id] || "（未作答）").replace(/\n/g, "<br>") + '</div>');
          P.push('<div class="stu">自评：' + (st.state === "ok" ? "会" : st.state === "no" ? "不会" : "未评") + '</div>');
          P.push('<div class="ans">参考答案：<br>' + esc(ans).replace(/\n/g, "<br>") + '</div>');
          if (q.kps) P.push('<div class="exp">踩分点：' + esc(q.kps) + '</div>');
          var im = strokesToDataURL(hw[q.id], 900, 230);
          if (im) P.push('<img class="hwimg" src="' + im + '">');
          P.push('</div>');
        });
      }
      selfSec("四、简答题", m.short, "short");
      selfSec("五、论述 / 实验 / 计算题", m.calc, "calc");
      selfSec("六、名词解释", m.term, "term");
      P.push('</section>');
    });
    return P.join("");
  }

  function printDoc(bodyHtml, title, css) {
    var html = '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>' + esc(title) + '</title><style>' + (css || PRINT_CSS) + '</style></head><body>' + bodyHtml + '</body></html>';
    var iframe = document.createElement("iframe");
    iframe.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0;";
    document.body.appendChild(iframe);
    var doc = iframe.contentWindow.document;
    doc.open(); doc.write(html); doc.close();
    setTimeout(function () {
      try { iframe.contentWindow.focus(); iframe.contentWindow.print(); }
      catch (e) { alert("打印失败：" + e.message); }
      setTimeout(function () { iframe.remove(); }, 60000);
    }, 300);
  }

  function exportChapterPDF(cid) {
    var ch = window.CHAPTERS[cid];
    printDoc(buildChapterDoc(cid, ch), ch.title + " 题目与作答");
  }

  function exportAllPDF() {
    var M = window.MANIFEST || [];
    var P = ['<h1>细胞生物学 · 全部章节（题目与我的作答）</h1>', '<p class="meta">导出时间：' + esc(new Date().toLocaleString("zh-CN")) + '</p>'];
    M.forEach(function (m) { var ch = window.CHAPTERS[m.id]; if (ch) P.push(buildChapterDoc(m.id, ch)); });
    printDoc(P.join(""), "细胞生物学 全部题目与作答");
  }

  /* ================= 闪卡 PDF 导出（按章） ================= */
  var CARDS_CSS =
    "body{font-family:'Microsoft YaHei','PingFang SC',sans-serif;color:#111;font-size:12px;line-height:1.6;margin:0}" +
    "h1{font-size:20px;color:#1f5c8b;border-bottom:2px solid #1f5c8b;padding-bottom:6px;margin:0 0 6px}" +
    "h2{font-size:15px;color:#7a2a24;border-left:5px solid #c0392b;padding-left:8px;margin:16px 0 8px;page-break-after:avoid}" +
    ".meta{color:#666;font-size:11px;margin:4px 0 12px}" +
    ".fc{padding:5px 10px;margin:5px 0;page-break-inside:avoid;border-bottom:1px dashed #ddd}" +
    ".fcn{color:#1f5c8b;font-weight:700}" +
    ".fcq{font-weight:700;color:#111}" +
    ".fca{color:#0a6b2e;margin-top:2px}" +
    ".fcm{color:#9a6b00;font-size:11px;margin-top:2px}" +
    "@media print{@page{size:A4;margin:14mm}}";

  function buildCardsDoc(cid, ch) {
    var cards = buildCards().filter(function (c) { return c.ch === cid; });
    var byMod = {};
    cards.forEach(function (c) { var k = (c.mod == null ? "z" : c.mod); (byMod[k] = byMod[k] || []).push(c); });
    var P = ['<h1>' + esc(ch.title) + ' · 闪卡</h1>',
      '<p class="meta">共 ' + cards.length + ' 张 · 导出时间：' + esc(new Date().toLocaleString("zh-CN")) + ' · 数据存本机</p>'];
    Object.keys(byMod).sort(function (a, b) { return (a === "z" ? 99 : a) - (b === "z" ? 99 : b); }).forEach(function (mi) {
      var arr = byMod[mi];
      P.push('<h2>' + esc(arr[0].modName || "其他") + "（" + arr.length + "）</h2>");
      arr.forEach(function (c, i) {
        var back = String(c.back || "").replace(/<img[^>]*>/g, "");
        P.push('<div class="fc"><div class="fcq"><span class="fcn">' + (i + 1) + ".</span> " + esc(c.front) +
          '</div><div class="fca">' + back + "</div></div>");
      });
    });
    return P.join("");
  }
  function exportCardsPDF(cid) {
    var ch = window.CHAPTERS[cid]; if (!ch) return;
    printDoc(buildCardsDoc(cid, ch), ch.title + " 闪卡", CARDS_CSS);
  }
  function exportAllCardsPDF() {
    var M = window.MANIFEST || [];
    var P = ['<h1>细胞生物学 · 全部闪卡</h1>', '<p class="meta">导出时间：' + esc(new Date().toLocaleString("zh-CN")) + '</p>'];
    M.forEach(function (m) { var ch = window.CHAPTERS[m.id]; if (ch) P.push(buildCardsDoc(m.id, ch)); });
    printDoc(P.join(""), "细胞生物学 全部闪卡", CARDS_CSS);
  }

  /* ================= chapter page ================= */
  /* ---------- 本页自测（选做）与掌握度热力图 ---------- */
  function pickCheckpoint(qByKp, kp) {
    var arr = qByKp[kp]; if (!arr) return null;
    for (var i = 0; i < arr.length; i++) {
      if (arr[i].kind === "mcq" || arr[i].kind === "judge" || arr[i].kind === "fill") return arr[i];
    }
    return null;
  }
  function cpStore(cid) { return jget(skey(cid, "cp"), {}); }
  function cpPrior(cid, kp, q, kind) {
    if (q && q.id) {
      var r;
      if (kind === "mcq") { r = mcqStore(cid)[q.id]; if (r) return { a: r.last, ok: String(r.last) === String(q.a).trim() }; }
      else if (kind === "judge") { r = judgeStore(cid)[q.id]; if (r) return { a: r.last, ok: String(r.last) === String(q.a).trim() }; }
      else { r = fillStore(cid)[q.id]; if (r) return { a: r.last, ok: fuzzyMatch(q.a, r.last) }; }
    }
    return cpStore(cid)[kp] || null;
  }
  function clearQRec(cid, kind, key) {
    if (kind === "cp") { var o = cpStore(cid); delete o[key]; jset(skey(cid, "cp"), o); return; }
    var st = jget(skey(cid, kind), {}) || {}; delete st[key]; jset(skey(cid, kind), st);
  }
  function resetQuestionBox(box, optsEl, resEl, cbEl, inpEl) {
    if (optsEl) Array.prototype.forEach.call(optsEl.querySelectorAll("button"), function (x) { x.classList.remove("sel", "right", "wrong"); });
    if (resEl) { resEl.style.display = "none"; resEl.innerHTML = ""; }
    if (cbEl) cbEl.style.display = "none";
    if (inpEl) { inpEl.value = ""; inpEl.classList.remove("right", "wrong"); }
    var rb = box.querySelector('.redobar[data-redo="q"]'); if (rb) rb.remove();
  }
  function redoBar(text, onRedo) {
    var bar = el("div", "redobar");
    bar.innerHTML = '<span class="hint">' + esc(text) + "</span> ";
    var b = el("button", "navbtn", "🔁 重做"); b.style.width = "auto"; b.style.margin = "0";
    b.onclick = onRedo; bar.appendChild(b);
    return bar;
  }
  function showQRedo(box, text, onRedo) {
    var old = box.querySelector('.redobar[data-redo="q"]'); if (old) old.remove();
    var bar = redoBar(text, onRedo); bar.setAttribute("data-redo", "q"); box.appendChild(bar); return bar;
  }
  function optFull(q, letter) {
    if (!q || !q.o) return letter;
    for (var i = 0; i < q.o.length; i++) if (String(q.o[i]).trim().charAt(0) === String(letter).trim()) return q.o[i];
    return letter;
  }
  function cpWriteGrade(cid, kp, q, kind, chosen, ok) {
    if (!q) return;
    var id = q.id || (cid + "_cp_" + kp);
    if (q.id) {
      var store = jget(skey(cid, kind), {}) || {};
      var rec = store[q.id] || { ok: 0, miss: 0 };
      if (rec.first === undefined) rec.first = ok;
      rec.n = (rec.n || 0) + 1; rec.last = chosen;
      if (ok) { rec.ok++; rec.miss = Math.max(0, rec.miss - 1); } else { rec.miss++; rec.ok = Math.max(0, rec.ok - 1); }
      store[q.id] = rec; jset(skey(cid, kind), store); touch(cid);
    } else {
      var o = cpStore(cid); o[kp] = { a: chosen, ok: !!ok, ts: Date.now() }; jset(skey(cid, "cp"), o);
    }
    var correctText = (kind === "fill") ? String(q.a) : (kind === "judge") ? String(q.a) : optFull(q, q.a);
    var chosenText = (kind === "mcq") ? optFull(q, chosen) : chosen;
    if (ok) { clearWrong(cid, id); }
    else { addWrong(cid, { id: id, type: kind, q: q.q || "", correct: correctText, chosen: chosenText, cause: "", ts: Date.now() }); }
  }
  function renderCheckpoint(cid, kp, qByKp, slide) {
    var pick = pickCheckpoint(qByKp, kp);
    var q, kind;
    if (pick) { q = pick.q; kind = pick.kind; }
    else if (slide && slide.check) { q = slide.check; kind = "mcq"; }
    else return null;
    var box = el("div", "checkpoint");
    box.appendChild(el("div", "cp-h", "🎯 本页自测（AI 生成 · 概念自检）" + (q && q.lv ? ' <span class="lvtag">了解即可</span>' : "")));
    var done = false, optsBox = null;
    var fb = el("div", "cp-fb");
    function optLetter(o) { return String(o).trim().charAt(0); }
    function answerText() {
      if (kind === "mcq") {
        for (var i = 0; i < (q.o || []).length; i++) if (optLetter(q.o[i]) === String(q.a).trim()) return q.o[i];
        return String(q.a);
      }
      return q.a != null ? String(q.a) : "";
    }
    function paint(correct, chosen) {
      if (optsBox) {
        Array.prototype.forEach.call(optsBox.children, function (b) {
          var isRight = (kind === "judge") ? (b.textContent.trim() === String(q.a).trim()) : (optLetter(b.textContent) === String(q.a).trim());
          if (isRight) b.classList.add("right");
          var isChosen = (kind === "judge") ? (b.textContent.trim() === String(chosen)) : (optLetter(b.textContent) === String(chosen));
          if (isChosen) { b.classList.add("sel"); if (!correct) b.classList.add("wrong"); }
        });
      }
      fb.style.display = "block";
      fb.innerHTML = (correct ? '<span class="ok">✔ 正确</span>' : '<span class="no">✘ 错误</span>') +
        '　正确答案：<b>' + esc(answerText()) + "</b>" +
        (q.e ? '<div style="margin-top:4px">解析：' + esc(q.e) + "</div>" : "") +
        optsExplain(kind === "judge" ? { o: ["对", "错"], a: q.a, oe: q.oe } : q) +
        (q.basis ? '<div class="basis">📌 依据本页：' + esc(q.basis) + "</div>" : "");
    }
    function grade(correct, chosen) {
      if (done) return; done = true;
      kpRecord(kp, correct);
      if (q.id) { if (!correct) srsRate(q.id, 0); else if (srsGet(q.id)) srsRate(q.id, 2); }
      cpWriteGrade(cid, kp, q, kind, chosen, correct);
      paint(correct, chosen);
    }
    if (kind === "mcq") {
      box.appendChild(el("div", "cp-q", esc(q.q)));
      optsBox = el("div", "cp-opts");
      q.o.forEach(function (o) { var b = el("button", "cp-opt", esc(o)); b.onclick = function () { grade(optLetter(o) === String(q.a).trim(), optLetter(o)); }; optsBox.appendChild(b); });
      box.appendChild(optsBox);
    } else if (kind === "judge") {
      box.appendChild(el("div", "cp-q", esc(q.q)));
      optsBox = el("div", "cp-opts");
      ["对", "错"].forEach(function (v) { var b = el("button", "cp-opt", v); b.onclick = function () { grade(v === q.a, v); }; optsBox.appendChild(b); });
      box.appendChild(optsBox);
    } else {
      box.appendChild(el("div", "cp-q", esc(q.q)));
      var inp = el("input", "cp-in"); inp.placeholder = "输入答案";
      var bc = el("button", "cp-opt", "检查"); bc.onclick = function () { grade(fuzzyMatch(q.a, inp.value), inp.value); };
      box.appendChild(inp); box.appendChild(bc);
      box._cpInput = inp;
    }
    box.appendChild(fb);
    var prior = cpPrior(cid, kp, q, kind);
    if (prior) {
      var _pt = (prior.ok ? "上次作答：✅ 正确" : "上次作答：❌ 错误") + (prior.a != null && prior.a !== "" ? "（你选 " + prior.a + "）" : "");
      if (optsBox) {
        Array.prototype.forEach.call(optsBox.children, function (b) {
          var isChosen = (kind === "judge") ? (b.textContent.trim() === String(prior.a)) : (String(b.textContent).trim().charAt(0) === String(prior.a));
          if (isChosen) b.classList.add(prior.ok ? "right" : "wrong");
        });
      } else if (box._cpInput && prior.a != null) {
        box._cpInput.value = prior.a; box._cpInput.classList.add(prior.ok ? "right" : "wrong");
      }
      var _pbar = redoBar(_pt, function () {
        clearQRec(cid, "cp", kp);
        if (q && q.id) clearQRec(cid, kind, q.id);
        done = false;
        resetQuestionBox(box, optsBox, fb, null, box._cpInput);
        _pbar.remove();
      });
      box.appendChild(_pbar);
    }
    return box;
  }
  function renderHeatmap(cid, ch, host) {
    function draw() {
      var total = 0, mastered = 0, html = "";
      ch.modules.forEach(function (m) {
        html += '<div class="hm-mod"><div class="hm-name">' + esc(m.name) + '</div><div class="hm-grid">';
        m.slides.forEach(function (s) {
          var kp = cid + "_s" + m.i + "_" + s.i, v = kpMastery(kp);
          total++; if (v >= 0.6) mastered++;
          var cls = v >= 0.8 ? "hm-a" : v >= 0.6 ? "hm-b" : v > 0 ? "hm-c" : "hm-0";
          if (isConfused(cid, kp)) cls += " hm-conf";
          html += '<a class="hm-cell ' + cls + '" href="#s_' + kp + '" title="' + esc(s.title) + '（掌握度 ' + Math.round(v * 100) + '%）' + (isConfused(cid, kp) ? " · 待问" : "") + '"></a>';
        });
        html += "</div></div>";
      });
      host.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">' +
        '<h3 style="margin:0">🧭 知识点掌握度</h3><span class="hint">已掌握 ' + mastered + "/" + total + ' ｜ 点方块跳到该页</span></div>' +
        '<div class="hm-legend">' +
        '<span><i class="hm-cell hm-0"></i>未学</span>' +
        '<span><i class="hm-cell hm-c"></i>学过·未掌握</span>' +
        '<span><i class="hm-cell hm-b"></i>已掌握</span>' +
        '<span><i class="hm-cell hm-a"></i>熟练</span>' +
        '<span><i class="hm-cell hm-0 hm-conf"></i>待问/没听懂</span>' +
        '<span class="hint">掌握度 = 0.6×答对率 + 0.4×复习强度；答错或自评“不会”会下降</span>' +
        '</div>' + html;
    }
    draw();
    window.__refreshHeat = draw;
  }

  /* ================= 本章知识串联图（结构树 + 关系图 + 概念关联） ================= */
  function renderOutline(ch) {
    if (!(ch.outline || []).length && !(ch.modules || []).length) return null;
    var cid = ch.id;
    var mind = (window.MIND && window.MIND[cid]) || { edges: [], cmp: [] };
    var box = el("div", "statsbox outlinebox mindbox");
    var pages = [], pageByKp = {}, modOf = {};
    (ch.modules || []).forEach(function (m, mi) {
      (m.slides || []).forEach(function (s, si) {
        var p = { kp: cid + "_s" + mi + "_" + si, mod: mi, si: si, page: s.page, title: String(s.title || "").replace(/\s+/g, " ").trim() };
        pages.push(p); pageByKp[p.kp] = p; modOf[p.kp] = mi;
      });
    });
    var rel = {};
    (mind.edges || []).forEach(function (e) {
      if (e.k === "seq" || e.k === "main") return;
      (rel[e.a] = rel[e.a] || []).push({ to: e.b, t: e.t, k: e.k });
      (rel[e.b] = rel[e.b] || []).push({ to: e.a, t: e.t, k: e.k });
    });

    var h = '<h3 style="margin:0 0 8px">🧠 本章知识串联图 <span class="hint">主线 · 结构 · 概念关联</span> <span class="mm-done" id="mmdone_' + cid + '"></span>'
      + '<button class="mm-tool on" id="mmTabTree_' + cid + '">结构树</button>'
      + '<button class="mm-tool" id="mmTabGraph_' + cid + '">关系图</button>'
      + '<button class="mm-tool" id="mmExp_' + cid + '">全部展开</button>'
      + '<button class="mm-tool" id="mmCol_' + cid + '">全部折叠</button></h3>';

    if ((ch.outline || []).length) {
      h += '<div class="mm-chain">';
      h += ch.outline.map(function (s, i) {
        var mods = [];
        (ch.outlineMap || []).forEach(function (v, mi) { if (v === i) mods.push(mi); });
        return '<a class="ostep" href="' + (mods.length ? "#m" + mods[0] : "#m0") + '">' + (i + 1) + ". " + esc(s) + "</a>";
      }).join('<span class="oarrow">→</span>');
      h += "</div>";
    }
    if ((mind.cmp || []).length) {
      h += '<div class="mm-cmp">🔗 相关对比速记表：' + mind.cmp.map(function (id) { return '<a href="compare.html">' + esc(id) + "</a>"; }).join(" ") + "</div>";
    }

    h += '<div class="mind-view" id="mmTree_' + cid + '"><ul class="mm-tree">';
    (ch.modules || []).forEach(function (m) {
      var slides = m.slides || [];
      if (!slides.length && !(m.mcq || []).length && !(m.judge || []).length && !(m.fill || []).length) return;
      h += '<li class="mm-tmod"><details><summary><span class="mm-check" data-k="' + cid + "_m" + m.i + '"></span>' + esc(m.name) + ' <span class="mm-cnt">' + (slides.length ? slides.length + " 页" : "") + "</span></summary>";
      if (slides.length) {
        h += '<ul class="mm-tpages">';
        slides.forEach(function (s) {
          var kp = cid + "_s" + m.i + "_" + s.i;
          h += '<li class="mm-tpage"><details><summary><span class="mm-check" data-k="' + kp + '"></span><a class="mm-plink" href="#s_' + kp + '">p' + s.page + " " + esc(String(s.title || "").slice(0, 30)) + "</a></summary>";
          var kids = "";
          (s.points || []).forEach(function (p) { kids += "<li>" + esc(p) + "</li>"; });
          if (s.fig) kids += '<li class="mm-fig">📖 ' + esc(String(s.fig).split("\n")[0]) + "</li>";
          h += '<ul class="mm-tpoints">' + (kids || "<li>（本页要点见页面）</li>") + "</ul>";
          var rs = rel[kp];
          if (rs && rs.length) {
            h += '<div class="mm-rel">🔗 关联：' + rs.slice(0, 8).map(function (r) {
              var tp = pageByKp[r.to];
              var lab = (r.k === "cmp" ? "对比：" : "") + r.t;
              return '<a class="rel-' + r.k + '" href="#s_' + r.to + '">' + esc(lab) + " ↔ p" + (tp ? tp.page : "?") + "</a>";
            }).join("") + "</div>";
          }
          h += "</details></li>";
        });
        h += "</ul>";
      }
      h += '<a class="mm-goto" href="#m' + m.i + '">→ 去本节（讲解与考题）</a></details></li>';
    });
    h += "</ul></div>";

    h += '<div class="mind-view" id="mmGraph_' + cid + '" style="display:none"></div>';
    box.innerHTML = h;

    var store = jget(PREFIX + "mm", {});
    function syncCount() {
      var all = box.querySelectorAll('.mm-check[data-k^="' + cid + '_s"]');
      var done = 0;
      Array.prototype.forEach.call(all, function (x) { if (store[x.dataset.k]) done++; });
      var el0 = box.querySelector("#mmdone_" + cid);
      if (el0) el0.textContent = "已掌握 " + done + "/" + all.length + " 页";
    }
    Array.prototype.forEach.call(box.querySelectorAll(".mm-check"), function (sp) {
      var k = sp.dataset.k;
      sp.textContent = store[k] ? "☑" : "☐";
      sp.classList.toggle("on", !!store[k]);
      sp.title = "标记/取消「已掌握」";
      sp.onclick = function (e) {
        e.preventDefault(); e.stopPropagation();
        if (store[k]) delete store[k]; else store[k] = 1;
        jset(PREFIX + "mm", store);
        sp.textContent = store[k] ? "☑" : "☐"; sp.classList.toggle("on", !!store[k]);
        syncCount();
      };
    });
    var bE = box.querySelector("#mmExp_" + cid), bC = box.querySelector("#mmCol_" + cid);
    if (bE) bE.onclick = function () { Array.prototype.forEach.call(box.querySelectorAll("#mmTree_" + cid + " details"), function (d) { d.open = true; }); };
    if (bC) bC.onclick = function () { Array.prototype.forEach.call(box.querySelectorAll("#mmTree_" + cid + " details"), function (d) { d.open = false; }); };

    var tabT = box.querySelector("#mmTabTree_" + cid), tabG = box.querySelector("#mmTabGraph_" + cid);
    var viewT = box.querySelector("#mmTree_" + cid), viewG = box.querySelector("#mmGraph_" + cid);
    if (tabT && tabG) {
      tabT.onclick = function () { viewT.style.display = ""; viewG.style.display = "none"; tabT.classList.add("on"); tabG.classList.remove("on"); };
      tabG.onclick = function () { viewT.style.display = "none"; viewG.style.display = ""; tabG.classList.add("on"); tabT.classList.remove("on"); buildGraph(); };
    }

    var graphBuilt = false;
    function buildGraph() {
      if (graphBuilt || !viewG) return;
      graphBuilt = true;
      var mods = [];
      (ch.modules || []).forEach(function (m, mi) { if ((m.slides || []).length) mods.push({ mi: mi, name: m.name, n: (m.slides || []).length }); });
      if (!mods.length) { viewG.innerHTML = '<p class="hint">本章无模块数据。</p>'; return; }
      var idxOf = {}; mods.forEach(function (m, i) { idxOf[m.mi] = i; });
      var pair = {};
      (mind.edges || []).forEach(function (e) {
        if (e.k === "seq" || e.k === "main") return;
        var ma = modOf[e.a], mb = modOf[e.b];
        if (ma == null || mb == null || ma === mb || idxOf[ma] == null || idxOf[mb] == null) return;
        var key = Math.min(ma, mb) + "-" + Math.max(ma, mb);
        (pair[key] = pair[key] || []).push((e.k === "cmp" ? "对比·" : "") + e.t);
      });
      var NS = "http://www.w3.org/2000/svg";
      var rowH = 76, W = 880, nodeW = 360, nodeH = 48, cx = W / 2;
      var H = mods.length * rowH + 30;
      var svg = document.createElementNS(NS, "svg");
      svg.setAttribute("viewBox", "0 0 " + W + " " + H);
      svg.setAttribute("class", "mindsvg");
      svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
      function mk(tag, attrs) { var n = document.createElementNS(NS, tag); for (var k in attrs) n.setAttribute(k, attrs[k]); return n; }
      function line(x1, y1, x2, y2, cls) { svg.appendChild(mk("line", { x1: x1, y1: y1, x2: x2, y2: y2, "class": cls })); }
      function path(d, cls) { svg.appendChild(mk("path", { d: d, "class": cls })); }
      function txt(x, y, s, cls) { var t = mk("text", { x: x, y: y, "class": cls, "text-anchor": "middle" }); t.textContent = s; svg.appendChild(t); }
      for (var i = 0; i < mods.length - 1; i++) line(cx, i * rowH + nodeH, cx, (i + 1) * rowH, "mm-mainline");
      Object.keys(pair).slice(0, 14).forEach(function (key, ki) {
        var parts = key.split("-").map(Number);
        var ia = idxOf[parts[0]], ib = idxOf[parts[1]];
        var y1 = ia * rowH + nodeH / 2, y2 = ib * rowH + nodeH / 2;
        var lx = cx + ((ki % 2 === 0) ? -1 : 1) * 260, ly = (y1 + y2) / 2;
        path("M " + cx + " " + y1 + " C " + lx + " " + y1 + ", " + lx + " " + y2 + ", " + cx + " " + y2, "mm-termline");
        txt(lx, ly, pair[key][0] + (pair[key].length > 1 ? " +" + (pair[key].length - 1) : ""), "mm-termlabel");
      });
      mods.forEach(function (m, i) {
        var g = mk("g", { "class": "mm-node" });
        g.appendChild(mk("rect", { x: cx - nodeW / 2, y: i * rowH, width: nodeW, height: nodeH, rx: 12, "class": "mm-node-rect" }));
        var t = mk("text", { x: cx, y: i * rowH + 29, "class": "mm-node-text", "text-anchor": "middle" });
        t.textContent = (m.name || "").slice(0, 30) + (m.n ? "（" + m.n + "页）" : "");
        g.appendChild(t); g.style.cursor = "pointer";
        g.onclick = function () { location.hash = "#m" + m.mi; };
        svg.appendChild(g);
      });
      viewG.appendChild(svg);
    }

    syncCount();
    return box;
  }

  function renderChapter(cid) {
    var ch = window.CHAPTERS[cid];
    if (!ch) { document.getElementById("main").innerHTML = "<p>数据未加载。</p>"; return; }
    HW.init(cid);
    document.title = ch.title + " · 细胞生物学";
    var aside = document.getElementById("sidebar"), main = document.getElementById("main");
    aside.innerHTML = '<div class="ttl">' + esc(ch.title) + '</div><a href="index.html">← 返回首页</a><a href="guide.html">🚀 上手指南</a><a href="faq.html">❓ 常见问题</a><a href="recite.html">✍️ 背诵/默写</a><a href="quest.html">🚩 闯关模式</a><a href="schedule.html">🧭 学习路线</a><a href="report.html">📊 学习报告</a><a href="animations.html">🎬 动画总目录</a><a href="videos.html">🎬 视频微课</a><a href="history.html">🕰 科学史</a><a href="methods.html">🧪 实验方法</a><a href="experiments.html">🔬 实验一览</a><a href="mindmap.html">🧠 思维导图 / 跨章总图</a><a href="textbook.html">📚 教材对照表</a><a href="compare.html">🔗 对比速记表</a><a href="zhenti.html">📋 历年真题</a><a href="802.html">📋 802 真题</a><a href="glossary.html">📖 术语表</a><a href="review.html">🔁 今日复习</a><a href="flashcards.html?ch=' + esc(cid) + '">🃏 闪卡</a><a href="exam.html">📝 模拟测验</a>';
    aside.appendChild(el("div", "grp", "各模块（概念 + 考题）"));
    ch.modules.forEach(function (m) {
      var a = el("a", "", esc(m.name)); a.href = "#m" + m.i; aside.appendChild(a);
      if (m.slides && m.slides.length && /^tb/.test(cid)) {
        var det = el("details", "subpages");
        det.appendChild(el("summary", "", "本节目录（" + m.slides.length + " 页）"));
        m.slides.forEach(function (s) {
          var t = String(s.title || "").replace(/^[\d\.\s、（）()]+/, "").slice(0, 20);
          var sa = el("a", "sub subpg", "p" + s.page + " " + esc(t));
          sa.href = "#s_" + cid + "_s" + m.i + "_" + s.i;
          det.appendChild(sa);
        });
        aside.appendChild(det);
      }
      var subs = [];
      if (m.mcq && m.mcq.length) subs.push(["m" + m.i + "-mcq", "选择题"]);
      if (m.judge && m.judge.length) subs.push(["m" + m.i + "-judge", "判断题"]);
      if (m.fill && m.fill.length) subs.push(["m" + m.i + "-fill", "填空题"]);
      subs.forEach(function (x) { var sa = el("a", "sub", "· " + x[1]); sa.href = "#" + x[0]; aside.appendChild(sa); });
    });
    if (ch.chapterTest) {
      aside.appendChild(el("div", "grp", "章节测试"));
      var cta = el("a", "", "📝 本章章节测试（老师PPT重点）"); cta.href = "#chapter-test"; aside.appendChild(cta);
    }
    if ((ch.short || []).length || (ch.calc || []).length || (ch.term || []).length || (ch.jyq || []).length) {
      aside.appendChild(el("div", "grp", "课后习题（主观）"));
      var ac = el("a", "", "📚 本章课后习题"); ac.href = "#afterclass"; aside.appendChild(ac);
      [["afterclass-term", "名词解释"], ["afterclass-short", "简答题"], ["afterclass-calc", "论述/实验/计算"], ["afterclass-jyq", "姜益泉真题/课后题"]].forEach(function (x) {
        var sa = el("a", "sub", "· " + x[1]); sa.href = "#" + x[0]; aside.appendChild(sa);
      });
    }
    var tools = el("div", "navbtns");
    function tb(label, fn) { var b = el("button", "navbtn", label); b.onclick = fn; tools.appendChild(b); }
    tb("📕 错题本", function () { openWrongDrawer(cid, ch); });
    tb("📋 交卷判分", function () { mGradeAll(cid); });
    tb("📊 学习统计", function () { renderStats(cid, ch, document.getElementById("statsbox")); document.getElementById("statsbox").scrollIntoView({ behavior: "smooth" }); });
    tb("💾 数据备份", function () { backupChapter(cid); });
    tb("🖨 导出PDF（题目+我的作答）", function () { exportChapterPDF(cid); });
    var rst = el("button", "navbtn", "⬆ 从备份恢复");
    var fi = el("input"); fi.type = "file"; fi.accept = ".json"; fi.style.display = "none";
    fi.onchange = function () { if (fi.files[0]) restoreFile(cid, fi.files[0]); };
    rst.onclick = function () { fi.click(); };
    tools.appendChild(rst); aside.appendChild(tools); aside.appendChild(fi);
    function updateTopbar() {
      if (!modquests.length) return;
      var idx = 0;
      for (var i = 0; i < modquests.length; i++) {
        if (modquests[i].sec.getBoundingClientRect().top <= 90) idx = i;
      }
      var x = modquests[idx], st = x.stat || { pct: 0, hist: DEFAULT_HISTORY, idx: 0 };
      var h = st.hist || DEFAULT_HISTORY;
      cqMod.textContent = x.m.name;
      cqStage.textContent = (h.kind ? h.kind + " " : "") + h.name + " · " + h.stages[st.idx || 0];
      cqPct.textContent = st.pct + "%";
      cqBar.style.width = st.pct + "%";
      var stageMsg = (h.msgs && h.msgs[st.idx || 0]) || h.msg || "";
      var fullMsg = stageMsg + (st.pct < 100 ? " 不要放弃，下一关就在前面。" : " 你已通关，继续下一章！");
      cqMsg.setAttribute("data-full", fullMsg);
      var msgText = cqMsg.querySelector(".cq-msg-t");
      if (msgText) msgText.textContent = fullMsg; else cqMsg.textContent = fullMsg;
    }
    function refreshProgress() {
      var seen = seenStore(cid), mc = mcqStore(cid), jg = judgeStore(cid), fi = fillStore(cid);
      var H = HISTORY[cid] || DEFAULT_HISTORY;
      var TH = [0, 18, 36, 54, 72, 86, 100];
      modquests.forEach(function (x) {
        var m = x.m, totalSlides = (m.slides || []).length, seenN = 0;
        (m.slides || []).forEach(function (sl) {
          if (seen[cid + "_s" + m.i + "_" + sl.i]) seenN++;
        });
        var qTotal = 0, qDone = 0;
        ["mcq", "judge", "fill"].forEach(function (k) {
          (m[k] || []).forEach(function (q) {
            qTotal++;
            if ((k === "mcq" ? mc : k === "judge" ? jg : fi)[q.id]) qDone++;
          });
        });
        var ps = totalSlides ? seenN / totalSlides : 0;
        var pq = qTotal ? qDone / qTotal : 0;
        var pct = Math.round((qTotal ? (ps * 0.55 + pq * 0.45) : ps) * 100);
        var idx = 0;
        for (var wi = 0; wi < TH.length; wi++) if (pct >= TH[wi]) idx = wi;
        x.stat = { pct: pct, hist: H, idx: idx };
      });
      updateTopbar();
    }
    document.addEventListener("cellprogress", refreshProgress);

    // hero
    var hero = el("div", "hero");
    hero.innerHTML = "<h1>" + esc(ch.title) + '</h1><div class="tag">' + esc(ch.sub2 || "") + " ｜ 概念逐页 + 全题型练习 + 错题本 + 手写</div>";
    main.appendChild(hero);

    if (ch.preview) {
      var pv = el("div", "statsbox previewbox");
      pv.innerHTML = '<h3 style="margin:0 0 6px">📖 课前预习导览</h3>' +
        '<p class="pv-main">' + esc(ch.preview.main) + "</p>" +
        '<div class="pv-q">带着这些问题去听课（点问题可看参考答案）：</div><ol>' +
        (ch.preview.questions || []).map(function (q, i) {
          var a = (ch.preview.answers || [])[i];
          if (a) return '<li><details class="pv-qa"><summary>' + esc(q) + '</summary><div class="pv-a">' + esc(a).replace(/\n/g, "<br>") + "</div></details></li>";
          return "<li>" + esc(q) + "</li>";
        }).join("") + "</ol>";
      main.appendChild(pv);
    }
    if (ch.narrative) {
      var nb = el("div", "statsbox narbox");
      nb.innerHTML = '<details><summary>📖 本章完整叙述（教材式导读·串联概念与实验）</summary><div class="nar-body">' +
        esc(ch.narrative).replace(/\n/g, "<br>") + "</div></details>";
      main.appendChild(nb);
    }
    var ob = renderOutline(ch); if (ob) main.appendChild(ob);

    if (window.VIDEOS && window.VIDEOS[cid]) {
      var vd = window.VIDEOS[cid], vcore = vd.core || [], vsecs = vd.sections || [];
      var vtotal = vcore.length; vsecs.forEach(function (x) { vtotal += x.videos.length; });
      if (vtotal) {
        var vsec = el("div", "statsbox videobox");
        vsec.innerHTML = '<h3 style="margin:0 0 4px">🎬 本章微课（B站）</h3><p class="hint" style="margin:0 0 8px">对应翟中和《细胞生物学》第四版 · 核心推荐 + 按节更多分P（共 ' + vtotal + ' 个）</p>';
        var vplayer = el("div", "vplayer"); vplayer.style.display = "none";
        vplayer.innerHTML = '<div class="vp-h"><b id="vp-title"></b><button class="vp-close" id="vp-close">关闭</button></div><div class="vp-frame"><iframe id="vp-iframe" allowfullscreen scrolling="no" frameborder="0"></iframe></div>';
        function vcard(v) {
          var card = el("div", "videocard");
          card.innerHTML = '<div class="vc-top"><span class="vteacher">' + esc(v.teacher) + '</span><span class="vdur">' + esc(v.dur) + '</span></div>' +
            '<div class="vtitle">' + esc(v.part) + '</div>' +
            '<div class="vcourse">' + esc(v.ch || vd.ch || "") + ' · ' + esc(v.course) + '</div>';
          var play = el("button", "vplay", "▶ 播放");
          play.onclick = function () {
            vplayer.style.display = "block";
            document.getElementById("vp-title").textContent = v.part + " · " + v.teacher;
            document.getElementById("vp-iframe").src = "https://player.bilibili.com/player.html?bvid=" + encodeURIComponent(v.bvid) + "&page=" + v.page + "&high_quality=1&danmaku=0&autoplay=1";
            vplayer.scrollIntoView({ behavior: "smooth", block: "center" });
          };
          var go = el("a", "vlink", "B站原页 →");
          go.href = "https://www.bilibili.com/video/" + v.bvid + "/?p=" + v.page; go.target = "_blank"; go.rel = "noopener";
          var btns = el("div", "vbtns"); btns.appendChild(play); btns.appendChild(go); card.appendChild(btns);
          return card;
        }
        var vgrid = el("div", "videogrid");
        vcore.forEach(function (v) { vgrid.appendChild(vcard(v)); });
        vsec.appendChild(vgrid);
        if (vsecs.length) {
          var vmore = el("details", "vmore");
          vmore.innerHTML = '<summary>📚 按节更多分P（' + vsecs.length + ' 节）</summary>';
          vsecs.forEach(function (x) {
            var g = el("div", "vsec");
            g.appendChild(el("h4", "vsec-h", x.sec));
            var gg = el("div", "videogrid");
            x.videos.forEach(function (v) { gg.appendChild(vcard(v)); });
            g.appendChild(gg); vmore.appendChild(g);
          });
          vsec.appendChild(vmore);
        }
        vplayer.querySelector("#vp-close").onclick = function () { vplayer.style.display = "none"; document.getElementById("vp-iframe").src = "about:blank"; };
        vsec.appendChild(vplayer);
        main.appendChild(vsec);
      }
    }

    var statsbox = el("div", "statsbox"); statsbox.id = "statsbox"; renderStats(cid, ch, statsbox); main.appendChild(statsbox);
    var heat = el("div", "statsbox"); heat.id = "heatmap"; renderHeatmap(cid, ch, heat); main.appendChild(heat);

    // concept slides
    var seen = seenStore(cid);
    var qByKp = {};
    ["mcq", "judge", "fill", "short", "calc", "term"].forEach(function (kind) {
      (ch[kind] || []).forEach(function (q) { if (q.kp) { (qByKp[q.kp] = qByKp[q.kp] || []).push({ q: q, kind: kind }); } });
    });
    var animIO = window.IntersectionObserver ? new IntersectionObserver(function (ents) {
      ents.forEach(function (en) { if (en.isIntersecting) { var f = en.target; if (!f.src) f.src = f.getAttribute("data-src"); animIO.unobserve(f); } });
    }, { rootMargin: "500px" }) : null;
    var pageMeta = {};
    ch.modules.forEach(function (m, mi) { (m.slides || []).forEach(function (s, si) {
      var meta = { page: s.page, title: s.title };
      pageMeta[cid + "_s" + m.i + "_" + s.i] = meta;
      pageMeta[cid + "_s" + mi + "_" + si] = meta;
    }); });
    var seqPrev = {}, relMap = {};
    ((window.MIND && window.MIND[cid] && window.MIND[cid].edges) || []).forEach(function (e) {
      if (e.k === "seq") { seqPrev[e.b] = e.a; return; }
      (relMap[e.a] = relMap[e.a] || []).push(e.b);
      (relMap[e.b] = relMap[e.b] || []).push(e.a);
    });
    var topbar = el("div", "chapter-quest-top");
    topbar.innerHTML = '<div class="cq-left"><span class="cq-flag">🚩</span><span class="cq-mod">模块闯关</span><span class="cq-stage">剑桥集结</span></div>' +
      '<div class="cq-bar"><i></i></div><div class="cq-pct">0%</div><div class="cq-msg" data-full="第一关已开启，先拿下这一页。"><span class="cq-msg-t">第一关已开启，先拿下这一页。</span></div>';
    document.body.appendChild(topbar);
    var cqMod = topbar.querySelector(".cq-mod"), cqStage = topbar.querySelector(".cq-stage"),
      cqPct = topbar.querySelector(".cq-pct"), cqBar = topbar.querySelector(".cq-bar>i"),
      cqMsg = topbar.querySelector(".cq-msg");
    var modquests = [];
    window.addEventListener("scroll", updateTopbar, { passive: true });
    ch.modules.forEach(function (m, mi) {
      var sec = el("section"); sec.id = "m" + m.i;
      sec.appendChild(el("h2", "", esc(m.name)));
      modquests.push({ m: m, sec: sec });
      m.slides.forEach(function (s, si) {
        var key = cid + "_s" + m.i + "_" + s.i;
        var altKey = cid + "_s" + mi + "_" + si;
        var card = el("div", "slide"); card.id = "s_" + key;
        if (altKey !== key) { var anch = document.createElement("span"); anch.id = "s_" + altKey; anch.style.cssText = "display:block;height:0;overflow:hidden"; card.appendChild(anch); }
        var seqPrevK = (seqPrev[key] != null ? seqPrev[key] : seqPrev[altKey]);
        var relK = (relMap[key] && relMap[key].length ? relMap[key] : (relMap[altKey] || []));
        if (s.explain) card.classList.add("tbslide");
        var lv = s.level || "掌握";
        var head = el("div", "sh");
        head.innerHTML = '<span class="t">' + esc(s.title) + '</span><span class="lv lv-' + esc(lv) + '">' + esc(lv) + "</span>";
        card.appendChild(head);
        if (s.summary || s.goal || seqPrevK || (relK && relK.length)) {
          var ob = el("div", "objbox");
          var oh = '<div class="ob-h">🎯 本页主旨与目标</div>';
          if (s.summary) oh += '<p class="ob-sum">' + esc(s.summary) + '</p>';
          if (s.goal) oh += '<div class="ob-goal">' + esc(s.goal) + '</div>';
          var links = [];
          if (seqPrevK && pageMeta[seqPrevK]) links.push('<a class="ob-link" href="#s_' + seqPrevK + '">⬅ 承接上一页 p' + pageMeta[seqPrevK].page + ' ' + esc(String(pageMeta[seqPrevK].title).slice(0, 16)) + '</a>');
          (relK || []).slice(0, 4).forEach(function (r) { if (pageMeta[r]) links.push('<a class="ob-link" href="#s_' + r + '">🔗 相关 p' + pageMeta[r].page + ' ' + esc(String(pageMeta[r].title).slice(0, 14)) + '</a>'); });
          if (links.length) oh += '<div class="ob-links">' + links.join("") + '</div>';
          ob.innerHTML = oh;
          card.appendChild(ob);
        }
        var body = el("div", "body");
        if (s.ocr && s.ocr.lines && s.ocr.lines.length) {
          var wrap = el("div", "ocrwrap");
          var page = el("div", "ocrpage");
          page.style.aspectRatio = s.ocr.w + " / " + s.ocr.h;
          (s.ocr.figs || []).forEach(function (f) {
            var im = document.createElement("img"); im.className = "ocrfig"; im.loading = "lazy"; im.alt = "";
            im.src = imgSrc(f[4]);
            im.style.left = (f[0] / s.ocr.w * 100) + "%";
            im.style.top = (f[1] / s.ocr.h * 100) + "%";
            im.style.width = (f[2] / s.ocr.w * 100) + "%";
            page.appendChild(im);
          });
          s.ocr.lines.forEach(function (l) {
            var sp = el("span", "ocrline");
            sp.style.left = (l[0] / s.ocr.w * 100) + "%";
            sp.style.top = (l[1] / s.ocr.h * 100) + "%";
            sp.style.width = (l[2] / s.ocr.w * 100) + "%";
            sp.style.fontSize = (l[3] * 0.92 / s.ocr.w * 100) + "cqw";
            sp.textContent = l[4];
            page.appendChild(sp);
          });
          var img = el("img"); img.alt = s.title; img.className = "ocrimg"; img.loading = "lazy"; img.src = imgSrc(s.img);
          img.style.display = "none";
          img.onclick = function () { document.getElementById("lbimg").src = this.src; document.getElementById("lightbox").classList.add("on"); };
          img.onerror = function () { img.style.display = "none"; if (wrap._err) wrap._err.style.display = "block"; };
          var errd = el("div", "hint", "⚠ 原图加载失败，可点「🔍 放大原图」查看。"); errd.style.display = "none"; wrap._err = errd;
          var ctr = el("div", "ocrctrl");
          var bTxt = el("button", "navbtn", "📄 文字版"), bImg = el("button", "navbtn", "🖼 原图"), bZoom = el("button", "navbtn", "🔍 放大原图");
          bTxt.onclick = function () { page.style.display = "block"; img.style.display = "none"; errd.style.display = "none"; };
          bImg.onclick = function () {
            page.style.display = "none"; errd.style.display = "none"; img.style.display = "block";
            img.loading = "eager";
            if (!img.complete || !img.naturalWidth) img.src = imgSrc(s.img);   /* 强制加载隐藏期间未加载的图 */
          };
          bZoom.onclick = function () { document.getElementById("lbimg").src = img.src || imgSrc(s.img); document.getElementById("lightbox").classList.add("on"); };
          ctr.appendChild(bTxt); ctr.appendChild(bImg); ctr.appendChild(bZoom);
          wrap.appendChild(ctr); wrap.appendChild(errd); wrap.appendChild(page); wrap.appendChild(img);
          body.appendChild(wrap);
        } else if (s.img) {
          var img2 = el("img"); img2.alt = s.title;
          img2.onclick = function () { document.getElementById("lbimg").src = this.src; document.getElementById("lightbox").classList.add("on"); };
          img2.loading = /^tb/.test(cid) ? "eager" : "lazy";
          img2.src = imgSrc(s.img);
          body.appendChild(img2);
        }
        if (s.explain) body.appendChild(el("div", "explain", esc(s.explain).replace(/\n/g, "<br>")));
        else body.appendChild(el("div", "notes", esc(s.notes)));
        card.appendChild(body);
        if (s.intuition) {
          var ib = el("div", "intuition");
          ib.innerHTML = '<div class="in-h">🧠 通俗理解（直觉 · 类比）</div><p>' + esc(s.intuition).replace(/\n/g, "<br>") + '</p>';
          card.appendChild(ib);
        }
        if (s.derive) {
          var db = el("div", "derivebox");
          db.innerHTML = '<div class="dv-h">📐 推导 / 计算</div><div class="dv-body">' + esc(s.derive).replace(/\n/g, "<br>") + '</div>';
          card.appendChild(db);
        }
        if (s.experiment) {
          var eb = el("div", "expbox");
          eb.innerHTML = '<div class="ex-h">🧪 实验过程 / 方法</div><div class="ex-body">' + esc(s.experiment).replace(/\n/g, "<br>") + '</div>';
          card.appendChild(eb);
        }
        if (s.points && s.points.length) {
          var pb = el("div", "points");
          pb.innerHTML = '<div class="pt-h">📌 本页要点</div><ul>' +
            s.points.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul>";
          card.appendChild(pb);
        }
        if (s.terms && s.terms.length) {
          var tmb = el("div", "termsbox");
          tmb.innerHTML = '<div class="tm-h">📚 本页术语</div><ul>' +
            s.terms.map(function (x) {
              return "<li><b>" + esc(x.t) + "</b>" + (x.en ? " (" + esc(x.en) + ")" : "") + "：" + esc(x.d) + "</li>";
            }).join("") + "</ul>";
          card.appendChild(tmb);
        }
        if (s.fig) {
          var fb = el("div", "fignote");
          fb.innerHTML = '<div class="fn-h">' + (s.explain ? "📖 关键术语（中英对照）" : "🔍 图注解读") + '</div><p>' + esc(s.fig).replace(/\n/g, "<br>") + "</p>";
          card.appendChild(fb);
        }
        if (s.figure) {
          var fgb = el("div", "fignote figurebox");
          fgb.innerHTML = '<div class="fn-h">🖼 读图讲解</div><p>' + esc(s.figure).replace(/\n/g, "<br>") + "</p>";
          card.appendChild(fgb);
        }
        var cp = renderCheckpoint(cid, key, qByKp, s);
        if (cp) card.appendChild(cp);
        if (s.explain) {
          var rawbox = el("details", "rawbox");
          rawbox.innerHTML = '<summary>📄 教材原文（OCR，可展开对照）</summary><div class="notes">' + esc(s.notes) + "</div>";
          card.appendChild(rawbox);
        }
        if (s.anim) {
          var aw = el("div", "animwrap");
          aw.appendChild(el("div", "animhead", "🎬 动画演示（在老师原图下方）"));
          var ifr = document.createElement("iframe");
          ifr.className = "animframe"; ifr.loading = "lazy"; ifr.setAttribute("title", s.title);
          ifr.setAttribute("data-src", "anim/" + s.anim + ".html?embed=1&v=20260926cg");
          ifr.onload = function () { var o = jget(PREFIX + "animSeen", {}); if (!o[s.anim]) { o[s.anim] = 1; jset(PREFIX + "animSeen", o); } };
          aw.appendChild(ifr); card.appendChild(aw);
          if (animIO) animIO.observe(ifr); else ifr.src = ifr.getAttribute("data-src");
        }
        var db = el("button", "donebtn", seen[key] ? "✓ 已读" : "标记已读");
        if (seen[key]) { card.classList.add("done"); db.classList.add("on"); }
        db.onclick = function () {
          seen[key] = seen[key] ? 0 : 1; jset(skey(cid, "seen"), seen);
          if (seen[key]) {
            jset(skey(cid, "lastslide"), key);
            bumpTask("read");
            if (!srsGet(key)) srsRate(key, 2);   // 首次标记已读 → 安排首次复习
          }
          card.classList.toggle("done", !!seen[key]); db.classList.toggle("on", !!seen[key]);
          db.textContent = seen[key] ? "✓ 已读" : "标记已读"; refreshProgress();
        };
        card.appendChild(db);
        var cfd = confusedStore(cid)[key] || {};
        var cf = el("button", "confbtn" + (isConfused(cid, key) ? " on" : ""), isConfused(cid, key) ? "❓ 待问" : "❓ 没听懂");
        var cnote = el("input", "confnote");
        cnote.placeholder = "哪里不懂？（选填，方便问老师）";
        cnote.value = cfd.note || "";
        cnote.style.display = isConfused(cid, key) ? "block" : "none";
        cnote.oninput = function () { var o = confusedStore(cid); if (o[key]) { o[key].note = cnote.value; setConfusedStore(cid, o); } };
        cf.onclick = function () {
          var on = toggleConfused(cid, key, cnote.value);
          cf.classList.toggle("on", on);
          cf.textContent = on ? "❓ 待问" : "❓ 没听懂";
          cnote.style.display = on ? "block" : "none";
          refreshProgress();
        };
        card.appendChild(cf); card.appendChild(cnote);
        sec.appendChild(card);
      });
      // 本模块考题：概念页后紧跟该模块的全部考题（选择/填空/简答/论述/名词）
      var qWrap = el("div", "modquiz");
      function qh(id, text) { var h = el("h3", "", text); h.id = id; return h; }
      if (m.mcq && m.mcq.length) {
        qWrap.appendChild(qh("m" + m.i + "-mcq", "📝 本模块考题 · 选择题（配套题库 · 点选项即时判分）"));
        m.mcq.forEach(function (q, i) { qWrap.appendChild(renderMCQ(cid, q, i + 1)); });
      }
      if (m.judge && m.judge.length) {
        qWrap.appendChild(qh("m" + m.i + "-judge", "📝 本模块考题 · 判断题（配套题库 · 点“对/错”即时判分）"));
        m.judge.forEach(function (q, i) { qWrap.appendChild(renderJudge(cid, q, i + 1)); });
      }
      if (m.fill && m.fill.length) {
        qWrap.appendChild(qh("m" + m.i + "-fill", "📝 本模块考题 · 填空题（配套题库 · 输入答案自动判分）"));
        m.fill.forEach(function (q, i) { qWrap.appendChild(renderFill(cid, q, i + 1)); });
      }
      if (qWrap.children.length) sec.appendChild(qWrap);
      main.appendChild(sec);
    });

    main.appendChild(renderChapterTest(cid, ch));
    main.appendChild(renderAfterClass(cid, ch));
    main.appendChild(renderChapterExam(cid, ch));
    main.appendChild(el("footer", "", "仅供个人学习使用 ｜ 数据保存在本机浏览器 localStorage"));
    refreshProgress();
  }

  function mGradeAll(cid) {
    var n = 0;
    document.querySelectorAll(".q").forEach(function (q) { if (typeof q._check === "function") { q._check(); n++; } });
    var ch = window.CHAPTERS[cid], host = document.getElementById("statsbox");
    if (ch && host) renderStats(cid, ch, host);
    alert("已判分：本次检查 " + n + " 道填空题。选择题为点选即时判分。可在左侧查看『学习统计』或『错题本』。");
  }

  /* ================= flashcards (auto-derived) ================= */
  function noteSection(notes, head) {
    var i = (notes || "").indexOf(head);
    if (i < 0) return "";
    var t = notes.slice(i + head.length);
    var j = t.search(/\n\s*【/);
    if (j >= 0) t = t.slice(0, j);
    return t.replace(/^\s+|\s+$/g, "");
  }
  function frontHtml(c) {
    return esc(c.front) + (c.frontImg ? '<img class="fc-img" src="' + c.frontImg + '" loading="lazy" alt="">' : "");
  }
  function buildCards() {
    var cards = [];
    (window.MANIFEST || []).forEach(function (m) {
      var ch = window.CHAPTERS[m.id]; if (!ch) return;
      (ch.term || []).forEach(function (q) {
        var modName = (q.modI != null && ch.modules[q.modI]) ? ch.modules[q.modI].name : "";
        cards.push({
          id: "fc_term_" + q.id, ch: m.id, mod: (q.modI != null ? q.modI : null), modName: modName, tag: "名词解释", front: q.term,
          back: "<b>定义</b><br>" + esc(q.def).replace(/\n/g, "<br>") + (q.kps ? '<div class="fc-kps">踩分点：' + esc(q.kps) + "</div>" : ""),
          plain: q.def, blank: q.term
        });
      });
      (ch.appcards || []).forEach(function (c, i) {
        cards.push({
          id: "fc_app_" + m.id + "_" + i, ch: m.id, mod: c.mod, modName: c.modName || "应用综合",
          tag: "应用卡片", subjective: true, front: c.front,
          back: esc(c.back).replace(/\n/g, "<br>") + (c.points ? '<div class="fc-kps">踩分点：' + esc(c.points) + "</div>" : ""),
          plain: c.back, blank: ""
        });
      });
      ch.modules.forEach(function (mod) {
        mod.slides.forEach(function (s) {
          var kp0 = m.id + "_s" + mod.i + "_" + s.i;
          (s.cards || []).forEach(function (c, i) {
            var back = esc(c.back).replace(/\n/g, "<br>");
            if (c.mnemonic) back += '<div class="fc-mn">💡 ' + esc(c.mnemonic) + "</div>";
            if (c.useImg && s.img) back += '<img class="fc-img" src="' + s.img + '" loading="lazy" alt="">';
            cards.push({ id: "fc_s_" + kp0 + "_" + i, ch: m.id, mod: mod.i, modName: mod.name, tag: "掌握卡片", front: c.front, back: back, plain: c.back, blank: c.blank || "", blank2: c.blank2 || "" });
          });
          var noteKp = m.id + "_s" + mod.i + "_" + s.i;
          var figExp = noteSection(s.notes || "", "【读图讲解】");
          if (figExp && s.img) cards.push({
            id: "fc_fig_" + noteKp, ch: m.id, mod: mod.i, modName: mod.name, tag: "读图卡片", subjective: true,
            front: "看图讲解：" + (s.title || ""), frontImg: s.img, back: esc(figExp).replace(/\n/g, "<br>"),
            plain: figExp, blank: ""
          });
          var enExp = noteSection(s.notes || "", "【本页英文讲解】");
          if (enExp && s.img) cards.push({
            id: "fc_en_" + noteKp, ch: m.id, mod: mod.i, modName: mod.name, tag: "英文页讲解", subjective: true,
            front: (s.title || "English page"), frontImg: s.img, back: esc(enExp).replace(/\n/g, "<br>"),
            plain: enExp, blank: ""
          });
          var pgExp = noteSection(s.notes || "", "【本页讲解】");
          if (pgExp && s.img) cards.push({
            id: "fc_pg_" + noteKp, ch: m.id, mod: mod.i, modName: mod.name, tag: "本页讲解", subjective: true,
            front: (s.title || ""), frontImg: s.img, back: esc(pgExp).replace(/\n/g, "<br>"),
            plain: pgExp, blank: ""
          });
        });
      });
    });
    (window.GLOSSARY || []).forEach(function (g, i) {
      cards.push({
        id: "fc_gloss_" + i, ch: g.ch, mod: null, modName: "", tag: "术语", front: g.t,
        back: (g.en ? "<b>" + esc(g.en) + "</b><br>" : "") + esc(g.d),
        plain: g.d, blank: g.t
      });
    });
    return cards;
  }
  function cardMap() { var m = {}; buildCards().forEach(function (c) { m[c.id] = c; }); return m; }

  function renderFlashcards() {
    var ctl = document.getElementById("fcctl"), host = document.getElementById("fchost"), progEl = document.getElementById("fcprog");
    if (!host) return;
    var cards = buildCards();
    function renderProgress() {
      if (!progEl) return;
      var now = Date.now(), learned = 0, mastered = 0, due = 0, byTag = {};
      cards.forEach(function (c) {
        var s = srsGet(c.id);
        var t = byTag[c.tag] = byTag[c.tag] || { n: 0, learned: 0 };
        t.n++;
        if (s) {
          learned++; t.learned++;
          if ((s.reps || 0) >= 3) mastered++;
          if (s.due <= now) due++;
        }
      });
      var tags = Object.keys(byTag).map(function (t) {
        return '<span class="fcp-tag">' + esc(t) + " " + byTag[t].learned + "/" + byTag[t].n + "</span>";
      }).join("");
      progEl.innerHTML = '<div class="fcp"><span class="fcp-big">已学 ' + learned + "/" + cards.length + "</span>" +
        "<span>掌握 <b>" + mastered + "</b></span><span>待复习 <b>" + due + "</b></span>" +
        '<span class="fcp-tags">' + tags + "</span></div>";
    }
    var names = { ch01: "绪论", ch02: "质膜", ch03: "内膜系统", ch04: "蛋白质运输", ch05: "后翻译转运", ch06: "微管", ch07: "微丝", ch08: "中间纤维", ch09: "细胞周期", ch10: "信号(一)", ch11: "信号(二)", ch12: "衰老凋亡", ch13: "癌细胞" };
    var chs = {}, tags = {};
    cards.forEach(function (c) { if (c.ch) chs[c.ch] = 1; tags[c.tag] = 1; });
    var curCh = "all", curTag = "all", curMod = "all", mode = "填空", dueOnly = false, wrongOnly = false, deck = [], pos = 0;
    try {
      var usp = new URLSearchParams(location.search);
      var qp = usp.get("ch"); if (qp && chs[qp]) curCh = qp;
      if (usp.get("due") === "1") dueOnly = true;
    } catch (e) { }
    ctl.innerHTML = "";
    var row1 = el("div", "fc-chips"), rowMod = el("div", "fc-chips"), row2 = el("div", "fc-chips"), row3 = el("div", "fc-chips"), row0 = el("div", "fc-chips");
    var dueN = cards.filter(function (c) { var s = srsGet(c.id); return s && s.due <= Date.now(); }).length;
    var bDue = el("button", "fc-chip" + (dueOnly ? " on" : ""), "📅 今日卡片（" + dueN + " 张到期）");
    bDue.onclick = function () { dueOnly = !dueOnly; wrongOnly = false; curCh = "all"; curTag = "all"; curMod = "all"; sync(); build(); };
    row0.appendChild(bDue);
    var wrongN = cards.filter(function (c) { var a = fcAnsGet(c.id); return a && !a.lastOk; }).length;
    var bWrong = el("button", "fc-chip" + (wrongOnly ? " on" : ""), "❌ 重练错卡（" + wrongN + "）");
    bWrong.onclick = function () { wrongOnly = !wrongOnly; dueOnly = false; curCh = "all"; curTag = "all"; curMod = "all"; sync(); build(); };
    row0.appendChild(bWrong);
    function mk(label, val, group) {
      var b = el("button", "fc-chip", label); b.dataset.v = val;
      b.onclick = function () {
        dueOnly = false;
        if (group === "ch") { curCh = val; curMod = "all"; } else if (group === "tag") curTag = val; else mode = val;
        sync(); build();
      };
      return b;
    }
    row1.appendChild(mk("全部章节", "all", "ch"));
    Object.keys(chs).sort().forEach(function (c) { row1.appendChild(mk(names[c] || c, c, "ch")); });
    function renderModChips() {
      rowMod.innerHTML = "";
      if (curCh === "all") { rowMod.style.display = "none"; return; }
      rowMod.style.display = "";
      rowMod.appendChild(el("span", "fc-chiplabel", "模块："));
      var b0 = el("button", "fc-chip" + (curMod === "all" ? " on" : ""), "整章");
      b0.onclick = function () { curMod = "all"; sync(); build(); }; rowMod.appendChild(b0);
      var mods = {};
      cards.forEach(function (c) { if (c.ch === curCh && c.mod != null) mods[c.mod] = c.modName || ("模块" + c.mod); });
      Object.keys(mods).sort(function (a, b) { return a - b; }).forEach(function (mi) {
        var nm = mods[mi], lab = nm.length > 18 ? nm.slice(0, 18) + "…" : nm;
        var b = el("button", "fc-chip" + (String(curMod) === String(mi) ? " on" : ""), lab);
        b.title = nm; b.onclick = function () { curMod = mi; sync(); build(); }; rowMod.appendChild(b);
      });
    }
    row2.appendChild(mk("全部类型", "all", "tag"));
    Object.keys(tags).forEach(function (t) { row2.appendChild(mk(t, t, "tag")); });
    [["背", "背"], ["填空", "填空"], ["写", "写"]].forEach(function (o) { row3.appendChild(mk("模式：" + o[0], o[1], "mode")); });
    ctl.appendChild(row0); ctl.appendChild(row1); ctl.appendChild(rowMod); ctl.appendChild(row2); ctl.appendChild(row3);
    // 分类学习：按章 / 主题（模块）
    var catsEl = document.getElementById("fccats");
    if (catsEl) {
      var cats = {};
      cards.forEach(function (c) {
        if (!c.ch) return;
        var cat = cats[c.ch] = cats[c.ch] || { name: names[c.ch] || c.ch, total: 0, mods: {} };
        cat.total++;
        if (c.mod != null) { var mm = cat.mods[c.mod] = cat.mods[c.mod] || { name: c.modName || ("模块" + c.mod), count: 0 }; mm.count++; }
      });
      var ch2 = '<div class="fc-catbox"><div class="fc-cathead">📂 分类学习（点「学这组」只练该章/该主题） ' +
        '<button class="fc-pdf" data-ch="">🖨 导出全部闪卡PDF</button></div>';
      Object.keys(cats).sort().forEach(function (cid) {
        var cat = cats[cid];
        ch2 += '<details class="fc-cat"><summary>' + esc(cat.name) + ' <span class="fc-cnt">' + cat.total + ' 张</span></summary>' +
          '<div class="fc-catrow"><button class="fc-go" data-ch="' + cid + '" data-mod="">学整章（' + cat.total + '）</button> ' +
          '<button class="fc-pdf" data-ch="' + cid + '">🖨 导出本章PDF</button></div>';
        Object.keys(cat.mods).sort(function (a, b) { return a - b; }).forEach(function (mi) {
          var mm = cat.mods[mi];
          ch2 += '<div class="fc-catrow"><button class="fc-go" data-ch="' + cid + '" data-mod="' + mi + '">' + esc(mm.name) + '（' + mm.count + '）</button></div>';
        });
        ch2 += "</details>";
      });
      ch2 += "</div>";
      catsEl.innerHTML = ch2;
      Array.prototype.forEach.call(catsEl.querySelectorAll(".fc-go"), function (b) {
        b.onclick = function () {
          curCh = b.dataset.ch; curMod = b.dataset.mod === "" ? "all" : b.dataset.mod; curTag = "all";
          sync(); build();
          host.scrollIntoView({ behavior: "smooth" });
        };
      });
      Array.prototype.forEach.call(catsEl.querySelectorAll(".fc-pdf"), function (b) {
        b.onclick = function () { if (b.dataset.ch) exportCardsPDF(b.dataset.ch); else exportAllCardsPDF(); };
      });
    }
    function sync() {
      bDue.classList.toggle("on", dueOnly);
      bWrong.classList.toggle("on", wrongOnly);
      Array.prototype.forEach.call(row1.children, function (b) { b.classList.toggle("on", !dueOnly && !wrongOnly && b.dataset.v === curCh); });
      Array.prototype.forEach.call(row2.children, function (b) { b.classList.toggle("on", !dueOnly && !wrongOnly && b.dataset.v === curTag); });
      Array.prototype.forEach.call(row3.children, function (b) { b.classList.toggle("on", b.dataset.v === mode); });
      renderModChips();
    }
    function build() {
      deck = cards.filter(function (c) {
        if (dueOnly) { var s = srsGet(c.id); if (!s || s.due > Date.now()) return false; }
        if (wrongOnly) { var a = fcAnsGet(c.id); if (!a || a.lastOk) return false; }
        return (curCh === "all" || c.ch === curCh) && (curTag === "all" || c.tag === curTag) &&
          (curMod === "all" || String(c.mod) === String(curMod));
      });
      for (var i = deck.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = deck[i]; deck[i] = deck[j]; deck[j] = t; }
      pos = 0; renderProgress(); show();
    }
    function rateRow(c) {
      var r = el("div", "fc-rate"); r.style.display = "none";
      [["不会", 0], ["模糊", 1], ["会", 2]].forEach(function (o, i) {
        var b = el("button", o[2], o[0]);
        b.onclick = function () {
          srsRate(c.id, o[1]);
          if (c.subjective) { var o2 = fcAnsAll(); if (o2[c.id]) { o2[c.id].lastOk = (o[1] >= 2); jset(PREFIX + "fcans", o2); } }
          renderProgress(); renderRecords(); pos++; show();
        };
        r.appendChild(b);
      });
      return r;
    }
    function show() {
      if (!deck.length) { host.innerHTML = '<p class="empty">没有符合条件的卡片。</p>'; return; }
      if (pos >= deck.length) {
        host.innerHTML = '<div class="fc-done">🎉 本组完成（共 ' + deck.length + ' 张）<div style="margin-top:10px"><button class="navbtn" style="width:auto" id="fcAgain">再来一组</button></div></div>';
        var b = document.getElementById("fcAgain"); if (b) b.onclick = build; return;
      }
      var c = deck[pos];
      var rec = fcAnsGet(c.id);
      var recLine = rec ? '<div class="fc-rec">📝 已答 ' + rec.n + " 次 · 正确 " + rec.okN + " 次" +
        (rec.last ? " ｜ 上次：" + esc(String(rec.last).slice(0, 24)) + (rec.lastOk ? " ✓" : " ✗") : "") + "</div>" : "";
      var head = '<div class="fc-progress">第 ' + (pos + 1) + " / " + deck.length + " 张 · " + esc(c.tag) + " · " + mode + "</div>" + recLine;
      if (mode === "背") {
        host.innerHTML = head + '<div class="fc-card" id="fcCard"><div class="fc-front">' + frontHtml(c) + '</div>' +
          '<div class="fc-back" style="display:none">' + c.back + "</div></div>" +
          '<div class="fc-hint">点击卡片翻面</div>';
        var card = document.getElementById("fcCard");
        var rr = rateRow(c); host.appendChild(rr);
        card.onclick = function () {
          card.querySelector(".fc-back").style.display = "block";
          card.querySelector(".fc-front").style.display = "none";
          rr.style.display = "flex";
        };
      } else if (mode === "写") {
        if (c.subjective) {
          host.innerHTML = head + '<div class="fc-card"><div class="fc-front">' + frontHtml(c) + '</div></div>' +
            '<div class="fc-input"><textarea class="fc-ta" placeholder="先自己写下答题要点（可选，自动保存）…"></textarea></div>' +
            '<div class="fc-input"><button class="fc-check">显示参考答案</button></div>' +
            '<div class="fc-back" style="display:none">' + c.back + "</div>";
          var rrS = rateRow(c); host.appendChild(rrS);
          var ta = host.querySelector(".fc-ta"), bkS = host.querySelector(".fc-back");
          var rec0 = fcAnsGet(c.id); if (rec0 && rec0.last) ta.value = rec0.last;
          host.querySelector(".fc-check").onclick = function () {
            fcAnsSave(c.id, "写", ta.value, null); renderRecords();
            bkS.style.display = "block"; rrS.style.display = "flex";
          };
        } else {
          host.innerHTML = head + '<div class="fc-card"><div class="fc-front">' + frontHtml(c) + '</div></div>' +
            '<div class="fc-input"><input class="fc-ans" placeholder="输入你的答案…"><button class="fc-check">检查</button></div>' +
            '<div class="fc-back" style="display:none">' + c.back + "</div>";
          var rr2 = rateRow(c); host.appendChild(rr2);
          var inp = host.querySelector(".fc-ans"), bk = host.querySelector(".fc-back");
          var doCheck = function () {
            var ok = fuzzyMatch(c.plain || "", inp.value);
            inp.classList.remove("right", "wrong"); inp.classList.add(ok ? "right" : "wrong");
            fcAnsSave(c.id, "写", inp.value, ok); renderRecords();
            bk.style.display = "block"; rr2.style.display = "flex";
          };
          host.querySelector(".fc-check").onclick = doCheck;
          inp.addEventListener("keydown", function (e) { if (e.key === "Enter") doCheck(); });
        }
      } else {
        if (c.subjective) { mode = "写"; sync(); show(); return; }
        var cloze = c.plain || "", blank = c.blank || "", blank2 = c.blank2 || "", cardInner, answers = [];
        if (blank && cloze.indexOf(blank) >= 0) {
          if (blank2 && blank2 !== blank && cloze.indexOf(blank2) >= 0) {
            cardInner = '<div class="fc-front">' + esc(c.front) + '</div><div class="fc-cloze">' +
              esc(cloze.replace(blank, "①______").replace(blank2, "②______")) + "</div>";
            answers = [blank, blank2];
          } else {
            cardInner = '<div class="fc-front">' + esc(c.front) + '</div><div class="fc-cloze">' + esc(cloze.replace(blank, "______")) + "</div>";
            answers = [blank];
          }
        } else if ((c.tag === "名词解释" || c.tag === "术语") && c.front && c.plain) {
          cardInner = '<div class="fc-front">' + esc(c.plain) + "</div>";
          answers = [c.front];
        } else { mode = "写"; sync(); show(); return; }
        var inputsHtml = answers.map(function (a, i) {
          var lbl = answers.length > 1 ? ("①②③".charAt(i) + " ") : "";
          return '<input class="fc-ans" placeholder="' + lbl + "填 " + a.length + ' 字">';
        }).join("");
        host.innerHTML = head + '<div class="fc-card">' + cardInner + "</div>" +
          '<div class="fc-input">' + inputsHtml + '<button class="fc-check">检查</button></div>' +
          '<div class="fc-back" style="display:none">' + c.back + "</div>";
        var rr3 = rateRow(c); host.appendChild(rr3);
        var inps = host.querySelectorAll(".fc-ans"), bk3 = host.querySelector(".fc-back");
        var doCheck3 = function () {
          var allOk = true, joined = [];
          Array.prototype.forEach.call(inps, function (inp, i) {
            var ok = fuzzyMatch(answers[i], inp.value);
            inp.classList.remove("right", "wrong"); inp.classList.add(ok ? "right" : "wrong");
            joined.push(inp.value); if (!ok) allOk = false;
          });
          fcAnsSave(c.id, "填空", joined.join(" / "), allOk); renderRecords();
          bk3.style.display = "block"; rr3.style.display = "flex";
        };
        host.querySelector(".fc-check").onclick = doCheck3;
        Array.prototype.forEach.call(inps, function (inp) { inp.addEventListener("keydown", function (e) { if (e.key === "Enter") doCheck3(); }); });
      }
    }
    var recEl = document.getElementById("fcrec");
    function renderRecords() {
      if (!recEl) return;
      var ans = fcAnsAll();
      var answered = cards.filter(function (c) { return ans[c.id]; });
      if (!answered.length) {
        recEl.innerHTML = '<div class="fc-recb"><div class="fc-cathead">📊 作答记录</div>' +
          '<div class="fc-recsum">还没有作答记录。做几道「填空 / 写」后，这里会显示正确率与错卡。</div></div>';
        return;
      }
      var okN = answered.filter(function (c) { return ans[c.id].lastOk === true; }).length;
      var wrongCards = answered.filter(function (c) { return ans[c.id].lastOk === false; });
      var byCh = {};
      answered.forEach(function (c) { var a = ans[c.id]; var t = byCh[c.ch] = byCh[c.ch] || { n: 0, ok: 0 }; t.n++; if (a.lastOk) t.ok++; });
      var h = '<div class="fc-recb"><div class="fc-cathead">📊 作答记录</div>' +
        '<div class="fc-recsum">已答 <b>' + answered.length + "</b> 张 · 正确 <b>" + okN + "</b> · 错 <b>" + wrongCards.length +
        "</b>（正确率 " + Math.round(okN * 100 / answered.length) + "%）</div>" +
        '<div class="fc-recsum">' + Object.keys(byCh).sort().map(function (cid) { var t = byCh[cid]; return esc(names[cid] || cid) + " " + t.ok + "/" + t.n; }).join(" ｜ ") + "</div>";
      if (wrongCards.length) {
        h += '<details class="fc-cat"><summary>错卡 ' + wrongCards.length + ' 张（点上方「重练错卡」专练）</summary><ul class="fc-wlist">' +
          wrongCards.slice(0, 60).map(function (c) { return "<li>" + esc(c.front) + ' <span class="fc-recans">你答：' + esc(String(ans[c.id].last).slice(0, 20)) + "</span></li>"; }).join("") +
          "</ul></details>";
      }
      h += "</div>";
      recEl.innerHTML = h;
    }
    renderRecords();
    sync(); build();
  }

  /* ================= mock exam ================= */
  function renderExam() {
    var ctl = document.getElementById("examctl"), host = document.getElementById("examhost");
    var timerEl = document.getElementById("examtimer");
    if (!ctl || !host) return;
    var names = { ch01: "绪论", ch02: "质膜", ch03: "内膜系统", ch04: "蛋白质运输", ch05: "后翻译转运", ch06: "微管", ch07: "微丝", ch08: "中间纤维", ch09: "细胞周期", ch10: "信号(一)", ch11: "信号(二)", ch12: "衰老凋亡", ch13: "癌细胞" };
    var ztNames = ZT_NAMES;
    var types = [["mcq", "选择题"], ["judge", "判断题"], ["fill", "填空题"], ["short", "简答题"], ["calc", "论述/实验/计算"], ["term", "名词解释"]];
    var pool = [];
    (window.MANIFEST || []).forEach(function (m) {
      var ch = window.CHAPTERS[m.id]; if (!ch) return;
      types.forEach(function (t) { (ch[t[0]] || []).forEach(function (q) { pool.push({ cid: m.id, kind: t[0], q: q }); }); });
    });
    function ztItems() {
      var tg = document.getElementById("exZt");
      if (!tg || !tg.checked) return [];
      var sel = Array.prototype.map.call(ctl.querySelectorAll(".ex-zch:checked"), function (x) { return x.value; });
      var out = [], O = window.ZTOBJ || {};
      Object.keys(O).forEach(function (c) {
        if (sel.indexOf(c) < 0) return;
        ["mcq", "judge", "fill"].forEach(function (k) {
          (O[c][k] || []).forEach(function (x, i) {
            out.push({ cid: "T" + c, kind: k, q: { id: "zt_" + c + "_" + k + "_" + i, q: x.q, o: x.o, a: x.a, e: x.e, kp: null } });
          });
        });
      });
      return out;
    }
    ctl.innerHTML =
      '<div class="ex-row"><b>章节：</b>' + (window.MANIFEST || []).map(function (m) {
        return '<label class="ex-lb"><input type="checkbox" class="ex-ch" value="' + m.id + '" checked> ' + esc(names[m.id] || m.title || m.id) + "</label>";
      }).join("") + "</div>" +
      '<div class="ex-row"><b>题型：</b>' + types.map(function (t) {
        return '<label class="ex-lb"><input type="checkbox" class="ex-ty" value="' + t[0] + '" checked> ' + t[1] + "</label>";
      }).join("") + "</div>" +
      '<div class="ex-row"><b>题库真题：</b><label class="ex-lb"><input type="checkbox" id="exZt"> 纳入客观真题（选择/判断/填空，配套题库）</label></div>' +
      '<div class="ex-row" id="exZtRow" style="display:none"><b>真题章节：</b>' +
      (window.ZTOBJ ? Object.keys(window.ZTOBJ).sort().map(function (c) {
        return '<label class="ex-lb"><input type="checkbox" class="ex-zch" value="' + c + '" checked> ' + esc(ztNames[c] || c) + "</label>";
      }).join("") : "<span>（未加载 data/ztobj.js）</span>") + "</div>" +
      '<div class="ex-row"><b>题量：</b><select id="exCount"><option>10</option><option selected>20</option><option>30</option><option>50</option></select>' +
      '<b>时间：</b><select id="exMin"><option value="15">15 分钟</option><option value="30" selected>30 分钟</option><option value="60">60 分钟</option><option value="120">120 分钟</option></select>' +
      '<button id="exFull" class="navbtn" style="width:auto;margin:0;background:#c0392b;border-color:#c0392b">📄 802 整套模拟</button>' +
      '<button id="exStart" class="navbtn" style="width:auto;margin:0">开始测验</button></div>';
    var ztToggle = document.getElementById("exZt"), ztRow = document.getElementById("exZtRow");
    if (ztToggle) ztToggle.onchange = function () { ztRow.style.display = ztToggle.checked ? "" : "none"; };
    Object.keys(window.ZTOBJ || {}).forEach(function (c) { names["T" + c] = "真题·" + (ztNames[c] || c); });
    var timer = null, remain = 0, current = [], examMode = "custom";
    function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }
    function fmt(s) { var m = Math.floor(s / 60), x = s % 60; return (m < 10 ? "0" : "") + m + ":" + (x < 10 ? "0" : "") + x; }
    function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
    function start(plan) {
      examMode = plan ? "full" : "custom";
      var chs = Array.prototype.map.call(ctl.querySelectorAll(".ex-ch:checked"), function (x) { return x.value; });
      var tys = Array.prototype.map.call(ctl.querySelectorAll(".ex-ty:checked"), function (x) { return x.value; });
      if (!plan && (!chs.length || !tys.length)) { alert("请至少选择一个章节和一个题型。"); return; }
      var n = parseInt(document.getElementById("exCount").value, 10);
      var mins = parseInt(document.getElementById("exMin").value, 10);
      var cand = pool.filter(function (it) {
        return (plan || chs.indexOf(it.cid) >= 0) && (plan || tys.indexOf(it.kind) >= 0);
      });
      var zi = ztItems();
      if (!plan) zi = zi.filter(function (it) { return tys.indexOf(it.kind) >= 0; });
      cand = cand.concat(zi);
      if (plan) {
        mins = plan.minutes || mins; current = [];
        Object.keys(plan.counts).forEach(function (k) {
          current = current.concat(shuffle(cand.filter(function (it) { return it.kind === k; })).slice(0, plan.counts[k]));
        });
      } else {
        shuffle(cand); current = cand.slice(0, n);
      }
      host.innerHTML = "";
      current.forEach(function (it, i) {
        var wrap = el("div", "ex-item");
        wrap.appendChild(el("div", "ex-num", "第 " + (i + 1) + " 题 · " + esc(names[it.cid] || it.cid)));
        var c;
        if (it.kind === "mcq") c = renderMCQ(it.cid, it.q, i + 1);
        else if (it.kind === "judge") c = renderJudge(it.cid, it.q, i + 1);
        else if (it.kind === "fill") c = renderFill(it.cid, it.q, i + 1);
        else c = renderSelf(it.cid, it.q, i + 1, it.kind);
        wrap.appendChild(c); host.appendChild(wrap);
      });
      remain = mins * 60;
      if (timerEl) { timerEl.style.display = "block"; timerEl.textContent = "⏱ 剩余 " + fmt(remain); }
      stopTimer();
      timer = setInterval(function () {
        remain--; if (timerEl) timerEl.textContent = "⏱ 剩余 " + fmt(remain);
        if (remain <= 0) { stopTimer(); submit(true); }
      }, 1000);
      var bar = el("div", "ex-bar"); var bs = el("button", "navbtn", "📋 交卷判分");
      bs.onclick = function () { stopTimer(); submit(false); }; bar.appendChild(bs); host.appendChild(bar);
    }
    function isCorrect(it) {
      var cid = it.cid, q = it.q, r;
      if (it.kind === "mcq") { r = mcqStore(cid)[q.id]; return r && r.last === String(q.a); }
      if (it.kind === "judge") { r = judgeStore(cid)[q.id]; return r && r.last === String(q.a); }
      if (it.kind === "fill") { r = fillStore(cid)[q.id]; return r && fuzzyMatch(q.a, r.last); }
      r = selfStore(cid)[q.id]; return r && r.state === "ok";
    }
    function submit(auto) {
      stopTimer();
      if (timerEl) timerEl.textContent = "⏱ 已交卷";
      var ok = 0, weak = {};
      current.forEach(function (it) { if (isCorrect(it)) ok++; else if (it.q.kp) weak[it.q.kp] = 1; });
      var total = current.length || 1;
      var pct = Math.round(ok * 100 / total);
      try {
        var o = jget(PREFIX + "examBest", {});
        if (!o.best || pct > o.best) { o.best = pct; o.bestTs = Date.now(); }
        o.last = pct; o.lastTs = Date.now(); o.n = current.length; o.mode = examMode;
        jset(PREFIX + "examBest", o);
        var wk = isoWeek(new Date()), wb = jget(PREFIX + "weekBoss", {}), cw = wb[wk] || { runs: 0 };
        cw.runs++; cw.last = pct; if (!cw.best || pct > cw.best) cw.best = pct;
        cw.n = current.length; cw.mode = examMode; cw.ts = Date.now();
        wb[wk] = cw; jset(PREFIX + "weekBoss", wb);
      } catch (e) { }
      var h = '<div class="statsbox"><h3 style="margin:0">📊 成绩</h3>' +
        "<p>得分（客观自动 + 主观自评）：<b>" + ok + " / " + current.length + "</b>（" + Math.round(ok * 100 / total) + "%）" + (auto ? " · 时间到自动交卷" : "") + "</p>" +
        (Object.keys(weak).length ? "<p>待加强知识点 " + Object.keys(weak).length + " 个，去「今日复习」巩固。</p>" : "<p>全部正确，很好！</p>") +
        '<p><a class="navbtn" style="display:inline-block;width:auto;text-decoration:none" href="review.html">🔁 去复习</a></p></div>';
      var res = el("div", "ex-result", h); host.appendChild(res);
      res.scrollIntoView({ behavior: "smooth" });
    }
    document.getElementById("exStart").onclick = function () { start(); };
    document.getElementById("exFull").onclick = function () {
      start({ minutes: 180, counts: { term: 5, fill: 10, mcq: 15, judge: 10, short: 3, calc: 2 } });
    };
  }

  /* ================= review page (spaced repetition) ================= */
  function kpIndex() {
    var kp = {}, q = {}, titles = {};
    (window.MANIFEST || []).forEach(function (m) {
      var ch = window.CHAPTERS[m.id]; if (!ch) return;
      titles[m.id] = m.title;
      ch.modules.forEach(function (mod) {
        mod.slides.forEach(function (s) { kp[m.id + "_s" + mod.i + "_" + s.i] = { cid: m.id, slide: s }; });
      });
      ["mcq", "judge", "fill", "short", "calc", "term"].forEach(function (kind) {
        (ch[kind] || []).forEach(function (x) { q[x.id] = { cid: m.id, kind: kind, q: x }; });
      });
    });
    return { kp: kp, q: q, titles: titles };
  }
  function kindName(k) { return { mcq: "选择题", judge: "判断题", fill: "填空题", short: "简答题", calc: "论述/实验/计算", term: "名词解释" }[k] || k; }
  function answerHtml(info) {
    var q = info.q, k = info.kind, a = "";
    if (k === "mcq") {
      a = String(q.a);
      for (var i = 0; i < (q.o || []).length; i++) { if (String(q.o[i]).trim().charAt(0) === String(q.a).trim()) { a = q.o[i]; break; } }
    } else if (k === "term") a = q.def || "";
    else a = q.a != null ? q.a : "";
    var h = "<div>答案：<b>" + esc(a) + "</b></div>";
    if (q.e) h += '<div class="rev-exp">' + esc(q.e) + "</div>";
    if (q.kps) h += '<div class="rev-kps">踩分点：' + esc(q.kps) + "</div>";
    return h;
  }
  function renderReview() {
    var host = document.getElementById("reviewhost"), dueEl = document.getElementById("duecount");
    if (!host) return;
    var idx = kpIndex();
    var cmap = cardMap();
    function cardCard(id, c) {
      var box = el("div", "rev-card");
      box.innerHTML = '<div class="rev-meta">' + esc(idx.titles[c.ch] || c.ch || "") + " · " + esc(c.tag) + "</div>" +
        '<div class="rev-title">' + esc(c.front) + "</div>";
      var body = el("div", "rev-ans"); body.style.display = "none"; body.innerHTML = c.back;
      var rv = el("button", "rev-reveal", "显示答案"); rv.setAttribute("data-open", "显示答案");
      rv.onclick = toggle(rv, body);
      box.appendChild(rv); box.appendChild(body); box.appendChild(rateRow(id));
      return box;
    }
    function toggle(btn, box) {
      return function () {
        var open = box.style.display !== "none";
        box.style.display = open ? "none" : "block";
        btn.textContent = open ? btn.getAttribute("data-open") : "收起";
      };
    }
    function rateRow(id) {
      var row = el("div", "rev-rate");
      row.appendChild(el("span", "rev-ratelbl", "记住程度："));
      [["不会", 0, "no"], ["模糊", 1, "mid"], ["会", 2, "ok"]].forEach(function (o) {
        var b = el("button", o[2], o[0]);
        b.onclick = function () { srsRate(id, o[1]); render(); };
        row.appendChild(b);
      });
      return row;
    }
    function kpCard(id, info) {
      var s = info.slide, c = el("div", "rev-card");
      c.innerHTML = '<div class="rev-meta">' + esc(idx.titles[info.cid] || info.cid) + " · " + esc(s.sec || "") + "</div>" +
        '<div class="rev-title">' + esc(s.title) + "</div>" +
        '<div class="rev-hint">先在心里回忆这一页讲了什么，再展开核对。</div>';
      var body = el("div", "rev-body"); body.style.display = "none";
      body.innerHTML = '<div class="notes">' + esc(s.notes) + "</div>" +
        (s.points && s.points.length ? '<div class="points"><div class="pt-h">📌 本页要点</div><ul>' + s.points.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul></div>" : "") +
        (s.fig ? '<div class="fignote"><div class="fn-h">🔍 图注解读</div><p>' + esc(s.fig).replace(/\n/g, "<br>") + "</p></div>" : "");
      var rv = el("button", "rev-reveal", "展开讲解"); rv.setAttribute("data-open", "展开讲解");
      rv.onclick = toggle(rv, body);
      c.appendChild(rv); c.appendChild(body); c.appendChild(rateRow(id));
      return c;
    }
    function qCard(id, info) {
      var q = info.q, c = el("div", "rev-card");
      c.innerHTML = '<div class="rev-meta">' + esc(idx.titles[info.cid] || info.cid) + " · " + esc(kindName(info.kind)) + "</div>" +
        '<div class="rev-title">' + esc(q.q || q.term || "") + "</div>";
      if (info.kind === "mcq" && q.o) {
        var opts = el("div", "rev-opts");
        q.o.forEach(function (o, i) {
          var b = el("button", "rev-opt", esc(o));
          b.onclick = function () {
            var cl = function (s) { return String(s).trim().charAt(0); };
            Array.prototype.forEach.call(opts.children, function (x) { if (cl(x.textContent) === String(q.a).trim()) x.classList.add("right"); });
            if (cl(o) !== String(q.a).trim()) b.classList.add("wrong");
            ans.style.display = "block";
          };
          opts.appendChild(b);
        });
        c.appendChild(opts);
      }
      var ans = el("div", "rev-ans"); ans.style.display = "none"; ans.innerHTML = answerHtml(info);
      var rv = el("button", "rev-reveal", "显示答案"); rv.setAttribute("data-open", "显示答案");
      rv.onclick = toggle(rv, ans);
      c.appendChild(rv); c.appendChild(ans); c.appendChild(rateRow(id));
      return c;
    }
    function render() {
      var due = srsDue().filter(function (id) { return idx.kp[id] || idx.q[id] || cmap[id]; });
      var conf = Object.keys(confusedAll()).filter(function (kp) { return idx.kp[kp]; });
      var confSet = {}; conf.forEach(function (k) { confSet[k] = 1; });
      due = conf.concat(due.filter(function (id) { return !confSet[id]; }));
      if (dueEl) dueEl.textContent = due.length;
      host.innerHTML = "";
      if (!due.length) {
        host.innerHTML = '<p class="empty">今天没有待复习的内容。去各章学习，标记已读、做题或翻卡片后会自动安排复习。</p>';
        return;
      }
      due.forEach(function (id) {
        host.appendChild(idx.kp[id] ? kpCard(id, idx.kp[id]) : idx.q[id] ? qCard(id, idx.q[id]) : cardCard(id, cmap[id]));
      });
    }
    render();
  }

  function renderDashboard() {
    var host = document.getElementById("dashbody"); if (!host) return;
    var due = srsDue().length, task = taskState(), streak = streakCount();
    var confN = Object.keys(confusedAll()).length;
    var fcDue = buildCards().filter(function (c) { var s = srsGet(c.id); return s && s.due <= Date.now(); }).length;
    var total = 0, mastered = 0;
    (window.MANIFEST || []).forEach(function (m) {
      var ch = window.CHAPTERS[m.id]; if (!ch) return;
      ch.modules.forEach(function (mod) {
        mod.slides.forEach(function (s) {
          total++;
          if (kpMastery(m.id + "_s" + mod.i + "_" + s.i) >= 0.6) mastered++;
        });
      });
    });
    host.innerHTML = '<div class="dash">' +
      '<div class="dcell"><a href="review.html"><b>' + due + '</b><span>待复习</span></a></div>' +
      '<div class="dcell"><a href="flashcards.html?due=1"><b>' + fcDue + '</b><span>闪卡到期</span></a></div>' +
      '<div class="dcell"><a href="flashcards.html"><b>' + streak + '</b><span>连续打卡（天）</span></a></div>' +
      '<div class="dcell"><b>' + (task.read || 0) + '</b><span>今日已读</span></div>' +
      '<div class="dcell"><b>' + (task.practice || 0) + '</b><span>今日练习</span></div>' +
      '<div class="dcell"><a href="review.html"><b>' + confN + '</b><span>待问/不懂</span></a></div>' +
      '<div class="dcell"><b>' + mastered + "/" + total + '</b><span>已掌握知识点</span></div>' +
      '</div>';
  }

  /* ---------- 学习计划 / 提醒 ---------- */
  function planGet() { return jget(PREFIX + "plan", { exam: "2027-12-20", read: 3, cards: 30, qs: 10 }); }
  function renderPlan() {
    var host = document.getElementById("planbody"); if (!host) return;
    var p = planGet(), task = taskState();
    var days = Math.max(0, Math.ceil((new Date(p.exam + "T00:00:00") - new Date()) / 86400000));
    host.innerHTML =
      '<div class="planrow">考试日期 <input type="date" id="planExam" value="' + p.exam + '"> ' +
      '<span class="hint">距考试 <b>' + days + '</b> 天</span></div>' +
      '<div class="planrow">每日目标：读 <input type="number" id="planRead" min="0" value="' + p.read + '" class="pnum"> 页 · ' +
      '卡片 <input type="number" id="planCards" min="0" value="' + p.cards + '" class="pnum"> 张 · ' +
      '题 <input type="number" id="planQs" min="0" value="' + p.qs + '" class="pnum"> 道</div>' +
      '<div class="planrow hint">今日进度：已读 <b>' + (task.read || 0) + "/" + p.read + '</b> · 练习 <b>' + (task.practice || 0) + "</b> · 复习 <b>" + (task.review || 0) + "</b></div>" +
      '<div class="planrow"><button class="navbtn" style="width:auto;margin:0" id="planRemind">🔔 每日提醒</button> <span id="planRemindMsg" class="hint"></span></div>';
    function save() {
      var q = planGet();
      q.exam = document.getElementById("planExam").value || q.exam;
      q.read = +document.getElementById("planRead").value || 0;
      q.cards = +document.getElementById("planCards").value || 0;
      q.qs = +document.getElementById("planQs").value || 0;
      jset(PREFIX + "plan", q); renderPlan();
    }
    ["planExam", "planRead", "planCards", "planQs"].forEach(function (id) { document.getElementById(id).onchange = save; });
    document.getElementById("planRemind").onclick = setupReminder;
    var rm = jget(PREFIX + "remind", null);
    if (rm && rm.on) document.getElementById("planRemindMsg").textContent = "已开启：" + rm.time + "（页面打开时提醒）";
  }
  function setupReminder() {
    var msg = document.getElementById("planRemindMsg");
    if (!("Notification" in window)) { msg.textContent = "此浏览器不支持通知"; return; }
    Notification.requestPermission().then(function (perm) {
      if (perm === "granted") {
        var t = window.prompt("每天几点提醒？（24 小时制，如 20:00）", "20:00") || "20:00";
        jset(PREFIX + "remind", { on: true, time: t, last: "" });
        msg.textContent = "已开启：" + t + "（需保持页面打开）";
      } else { msg.textContent = "未授权通知"; }
    });
  }
  function maybeRemind() {
    var rm = jget(PREFIX + "remind", null);
    if (!rm || !rm.on || !("Notification" in window) || Notification.permission !== "granted") return;
    var now = new Date(), hm = ("0" + now.getHours()).slice(-2) + ":" + ("0" + now.getMinutes()).slice(-2), today = todayStr();
    if (hm >= rm.time && rm.last !== today) {
      rm.last = today; jset(PREFIX + "remind", rm);
      try { new Notification("细胞生物学 · 今日复习", { body: "该复习啦：打开网站完成今日任务。" }); } catch (e) { }
    }
  }

  /* ================= 历年真题页 ================= */
  /* 历年真题题型识别：判断题(对/错) / 选择题(选项内嵌,答案为字母) / 填空 / 其余简答 */
  function ztParseMC(q, a) {
    var s = String(q || ""), idx = s.search(/[A-D][.．、]/);
    if (idx < 0) return null;
    var stem = s.slice(0, idx).replace(/[（(]\s*[)）]\s*$/, "").trim();
    var rest = s.slice(idx);
    var parts = rest.split(/(?=[A-D][.．、])/).filter(function (x) { return /^[A-D][.．、]/.test(x); });
    if (parts.length < 2) return null;
    var ansL = String(a || "").trim().charAt(0);
    if (!/^[A-D]$/.test(ansL)) return null;
    return { q: stem, o: parts.map(function (p) { return p.replace(/\s+/g, " ").trim(); }), a: ansL };
  }
  function ztItemType(x) {
    var a = String(x.a || "").trim(), q = String(x.q || "");
    if (/^(对|错|正确|错误|√|×)[。.．]?$/.test(a)) {
      var aa = a.replace(/[。.．]/g, ""); if (aa === "正确") aa = "对"; if (aa === "错误") aa = "错";
      return { t: "judge", a: aa };
    }
    var mc = ztParseMC(q, a); if (mc) return { t: "mcq", mc: mc };
    if (/(_{2,}|＿{2,}|[（(]\s*[)）])/.test(q) && a.length <= 20) return { t: "fill" };
    return { t: "short" };
  }
  function renderZhentiSub() {
    var ctl = document.getElementById("ztctl"), host = document.getElementById("zthost"), cnt = document.getElementById("ztcount");
    if (!host) return;
    var Z = window.ZHENTI || {};
    var names = {
      ch01: "第一章 绪论", ch02: "第二章 细胞的统一性与多样性", ch03: "第三章 研究方法", ch04: "第四章 细胞质膜",
      ch05: "第五章 跨膜运输", ch06: "第六章 线粒体和叶绿体", ch07: "第七章 细胞质基质与内膜系统", ch08: "第八章 蛋白质分选与膜泡运输",
      ch09: "第九章 细胞信号转导", ch10: "第十章 细胞骨架", ch11: "第十一章 细胞核与染色质", ch12: "第十二章 核糖体",
      ch13: "第十三章 细胞周期与细胞分裂", ch14: "第十四章 细胞增殖调控与癌细胞", ch15: "第十五章 细胞分化与胚胎发育",
      ch16: "第十六章 细胞死亡与细胞衰老", ch17: "第十七章 细胞的社会联系"
    };
    var covered = { ch01: 1, ch02: 1, ch03: 1, ch04: 1, ch05: 1, ch07: 1, ch08: 1, ch11: 1 };
    var cur = "all", q = "";
    var urlSet = {};
    try { var _q = new URLSearchParams(location.search).get("ch"); if (_q) _q.split(",").forEach(function (c) { if (Z[c]) urlSet[c] = 1; }); } catch (e) { }
    if (Object.keys(urlSet).length) cur = "__ch";
    ctl.innerHTML = '<div class="fc-chips" id="ztchips"></div><input id="ztsearch" class="ans" placeholder="搜索题干 / 答案…" style="margin-top:6px">' +
      '<button class="navbtn" style="width:auto;margin-top:8px" id="ztQuiz">🎯 真题自测（随机 20 题）</button>';
    var chips = document.getElementById("ztchips");
    function chip(label, val) {
      var b = el("button", "fc-chip" + (val === cur ? " on" : ""), label); b.dataset.v = val;
      b.onclick = function () { cur = val; syncChips(); render(); };
      chips.appendChild(b);
    }
    chip("全部（17章）", "all"); chip("只看已讲章节", "covered");
    Object.keys(Z).sort().forEach(function (cid) { chip((urlSet[cid] ? "★" : "") + esc(names[cid] || cid), cid); });
    function syncChips() { Array.prototype.forEach.call(chips.children, function (b) { b.classList.toggle("on", b.dataset.v === cur); }); }
    if (Object.keys(urlSet).length) { chip("★ 本章相关真题（" + Object.keys(urlSet).length + "）", "__ch"); syncChips(); }
    var search = document.getElementById("ztsearch");
    search.oninput = function () { q = (search.value || "").trim().toLowerCase(); render(); };
    function render() {
      host.innerHTML = ""; var total = 0;
      if (cur === "__ch") host.appendChild(el("div", "hint", "仅显示本章相关真题（共 " + Object.keys(urlSet).length + " 个教材章）；点上方章节可查看其他章。"));
      Object.keys(Z).sort().forEach(function (cid) {
        if (cur === "__ch") { if (!urlSet[cid]) return; }
        else if (cur === "covered") { if (!covered[cid]) return; }
        else if (cur !== "all" && cid !== cur) return;
        var arr = Z[cid].filter(function (x) { return !q || (x.q + " " + x.a).toLowerCase().indexOf(q) >= 0; });
        if (!arr.length) return;
        var sec = el("section");
        sec.appendChild(el("h2", "", esc(names[cid] || cid) + "（" + arr.length + "）"));
        arr.forEach(function (x, i) {
          total++;
          var id = "zts_" + cid + "_" + i, ty = ztItemType(x), box;
          var zq = (window.ZTQA || {})["ZS" + cid + "_" + i] || {};
          var ex = (zq.e || "") + (x.src ? ((zq.e ? " " : "") + "（来源：" + x.src + "）") : "");
          if (ty.t === "judge") box = renderJudge("ZS" + cid, { id: id, q: x.q, a: ty.a, e: ex }, i + 1);
          else if (ty.t === "mcq") box = renderMCQ("ZS" + cid, { id: id, q: ty.mc.q, o: ty.mc.o, a: ty.mc.a, e: ex }, i + 1);
          else if (ty.t === "fill") box = renderFill("ZS" + cid, { id: id, q: x.q, a: x.a, e: ex }, i + 1);
          else box = renderSelf("ZS" + cid, { id: id, q: x.q, a: x.a, src: x.src, kps: zq.e || "" }, i + 1, "short");
          sec.appendChild(box);
          if (zq.kp) { var a = el("a", "navbtn", "📄 相关讲义页"); a.style.cssText = "width:auto;margin:2px 0;display:inline-block;text-decoration:none;font-size:12px"; a.href = zq.kp.split("_s")[0] + ".html#s_" + zq.kp; sec.appendChild(a); }
        });
        host.appendChild(sec);
      });
      if (!total) host.innerHTML = '<p class="empty">没有匹配的真题。</p>';
      if (cnt) cnt.textContent = total;
    }
    function startQuiz() {
      var pool = [];
      Object.keys(Z).forEach(function (cid) {
        if (cur === "covered" && !covered[cid]) return;
        if (cur !== "all" && cur !== "covered" && cid !== cur) return;
        Z[cid].forEach(function (x) { if (x.q) pool.push({ cid: cid, x: x }); });
      });
      for (var i = pool.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = pool[i]; pool[i] = pool[j]; pool[j] = t; }
      pool = pool.slice(0, 20);
      var pos = 0, okN = 0;
      function draw() {
        if (!pool.length) { host.innerHTML = '<p class="empty">该范围没有真题。</p>'; return; }
        if (pos >= pool.length) {
          host.innerHTML = '<div class="statsbox"><h3 style="margin:0">🎯 真题自测完成</h3><p>共 ' + pool.length + " 题，自评掌握 <b>" + okN + "</b> 题。</p>" +
            '<button class="navbtn" style="width:auto" id="ztBack">返回真题列表</button></div>';
          document.getElementById("ztBack").onclick = function () { render(); };
          return;
        }
        var it = pool[pos];
        host.innerHTML = '<div class="fc-progress">第 ' + (pos + 1) + " / " + pool.length + " 题 · " + esc(names[it.cid] || it.cid) + "</div>" +
          '<div class="zt"><div class="zt-q">' + esc(it.x.q) + "</div>" +
          (it.x.src ? '<div class="zt-src">📌 ' + esc(it.x.src) + "</div>" : "") +
          '<div class="zt-a" style="display:none;margin-top:6px"><b>答案：</b>' + esc(it.x.a || "（原书未给出，见教材）") + "</div>" +
          '<div style="margin-top:8px"><button class="fc-check" id="ztReveal">显示答案</button></div>' +
          '<div class="fc-rate" style="display:none;margin-top:8px"><button class="no">不会</button><button class="mid">模糊</button><button class="ok">会</button></div></div>';
        document.getElementById("ztReveal").onclick = function () {
          host.querySelector(".zt-a").style.display = "block";
          host.querySelector(".fc-rate").style.display = "flex";
          this.style.display = "none";
        };
        var rate = host.querySelector(".fc-rate");
        [["不会", 0], ["模糊", 1], ["会", 2]].forEach(function (o, i) {
          rate.children[i].onclick = function () { if (o[1] >= 2) okN++; pos++; draw(); };
        });
      }
      draw();
    }
    document.getElementById("ztQuiz").onclick = startQuiz;
    render();
  }

  /* ================= textbook cross-reference page ================= */
  function renderTextbook() {
    var host = document.getElementById("tbhost"); if (!host) return;
    var T = window.TEXTBOOK; if (!T) { host.innerHTML = '<p class="empty">数据未加载。</p>'; return; }
    var html = (T.target ? '<div class="notice" style="background:#eef3fb;border-color:#c3d6f0"><b>' + esc(T.target) + "</b></div>" : "") +
      '<p class="hint">' + esc(T.source) + " ｜ " + esc(T.note) + "</p>" +
      '<p class="hint">📌 内容来源：老师课件 13 章（覆盖教材第 <b>1、2、3、4、5、7、8、9、10、11、13、14、16</b> 章）+ 本站按教材原文 OCR 新增第 <b>6、12、15、17</b> 章。下表把「教材章/节」与「本站模块」一一对应。</p>';
    var stars = function (n) { return "★★★★★".slice(0, n || 1); };
    if (T.notCovered && (T.notCovered.sections || []).length) {
      var secs = T.notCovered.sections.slice().sort(function (a, b) { return (a.priority || 99) - (b.priority || 99); });
      html += '<div class="tb-gaps" style="margin-bottom:16px">⚠️ <b>教材未讲</b>（按建议补齐优先级排序）：<ol class="tb-notcov">';
      (T.notCovered.whole || []).forEach(function (x) { html += "<li><b>" + esc(x.ch) + "</b>（" + esc(x.pages) + "）</li>"; });
      secs.forEach(function (x) {
        html += "<li><b>" + esc(x.title) + "</b>（" + esc(x.pages) + '）<span class="lvl lvl' + (x.level || 1) + '">' + stars(x.level) + "</span>" +
          '<div class="tb-why">' + esc(x.why || "") + (x.status ? '　<span class="hint">' + esc(x.status) + "</span>" : "") + "</div></li>";
      });
      html += "</ol></div>";
    }
    (T.chapters || []).forEach(function (ch) {
      html += '<div class="tb-chapter"><h3>' + esc(ch.title) + "</h3>" +
        '<table class="tbl"><thead><tr><th>教材章节（第4版）</th><th>本站模块</th><th>页号</th><th>覆盖</th><th></th></tr></thead><tbody>';
      (ch.maps || []).forEach(function (m) {
        var anchor = "s_" + ch.web + "_s" + m.mod + "_" + (m.first != null ? m.first : 0);
        var cov = m.cover === "全" ? "全" : "部分";
        html += "<tr><td>" + esc(m.tb) + "</td><td>" + esc(m.modName || ("模块" + m.mod)) + "</td><td>" + esc(m.pages) + "</td><td>" + esc(cov) + "</td>" +
          '<td><a href="' + ch.web + '.html#' + anchor + '">去学习 →</a></td></tr>';
      });
      (T.notCovered && T.notCovered.sections || []).filter(function (x) { return x.web === ch.web; })
        .sort(function (a, b) { return (a.priority || 99) - (b.priority || 99); })
        .forEach(function (x) {
          html += '<tr class="tb-nc"><td>' + esc(x.title) + "（" + esc(x.pages) + '）</td><td>— 未讲 —</td><td>' + esc(x.pages) + '</td><td><span class="lvl lvl' + (x.level || 1) + '">未讲 ' + stars(x.level) + "</span></td><td></td></tr>";
        });
      html += "</tbody></table></div>";
    });
    host.innerHTML = html;
  }

  /* ================= compare page ================= */
  function renderCompare() {
    var host = document.getElementById("cmphost"); if (!host) return;
    var C = window.COMPARE; if (!C) { host.innerHTML = '<p class="empty">数据未加载。</p>'; return; }
    var cnt = document.getElementById("cmpcount"); if (cnt) cnt.textContent = (C.tables || []).length;
    function table(t) {
      return '<div class="cmpbox" id="cmp_' + esc(t.id) + '"><h2>' + esc(t.title) + "</h2>" +
        (t.tip ? '<p class="hint" style="margin:2px 0 8px">💡 ' + esc(t.tip) + "</p>" : "") +
        '<div class="cmpscroll"><table class="tbl cmptbl"><thead><tr>' +
        t.cols.map(function (c) { return "<th>" + esc(c) + "</th>"; }).join("") + "</tr></thead><tbody>" +
        t.rows.map(function (r) { return "<tr>" + r.map(function (c, i) { return '<td class="' + (i === 0 ? "cmprow" : "") + '">' + esc(c) + "</td>"; }).join("") + "</tr>"; }).join("") +
        "</tbody></table></div></div>";
    }
    host.innerHTML = (C.intro ? '<p class="hint">' + esc(C.intro) + "</p>" : "") + (C.tables || []).map(table).join("");
    var chips = document.getElementById("cmpChips");
    if (chips) {
      chips.innerHTML = "";
      (C.tables || []).forEach(function (t) {
        var b = el("button", "fc-chip", t.title.replace(/（.*/, "").replace(/\(.*/, ""));
        b.onclick = function () { var e = document.getElementById("cmp_" + t.id); if (e) e.scrollIntoView({ behavior: "smooth" }); };
        chips.appendChild(b);
      });
    }
    var mk = document.getElementById("cmpMask");
    if (mk) mk.onclick = function () {
      var on = !mk.classList.contains("on");
      mk.classList.toggle("on", on);
      mk.textContent = on ? "✅ 挖空中（点单元格看答案）" : "🎯 挖空自测（点单元格看答案）";
      Array.prototype.forEach.call(host.querySelectorAll(".cmptbl"), function (t) {
        t.classList.toggle("mask", on);
        if (on && !t._bound) {
          t._bound = 1;
          Array.prototype.forEach.call(t.querySelectorAll("td"), function (td) {
            if (td.classList.contains("cmprow")) return;
            td.onclick = function () { td.classList.toggle("reveal"); };
          });
        }
      });
    };
  }

  /* ================= glossary page ================= */
  function renderGlossary() {
    var data = window.GLOSSARY || [];
    var host = document.getElementById("glist");
    var chips = document.getElementById("gchips");
    var search = document.getElementById("gsearch");
    var cnt = document.getElementById("gcount");
    if (!host) return;
    if (cnt) cnt.textContent = data.length;
    var names = ZT_NAMES;
    names["通用"] = "通用术语（名词解释）";
    var cur = "all";
    var chs = {}; data.forEach(function (g) { if (g.ch) chs[g.ch] = 1; });
    var bAll = el("button", "on", "全部"); bAll.dataset.ch = "all";
    bAll.onclick = function () { cur = "all"; syncChips(); render(); }; chips.appendChild(bAll);
    Object.keys(chs).sort().forEach(function (c) {
      var b = el("button", "", names[c] || c); b.dataset.ch = c;
      b.onclick = function () { cur = c; syncChips(); render(); }; chips.appendChild(b);
    });
    function syncChips() { Array.prototype.forEach.call(chips.children, function (b) { b.classList.toggle("on", (b.dataset.ch || "all") === cur); }); }
    function render() {
      var q = (search && search.value || "").trim().toLowerCase();
      var html = "";
      data.filter(function (g) {
        return (cur === "all" || g.ch === cur) && (!q || (g.t + " " + (g.en || "") + " " + g.d).toLowerCase().indexOf(q) >= 0);
      }).forEach(function (g) {
        html += '<div class="gitem"><div class="gt">' + esc(g.t) +
          (g.en ? ' <span class="gen">' + esc(g.en) + "</span>" : "") +
          '<span class="gch">' + esc(names[g.ch] || g.ch || "") + "</span></div>" +
          '<div class="gd">' + esc(g.d) + "</div></div>";
      });
      host.innerHTML = html || '<p class="empty">没有匹配的术语。</p>';
    }
    if (search) search.oninput = render;
    render();
  }

  /* ================= index page ================= */
  function renderIndex() {
    var list = document.getElementById("list");
    var M = window.MANIFEST || [];
    M.forEach(function (m) {
      var c = el("div", "card");
      var s = chapterStats(m.id, window.CHAPTERS[m.id] || { modules: [] });
      var ps = passedGet(m.id);
      c.innerHTML =
        '<div class="row"><h2>' + esc(m.title) + '</h2><span class="badge">' + (ps && ps.passed ? "🏁 已通关 · " : "") + m.n_slides + " 页 · " + m.n_q + " 题</span></div>" +
        '<p class="topics">' + esc(m.sub2) + "</p>" +
        '<div class="prog"><i style="width:' + (s.slides ? Math.round(s.seen * 100 / s.slides) : 0) + '%"></i></div>' +
        '<p class="topics">' + (ps ? (ps.passed ? '<b style="color:#1a7f37">🏁 通关 ' + ps.best + "%</b> ｜ " : "🏁 未通关（" + ps.pct + "%）｜ ") : "") + '概念已读 ' + s.seen + "/" + s.slides + " ｜ 正确率 " + (s.rate == null ? "—" : s.rate + "%") + "（已答 " + (s.answered || 0) + "/" + (s.totalQ || 0) + "）｜ 错题 " + s.wrong + " 题</p>";
      var a = el("a", "go", "开始学习 →"); a.href = m.id + ".html"; c.appendChild(a);
      list.appendChild(c);
    });
    renderOverview();
    renderDashboard();
    renderPlan();
    renderPptTestsSection(document.getElementById("pptTests"));
    var bAll = document.getElementById("backupAll"), rAll = document.getElementById("restoreAll"), fAll = document.getElementById("fileAll");
    if (bAll) bAll.onclick = backupAll;
    var bExp = document.getElementById("exportAll");
    if (bExp) bExp.onclick = exportAllPDF;
    if (rAll && fAll) { rAll.onclick = function () { fAll.click(); }; fAll.onchange = function () { if (fAll.files[0]) restoreAll(fAll.files[0]); }; }
  }

  function renderOverview() {
    var host = document.getElementById("overview"); if (!host) return;
    var M = window.MANIFEST || [];
    var rows = "", tW = 0, tOK = 0, tN = 0, tD = 0, any = false;
    M.forEach(function (m) {
      var ch = window.CHAPTERS[m.id];
      var s = chapterStats(m.id, ch || { modules: [] });
      if (s.seen || s.answered || s.wrong) any = true;
      tW += s.wrong; tN += (s.answered || 0); tOK += (s.ok || 0); tD += (s.totalQ || 0);
      rows += "<tr><td>" + esc(m.title) + "</td><td>" + s.seen + "/" + s.slides + "</td><td>" +
        (s.answered || 0) + "/" + (s.totalQ || 0) + "</td><td>" +
        (s.rate == null ? "—" : s.rate + "%") + "</td><td>" + s.wrong + "</td><td>" +
        (function () { var p = passedGet(m.id); return p ? (p.passed ? '<b style="color:#1a7f37">✅ ' + p.best + "%</b>" : p.pct + "%") : "—"; })() + "</td></tr>";
    });
    if (!any) { host.innerHTML = '<p class="empty">本设备还没有学习记录。打开任意一章开始学习，记录只存在这台设备。</p>'; return; }
    host.innerHTML = '<table class="tbl"><thead><tr><th>章节</th><th>概念已读</th><th>已答/题量</th><th>正确率</th><th>错题</th><th>通关测</th></tr></thead><tbody>' +
      rows + '<tr style="font-weight:700"><td>合计</td><td>—</td><td>' + tN + "/" + tD + "</td><td>" + (tD ? Math.round(tOK * 100 / tD) + "%" : "—") + "</td><td>" + tW + "</td><td>—</td></tr></tbody></table>";
  }

  function backupAll() {
    var out = {};
    (window.MANIFEST || []).forEach(function (m) {
      ["mcq", "judge", "fill", "self", "seen", "text", "wrong", "hw", "last"].forEach(function (k) {
        var v = jget(skey(m.id, k), null); if (v != null) out[skey(m.id, k)] = v;
      });
    });
    var blob = new Blob([JSON.stringify({ v: 1, all: true, data: out }, null, 1)], { type: "application/json" });
    var a = el("a"); a.href = URL.createObjectURL(blob); a.download = "cellbio-backup-all.json"; a.click();
  }
  function restoreAll(file) {
    var r = new FileReader();
    r.onload = function () {
      try { var obj = JSON.parse(r.result); var d = obj.data || obj;
        Object.keys(d).forEach(function (k) { if (k.indexOf(PREFIX) === 0) jset(k, d[k]); });
        alert("恢复成功，页面将刷新。"); location.reload();
      } catch (e) { alert("文件解析失败：" + e.message); }
    };
    r.readAsText(file);
  }

  /* ================= global wrong page ================= */
  function wrongAnswerDetails(e, q) {
    var det = el("details", "wb-ans");
    var ans = String(e.correct == null ? "" : e.correct);
    if (q && q.o && /^[A-E]$/.test(ans)) {
      for (var i = 0; i < q.o.length; i++) {
        if (String(q.o[i]).trim().charAt(0) === ans) { ans = q.o[i]; break; }
      }
    }
    det.innerHTML = "<summary>查看答案与解析</summary><div class='wb-a'><b>正确答案：</b>" + esc(ans) +
      (q && q.e ? "\n<b>解析：</b>" + esc(q.e) : "") + "</div>";
    return det;
  }
  function wrongRedo(cid, e, q, item) {
    if (!q) return null;
    var wrap = el("div", "wb-redo");
    var btn = el("button", "", "🔄 重新做这题");
    var stage = el("div", "wb-stage");
    var built = false;
    function build() {
      if (built) return; built = true;
      var fb = el("div", "wb-fb");
      if (e.type === "mcq" && q.o) {
        stage.appendChild(el("div", "hint", "先自己选，再点选项；答案在下方“查看答案与解析”。"));
        var row = el("div", "wb-opts");
        q.o.forEach(function (o) {
          var b = el("button", "wb-opt", String(o).trim().charAt(0));
          b.title = o;
          b.onclick = function () {
            var ok = String(o).trim().charAt(0) === String(q.a).trim();
            if (ok) {
              Array.prototype.forEach.call(row.children, function (x) { x.disabled = true; });
              b.classList.add("right");
              fb.className = "wb-fb ok"; fb.textContent = "✅ 正确";
            } else {
              Array.prototype.forEach.call(row.children, function (x) { if (!x.classList.contains("right")) x.classList.remove("wrong"); });
              b.classList.add("wrong");
              fb.className = "wb-fb no"; fb.textContent = "❌ 不对，再试一次";
            }
          };
          row.appendChild(b);
        });
        stage.appendChild(row);
      } else if (e.type === "judge") {
        stage.appendChild(el("div", "hint", "重新判断对错："));
        var jr = el("div", "wb-opts");
        ["对", "错"].forEach(function (v) {
          var b = el("button", "wb-opt", v);
          b.onclick = function () {
            var ok = v === String(q.a);
            if (ok) {
              Array.prototype.forEach.call(jr.children, function (x) { x.disabled = true; });
              b.classList.add("right");
              fb.className = "wb-fb ok"; fb.textContent = "✅ 正确";
            } else {
              Array.prototype.forEach.call(jr.children, function (x) { if (!x.classList.contains("right")) x.classList.remove("wrong"); });
              b.classList.add("wrong");
              fb.className = "wb-fb no"; fb.textContent = "❌ 不对，再试一次";
            }
          };
          jr.appendChild(b);
        });
        stage.appendChild(jr);
      } else if (e.type === "fill") {
        var fr = el("div", "wb-fill");
        var inp = el("input"); inp.placeholder = "重新填写答案";
        var ck = el("button", "wb-opt", "检查");
        ck.onclick = function () {
          var ok = fuzzyMatch(q.a, inp.value);
          if (ok) {
            inp.disabled = true; ck.disabled = true;
            fb.className = "wb-fb ok"; fb.textContent = "✅ 正确";
          } else {
            fb.className = "wb-fb no"; fb.textContent = "❌ 不对，再试一次";
            inp.focus();
          }
        };
        fr.appendChild(inp); fr.appendChild(ck); stage.appendChild(fr);
      } else {
        var ta = el("textarea", "ta");
        ta.placeholder = "先自己写一遍，再对照参考答案";
        ta.style.minHeight = "80px";
        var rev = el("button", "wb-opt", "显示参考答案");
        var ref = el("div", "wb-a");
        ref.style.display = "none";
        ref.textContent = String(q.def || q.steps || q.a || e.correct || "");
        rev.onclick = function () { ref.style.display = "block"; rev.disabled = true; };
        stage.appendChild(ta); stage.appendChild(rev); stage.appendChild(ref);
      }
      stage.appendChild(fb);
    }
    btn.onclick = function () {
      var on = !stage.classList.contains("on");
      stage.classList.toggle("on", on);
      if (on) build();
    };
    wrap.appendChild(btn); wrap.appendChild(stage);
    return wrap;
  }
  function renderWrongPage() {
    var host = document.getElementById("wronghost");
    var M = window.MANIFEST || [];
    var onlyCh = ""; try { onlyCh = new URLSearchParams(location.search).get("ch") || ""; } catch (e) { }
    var total = 0;
    M.forEach(function (m) {
      if (onlyCh && m.id !== onlyCh) return;
      var ch = window.CHAPTERS[m.id]; if (!ch) return;
      var list = wrongList(m.id);
      if (!list.length) return;
      total += list.length;
      var sec = el("section");
      sec.appendChild(el("h2", "", esc(m.title) + "（" + list.length + "）"));
      var qmap = {};
      ["mcq", "judge", "fill", "short", "calc", "term"].forEach(function (k) {
        (ch[k] || []).forEach(function (q) { qmap[q.id] = q; });
      });
      list.slice().reverse().forEach(function (e) {
        var item = el("div", "wb-entry" + (e.mastered ? " mastered" : ""));
        var q = qmap[e.id];
        item.innerHTML = '<div class="wq">' + esc(e.q) + '<span class="pill">' + esc(kindName(e.type)) + "</span>" +
          '<span class="pill wb-wrong-count">错 ' + (e.wrongCount || 1) + ' 次</span>' +
          (e.mastered ? '<span class="pill wb-mastered-badge">已掌握</span>' : "") +
          (e.cause ? '<span class="cause-tag">' + esc((CAUSES.filter(function (c) { return c[0] === e.cause; })[0] || ["", "其他"])[1]) + "</span>" : "") + "</div>" +
          (q && q.o ? '<div style="margin-top:4px">选项：' + q.o.map(esc).join("　") + "</div>" : "");
        var rd = wrongRedo(m.id, e, q, item);
        if (rd) item.appendChild(rd);
        item.appendChild(wrongAnswerDetails(e, q));
        var act = el("div", "act");
        var bm = el("button", "", e.mastered ? "↩ 取消已掌握" : "✅ 标记已掌握");
        bm.onclick = function () {
          var z = toggleMastered(m.id, e.id);
          if (z) {
            item.classList.toggle("mastered", !!z.mastered);
            bm.textContent = z.mastered ? "↩ 取消已掌握" : "✅ 标记已掌握";
            var badge = item.querySelector(".wb-mastered-badge");
            if (z.mastered && !badge) item.querySelector(".wq").appendChild(el("span", "pill wb-mastered-badge", "已掌握"));
            else if (!z.mastered && badge) badge.remove();
          }
        };
        var br = el("button", "", "移出错题本");
        br.onclick = function () { clearWrong(m.id, e.id); item.remove(); };
        act.appendChild(bm); act.appendChild(br); item.appendChild(act); sec.appendChild(item);
      });
      host.appendChild(sec);
    });
    /* 真题错题（cid 形如 ZS<ch>/ZT<ch>） */
    var mset = {}; M.forEach(function (m) { mset[m.id] = 1; });
    var pseudo = [];
    try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k && k.indexOf(PREFIX + "wrong:") === 0) { var cid = k.slice((PREFIX + "wrong:").length); if (!mset[cid]) pseudo.push(cid); } } } catch (e) { }
    pseudo.forEach(function (cid) {
      var list = wrongList(cid); if (!list.length) return; total += list.length;
      var sec = el("section");
      var nm = (window.ZT_NAMES && window.ZT_NAMES[cid.replace(/^(ZS|ZT)/, "")]) || cid;
      sec.appendChild(el("h2", "", "历年/客观真题 · " + esc(nm) + "（" + list.length + "）"));
      list.slice().reverse().forEach(function (e) {
        var item = el("div", "wb-entry" + (e.mastered ? " mastered" : ""));
        item.innerHTML = '<div class="wq">' + esc(e.q) + '<span class="pill">' + esc(kindName(e.type)) + "</span>" +
          '<span class="pill wb-wrong-count">错 ' + (e.wrongCount || 1) + ' 次</span>' +
          (e.mastered ? '<span class="pill wb-mastered-badge">已掌握</span>' : "") + "</div>";
        item.appendChild(wrongAnswerDetails(e, null));
        var act = el("div", "act");
        var bm = el("button", "", e.mastered ? "↩ 取消已掌握" : "✅ 标记已掌握");
        bm.onclick = function () {
          var z = toggleMastered(cid, e.id);
          if (z) {
            item.classList.toggle("mastered", !!z.mastered);
            bm.textContent = z.mastered ? "↩ 取消已掌握" : "✅ 标记已掌握";
            var badge = item.querySelector(".wb-mastered-badge");
            if (z.mastered && !badge) item.querySelector(".wq").appendChild(el("span", "pill wb-mastered-badge", "已掌握"));
            else if (!z.mastered && badge) badge.remove();
          }
        };
        var br = el("button", "", "移出错题本");
        br.onclick = function () { clearWrong(cid, e.id); item.remove(); };
        act.appendChild(bm); act.appendChild(br); item.appendChild(act); sec.appendChild(item);
      });
      host.appendChild(sec);
    });
    if (!total) host.innerHTML = '<p class="empty">还没有错题记录。去各章练习，答错的题会自动进入这里。</p>';
  }

  /* ---------- 动画自适应高度（消除内层滚动） ---------- */
  window.addEventListener("message", function (ev) {
    var d = ev.data;
    if (!d || !d.__animResize || typeof d.h !== "number") return;
    var frames = document.querySelectorAll("iframe.animframe");
    for (var i = 0; i < frames.length; i++) {
      if (frames[i].contentWindow === ev.source) {
        frames[i].style.height = Math.max(140, Math.ceil(d.h)) + "px";
        break;
      }
    }
  });

  /* ================= 客观真题（选择/判断/填空） ================= */
  var ZT_NAMES = {
    ch01: "第一章 绪论", ch02: "第二章 细胞的统一性与多样性", ch03: "第三章 研究方法", ch04: "第四章 细胞质膜",
    ch05: "第五章 跨膜运输", ch06: "第六章 线粒体和叶绿体", ch07: "第七章 细胞质基质与内膜系统", ch08: "第八章 蛋白质分选与膜泡运输",
    ch09: "第九章 细胞信号转导", ch10: "第十章 细胞骨架", ch11: "第十一章 细胞核与染色质", ch12: "第十二章 核糖体",
    ch13: "第十三章 细胞周期与细胞分裂", ch14: "第十四章 细胞增殖调控与癌细胞", ch15: "第十五章 细胞分化与胚胎发育",
    ch16: "第十六章 细胞死亡与细胞衰老", ch17: "第十七章 细胞的社会联系"
  };
  function renderZhenti() {
    if (!window.__ztmode) window.__ztmode = "sub";
    var sub = document.getElementById("ztModeSub"), obj = document.getElementById("ztModeObj");
    function sync() { if (sub) sub.classList.toggle("on", window.__ztmode === "sub"); if (obj) obj.classList.toggle("on", window.__ztmode === "obj"); }
    if (sub) sub.onclick = function () { window.__ztmode = "sub"; sync(); renderZhentiSub(); };
    if (obj) obj.onclick = function () { window.__ztmode = "obj"; sync(); renderZtObj(); };
    sync();
    if (window.__ztmode === "obj") renderZtObj(); else renderZhentiSub();
  }
  function renderZtObj() {
    var ctl = document.getElementById("ztctl"), host = document.getElementById("zthost"), cnt = document.getElementById("ztcount");
    if (!host) return;
    var O = window.ZTOBJ || {};
    var names = ZT_NAMES;
    var covered = { ch01: 1, ch02: 1, ch03: 1, ch04: 1, ch05: 1, ch07: 1, ch08: 1, ch11: 1 };
    var TY = [["all", "全部题型"], ["mcq", "选择题"], ["judge", "判断题"], ["fill", "填空题"]];
    var cur = "all", ty = "all", q = "";
    var urlSet = {};
    try { var _q = new URLSearchParams(location.search).get("ch"); if (_q) _q.split(",").forEach(function (c) { if (O[c]) urlSet[c] = 1; }); } catch (e) { }
    if (Object.keys(urlSet).length) cur = "__ch";
    ctl.innerHTML = '<div class="fc-chips" id="zty"></div><div class="fc-chips" id="ztc"></div>' +
      '<input id="ztsearch" class="ans" placeholder="搜索题干 / 答案…" style="margin-top:6px">' +
      '<button class="navbtn" style="width:auto;margin-top:8px" id="ztQuiz">🎯 客观题自测（随机 20 题，可判分）</button>';
    var yc = document.getElementById("zty"), cc = document.getElementById("ztc");
    TY.forEach(function (t) { var b = el("button", "fc-chip" + (t[0] === ty ? " on" : ""), t[1]); b.dataset.v = t[0]; b.onclick = function () { ty = t[0]; sync(); render(); }; yc.appendChild(b); });
    function chapChip(label, val) { var b = el("button", "fc-chip" + (val === cur ? " on" : ""), label); b.dataset.v = val; b.onclick = function () { cur = val; sync(); render(); }; cc.appendChild(b); }
    chapChip("全部（17章）", "all"); chapChip("只看已讲章节", "covered");
    Object.keys(O).sort().forEach(function (cid) { chapChip((urlSet[cid] ? "★" : "") + esc(names[cid] || cid), cid); });
    if (Object.keys(urlSet).length) { chapChip("★ 本章相关（" + Object.keys(urlSet).length + "）", "__ch"); sync(); }
    function sync() {
      Array.prototype.forEach.call(yc.children, function (b) { b.classList.toggle("on", b.dataset.v === ty); });
      Array.prototype.forEach.call(cc.children, function (b) { b.classList.toggle("on", b.dataset.v === cur); });
    }
    var search = document.getElementById("ztsearch"); search.oninput = function () { q = (search.value || "").trim().toLowerCase(); render(); };
    function inScope(cid) { if (cur === "__ch") return !!urlSet[cid]; if (cur === "covered") return !!covered[cid]; if (cur !== "all") return cid === cur; return true; }
    function types() { return ty === "all" ? ["mcq", "judge", "fill"] : [ty]; }
    function render() {
      host.innerHTML = ""; var total = 0;
      if (cur === "__ch") host.appendChild(el("div", "hint", "仅显示本章相关客观真题（共 " + Object.keys(urlSet).length + " 个教材章）；点上方章节可查看其他章。"));
      Object.keys(O).sort().forEach(function (cid) {
        if (!inScope(cid)) return;
        var rows = [];
        types().forEach(function (t) { (O[cid][t] || []).forEach(function (x) { if (!x.q || x.q.trim().length < 4) return; if (!q || (x.q + " " + (x.o || []).join(" ") + " " + x.a).toLowerCase().indexOf(q) >= 0) rows.push({ t: t, x: x }); }); });
        if (!rows.length) return;
        var sec = el("section");
        sec.appendChild(el("h2", "", esc(names[cid] || cid) + "（" + rows.length + "）"));
        rows.forEach(function (r, i) {
          total++; var x = r.x;
          var zq = (window.ZTQA || {})["ZT" + cid + "_" + r.t + "_" + i] || {};
          var o = { id: "ztobj_" + cid + "_" + r.t + "_" + i, q: x.q, o: x.o, a: x.a, e: (x.e || zq.e || ""), oe: x.oe, kp: null, src: x.src };
          var box = r.t === "mcq" ? renderMCQ("ZT" + cid, o, i + 1) : (r.t === "judge" ? renderJudge("ZT" + cid, o, i + 1) : renderFill("ZT" + cid, o, i + 1));
          sec.appendChild(box);
          if (zq.kp) { var a = el("a", "navbtn", "📄 相关讲义页"); a.style.cssText = "width:auto;margin:2px 0;display:inline-block;text-decoration:none;font-size:12px"; a.href = zq.kp.split("_s")[0] + ".html#s_" + zq.kp; sec.appendChild(a); }
        });
        host.appendChild(sec);
      });
      if (!total) host.innerHTML = '<p class="empty">没有匹配的客观题。</p>';
      if (cnt) cnt.textContent = total;
    }
    function startQuiz() {
      var pool = [];
      Object.keys(O).sort().forEach(function (cid) { if (!inScope(cid)) return; types().forEach(function (t) { (O[cid][t] || []).forEach(function (x) { if (x.q && x.q.trim().length >= 4) pool.push({ cid: cid, t: t, x: x }); }); }); });
      for (var i = pool.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var tt = pool[i]; pool[i] = pool[j]; pool[j] = tt; }
      pool = pool.slice(0, 20);
      if (!pool.length) { host.innerHTML = '<p class="empty">该范围没有客观题。</p>'; return; }
      host.innerHTML = '<div class="statsbox" style="margin-bottom:8px"><b>🎯 客观题自测：' + pool.length + ' 题</b>　选择题点选项、判断题点对/错即时判分；填空题输入后点「检查」</div>';
      pool.forEach(function (it, i) {
        var x = it.x;
        var o = { q: x.q, o: x.o, a: x.a, e: x.e, id: "ztobj_" + it.cid + "_" + it.t + "_" + i, kp: null };
        var box = it.t === "mcq" ? renderMCQ(it.cid, o, i + 1) : (it.t === "judge" ? renderJudge(it.cid, o, i + 1) : renderFill(it.cid, o, i + 1));
        host.appendChild(box);
      });
      if (cnt) cnt.textContent = pool.length;
    }
    document.getElementById("ztQuiz").onclick = startQuiz;
    render();
  }

  /* ================= 跨章知识总图 ================= */
  function renderMindmap() {
    var host = document.getElementById("mhhost");
    var listEl = document.getElementById("mhlist");
    var legEl = document.getElementById("mhlegend");
    if (!host) return;
    var mm = window.MINDMAP || { domains: {}, edges: [] };
    var M = window.MANIFEST || [];
    var byId = {}; M.forEach(function (m) { byId[m.id] = m; });
    var path = mm.path || [];
    var pathSet = {}; path.forEach(function (id) { pathSet[id] = 1; });
    function shortName(id) {
      var m = byId[id]; if (!m) return id;
      var t = String(m.title || id).replace(/^第[一二三四五六七八九十百]+章\s*/, "").trim();
      var par = t.match(/^[（(]([^）)]*)[）)]\s*(.+)$/);
      if (par) t = par[2] + "·" + par[1];
      return t.replace(/[（(].*$/, "").replace(/\s+/g, " ").trim().slice(0, 10);
    }
    var palette = ["#2b6ef2", "#1b7f3b", "#a3541e", "#7a2a24", "#6a3fb5", "#0e7490", "#b8860b", "#4b5563"];
    var doms = [], colorOf = {}, colOf = {}, rowOf = {};
    Object.keys(mm.domains || {}).forEach(function (d, di) {
      var c = palette[di % palette.length]; doms.push(d);
      (mm.domains[d] || []).forEach(function (id, ri) { if (byId[id]) { colorOf[id] = c; colOf[id] = di; rowOf[id] = ri; } });
    });
    var other = M.filter(function (m) { return colOf[m.id] == null; }).map(function (m) { return m.id; });
    if (other.length) { doms.push("其他"); var oi = doms.length - 1; other.forEach(function (id, ri) { colorOf[id] = "#4b5563"; colOf[id] = oi; rowOf[id] = ri; }); }
    if (legEl) {
      legEl.innerHTML = doms.map(function (d, i) {
        return '<span class="mm-leg"><i style="background:' + palette[i % palette.length] + '"></i>' + esc(d) + "</span>";
      }).join("");
    }
    var colW = 172, rowH = 84, nodeW = 152, nodeH = 48, padL = 20, padT = 24;
    var maxRow = 0; Object.keys(rowOf).forEach(function (id) { if (rowOf[id] + 1 > maxRow) maxRow = rowOf[id] + 1; });
    var W = padL + doms.length * colW + 20, H = padT + maxRow * rowH + 30;
    var NS = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    svg.setAttribute("class", "mindsvg");
    function mk(tag, attrs) { var e = document.createElementNS(NS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); return e; }
    function center(id) { return { x: padL + colOf[id] * colW + nodeW / 2, y: padT + rowOf[id] * rowH + nodeH / 2 }; }
    (mm.edges || []).forEach(function (e) {
      if (colOf[e.a] == null || colOf[e.b] == null) return;
      var A = center(e.a), B = center(e.b);
      var p = mk("path", { d: "M " + A.x + " " + A.y + " Q " + ((A.x + B.x) / 2) + " " + ((A.y + B.y) / 2 - 26) + " " + B.x + " " + B.y, "class": "mh-edge" + (pathSet[e.a] && pathSet[e.b] ? " mh-onpath" : "") });
      var ti = mk("title"); ti.textContent = shortName(e.a) + " —" + e.t + "→ " + shortName(e.b); p.appendChild(ti);
      svg.appendChild(p);
    });
    doms.forEach(function (d, i) {
      var tx = padL + i * colW + nodeW / 2;
      var lt = mk("text", { x: tx, y: 14, "class": "mh-domlabel", "text-anchor": "middle" }); lt.textContent = d; svg.appendChild(lt);
    });
    M.forEach(function (m) {
      var id = m.id; if (colOf[id] == null) return;
      var x = padL + colOf[id] * colW, y = padT + rowOf[id] * rowH;
      var g = mk("g", { "class": "mh-node" + (pathSet[id] ? " mh-onpath" : "") }); g.style.cursor = "pointer";
      g.appendChild(mk("rect", { x: x, y: y, width: nodeW, height: nodeH, rx: 10, fill: colorOf[id] }));
      var t = mk("text", { x: x + nodeW / 2, y: y + nodeH / 2 + 4, "class": "mh-node-t", "text-anchor": "middle" }); t.textContent = shortName(id);
      g.appendChild(t);
      var tt = mk("title"); tt.textContent = m.title; g.appendChild(tt);
      g.onclick = function () { location.href = id + ".html"; };
      svg.appendChild(g);
    });
    host.appendChild(svg);
    var pathEl = document.getElementById("mhpath");
    if (pathEl && path.length) {
      var steps = path.map(function (id, i) {
        return '<a class="mh-step" href="' + id + '.html"><b>' + (i + 1) + "</b> " + esc(shortName(id)) + "</a>";
      }).join('<span class="oarrow">→</span>');
      var br = Object.keys(mm.branches || {}).map(function (k) {
        return '<a class="mh-branch" href="' + k + '.html">' + esc(shortName(k)) + '</a>⟶<a href="' + esc(mm.branches[k]) + '.html">' + esc(shortName(mm.branches[k])) + "</a>";
      }).join("　");
      pathEl.innerHTML = '<div class="mm-chain">' + steps + "</div>" + (br ? '<div class="mh-branchrow">教材章挂靠：' + br + "</div>" : "");
    }
    var tgl = document.getElementById("mhpathtoggle");
    if (tgl) tgl.onclick = function () {
      var on = svg.classList.toggle("pathonly");
      tgl.classList.toggle("on", on);
      tgl.textContent = on ? "显示全部关系" : "只看学习路径";
    };
    var detailEl = document.getElementById("mhdetail");
    if (detailEl) {
      detailEl.innerHTML = Object.keys(mm.details || {}).map(function (d) {
        var dd = mm.details[d];
        var steps = (dd.steps || []).map(function (s) {
          var items = (s.items || []).map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("");
          var inner = '<div class="mh-flow-t">' + esc(s.t) + "</div><ul>" + items + "</ul>";
          return s.link ? '<a class="mh-flow-step" href="' + esc(s.link) + '">' + inner + "</a>" : '<div class="mh-flow-step">' + inner + "</div>";
        }).join('<span class="oarrow">→</span>');
        return '<div class="mh-detail"><h4>' + esc(d) + "：" + esc(dd.q || "") + '</h4><div class="mh-flow">' + steps + "</div></div>";
      }).join("");
    }
    if (listEl) {
      listEl.innerHTML = (mm.edges || []).map(function (e) {
        return '<li><a href="' + esc(e.a) + '.html">' + esc(shortName(e.a)) + "</a> —" + esc(e.t) + "→ <a href=\"" + esc(e.b) + '.html">' + esc(shortName(e.b)) + "</a></li>";
      }).join("");
    }
  }

  /* ================= 802 真题（手写本整理） ================= */
  function renderZT802() {
    var host = document.getElementById("zt802host");
    if (!host || !window.ZT802) return;
    var d = window.ZT802;
    var introEl = document.getElementById("zt802intro");
    if (introEl) introEl.innerHTML = "<b>说明：</b>" + esc(d.intro);
    var cnt = document.getElementById("zt802count");
    if (cnt) cnt.textContent = d.items.length;
    var filterYear = false;
    function draw() {
      host.innerHTML = d.items.filter(function (it) { return !filterYear || (it.year && it.year.length); }).map(function (it) {
        var page = "";
        if (/^(ch|tb)\d+_s/.test(it.kp)) {
          var cid = it.kp.split("_s")[0];
          page = '<a class="navbtn" style="width:auto;margin:0;display:inline-block;text-decoration:none" href="' + cid + ".html#s_" + it.kp + '">📄 对应讲义页</a>';
        }
        return '<div class="q"><p class="qq">' + it.n + ". " + esc(it.q) + (it.year ? ' <span class="src">[' + esc(it.year) + "]</span>" : "") + "</p>" +
          '<details class="sol"><summary>查看答案</summary><div class="ansbox" style="white-space:pre-wrap">' + esc(it.ans) + "</div></details>" +
          (page ? '<div style="margin-top:8px">' + page + "</div>" : "") + "</div>";
      }).join("");
    }
    var bAll = document.getElementById("zt802all"), bY = document.getElementById("zt802year");
    if (bAll) bAll.onclick = function () { filterYear = false; bAll.classList.add("on"); if (bY) bY.classList.remove("on"); draw(); };
    if (bY) bY.onclick = function () { filterYear = true; bY.classList.add("on"); if (bAll) bAll.classList.remove("on"); draw(); };
    if (bAll) bAll.classList.add("on");
    draw();
    renderRecent();
  }

  /* ================= 近年考点（诺奖/新方法） ================= */
  function renderRecent() {
    var host = document.getElementById("recenthost");
    if (!host || !window.RECENT) return;
    var d = window.RECENT;
    var introEl = document.getElementById("recentintro");
    if (introEl) introEl.innerHTML = "<b>说明：</b>" + esc(d.intro);
    host.innerHTML = d.items.map(function (it) {
      var page = "";
      if (/^(ch|tb)\d+_s/.test(it.kp)) {
        var cid = it.kp.split("_s")[0];
        page = '<a class="navbtn" style="width:auto;margin:0;display:inline-block;text-decoration:none" href="' + cid + ".html#s_" + it.kp + '">📄 相关页</a>';
      }
      return '<div class="q"><p class="qq">' +
        (it.year && it.year !== "—" ? '<span class="src">[' + esc(it.year) + "]</span> " : "") +
        '<b>' + esc(it.t) + "</b> <span class=\"hint\">" + esc(it.kind) + (it.who ? " · " + esc(it.who) : "") + "</span></p>" +
        "<p style=\"margin:4px 0 6px;font-size:13.5px\">" + esc(it.point) + "</p>" +
        (it.ans ? '<details class="sol"><summary>查看参考答案</summary><div class="ansbox" style="white-space:pre-wrap">' + esc(it.ans) + "</div></details>" : "") +
        (page ? '<div style="margin-top:8px">' + page + "</div>" : "") + "</div>";
    }).join("");
  }

  /* ================= 老师PPT章节测试独立入口 ================= */
  function pptTestChapters() {
    return (window.MANIFEST || []).filter(function (m) { return /^ch\d+$/.test(m.id) && window.CHAPTERS && window.CHAPTERS[m.id] && window.CHAPTERS[m.id].chapterTest; });
  }
  function pptTestProgress(cid, ch) {
    enrichChapterTestFromPPT(ch);
    var t = ch.chapterTest || { mcq: [], judge: [], fill: [], term: [], short: [], calc: [] };
    var total = 0, done = 0, ok = 0;
    CELL_CTS_TYPES.forEach(function (tt) {
      (t[tt[0]] || []).forEach(function (q) {
        var st = cellTestStatus(cid, q, tt[0]);
        total++; if (st.done) { done++; if (st.ok) ok++; }
      });
    });
    return { total: total, done: done, ok: ok, rate: done ? Math.round(ok * 100 / done) : null };
  }
  function pptTestCard(m, compact) {
    var ch = window.CHAPTERS[m.id], pr = pptTestProgress(m.id, ch);
    var a = el("a", compact ? "navbtn" : "go", compact ? "开始PPT测试 →" : "进入本章PPT测试 →");
    a.href = "ppt-tests.html?ch=" + m.id;
    if (compact) a.style.cssText = "width:auto;margin:4px 0 0;text-align:center;text-decoration:none;font-size:12.5px;padding:5px 10px";
    var wrongN = wrongList(m.id).length;
    var c = el("div", compact ? "statsbox" : "card");
    if (compact) c.style.cssText = "padding:10px 12px;margin:0;display:flex;flex-direction:column;gap:4px";
    c.innerHTML = '<div class="row" style="display:flex;justify-content:space-between;gap:6px;align-items:baseline"><b style="font-size:14px">' + esc(m.title) + '</b><span class="pill">' + pr.total + ' 题</span></div>' +
      '<div class="topics" style="font-size:12px;color:var(--sub)">' + esc(m.sub2 || "") + '</div>' +
      '<div style="font-size:12px;color:var(--sub)">已做 ' + pr.done + '/' + pr.total + ' ｜ 正确率 ' + (pr.rate == null ? "—" : pr.rate + "%") + ' ｜ 掌握 ' + pr.ok + ' 题 ｜ 错题 ' + wrongN + ' 题</div>';
    c.appendChild(a);
    var wb = el("button", "navbtn", "📕 本章错题本（" + wrongN + "）");
    wb.style.cssText = "width:auto;margin:2px 0 0;text-align:center;font-size:12.5px;padding:5px 10px";
    wb.onclick = function () { openWrongDrawer(m.id, ch); };
    c.appendChild(wb);
    return c;
  }
  function renderPptTestsSection(host) {
    if (!host) return;
    host.innerHTML = "";
    pptTestChapters().forEach(function (m) { host.appendChild(pptTestCard(m, true)); });
  }
  function renderPPTTestPage() {
    var host = document.getElementById("pptHost"); if (!host) return;
    var cid = ""; try { cid = new URLSearchParams(location.search).get("ch") || ""; } catch (e) { }
    if (!cid || !window.CHAPTERS || !window.CHAPTERS[cid]) {
      host.innerHTML = '<div class="statsbox" style="margin-bottom:10px"><b>选择老师PPT对应章节，直接做本章章节测试</b><div class="hint" style="margin-top:4px">完整包含每章「本章章节测试（老师PPT重点 · 按题型分类）」的题目、答案解析、做题记录与知识点掌握度；记录与章节页同步。</div></div>';
      var grid = el("div", "cards"); grid.style.cssText = "display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:10px";
      pptTestChapters().forEach(function (m) { grid.appendChild(pptTestCard(m, true)); });
      host.appendChild(grid); return;
    }
    var m = null; (window.MANIFEST || []).forEach(function (x) { if (x.id === cid) m = x; });
    if (!m) m = { id: cid, title: cid, sub2: "" };
    var head = el("div", "statsbox"); head.style.cssText = "margin-bottom:10px";
    head.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap"><div><b style="font-size:17px">📝 ' + esc(m.title) + ' · 老师PPT章节测试</b><div class="hint" style="margin-top:3px">' + esc(m.sub2 || "") + '｜做题记录、错题本与知识点掌握度与章节页同步</div></div><div class="navbtns" style="margin:0"><a class="navbtn" href="ppt-tests.html" style="width:auto;margin:0;text-decoration:none;display:inline-block">← 返回PPT章节列表</a></div></div>';
    host.appendChild(head);
    var ch = window.CHAPTERS[cid];
    var wcount = wrongList(cid).length;
    var wbar = el("div", "statsbox"); wbar.style.cssText = "margin-bottom:10px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap";
    wbar.innerHTML = '<span><b>📕 本章错题本：</b>' + wcount + ' 题（与章节页同步，答错自动进入）</span>';
    var wbtn = el("button", "navbtn", "打开本章错题本"); wbtn.style.cssText = "width:auto;margin:0";
    wbtn.onclick = function () { openWrongDrawer(cid, ch); };
    wbar.appendChild(wbtn);
    host.appendChild(wbar);
    var subhost = el("div", "statsbox"); subhost.id = "pptSubmitBox"; subhost.style.cssText = "margin-bottom:10px";
    function loadSubs() { var a = jget(skey(cid, "pptSubmits"), []); return Array.isArray(a) ? a : []; }
    function drawSubs() {
      var arr = loadSubs();
      var html = '<h3 style="margin-top:0">✅ 章节测试提交记录</h3>';
      if (!arr.length) html += '<p class="hint" style="margin-bottom:0">还没有提交记录。做完题目后点“做完了，提交并查看记录”。</p>';
      else {
        html += '<div style="overflow:auto"><table class="tbl"><thead><tr><th>提交时间</th><th>已做/总题数</th><th>答对</th><th>正确率</th><th>错题</th></tr></thead><tbody>';
        arr.slice().reverse().slice(0, 10).forEach(function (r) {
          var dt = new Date(r.ts); function p(n) { return n < 10 ? "0" + n : "" + n; }
          html += '<tr><td>' + dt.getFullYear() + "-" + p(dt.getMonth() + 1) + "-" + p(dt.getDate()) + " " + p(dt.getHours()) + ":" + p(dt.getMinutes()) + '</td><td>' + r.done + "/" + r.total + '</td><td>' + r.ok + '</td><td>' + (r.rate == null ? "—" : r.rate + "%") + '</td><td>' + r.wrong + ' 题</td></tr>';
        });
        html += '</tbody></table></div>';
      }
      subhost.innerHTML = html;
    }
    function submitNow() {
      var pr = pptTestProgress(cid, ch);
      var arr = loadSubs();
      arr.push({ ts: Date.now(), chapter: m.title, done: pr.done, total: pr.total, ok: pr.ok, rate: pr.rate, wrong: wrongList(cid).length });
      if (arr.length > 30) arr = arr.slice(-30);
      jset(skey(cid, "pptSubmits"), arr);
      if (window.__refreshChapterTestStats) window.__refreshChapterTestStats();
      drawSubs();
      try { subhost.scrollIntoView({ behavior: "smooth", block: "start" }); } catch (e) { }
    }
    var sb = el("button", "navbtn", "✅ 做完了，提交并查看记录"); sb.style.cssText = "width:auto;margin:0";
    sb.onclick = submitNow; wbar.appendChild(sb);
    host.appendChild(subhost); drawSubs();
    var sec = renderChapterTest(cid, ch);
    if (sec) {
      var d = sec.querySelector("details.test-wrap"); if (d) d.open = true;
      var title = sec.querySelector("h2"); if (title) title.textContent = "📝 " + m.title + " · 本章章节测试（老师PPT重点 · 按题型分类）";
      host.appendChild(sec);
    } else host.appendChild(el("p", "empty", "本章暂无章节测试。"));
    var bar = el("div", "navbtns");
    var back = el("a", "navbtn", "← 返回首页"); back.href = "index.html"; back.style.cssText = "width:auto;display:inline-block;text-decoration:none"; bar.appendChild(back);
    var full = el("a", "navbtn", "打开本章完整讲义 →"); full.href = cid + ".html"; full.style.cssText = "width:auto;display:inline-block;text-decoration:none"; bar.appendChild(full);
    var subBtn2 = el("button", "navbtn", "✅ 做完了，提交并查看记录"); subBtn2.style.cssText = "width:auto;display:inline-block"; subBtn2.onclick = submitNow; bar.appendChild(subBtn2);
    host.appendChild(bar);
  }

  /* ================= boot ================= */
  document.addEventListener("DOMContentLoaded", function () {
    if ("serviceWorker" in navigator) { try { navigator.serviceWorker.register("sw.js").catch(function () { }); } catch (e) { } }
    autoSnapshot();
    maybeRemind(); setInterval(maybeRemind, 60000);
    var page = document.body.dataset.page;
    if (page === "chapter") renderChapter(document.body.dataset.ch);
    else if (page === "index") renderIndex();
    else if (page === "ppt-tests") renderPPTTestPage();
    else if (page === "wrong") renderWrongPage();
    else if (page === "glossary") renderGlossary();
    else if (page === "compare") renderCompare();
    else if (page === "mindmap") renderMindmap();
    else if (page === "review") renderReview();
    else if (page === "flashcards") renderFlashcards();
    else if (page === "exam") renderExam();
    else if (page === "textbook") renderTextbook();
    else if (page === "zhenti") renderZhenti();
    else if (page === "zt802") renderZT802();
    // 页面内容由 JS 动态渲染，加载时的 #hash 锚点目标此时尚不存在；渲染后再跳转
    function jumpHash() {
      try {
        var id = decodeURIComponent(String(location.hash || "").replace(/^#/, ""));
        if (!id) return;
        var t = document.getElementById(id);
        if (!t) return;
        var html = document.documentElement, prev = html.style.scrollBehavior;
        html.style.scrollBehavior = "auto";
        var y = t.getBoundingClientRect().top + (window.pageYOffset || 0) - 8;
        window.scrollTo(0, y < 0 ? 0 : y);
        html.style.scrollBehavior = prev || "";
      } catch (e) { }
    }
    jumpHash();
    requestAnimationFrame(jumpHash);
    setTimeout(jumpHash, 260);
    setTimeout(jumpHash, 760);
  });

  window.CELL = {
    backupAll: backupAll, restoreAll: restoreAll, exportChapterPDF: exportChapterPDF,
    exportAllPDF: exportAllPDF, buildChapterDoc: buildChapterDoc,
    srsRate: srsRate, srsDue: srsDue, srsCount: srsCount, srsGet: srsGet,
    kpRecord: kpRecord, kpMastery: kpMastery, streakCount: streakCount, taskState: taskState,
    autoSnapshot: autoSnapshot, autoInfo: autoInfo, restoreAuto: restoreAuto, cellbioKeys: cellbioKeys,
    PREFIX: PREFIX
  };
})();
