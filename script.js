const totalTime = 30;
const roundBase = 3.2;
const roundMin = 1.7;
const bestScoreKey = 'memeBattleBestScore';

const packs = [
  { key: 'doge', label: '[狗头保命]', sub: '稳妥混过去' },
  { key: 'ha', label: '[哈哈哈哈]', sub: '热场专用' },
  { key: 'work', label: '[这就去办]', sub: '打工人求生' },
  { key: 'retreat', label: '[已阅，退朝]', sub: '戏精上身' },
  { key: 'clap', label: '[给你鼓掌]', sub: '敷衍里带点礼貌' },
  { key: 'silent', label: '[不敢说话]', sub: '先缩一下' },
  { key: 'boss', label: '[收到老板]', sub: '职场保命符' },
  { key: 'question', label: '[？]', sub: '你最好解释一下' },
  { key: 'cry', label: '[泪目了]', sub: '情绪拉满' },
  { key: 'salute', label: '[大佬请受我一拜]', sub: '捧场技能点满' },
  { key: 'eatmelon', label: '[吃瓜中]', sub: '看戏人专属' },
  { key: 'roll', label: '[我先滑跪]', sub: '认怂速度拉满' },
  { key: 'flower', label: '[鲜花送上]', sub: '长辈群友好版' },
  { key: 'love', label: '[抱抱你]', sub: '安抚情绪' },
  { key: 'money', label: '[老板大气]', sub: '红包局专供' },
  { key: 'fire', label: '[这波封神]', sub: '夸张助燃' },
];

const topics = ['摸鱼群', '项目组', '同学群', '家族群', '周末饭搭子', '打工人互助会', '瓜田前线'];

