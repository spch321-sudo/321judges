/* 321聖經講義 · 記在心裡（mem321.js，士師記）
   把「讀過」變成「記住」：每章一頁記憶練習（一句帶走、三字訣、一幅畫面、闔上回想、對我說話、今天就做、講給一個人），
   再加首頁的「今日複習」——到期的卡片隔 1、3、7、21、60 天各回想一次，答得好間隔拉長，忘了就從頭來。
   資料只存在這支手機（S.mem）。與主程式共用 $、esc、S、save、toast、R、go、render、meta、speak；題目沿用 assess321.js 的 PHP_ASSESS。 */
const MEM_IV = [1, 3, 7, 21, 60];          /* 第幾次答對之後，隔幾天再複習 */
const MEM_MAX = 12;                         /* 一天最多幾張，約三分鐘 */
const MEM_BANK = {
  1: { ask: ["耶和華回答誰當先上去？他已將那地交在誰的手中？",2,2], cloze: ["猶大當先上去","交在他手中"],
       keys: [["求","約書亞死後，以色列人求問耶和華：誰當首先上去","1:1–2"],["上","猶大與西緬同去，耶和華與猶大同在","1:3–20"],["未","各支派沒有趕出迦南人，迦南人仍住在他們中間","1:21–36"]],
       pic: "一位領袖死了，營地中的人彎下腰，把問題寫在地上，抬頭望向天空；遠處一群人排好隊伍，最前面是一面獅子的旗幟。" },
  2: { ask: ["約書亞那一代人去世以後，後來興起的世代怎樣？",10,10], cloze: ["別的世代興起","不知道耶和華"],
       keys: [["哭","耶和華的使者在波金說話，百姓放聲而哭","2:1–5"],["世","約書亞那一代死了，別的世代興起，不知道耶和華","2:6–15"],["師","耶和華興起士師拯救他們，士師死後，他們又轉去行惡","2:16–23"]],
       pic: "一位老人在舊日的營火旁沉沉睡去；火堆旁的年輕人在黑暗中低著頭，不知道火是從哪裡來的。" },
  3: { ask: ["以色列人呼求耶和華的時候，耶和華怎樣？",9,9], cloze: ["呼求耶和華","拯救者"],
       keys: [["試","耶和華留下這幾族，為要試驗以色列人肯不肯聽從誡命","3:1–6"],["呼","以色列人呼求耶和華，神就興起俄陀聶","3:7–11"],["師","神又興起以笏、珊迦拯救以色列人","3:12–31"]],
       pic: "黑暗的牢房裡，一個人舉起雙手呼求；窗口射進一道光，遠處有人正帶著劍向這裡走來。" },
  4: { ask: ["底波拉對巴拉說，今日是耶和華將西西拉交在他手的日子，並問他甚麼？",14,14], cloze: ["耶和華","在你前頭行"],
       keys: [["呼","耶賓欺壓以色列人二十年，他們就呼求耶和華","4:1–3"],["女","女先知底波拉打發人召巴拉，吩咐他上他泊山","4:4–10"],["前","底波拉說：耶和華豈不在你前頭行嗎","4:11–14"]],
       pic: "一棵大棕樹下，一位女先知伸手指向遠方的山；一個戰士看著她，終於站起身，拿起了旗幟。" },
  5: { ask: ["底波拉和巴拉的歌說，因為百姓怎樣，所以要頌讚耶和華？",2,2], cloze: ["甘心犧牲自己","頌讚耶和華"],
       keys: [["歌","底波拉和巴拉作歌，向耶和華歌唱","5:1–5"],["甘","軍長率領，百姓甘心犧牲自己，應當頌讚耶和華","5:6–18"],["日","願愛你的人如日頭出現，光輝烈烈","5:19–31"]],
       pic: "勝利之後的清晨，一位女先知和一位將軍並肩站在山頂歌唱；遠方的天邊，太陽正緩緩升起，照亮了整片山谷。" },
  6: { ask: ["耶和華對基甸說，我與你同在，你就必怎樣？",16,16], cloze: ["我與你同在","擊打米甸人"],
       keys: [["呼","米甸人壓制以色列人七年，他們就呼求耶和華","6:1–10"],["勇","耶和華的使者對基甸說：大能的勇士啊，耶和華與你同在","6:11–24"],["毛","基甸用羊毛求證據，神兩次都照他所求的成就","6:36–40"]],
       pic: "一個年輕人在酒醡裡偷偷打麥子，天上的光落在他的肩上；遠處的禾場上放著一團羊毛，晨露在上面發亮。" },
  7: { ask: ["耶和華說跟隨基甸的人過多，免得以色列人怎樣？",2,2], cloze: ["人過多","向我誇大"],
       keys: [["減","二萬二千人回去，又從一萬人中留下三百人","7:1–8"],["夢","基甸聽見米甸人的夢，就敬拜神","7:9–15"],["角","三百人吹角、打破瓶子，喊叫：耶和華和基甸的刀","7:16–25"]],
       pic: "三百個人圍著一個大營，每人手裡舉著一個空瓶和一把火把；夜裡一聲角響，所有的瓶子同時破裂，火光照亮了整個山谷。" },
  8: { ask: ["以色列人請基甸管理他們，基甸怎樣回答？",23,23], cloze: ["我不管理你們","惟有耶和華管理你們"],
       keys: [["柔","基甸柔和的回答，使以法蓮人的怒氣消了","8:1–3"],["管","基甸說：惟有耶和華管理你們","8:22–23"],["網","金耳環製成的以弗得，成了基甸和他全家的網羅","8:24–35"]],
       pic: "一位得勝的領袖搖搖頭，把王冠放回桌上；他身後的角落裡，一件金色的衣服在暗處發亮。" },
  9: { ask: ["神報應亞比米勒，是因他向父親所行的甚麼惡？",56,56], cloze: ["神報應","七十個人"],
       keys: [["王","亞比米勒殺了弟兄，被示劍人立為王","9:1–6"],["荊","約坦說樹木要膏王的比喻，最後眾樹找荊棘作王","9:7–21"],["報","神報應亞比米勒和示劍人的惡","9:22–57"]],
       pic: "山頂上一位年輕人對著山下的人群大聲說話；山下的人群中間，最高的位子上坐著一叢荊棘，旁邊的樹木都低著頭。" },
  10: { ask: ["以色列人除掉外邦神、事奉耶和華，耶和華因他們所受的苦難怎樣？",16,16], cloze: ["外邦神","心中擔憂"],
       keys: [["離","以色列人又離棄耶和華，事奉別神","10:1–9"],["哀","以色列人哀求耶和華：我們得罪了你","10:10–15"],["憂","除掉外邦神，耶和華因他們的苦難，就心中擔憂","10:16–18"]],
       pic: "一堆被拋下的小神像，旁邊一個人跪在地上，手上沾滿泥土；天上的光穿過雲層，像一雙看著他的眼睛。" },
  11: { ask: ["耶弗他向亞捫人的王說，願審判人的耶和華怎樣？",27,27], cloze: ["審判人","判斷是非"],
       keys: [["逐","耶弗他被趕逐，因為他是妓女的兒子","11:1–3"],["召","基列的長老來召他作元帥，他在耶和華面前陳明一切話","11:4–11"],["許","耶弗他向耶和華許願，後來說：我已經向耶和華開口許願","11:29–40"]],
       pic: "一個被趕出家門的年輕人，在遠方的山上有一群人跟隨；後來，那些把他趕走的人又來找他，他仰頭看著天上的光。" },
  12: { ask: ["基列人要逃走的以法蓮人說哪一個字？",6,6], cloze: ["咬不真字音","約旦河的渡口"],
       keys: [["爭","以法蓮人責備耶弗他沒有招他們同去，彼此爭戰","12:1–4"],["渡","基列人把守約旦河的渡口，用「示播列」辨認人","12:5–6"],["士","耶弗他以後，以比讚、以倫、押頓相繼作以色列的士師","12:7–15"]],
       pic: "一條河的渡口，兩邊的人手握兵器對望；中間有一個字被畫在石頭上，全場靜得連風聲都聽見。" },
  13: { ask: ["使者對瑪挪亞說，他何必問他的名？他的名是怎樣的？",18,18], cloze: ["你何必問我的名","我名是奇妙的"],
       keys: [["子","耶和華的使者向不生育的婦人顯現，說她必懷孕生一個兒子","13:1–7"],["名","瑪挪亞問使者的名，使者說：我名是奇妙的","13:8–23"],["福","孩子起名叫參孫，長大，耶和華賜福與他","13:24–25"]],
       pic: "田間的婦人，抬頭看見一位帶著光的人；遠處的火焰從祭壇上升到天，一對夫婦俯伏在地上。" },
  14: { ask: ["參孫對他父親說，為甚麼要娶那女子？",3,3], cloze: ["給我娶那女子","我喜悅她"],
       keys: [["悅","參孫看見一個非利士女子，說：願你給我娶那女子，因我喜悅她","14:1–4"],["謎","參孫在七日筵宴中出謎語：吃的從吃者出來，甜的從強者出來","14:5–18"],["靈","耶和華的靈大大感動參孫","14:19–20"]],
       pic: "一個年輕人站在葡萄園裡，面前是一隻倒下的獅子，獅子的身體裡有一群蜜蜂；他伸手取蜜，天上有一道光落在他的肩上。" },
  15: { ask: ["參孫喝了從窪處湧出來的水，結果怎樣？那泉叫甚麼名？",19,19], cloze: ["窪處裂開","精神復原"],
       keys: [["火","耶和華的靈大大感動參孫，他臂上的繩就像火燒的麻","15:1–14"],["骨","參孫用一塊驢腮骨擊殺一千人，說這話後把骨拋出","15:15–17"],["泉","參孫口渴求告耶和華，神使窪處裂開，有水湧出","15:18–20"]],
       pic: "乾裂的土地中間，一個疲憊的人跪在地上，雙手向天；他面前的石縫中，一道清水正向外湧出。" },
  16: { ask: ["參孫求告耶和華，求神賜他甚麼？",28,28], cloze: ["求你眷念我","這一次的力量"],
       keys: [["力","參孫的力氣很大，非利士人要探出他力氣的根由","16:1–16"],["髮","參孫說出心中所藏的，頭髮被剃，耶和華離開了他","16:17–22"],["禱","參孫求告耶和華：求你賜我這一次的力量","16:23–31"]],
       pic: "一個失去光明的人，在磨坊裡低頭推磨；他的頭髮悄悄地長出來，遠處的天上有一道細細的光。" },
  17: { ask: ["那時以色列中沒有王，各人怎樣？",6,6], cloze: ["沒有王","任意而行"],
       keys: [["銀","米迦拿了母親的一千一百舍客勒銀子，後來又還給她","17:1–4"],["像","米迦有了神堂，又製造以弗得和家中的神像","17:5–6"],["祭","米迦請一位利未人作他的祭司，並說：現在我知道耶和華必賜福與我","17:7–13"]],
       pic: "一間小小的屋子，裡面有一尊銀色的像；屋外的路上，有一位旅人背著包袱，看著門內搖晃的燈光。" },
  18: { ask: ["米迦說：你們將我所做的甚麼和祭司都帶了去，我還有所剩的嗎？",24,24], cloze: ["神像和祭司","所剩的"],
       keys: [["窺","但人打發五個勇士去窺探那地","18:1–10"],["奪","六百但人帶走米迦的神像和祭司","18:11–26"],["像","但人就為自己設立那雕刻的像","18:27–31"]],
       pic: "一群人走在路上，手上抱著一個發光的小像，後面有一個人喊叫著追上來；遠處的帳幕裡，真正的光仍然安靜地亮著。" },
  19: { ask: ["人們看見這件事以後說，現在應當怎樣？",30,30], cloze: ["應當思想","大家商議"],
       keys: [["王","那時以色列中沒有王，一位利未人去接回他離開的妾","19:1–9"],["宿","日落了，他們進基比亞，卻無人接他們進家住宿","19:10–21"],["思","現在應當思想，大家商議當怎樣辦理","19:22–30"]],
       pic: "一座夜裡的小城，街上坐著兩個疲憊的人，每一扇門都關著；遠處有一盞燈，微微亮著。" },
  20: { ask: ["以色列人問耶和華：我們當再出去與便雅憫人打仗呢？還是罷兵呢？耶和華怎樣回答？",27,28], cloze: ["再出去","罷兵"],
       keys: [["聚","以色列眾人如同一人，聚集在米斯巴耶和華面前","20:1–11"],["問","以色列人到伯特利求問神：誰當首先上去","20:12–18"],["哭","以色列人坐在耶和華面前哭號，當日禁食，獻燔祭和平安祭","20:19–28"]],
       pic: "一群人坐在帳幕前，面向約櫃，有人低著頭，有人舉著手；帳幕的簾子微微動著，像有風吹過。" },
  21: { ask: ["那時以色列中沒有王，各人怎樣？",25,25], cloze: ["沒有王","任意而行"],
       keys: [["悔","以色列人為弟兄便雅憫後悔，說：如今以色列中絕了一個支派了","21:1–7"],["誓","以色列人在米斯巴起誓，不將女兒給便雅憫人為妻","21:1, 8–24"],["王","那時以色列中沒有王，各人任意而行","21:25"]],
       pic: "一片荒廢的田野，一座空座位的王座；每個人都往自己的方向走，只有遠處的一盞燈，朝著天空亮著。" }
};
const MEM_TIPS = [
  ['闔上再想', '讀十遍不如闔上課文想一遍。想不起來也沒關係，「用力想」的那一下，正是記憶在生根。'],
  ['隔幾天再想', '剛讀完的一兩天忘得最快。在快忘未忘的時候拉回來一次，就能記得更久，所以複習要隔 1、3、7、21、60 天。'],
  ['少就是多', '一章只帶走一句金句、三個字。抓得住的，才帶得走。'],
  ['配一幅畫面', '文字加上畫面，記憶就多一個把手。想到那個畫面，經文就跟著回來。'],
  ['連到自己', '問一句「這跟我有甚麼關係」。與自己生命有關的，心會自動留下來。'],
  ['講給一個人', '能講給別人聽，才是真的懂了。講的時候，自己記得最牢。'],
  ['睡前三十秒', '睡前把金句在心裡過一遍，睡著的時候，大腦會替你把它存好。']
];