const prompts = [
  { sender: '阿强', topic: '摸鱼群', text: '刚开会没认真听，谁能用一句人话总结下老板刚才说了什么？', good: 'doge', bad: ['retreat'], alt: ['silent', 'work'] },
  { sender: '小雅', topic: '周末饭搭子', text: '谁昨晚说减肥的？刚刚又在群里发烤肉店定位了。', good: 'ha', bad: ['boss'], alt: ['eatmelon', 'clap'] },
  { sender: '老板', topic: '项目组', text: '这版方案我 10 分钟后要，先别问为什么。', good: 'boss', bad: ['retreat', 'eatmelon'], alt: ['work', 'doge'] },
  { sender: '二狗', topic: '同学群', text: '兄弟们，我好像把前任拉进我们吐槽群了。', good: 'silent', bad: ['ha'], alt: ['doge', 'question'] },
  { sender: '表姐', topic: '家族群', text: '谁把奶奶生日蛋糕预定一下？别又等我来救。', good: 'work', bad: ['retreat'], alt: ['flower', 'boss'] },
  { sender: '老周', topic: '瓜田前线', text: '听说隔壁组又有人离职，细说。', good: 'eatmelon', bad: ['boss'], alt: ['question', 'ha'] },
  { sender: '对象', topic: '周末饭搭子', text: '你说“马上到”是指 5 分钟还是宇宙时间？', good: 'roll', bad: ['retreat'], alt: ['love', 'silent'] },
  { sender: '运营', topic: '项目组', text: '用户已经在评论区问第 18 遍了：到底什么时候上线？', good: 'work', bad: ['ha'], alt: ['doge', 'boss'] },
  { sender: '阿豪', topic: '同学群', text: '我刚健身完，今天只吃一顿——双人烧烤。', good: 'question', bad: ['love'], alt: ['ha', 'eatmelon'] },
  { sender: '大舅', topic: '家族群', text: '转发这个文章，里面说晚上洗头会怎样？', good: 'flower', bad: ['retreat', 'question'], alt: ['doge', 'silent'] },
  { sender: 'HR', topic: '打工人互助会', text: '明天团建自愿参加，请大家务必全员到齐。', good: 'doge', bad: ['love'], alt: ['ha', 'silent'] },
  { sender: '阿欣', topic: '瓜田前线', text: '有人把“谢谢老板”发错到吐槽群了，现在全员沉默。', good: 'ha', bad: ['boss'], alt: ['eatmelon', 'retreat'] },
  { sender: '产品', topic: '项目组', text: '这个需求很简单，应该今天下班前能顺手做完吧？', good: 'doge', bad: ['fire'], alt: ['silent', 'question'] },
  { sender: '发哥', topic: '摸鱼群', text: '我宣布今天 17:30 下班，谁赞成谁反对？', good: 'clap', bad: ['boss'], alt: ['fire', 'ha'] },
  { sender: '班长', topic: '同学群', text: '毕业十周年聚会统计表，先报个名，不来的人写 800 字原因。', good: 'silent', bad: ['retreat'], alt: ['doge', 'roll'] },
  { sender: '妈', topic: '家族群', text: '你朋友圈那句“人生无常”是什么意思？', good: 'flower', bad: ['ha', 'eatmelon'], alt: ['roll', 'love'] },
  { sender: '测试', topic: '项目组', text: '你们谁把生产环境按钮文案改成“别点我试试”了？', good: 'silent', bad: ['clap'], alt: ['doge', 'roll'] },
  { sender: '阿杰', topic: '周末饭搭子', text: '兄弟们 AA 的账我算完了，少我 3 块的人自己心里有数。', good: 'money', bad: ['retreat'], alt: ['ha', 'doge'] },
  { sender: '小晴', topic: '瓜田前线', text: '他把表白文案群发了，名字都忘改。', good: 'eatmelon', bad: ['love'], alt: ['ha', 'question'] },
  { sender: '老板', topic: '项目组', text: '我看大家今天消息挺少，应该都不忙吧？', good: 'boss', bad: ['retreat', 'eatmelon'], alt: ['work', 'silent'] },
  { sender: '奶奶', topic: '家族群', text: '你给我发的那个小黄脸，是什么意思呀？', good: 'flower', bad: ['doge'], alt: ['love', 'roll'] },
  { sender: '阿明', topic: '摸鱼群', text: '谁来给我一个不上班还能有钱的合理方案。', good: 'question', bad: ['boss'], alt: ['ha', 'retreat'] },
  { sender: '财务', topic: '项目组', text: '报销单补充说明写“真的有必要”不算理由。', good: 'work', bad: ['ha'], alt: ['doge', 'roll'] },
  { sender: '室友', topic: '同学群', text: '楼下外卖到了，但我不想下去，谁懂这种绝望。', good: 'love', bad: ['boss'], alt: ['doge', 'ha'] },
  { sender: '阿凯', topic: '瓜田前线', text: '听说有人试用期把老板备注成“甲方祖宗”了。', good: 'ha', bad: ['boss'], alt: ['eatmelon', 'clap'] },
  { sender: '领导助理', topic: '项目组', text: '老板问“谁最懂这个项目”，我把你名字发过去了。', good: 'roll', bad: ['retreat'], alt: ['boss', 'silent'] },
  { sender: '小姨', topic: '家族群', text: '明天给你介绍对象，照片先别发朋友圈吓人。', good: 'flower', bad: ['question'], alt: ['roll', 'ha'] },
  { sender: '阿斌', topic: '摸鱼群', text: '今天工资到账了，但还没捂热就没了。', good: 'cry', bad: ['boss'], alt: ['ha', 'love'] },
  { sender: '主策', topic: '项目组', text: '这个 bug 我本地复现不了，所以它不算 bug。', good: 'question', bad: ['clap'], alt: ['doge', 'ha'] },
  { sender: '阿霖', topic: '周末饭搭子', text: '点菜这事谁都别装客气，今天必须有人为牛蛙负责。', good: 'clap', bad: ['flower'], alt: ['ha', 'eatmelon'] },
  { sender: '堂哥', topic: '家族群', text: '小朋友作业谁会辅导？我现在只会发火。', good: 'love', bad: ['retreat'], alt: ['flower', 'doge'] },
  { sender: '小刘', topic: '打工人互助会', text: '请问“收到”之后 2 小时没动静算一种工作流吗？', good: 'ha', bad: ['boss'], alt: ['doge', 'question'] },
  { sender: '阿哲', topic: '瓜田前线', text: '他刚说“我睡了”，结果王者还在线。', good: 'question', bad: ['love'], alt: ['eatmelon', 'ha'] },
  { sender: '设计', topic: '项目组', text: '这稿子我能改，但你得先告诉我“再高级一点”到底是什么。', good: 'clap', bad: ['boss'], alt: ['doge', 'question'] },
  { sender: '大伯', topic: '家族群', text: '家族群怎么突然没人说话，是不是我发多了？', good: 'flower', bad: ['silent'], alt: ['love', 'roll'] },
  { sender: '阿鹏', topic: '摸鱼群', text: '今天谁要第一个提下班，我认他当精神股东。', good: 'fire', bad: ['boss'], alt: ['clap', 'ha'] },
  { sender: '同事', topic: '项目组', text: '我这边有点卡住了，能不能先帮我把我的活顺手做一下？', good: 'doge', bad: ['love'], alt: ['silent', 'question'] },
  { sender: '表妹', topic: '家族群', text: '谁有空帮我投票，不投我就挨个私聊。', good: 'flower', bad: ['retreat'], alt: ['doge', 'ha'] },
  { sender: '阿森', topic: '周末饭搭子', text: '我已经到楼下了，你们说的“马上”是不是还在洗头？', good: 'question', bad: ['boss'], alt: ['ha', 'roll'] },
  { sender: '老板', topic: '项目组', text: '我撤回了一条消息。', good: 'silent', bad: ['ha'], alt: ['doge', 'boss'] },
  { sender: '阿玉', topic: '瓜田前线', text: '她发“哈哈”但没带四个哈，这事是不是严重了？', good: 'eatmelon', bad: ['love'], alt: ['question', 'ha'] },
  { sender: '老妈', topic: '家族群', text: '今天给你转的养生视频，怎么还没回我一个“收到”？', good: 'flower', bad: ['eatmelon'], alt: ['love', 'boss'] },
];