function memRoot(){ S.mem = S.mem || {}; S.mem.cards = S.mem.cards || {}; S.mem.ch = S.mem.ch || {}; S.mem.streak = S.mem.streak || { d:'', n:0 }; return S.mem; }
function memCh(n){ const r = memRoot(); return r.ch[n] = r.ch[n] || { rec:'', when:'', act:'', on:false }; }
function memDay(off){ const d = new Date(); d.setDate(d.getDate() + (off || 0)); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function memDiff(a, b){ const p = s => { const x = s.split('-'); return Date.UTC(+x[0], +x[1] - 1, +x[2]); }; return Math.round((p(a) - p(b)) / 86400000); }
function memRef(n){ return String(meta(n).mv.r).replace(/(\d+)--(\d+)/g,function(m,a,b){return a===b?a:a+'\u2013'+b;}).replace(/^士/, '士師記 '); }
function memAskRef(n){ const k = MEM_BANK[n].ask; return '士師記 ' + n + ':' + k[1] + (k[2] > k[1] ? '–' + k[2] : ''); }
function memAskTxt(n){ const k = MEM_BANK[n].ask, t = D.txt[n] || []; return t.slice(k[1] - 1, k[2]).join(''); }   /* 答案直接取經文（和合本），不另外改寫 */
function memAskHtml(n){ return `<p style="margin:0">「${esc(memAskTxt(n))}」</p><p class="muted sm" style="margin:6px 0 0">${esc(memAskRef(n))}</p>`; }
function memQuiz(n){ try { return (PHP_ASSESS[n] && PHP_ASSESS[n].quiz) || []; } catch(e){ return []; } }
function memBlank(n){ let t = meta(n).mv.t; MEM_BANK[n].cloze.forEach(w => { t = t.replace(w, '\u0001' + w + '\u0002'); }); return t; }
function memClozeHtml(n, open){
  const ref = memRef(n), i = ref.lastIndexOf(' '), bk = ref.slice(0, i), cv = ref.slice(i + 1);   /* 章節也要記：出處一起挖空 */
  return esc(memBlank(n)).replace(/\u0001([^\u0002]*)\u0002/g, (m, w) => open ? `<b class="mem-hit">${w}</b>` : `<span class="mem-gap">${'＿'.repeat(Math.max(2, w.length))}</span>`)
    + `<span class="mem-ref">${esc(bk)} ${open ? `<b class="mem-hit">${esc(cv)}</b>` : '<span class="mem-gap">＿:＿</span>'}</span>`;
}
function memVerseHtml(n){ return `${esc(meta(n).mv.t)}<span class="mem-ref">${esc(memRef(n))}</span>`; }

/* ---------- 卡片 ---------- */
function memIds(n){ const a = ['v', 'r', 'k', 'w']; memQuiz(n).forEach((q, i) => a.push('q' + i)); return a.map(x => n + '.' + x); }
function memCard(id){
  const p = id.split('.'), n = +p[0], k = p[1], b = MEM_BANK[n], m = meta(n);
  if (k === 'v') return { n, kind:'self', tag:'金句', q:`第 ${n} 章的金句怎麼說？連章節一起背出來。`, hint:memClozeHtml(n, false), a:`<p class="mem-verse">${esc(m.mv.t)}</p><p class="muted sm">${esc(memRef(n))}</p>` };
  if (k === 'r') return { n, kind:'self', tag:'章節', q:`「${m.mv.t}」這句話在聖經哪一卷、第幾章第幾節？`, a:`<p class="mem-verse">${esc(memRef(n))}</p>` };
  if (k === 'k') return { n, kind:'self', tag:'三字訣', q:`第 ${n} 章的三個字是哪三個？各代表甚麼？`, a:b.keys.map(x => `<p style="margin:8px 0"><b class="mem-key">${x[0]}</b>　${esc(x[1])}<span class="muted sm">（${x[2]}）</span></p>`).join('') };
  if (k === 'w') return { n, kind:'self', tag:'經文回想', q:b.ask[0] + '（第 ' + n + ' 章）', a:memAskHtml(n) };
  const q = memQuiz(n)[+k.slice(1)]; if (!q) return null;
  return { n, kind:'mc', tag:'回想題', q:q.q, o:q.o, ans:q.a, a:`<p>${esc(q.e)}</p>` };
}
function memSync(){ const r = memRoot(); let ch = 0; Object.keys(r.ch).forEach(n => { if (r.ch[n].on && MEM_BANK[n]) memIds(+n).forEach(id => { if (!r.cards[id]){ r.cards[id] = { lv:0, due:memDay(1), n:0 }; ch = 1; } }); }); if (ch) save(); }
function memDue(){ const t = memDay(), c = memRoot().cards; return Object.keys(c).filter(id => c[id].due <= t && memCard(id)); }
function memNext(){ const c = memRoot().cards; let d = ''; Object.keys(c).forEach(id => { if (!d || c[id].due < d) d = c[id].due; }); return d; }
function memDoneToday(){ return memRoot().streak.d === memDay(); }
function memOn(n){
  const r = memRoot(), st = memCh(n); if (st.on) return;
  st.on = true; st.onDate = memDay();
  memIds(n).forEach(id => { if (!r.cards[id]) r.cards[id] = { lv:0, due:memDay(1), n:0 }; });
  save(); toast('已加入複習，明天開始'); render();
}
function memRate(id, g){   /* g：2 記得　1 模糊　0 忘了 */
  const c = memRoot().cards[id]; if (!c) return;
  c.n = (c.n || 0) + 1; c.last = memDay();
  if (g === 2){ c.due = memDay(MEM_IV[Math.min(c.lv, MEM_IV.length - 1)]); c.lv = Math.min(c.lv + 1, MEM_IV.length); }
  else if (g === 1){ c.due = memDay(1); }
  else { c.lv = 0; c.due = memDay(1); }
  save();
}

/* ---------- 每章的「記憶」分頁 ---------- */
let MEM_TMR = 0;
function memFlush(){
  const root = $('#mem'); if (!root) return; const st = memCh(+root.getAttribute('data-n'));
  ['rec', 'when', 'act'].forEach(k => { const e = root.querySelector('[data-mf="' + k + '"]'); if (e) st[k] = e.value; });
}
function memInput(){ clearTimeout(MEM_TMR); MEM_TMR = setTimeout(() => { memFlush(); save(); }, 350); }
function memShow(btn){ const box = btn.parentNode.querySelector('.mem-ans'); if (box){ box.style.display = 'block'; btn.style.display = 'none'; } }
function memCloze(n){   /* 遮幾個字 →（看答案）整句顯示 →（再全部遮起來）整句遮住 →（看答案）整句顯示 … */
  const el = $('#mem-cz'); if (!el) return; const open = el.getAttribute('data-open') === '1';
  if (open){ el.setAttribute('data-open', '2'); el.classList.add('hid'); $('#mem-czb').textContent = '看答案'; }
  else { el.setAttribute('data-open', '1'); el.classList.remove('hid'); el.innerHTML = memClozeHtml(n, true); $('#mem-czb').textContent = '再全部遮起來'; }
}
function memHide(el){ el.classList.toggle('hid'); }   /* 點金句：整句遮住／恢復 */
function memSay(n){ const m = meta(n); try { speak(m.mv.t + '。' + memRef(n), '本章金句'); } catch(e){} }
function memShareText(n){
  const m = meta(n), b = MEM_BANK[n], st = memCh(n);
  let t = `【士師記 第 ${n} 章　${m.t}】\n「${m.mv.t}」（${memRef(n)}）\n三個字：${b.keys.map(x => x[0] + '—' + x[1]).join('；')}\n`;
  if (st.rec.trim()) t += `我的領受：${st.rec.trim()}\n`;
  if (st.when.trim() || st.act.trim()) t += `今天就做：${st.when.trim() || '＿＿'}的時候，我要${st.act.trim() || '＿＿'}。\n`;
  t += '—— 321士師記講義';
  try { if (S.set.sc && typeof toSC === 'function') t = toSC(t); } catch(e){}
  return t;
}
async function memShare(n){
  memFlush(); save(); const text = memShareText(n);
  if (navigator.share){ try { await navigator.share({ text:text }); return; } catch(e){ if (e && e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(text); toast('已複製，貼給你想分享的那一位'); return; } catch(e){}
  prompt('請複製下面的內容', text);
}
function cMem(n){
  const b = MEM_BANK[n]; if (!b) return '';
  const m = meta(n), st = memCh(n), ask = (q, a) => `<div class="mem-q"><p><b>${q}</b></p><button class="btn" onclick="memShow(this)">想好了，看答案</button><div class="mem-ans mem-tap" onclick="memHide(this)">${a}</div></div>`;
  let h = `<div id="mem" data-n="${n}">`;
  h += `<div class="card mem-c"><p class="eyebrow">一　一句帶走</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p>
    <p class="muted sm" style="margin:4px 0 12px">點一下，金句和章節就一起遮住，試著連章節背出來；再點一下恢復。</p>
    <p class="muted" style="margin:0 0 6px">遮住幾個字和章節，先在心裡補上，再看答案：</p>
    <p class="mem-verse mem-tap" id="mem-cz" data-open="0" onclick="memCloze(${n})">${memClozeHtml(n, false)}</p>
    <div class="row"><button class="btn" id="mem-czb" onclick="memCloze(${n})">看答案</button><button class="btn" onclick="memSay(${n})">🔊 聽金句</button></div></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">二　三字訣</p><p class="mem-keys">${b.keys.map(x => `<b class="mem-key">${x[0]}</b>`).join('<span class="muted">、</span>')}</p>
    <p class="muted" style="margin:0 0 4px">先想每個字代表甚麼，再點開。點答案可以再遮住。</p>
    ${b.keys.map(x => `<div class="mem-q" style="margin-top:8px"><button class="btn" onclick="memShow(this)"><b>${x[0]}</b>　是甚麼？</button><div class="mem-ans mem-tap" onclick="memHide(this)"><b class="mem-key">${x[0]}</b>　${esc(x[1])}<span class="muted sm">（${x[2]}）</span></div></div>`).join('')}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">三　一幅畫面</p><p style="margin:0">${esc(b.pic)}</p><p class="muted sm" style="margin:10px 0 0">閉上眼睛，把這幅畫面在心裡看一遍。</p></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">四　闔上回想</p><p class="muted" style="margin:0 0 4px">不翻課文，先說出來（說出聲音更好），再看答案。想不起來也沒關係。</p>
    <p class="muted sm" style="margin:0 0 4px">看過答案後，點一下答案就遮住，默想、說出來；再點一下，對照自己說的對不對。</p>
    ${ask('1　' + esc(b.ask[0]), memAskHtml(n))}
    ${ask('2　用自己的話說：這一章最重要的一件事是甚麼？', esc(m.truth).replace(/\n/g, '<br><br>'))}
    ${ask('3　這一章要我這一週做甚麼？', esc(m.prac.main))}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">五　對我說話</p><p class="muted" style="margin:0 0 8px">這一章，神對我說了甚麼？寫一句就好。</p>
    <textarea class="mem-in" rows="3" data-mf="rec" oninput="memInput()" placeholder="這一章，我最大的領受是……">${esc(st.rec)}</textarea></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">六　今天就做</p><p class="muted" style="margin:0 0 8px">講好時間和地方，就容易做到。</p>
    <p style="margin:0 0 6px">今天</p><input class="mem-in" data-mf="when" oninput="memInput()" placeholder="例如：晚飯後、開會前" value="${esc(st.when)}">
    <p style="margin:10px 0 6px">的時候，我要</p><input class="mem-in" data-mf="act" oninput="memInput()" placeholder="例如：向太太說一句感謝" value="${esc(st.act)}"></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">七　講給一個人</p><p class="muted" style="margin:0 0 10px">把金句、三個字和你的領受，傳給你的「2」或小家。講過一次，自己記得最牢。</p>
    <button class="btn" onclick="memShare(${n})">分享這一章</button></div>`;
  h += `<div class="card mem-c mem-go"><p class="eyebrow">八　隔幾天再想一次</p>`
    + (st.on ? `<p style="margin:0 0 10px">✓ 這一章已加入複習。到期的卡片會出現在首頁「今日複習」。</p><button class="btn" onclick="go('today')">回首頁</button>`
             : `<p style="margin:0 0 10px">把這一章加入「今日複習」：明天、第 3 天、第 7 天、第 21 天、兩個月後，各回想一次，每次約三分鐘。</p><button class="btn pri" onclick="memOn(${n})">加入每日複習</button>`)
    + `<p class="muted sm" style="margin:12px 0 0">睡前三十秒：今晚睡前，把金句在心裡過一遍。</p></div>`;
  h += `<details class="card mem-c"><summary><b>為甚麼這樣記得住？七個要訣</b></summary>${MEM_TIPS.map((t, i) => `<p style="margin:10px 0 0"><b>${i + 1}　${t[0]}</b><br><span class="muted">${t[1]}</span></p>`).join('')}
    <p class="muted sm" style="margin:12px 0 0">方法只是鬆土澆水，叫真理生根結果的是聖靈。「我將你的話藏在心裡，免得我得罪你。」（詩篇 119:11）</p></details>`;
  return h + '</div>';
}
/* 講義分頁最後的提要卡 */
function memTeaser(n){
  const b = MEM_BANK[n]; if (!b) return '';
  const m = meta(n);
  return `<div class="card mem-c" style="margin-top:18px"><p class="eyebrow">記在心裡</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p><p class="muted sm" style="margin:4px 0 10px">點金句可連章節一起遮住／恢復</p>
    <p style="margin:0 0 12px">三個字：${b.keys.map(x => `<b class="mem-key">${x[0]}</b>`).join('、')}</p>
    <button class="btn pri" onclick="go('course',${n},'mem')">做這一課的記憶練習</button>
    <p class="muted sm" style="margin:10px 0 0">讀完先別走：闔上課文想一遍，比再讀一遍記得更久。</p></div>`;
}
/* 首頁的「今日複習」 */
function memHome(){
  memSync(); const r = memRoot(), total = Object.keys(r.cards).length;
  if (!total) return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0 0 10px">讀過容易忘。讀完一章，到那一章的「記憶」分頁做一次練習，再加入複習，真理就一步步存在心裡。</p><button class="btn" onclick="go('course',${S.last || 1},'mem')">看第 ${S.last || 1} 章的記憶練習</button></div>`;
  const due = memDue().length, sk = r.streak.n && memDiff(memDay(), r.streak.d) <= 1 ? r.streak.n : 0;
  if (due) return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0 0 10px">今天有 <b class="mem-key">${Math.min(due, MEM_MAX)}</b> 張卡片到期，約三分鐘。${sk ? `已連續 ${sk} 天。` : ''}</p><button class="btn pri" onclick="memOpen()">開始複習</button></div>`;
  const nx = memNext(), dd = nx ? memDiff(nx, memDay()) : 0;
  return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0">${memDoneToday() ? '✓ 今天的複習做完了。' : '今天沒有到期的卡片。'}${sk ? `已連續 ${sk} 天。` : ''}${nx ? `下一次：${dd <= 1 ? '明天' : dd + ' 天後'}。` : ''}</p></div>`;
}

/* ---------- 複習畫面（蓋在最上層） ---------- */
let MEM_Q = [], MEM_I = 0, MEM_ST = { ok:0, all:0 }, MEM_AGAIN = {};
function memOpen(){
  let q = memDue(); if (!q.length){ toast('今天沒有到期的卡片'); return; }
  for (let i = q.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = q[i]; q[i] = q[j]; q[j] = t; }   /* 不同章混著複習 */
  MEM_Q = q.slice(0, MEM_MAX); MEM_I = 0; MEM_ST = { ok:0, all:0 }; MEM_AGAIN = {};
  let ov = $('#mem-ov'); if (!ov){ ov = document.createElement('div'); ov.id = 'mem-ov'; document.body.appendChild(ov); }
  document.documentElement.style.overflow = 'hidden'; memDraw();
}
function memClose(){ const ov = $('#mem-ov'); if (ov) ov.remove(); document.documentElement.style.overflow = ''; render(); }
function memDraw(){
  const ov = $('#mem-ov'); if (!ov) return;
  if (MEM_I >= MEM_Q.length) return memFinish();
  const id = MEM_Q[MEM_I], c = memCard(id);
  let h = `<div class="mem-top"><span>今日複習　${MEM_I + 1} / ${MEM_Q.length}</span><button class="btn" onclick="memClose()">關閉</button></div>
    <div class="mem-body"><p class="eyebrow">第 ${c.n} 章 · ${c.tag}</p><p class="mem-ques">${esc(c.q)}</p>`;
  if (c.kind === 'mc'){
    const od = c.o.map((o, j) => j); for (let i = od.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = od[i]; od[i] = od[j]; od[j] = t; }   /* 選項每次換位置，免得只記住「第幾個」 */
    h += od.map(j => `<button class="mem-opt" data-j="${j}" onclick="memPick(${j})">${esc(c.o[j])}</button>`).join('') + `<div class="mem-ans" id="mem-a"></div>`;
  } else {
    h += (c.hint ? `<p class="mem-verse" style="opacity:.75">${c.hint}</p>` : '')
      + `<p class="muted">先在心裡（或開口）回答，再看答案。</p><button class="btn pri mem-wide" id="mem-sb" onclick="memReveal()">看答案</button>
      <div class="mem-ans" id="mem-a">${c.a}<p style="margin:16px 0 8px"><b>你記得多少？</b></p>
      <div class="mem-gr"><button class="btn" onclick="memAns(0)">忘了</button><button class="btn" onclick="memAns(1)">模糊</button><button class="btn pri" onclick="memAns(2)">記得</button></div></div>`;
  }
  ov.innerHTML = h + '</div>'; ov.scrollTop = 0;
}
function memReveal(){ $('#mem-a').style.display = 'block'; $('#mem-sb').style.display = 'none'; }
function memPick(j){
  const c = memCard(MEM_Q[MEM_I]), ok = j === c.ans, box = $('#mem-a'); if (box.getAttribute('data-done')) return; box.setAttribute('data-done', '1');
  document.querySelectorAll('#mem-ov .mem-opt').forEach(b => { const k = +b.getAttribute('data-j'); b.disabled = true; if (k === c.ans) b.classList.add('ok'); else if (k === j) b.classList.add('no'); });
  box.innerHTML = `<p><b>${ok ? '答對了。' : '再記一次：'}</b></p>${c.a}<button class="btn pri mem-wide" onclick="memAns(${ok ? 2 : 0})">下一張</button>`; box.style.display = 'block';
}
function memAns(g){
  const id = MEM_Q[MEM_I];
  if (!MEM_AGAIN[id]){ memRate(id, g); MEM_ST.all++; if (g === 2) MEM_ST.ok++; if (g === 0){ MEM_AGAIN[id] = 1; MEM_Q.push(id); } }   /* 忘了的，這一輪最後再看一次（不重複計分） */
  MEM_I++; memDraw();
}
function memFinish(){
  const r = memRoot(), t = memDay();
  if (r.streak.d !== t){ r.streak.n = (r.streak.d && memDiff(t, r.streak.d) === 1) ? r.streak.n + 1 : 1; r.streak.d = t; save(); }
  const nx = memNext(), dd = nx ? memDiff(nx, t) : 0, left = memDue().length;
  $('#mem-ov').innerHTML = `<div class="mem-top"><span>今日複習</span><button class="btn" onclick="memClose()">關閉</button></div>
    <div class="mem-body" style="text-align:center"><p style="font-size:44px;margin:26px 0 6px">✓</p><p class="mem-ques">今天的複習做完了</p>
    <p>${MEM_ST.all} 張裡記得 ${MEM_ST.ok} 張。${r.streak.n > 1 ? `已連續 ${r.streak.n} 天。` : ''}</p>
    <p class="muted">${left ? `還有 ${left} 張到期，可以明天再做。` : (nx ? `下一次複習：${dd <= 1 ? '明天' : dd + ' 天後'}。` : '')}</p>
    <p class="muted" style="margin:22px 0">「我將你的話藏在心裡，免得我得罪你。」（詩篇 119:11）</p>
    <button class="btn pri mem-wide" onclick="memClose()">完成</button></div>`;
}

(function(){
  const st = document.createElement('style'); st.id = 'mem321-css';
  st.textContent = `.mem-c{margin-top:14px;font-size:18px;line-height:1.75}.mem-c .eyebrow{margin:0 0 8px}
.mem-verse{font-size:21px;line-height:1.7;font-weight:700;margin:0}.mem-tap{cursor:pointer;border-radius:8px;-webkit-tap-highlight-color:transparent}.mem-tap.hid{color:transparent;background:repeating-linear-gradient(135deg,var(--line) 0 8px,var(--paper) 8px 16px);user-select:none;-webkit-user-select:none}
.mem-ref{display:block;font-size:.78em;font-weight:400;color:var(--dusk);margin-top:2px}.mem-tap.hid *{color:transparent!important;text-decoration-color:transparent!important}
.mem-gap{letter-spacing:1px;color:var(--brass)}.mem-hit{color:var(--pine);text-decoration:underline}
.mem-keys{font-size:30px;margin:0 0 6px}.mem-key{color:var(--pine);font-size:1.12em}
.mem-q{margin-top:12px}.mem-q p{margin:0 0 8px}.mem-ans{display:none;margin-top:10px;padding:12px 14px;border-radius:12px;border:1px solid var(--line);background:var(--paper)}
.mem-in{width:100%;box-sizing:border-box;font:inherit;font-size:18px;padding:11px 12px;border-radius:12px;border:1px solid var(--line);background:var(--paper);color:var(--ink)}
.mem-c .btn,.mem-top .btn,#mem-ov .btn{font-size:17px;padding:11px 16px}.mem-home{border-left:5px solid var(--brass)}.mem-go{border-left:5px solid var(--pine)}
details.mem-c summary{cursor:pointer}
#mem-ov{position:fixed;inset:0;z-index:9000;background:var(--paper);color:var(--ink);overflow:auto;-webkit-overflow-scrolling:touch;font-size:19px;line-height:1.75}
.mem-top{position:sticky;top:0;display:flex;justify-content:space-between;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top)) 16px 10px;background:var(--paper);border-bottom:1px solid var(--line);font-weight:700}
.mem-body{max-width:640px;margin:0 auto;padding:18px 16px calc(40px + env(safe-area-inset-bottom))}.mem-ques{font-size:22px;font-weight:700;line-height:1.6;margin:6px 0 16px}
.mem-opt{display:block;width:100%;box-sizing:border-box;text-align:left;font:inherit;font-size:19px;line-height:1.6;padding:13px 14px;margin:10px 0;border-radius:14px;border:1.5px solid var(--line);background:var(--card);color:var(--ink)}
.mem-opt.ok{border-color:var(--pine);background:color-mix(in srgb,var(--pine) 16%,var(--card))}.mem-opt.no{border-color:var(--clay);background:color-mix(in srgb,var(--clay) 16%,var(--card))}
.mem-wide{display:block;width:100%;margin-top:16px}.mem-gr{display:flex;gap:10px}.mem-gr .btn{flex:1 1 0;padding:14px 6px}`;
  document.head.appendChild(st);
  /* 本檔比主程式晚載入：首頁已經畫過一次，補畫一次讓「今日複習」出現 */
  try { if (typeof render === 'function' && typeof R !== 'undefined' && R && R.tab === 'today' && S.set.role) render(); } catch(e){}
})();

/* 生態系（due1231）：把各張卡的到期日統計放到共用的地方（eco321.due），空中團契首頁「接著上次」才知道這一卷今天有幾張要複習 */
function memEcoPub(){ try { const id = window.ECO321_ME || location.pathname.split('/').filter(Boolean)[0] || ''; if (!id) return; const c = memRoot().cards, by = {}; let n = 0; Object.keys(c).forEach(k => { if (c[k] && c[k].due){ by[c[k].due] = (by[c[k].due] || 0) + 1; n++; } }); const o = JSON.parse(localStorage.getItem('eco321.due') || '{}'); if (n) o[id] = by; else delete o[id]; localStorage.setItem('eco321.due', JSON.stringify(o)); } catch(e){} }
try { setTimeout(memEcoPub, 1500); document.addEventListener('visibilitychange', memEcoPub); window.addEventListener('pagehide', memEcoPub); } catch(e){}