const specialRules = [
  { type: 'none', label: '无特殊压力，正常发挥。' },
  { type: 'bossWatch', label: '⚠️ 老板在群里：太放飞容易当场翻车。' },
  { type: 'elderWatch', label: '⚠️ 长辈在群里：阴阳怪气和问号攻击都收着点。' },
  { type: 'ban', label: '⚠️ 本回合禁用高频表情：有人嫌你老发同一张。 ' },
  { type: 'loverWatch', label: '⚠️ 对象在围观：回太敷衍会被记小本本。' },
];

const state = {
  playing: false,
  score: 0,
  combo: 0,
  maxCombo: 0,
  correct: 0,
  answered: 0,
  heat: 0,
  cold: 0,
  timeLeft: totalTime,
  roundDeadline: 0,
  currentPrompt: null,
  currentChoices: [],
  currentRule: null,
  currentBan: null,
  lastPromptIndex: -1,
  loopId: null,
};

const els = {
  bestScore: document.getElementById('bestScore'),
  startBtn: document.getElementById('startBtn'),
  howBtn: document.getElementById('howBtn'),
  howPanel: document.getElementById('howPanel'),
  startScreen: document.getElementById('startScreen'),
  gameScreen: document.getElementById('gameScreen'),
  resultScreen: document.getElementById('resultScreen'),
  scoreValue: document.getElementById('scoreValue'),
  comboValue: document.getElementById('comboValue'),
  timeValue: document.getElementById('timeValue'),
  heatText: document.getElementById('heatText'),
  coldText: document.getElementById('coldText'),
  heatBar: document.getElementById('heatBar'),
  coldBar: document.getElementById('coldBar'),
  senderName: document.getElementById('senderName'),
  topicTag: document.getElementById('topicTag'),
  messageText: document.getElementById('messageText'),
  specialRule: document.getElementById('specialRule'),
  streakTag: document.getElementById('streakTag'),
  feedbackBanner: document.getElementById('feedbackBanner'),
  choicesBox: document.getElementById('choicesBox'),
  resultTitle: document.getElementById('resultTitle'),
  resultSummary: document.getElementById('resultSummary'),
  finalScore: document.getElementById('finalScore'),
  finalCombo: document.getElementById('finalCombo'),
  finalCorrect: document.getElementById('finalCorrect'),
  finalBest: document.getElementById('finalBest'),
  shareText: document.getElementById('shareText'),
  copyBtn: document.getElementById('copyBtn'),
  restartBtn: document.getElementById('restartBtn'),
};

function getBestScore() {
  return Number(localStorage.getItem(bestScoreKey) || 0);
}

function setBestScore(value) {
  localStorage.setItem(bestScoreKey, String(value));
}

function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function pickPrompt() {
  let idx = Math.floor(Math.random() * prompts.length);
  if (idx === state.lastPromptIndex) idx = (idx + 1) % prompts.length;
  state.lastPromptIndex = idx;
  return prompts[idx];
}

function pickRule() {
  const roll = Math.random();
  if (roll < 0.48) return specialRules[0];
  if (roll < 0.65) return specialRules[1];
  if (roll < 0.79) return specialRules[2];
  if (roll < 0.92) return specialRules[3];
  return specialRules[4];
}

function adjustGoodByRule(prompt, rule) {
  if (!rule || rule.type === 'none') return prompt.good;
  if (rule.type === 'bossWatch') {
    if (['retreat', 'eatmelon', 'ha', 'fire'].includes(prompt.good)) return 'boss';
    if (prompt.topic === '项目组') return 'boss';
  }
  if (rule.type === 'elderWatch') {
    if (['question', 'retreat', 'eatmelon', 'doge'].includes(prompt.good)) return 'flower';
    if (prompt.topic === '家族群') return 'flower';
  }
  if (rule.type === 'loverWatch') {
    if (['silent', 'eatmelon', 'retreat'].includes(prompt.good)) return 'love';
    if (/对象|前任|马上到/.test(prompt.text)) return 'love';
  }
  return prompt.good;
}

function buildChoices(prompt, rule) {
  const dynamicGood = adjustGoodByRule(prompt, rule);
  const altPool = new Set([dynamicGood, ...(prompt.alt || []), ...(prompt.bad || [])]);
  if (rule.type === 'bossWatch') altPool.add('boss');
  if (rule.type === 'elderWatch') altPool.add('flower');
  if (rule.type === 'loverWatch') altPool.add('love');
  const available = shuffle([...altPool]);
  const picked = [dynamicGood];
  for (const key of available) {
    if (picked.length >= 3) break;
    if (!picked.includes(key)) picked.push(key);
  }
  while (picked.length < 3) {
    const randomPack = packs[Math.floor(Math.random() * packs.length)].key;
    if (!picked.includes(randomPack)) picked.push(randomPack);
  }
  let ban = null;
  if (rule.type === 'ban') {
    const banCandidates = picked.filter((item) => item !== dynamicGood);
    ban = banCandidates[Math.floor(Math.random() * banCandidates.length)] || picked[1];
  }
  return {
    choices: shuffle(picked).map((key) => packs.find((item) => item.key === key)),
    good: dynamicGood,
    ban,
  };
}

function updateHud() {
  els.scoreValue.textContent = state.score;
  els.comboValue.textContent = state.combo;
  els.timeValue.textContent = state.timeLeft.toFixed(1);
  els.heatText.textContent = `${Math.round(state.heat)} / 100`;
  els.coldText.textContent = `${Math.round(state.cold)} / 100`;
  els.heatBar.style.width = `${Math.max(0, Math.min(100, state.heat))}%`;
  els.coldBar.style.width = `${Math.max(0, Math.min(100, state.cold))}%`;

  if (state.combo >= 8) els.streakTag.textContent = '斗图上头中';
  else if (state.combo >= 4) els.streakTag.textContent = '气氛正在起飞';
  else if (state.combo >= 2) els.streakTag.textContent = '手感渐入佳境';
  else els.streakTag.textContent = '手感平平';
}

function switchScreen(target) {
  [els.startScreen, els.gameScreen, els.resultScreen].forEach((node) => {
    node.classList.add('hidden');
    node.classList.remove('active');
  });
  target.classList.remove('hidden');
  target.classList.add('active');
}

function renderRound() {
  const prompt = pickPrompt();
  const rule = pickRule();
  const { choices, good, ban } = buildChoices(prompt, rule);

  state.currentPrompt = { ...prompt, resolvedGood: good };
  state.currentChoices = choices;
  state.currentRule = rule;
  state.currentBan = ban;

  els.senderName.textContent = prompt.sender;
  els.topicTag.textContent = prompt.topic || topics[Math.floor(Math.random() * topics.length)];
  els.messageText.textContent = prompt.text;
  els.specialRule.textContent = ban
    ? `${rule.label} 本回合禁用：${packs.find((item) => item.key === ban)?.label || ''}`
    : rule.label;

  els.choicesBox.innerHTML = '';
  choices.forEach((choice) => {
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    if (ban && choice.key === ban) btn.classList.add('disabled');
    btn.innerHTML = `<span class="choice-main">${choice.label}</span><span class="choice-sub">${choice.sub}</span>`;
    btn.disabled = !!(ban && choice.key === ban);
    btn.addEventListener('click', () => handleChoice(choice.key));
    els.choicesBox.appendChild(btn);
  });

  const speedDrop = Math.min(1.2, state.answered * 0.05);
  const heatBonus = state.heat >= 70 ? 0.25 : 0;
  const roundTime = Math.max(roundMin, roundBase - speedDrop - heatBonus);
  state.roundDeadline = performance.now() + roundTime * 1000;
}

function setFeedback(text, mode = '') {
  els.feedbackBanner.textContent = text;
  els.feedbackBanner.className = `feedback-banner ${mode}`.trim();
}

function handleChoice(choiceKey) {
  if (!state.playing) return;
  const isBanned = state.currentBan && choiceKey === state.currentBan;
  if (isBanned) return;

  const correctKey = state.currentPrompt.resolvedGood;
  const wrongPicks = state.currentPrompt.bad || [];
  const isCorrect = choiceKey === correctKey;
  const isDisaster = wrongPicks.includes(choiceKey);

  state.answered += 1;

  if (isCorrect) {
    state.combo += 1;
    state.maxCombo = Math.max(state.maxCombo, state.combo);
    state.correct += 1;
    const gain = 10 + state.combo * 2 + (state.heat >= 70 ? 4 : 0);
    state.score += gain;
    state.heat = Math.min(100, state.heat + 10 + Math.min(8, state.combo));
    state.cold = Math.max(0, state.cold - 8);
    if (state.combo >= 6) setFeedback(`封神操作！${packs.find((item) => item.key === choiceKey)?.label} 这波把群聊气氛点燃了。`, 'hype');
    else setFeedback(`接得漂亮，${packs.find((item) => item.key === choiceKey)?.label} 很对味。`, 'good');
  } else {
    state.combo = 0;
    state.score = Math.max(0, state.score - (isDisaster ? 8 : 4));
    state.heat = Math.max(0, state.heat - (isDisaster ? 14 : 8));
    state.cold = Math.min(100, state.cold + (isDisaster ? 24 : 14));
    if (isDisaster) setFeedback(`翻车了 😵 这张图一甩出去，全群空气都凝固了。`, 'bad');
    else setFeedback(`差点意思，这回复没接上梗。`, 'bad');
  }

  updateHud();
  if (state.cold >= 100) {
    finishGame('cold');
    return;
  }
  renderRound();
}

function tick(now) {
  if (!state.playing) return;
  state.timeLeft = Math.max(0, totalTime - (now - state.startAt) / 1000);

  if (now > state.roundDeadline) {
    state.answered += 1;
    state.combo = 0;
    state.heat = Math.max(0, state.heat - 10);
    state.cold = Math.min(100, state.cold + 18);
    setFeedback('手慢了，群已经冷掉一截。', 'bad');
    if (state.cold >= 100) {
      updateHud();
      finishGame('cold');
      return;
    }
    renderRound();
  }

  updateHud();
  if (state.timeLeft <= 0) {
    finishGame('time');
    return;
  }
  state.loopId = requestAnimationFrame(tick);
}

function getTitle() {
  const accuracy = state.answered ? state.correct / state.answered : 0;
  if (state.score >= 180 && accuracy >= 0.78) return '斗图阎王';
  if (state.score >= 145 && accuracy >= 0.68) return '表情包人柱力';
  if (state.score >= 110) return '群聊气氛组';
  if (accuracy >= 0.62 && state.currentPrompt?.topic === '家族群') return '长辈群乖宝宝';
  if (state.cold >= 90) return '冷场发动机';
  return '梗图练习生';
}

function buildShareCopy(title, best) {
  const accuracy = state.answered ? Math.round((state.correct / state.answered) * 100) : 0;
  return `我刚在《斗图包赢王》里打出 ${state.score} 分，称号【${title}】！\n最高连击 ${state.maxCombo}，接梗正确率 ${accuracy}% 。\n你来试试，看你是气氛组还是冷场发动机：${location.href}`;
}

function finishGame(reason) {
  state.playing = false;
  cancelAnimationFrame(state.loopId);

  const currentBest = getBestScore();
  const best = Math.max(currentBest, state.score);
  if (best !== currentBest) setBestScore(best);
  els.bestScore.textContent = best;

  const title = getTitle();
  const accuracy = state.answered ? Math.round((state.correct / state.answered) * 100) : 0;
  const reasonText = reason === 'cold'
    ? '你把群聊活活聊冷了，系统被迫提前散场。'
    : '30 秒结束，你的斗图功力已经被全群围观完毕。';

  els.resultTitle.textContent = title;
  els.resultSummary.textContent = `${reasonText} 本局共接了 ${state.answered} 轮，正确率 ${accuracy}% ，热场值峰值很有排面。`;
  els.finalScore.textContent = state.score;
  els.finalCombo.textContent = state.maxCombo;
  els.finalCorrect.textContent = `${state.correct} / ${state.answered}`;
  els.finalBest.textContent = best;
  els.shareText.value = buildShareCopy(title, best);

  switchScreen(els.resultScreen);
}

function startGame() {
  state.playing = true;
  state.score = 0;
  state.combo = 0;
  state.maxCombo = 0;
  state.correct = 0;
  state.answered = 0;
  state.heat = 12;
  state.cold = 0;
  state.timeLeft = totalTime;
  state.startAt = performance.now();
  setFeedback('群聊开麦，接图别怂。');
  switchScreen(els.gameScreen);
  updateHud();
  renderRound();
  cancelAnimationFrame(state.loopId);
  state.loopId = requestAnimationFrame(tick);
}

async function copyShare() {
  const text = els.shareText.value;
  try {
    await navigator.clipboard.writeText(text);
    setFeedback('战绩文案已复制，快去群里装一波。', 'good');
  } catch (error) {
    els.shareText.focus();
    els.shareText.select();
  }
}

function init() {
  els.bestScore.textContent = getBestScore();
  els.startBtn.addEventListener('click', startGame);
  els.restartBtn.addEventListener('click', startGame);
  els.copyBtn.addEventListener('click', copyShare);
  els.howBtn.addEventListener('click', () => {
    els.howPanel.classList.toggle('hidden');
  });
}

init();
