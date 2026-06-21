const factors = {
  income: { name: "收入水平", weight: 0.12 },
  cashflow: { name: "日常收支", weight: 0.08 },
  buffer: { name: "抗风险储备", weight: 0.1 },
  debt: { name: "债务压力", weight: 0.05 },
  time: { name: "时间弹性", weight: 0.09 },
  responsibility: { name: "做事靠谱", weight: 0.09 },
  emotional: { name: "脾气控制", weight: 0.09 },
  health: { name: "健康状态", weight: 0.07 },
  support: { name: "支持网络", weight: 0.06 },
  values: { name: "养育观念", weight: 0.06 },
  interest: { name: "自由适配", weight: 0.06 },
  education: { name: "学习判断", weight: 0.1 },
  risk: { name: "风险了解", weight: 0.03 },
};

const questions = [
  {
    dimension: "日常收支",
    title: "最近半年，每到月底你的钱通常怎么样？",
    helper: "不用估算孩子花多少钱，只看你现在自己的钱够不够稳。",
    options: [
      { text: "够花，还能固定存钱", scores: { cashflow: 100, income: 88 } },
      { text: "基本够花，偶尔能存一点", scores: { cashflow: 74, income: 68 } },
      { text: "经常刚好花完，基本存不下", scores: { cashflow: 40, income: 44 } },
      { text: "经常不够，要借钱、刷卡或花下个月的钱", scores: { cashflow: 12, income: 24 } },
    ],
  },
  {
    dimension: "可支配结余",
    title: "扣掉固定支出后，你每月大概能剩多少钱？",
    helper: "固定支出包括房租房贷、吃饭交通、债务、保险、给家里的钱等。",
    options: [
      { text: "8000 元以上，连续半年都差不多", scores: { income: 100, cashflow: 92, buffer: 82 } },
      { text: "3000 到 8000 元，基本每月都有", scores: { income: 76, cashflow: 72, buffer: 62 } },
      { text: "0 到 3000 元，有时有，有时没有", scores: { income: 42, cashflow: 42, buffer: 34 } },
      { text: "说不准，或者经常不够花", scores: { income: 12, cashflow: 12, buffer: 14 } },
    ],
  },
  {
    dimension: "抗风险储备",
    title: "如果你 3 个月没收入，存款能撑多久？",
    helper: "只算你能立刻拿出来的钱，不算以后可能借到的钱。",
    options: [
      { text: "能撑 12 个月以上", scores: { buffer: 100, debt: 90 } },
      { text: "能撑 6 到 12 个月", scores: { buffer: 82, debt: 74 } },
      { text: "能撑 1 到 5 个月", scores: { buffer: 44, debt: 48 } },
      { text: "基本撑不了 1 个月", scores: { buffer: 10, debt: 18 } },
    ],
  },
  {
    dimension: "债务压力",
    title: "最近一年，你有没有因为还钱发愁？",
    helper: "包括房贷车贷、信用卡、花呗借呗、网贷、亲友借款。",
    options: [
      { text: "没有，还完还能存钱", scores: { debt: 100, cashflow: 86 } },
      { text: "有一点压力，但每月能按时还", scores: { debt: 72, cashflow: 64 } },
      { text: "经常担心还不上", scores: { debt: 32, cashflow: 30, emotional: 38 } },
      { text: "已经逾期，或者靠借新钱还旧钱", scores: { debt: 6, cashflow: 10, emotional: 20 } },
    ],
  },
  {
    dimension: "收入稳定",
    title: "最近一年，你的收入是不是稳定到账？",
    helper: "看工资、接单、做生意收入是否稳定，不看你主观觉得未来会不会变好。",
    options: [
      { text: "每月稳定到账，变化不大", scores: { income: 96, buffer: 90 } },
      { text: "大体稳定，偶尔有波动", scores: { income: 72, buffer: 66 } },
      { text: "不太稳定，有时少很多", scores: { income: 38, buffer: 40 } },
      { text: "断断续续，没有稳定来源", scores: { income: 14, buffer: 16 } },
    ],
  },
  {
    dimension: "时间弹性",
    title: "普通工作日，你下班后还有多少可用时间？",
    helper: "只算能稳定拿出来的时间，不算偶尔有空的一两天。",
    options: [
      { text: "每天 4 小时以上", scores: { time: 100, responsibility: 86 } },
      { text: "每天 2 到 4 小时", scores: { time: 72, responsibility: 68, interest: 56 } },
      { text: "每天不到 2 小时", scores: { time: 34, responsibility: 44 } },
      { text: "经常加班或倒班，时间说不准", scores: { time: 10, responsibility: 24 } },
    ],
  },
  {
    dimension: "兴趣爱好",
    title: "如果未来两年，你的娱乐时间少一半，你能接受吗？",
    helper: "比如游戏、追剧、旅行、运动、聚会、睡懒觉都会被压缩。",
    options: [
      { text: "能接受，知道这是养孩子的一部分", scores: { interest: 100, responsibility: 82 } },
      { text: "会不舍，但可以忍一段时间", scores: { interest: 74, responsibility: 66 } },
      { text: "很难接受，被打断会很烦", scores: { interest: 34, emotional: 40 } },
      { text: "不能接受，我不想生活被孩子改掉", scores: { interest: 8, responsibility: 16 } },
    ],
  },
  {
    dimension: "生活方式",
    title: "如果连续一周半夜被吵醒，你最可能怎样？",
    helper: "婴儿夜里哭闹很常见，这题看你能不能扛住睡眠被打断。",
    options: [
      { text: "会累，但还能照顾孩子", scores: { interest: 96, emotional: 82, time: 78 } },
      { text: "能撑几天，但需要别人换手", scores: { interest: 68, emotional: 64, support: 58 } },
      { text: "会明显烦躁，容易发脾气", scores: { interest: 34, emotional: 34 } },
      { text: "很难忍，可能会失控或直接不管", scores: { interest: 10, emotional: 18 } },
    ],
  },
  {
    dimension: "耐心程度",
    title: "排队、等人、手机卡住时，你通常会怎样？",
    helper: "这是用日常小事看耐心，比直接问“你有耐心吗”更准。",
    options: [
      { text: "一般能等，不太影响心情", scores: { responsibility: 100, emotional: 84 } },
      { text: "会烦，但能忍住", scores: { responsibility: 72, emotional: 64 } },
      { text: "经常骂人、摔东西或迁怒别人", scores: { responsibility: 34, emotional: 36 } },
      { text: "很容易爆发，别人都不敢惹我", scores: { responsibility: 8, emotional: 18 } },
    ],
  },
  {
    dimension: "情绪控制",
    title: "最近三个月，你生气时有没有吼人、摔东西或动手？",
    helper: "孩子会哭闹和犯错，脾气失控会直接伤害孩子。",
    options: [
      { text: "没有，最多自己冷静一下", scores: { emotional: 100, responsibility: 86 } },
      { text: "偶尔吼过，但事后会道歉和改", scores: { emotional: 70, responsibility: 66 } },
      { text: "吼人或摔东西发生过好几次", scores: { emotional: 24, responsibility: 30 } },
      { text: "动手、威胁或严重失控发生过", scores: { emotional: 0, responsibility: 8 } },
    ],
  },
  {
    dimension: "责任稳定",
    title: "最近三个月，重要事情你有没有经常拖漏？",
    helper: "比如交房租、还款、体检、办证件、复诊、上班迟到。",
    options: [
      { text: "基本没有，重要事都能按时做", scores: { responsibility: 100, time: 78 } },
      { text: "偶尔忘，但提醒一下能补上", scores: { responsibility: 72, time: 64 } },
      { text: "经常拖到出问题才处理", scores: { responsibility: 34, time: 38 } },
      { text: "生活长期混乱，很多事都顾不上", scores: { responsibility: 10, time: 18 } },
    ],
  },
  {
    dimension: "身心健康",
    title: "最近半年，你的睡眠、身体、情绪有没有影响生活？",
    helper: "不需要诊断，只看有没有已经影响工作、生活或人际关系。",
    options: [
      { text: "基本没有影响", scores: { health: 100, emotional: 82 } },
      { text: "有点影响，但还能正常生活", scores: { health: 74, emotional: 64 } },
      { text: "已经明显影响工作或生活", scores: { health: 34, emotional: 36 } },
      { text: "很严重，也没有求助或治疗计划", scores: { health: 8, emotional: 14 } },
    ],
  },
  {
    dimension: "生育风险",
    title: "怀孕、生孩子、产后恢复可能带来的伤害，你知道多少？",
    helper: "包括身体损伤、生产风险、长期恢复、产后抑郁和睡眠崩溃等。",
    options: [
      { text: "知道不少，也知道出问题要及时找医生", scores: { risk: 100, health: 82, education: 78 } },
      { text: "知道会辛苦，但了解得不细", scores: { risk: 68, health: 64, education: 60 } },
      { text: "只知道会疼、会累，其他不太清楚", scores: { risk: 34, health: 44, education: 38 } },
      { text: "基本不了解，觉得生完自然就好了", scores: { risk: 8, health: 22, education: 18 } },
    ],
  },
  {
    dimension: "支持网络",
    title: "如果你生病或几天睡不好，谁能来帮你？",
    helper: "只算真实能来帮忙的人，不算嘴上说说的人。",
    options: [
      { text: "有人能稳定帮忙，也不太会吵架", scores: { support: 100, time: 78 } },
      { text: "有人偶尔能帮，但不能长期靠", scores: { support: 68, time: 58 } },
      { text: "有人可能帮，但经常会吵或不靠谱", scores: { support: 34, emotional: 40 } },
      { text: "基本没人能帮，只能自己扛", scores: { support: 12, time: 22 } },
    ],
  },
  {
    dimension: "养育动机",
    title: "下面哪句话最像你想要孩子的原因？",
    helper: "这题不问对错，只看孩子是不是被拿来解决别的问题。",
    options: [
      { text: "我愿意长期照顾一个孩子，不只是想要快乐", scores: { values: 100, responsibility: 86 } },
      { text: "我喜欢孩子，但还想再看看现实压力", scores: { values: 74, responsibility: 66 } },
      { text: "主要是年龄到了、父母催、别人都有了", scores: { values: 32, emotional: 44 } },
      { text: "希望孩子让我不孤独、拴住关系或证明自己", scores: { values: 10, emotional: 22 } },
    ],
  },
  {
    dimension: "养育观念",
    title: "如果孩子普通、不听话、成绩一般，你会怎样？",
    helper: "很多孩子不会按大人的想象长大，这题看你会怎么对待。",
    options: [
      { text: "会难过，但能接受孩子是独立的人", scores: { values: 100, emotional: 84 } },
      { text: "会有期待，但愿意慢慢调整", scores: { values: 74, emotional: 66 } },
      { text: "很难接受，会一直逼孩子按我说的做", scores: { values: 34, emotional: 38 } },
      { text: "不能接受，会觉得孩子让我丢脸", scores: { values: 8, emotional: 12 } },
    ],
  },
  {
    dimension: "信息判断",
    title: "孩子发烧或学习出问题，你第一反应会找谁？",
    helper: "看你更容易相信专业来源，还是容易被短视频、偏方、营销吓到。",
    options: [
      { text: "医生、老师、正规资料", scores: { education: 100, values: 82, responsibility: 78 } },
      { text: "会问几边，再决定听谁的", scores: { education: 76, values: 68, responsibility: 66 } },
      { text: "主要看短视频、群聊、亲戚朋友经验", scores: { education: 36, values: 40 } },
      { text: "容易信偏方、神奇课程、吓人的说法", scores: { education: 10, values: 18, cashflow: 28 } },
    ],
  },
  {
    dimension: "教育方式",
    title: "孩子作业不会、成绩差时，你更可能怎么做？",
    helper: "这题看的是具体做法，不是问你懂不懂教育理论。",
    options: [
      { text: "先看看哪里不会，再慢慢想办法", scores: { education: 100, emotional: 84, values: 82 } },
      { text: "会着急，但还能陪着改习惯", scores: { education: 72, emotional: 64, responsibility: 70 } },
      { text: "容易骂孩子笨、懒、不争气", scores: { education: 34, emotional: 30, values: 36 } },
      { text: "会打骂、羞辱，或者直接不管", scores: { education: 4, emotional: 6, values: 8 } },
    ],
  },
  {
    dimension: "底线风险",
    title: "下面这些事，最近一年有没有在你身上发生？",
    helper: "长期酗酒、赌博、打人、成瘾、违法债务，都会让育儿风险很高。",
    options: [
      { text: "没有这些问题", scores: { emotional: 100, debt: 90, health: 86, responsibility: 86 } },
      { text: "以前有过，但已经停止并有明确改变", scores: { emotional: 66, debt: 62, health: 62, responsibility: 62 } },
      { text: "现在偶尔发生，我也知道不好", scores: { emotional: 22, debt: 28, health: 30, responsibility: 28 } },
      { text: "现在仍然严重存在", scores: { emotional: 0, debt: 6, health: 8, responsibility: 4 } },
    ],
  },
];

const state = {
  current: 0,
  answers: [],
  timer: null,
};

const quizView = document.querySelector("#quiz-view");
const resultView = document.querySelector("#result-view");
const questionCount = document.querySelector("#question-count");
const dimensionLabel = document.querySelector("#dimension-label");
const progressBar = document.querySelector("#progress-bar");
const questionTitle = document.querySelector("#question-title");
const questionHelper = document.querySelector("#question-helper");
const optionsList = document.querySelector("#options");
const backButton = document.querySelector("#back-button");
const restartButton = document.querySelector("#restart-button");
const againButton = document.querySelector("#again-button");
const scoreNumber = document.querySelector("#score-number");
const resultTitle = document.querySelector("#result-title");
const resultSummary = document.querySelector("#result-summary");
const factorGrid = document.querySelector("#factor-grid");
const adviceList = document.querySelector("#advice-list");

function renderQuestion() {
  clearTimeout(state.timer);
  const question = questions[state.current];
  const progress = ((state.current + 1) / questions.length) * 100;

  questionCount.textContent = `第 ${state.current + 1} 题 / ${questions.length} 题`;
  dimensionLabel.textContent = question.dimension;
  progressBar.style.width = `${progress}%`;
  questionTitle.textContent = question.title;
  questionHelper.textContent = question.helper;
  backButton.disabled = state.current === 0;

  optionsList.innerHTML = "";
  question.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "option-button";
    button.innerHTML = `<span class="option-key">${String.fromCharCode(65 + index)}</span><span>${option.text}</span>`;
    button.addEventListener("click", () => selectOption(index, button));
    optionsList.appendChild(button);
  });
}

function selectOption(optionIndex, button) {
  const question = questions[state.current];
  state.answers[state.current] = {
    question: question.title,
    option: question.options[optionIndex],
  };

  document.querySelectorAll(".option-button").forEach((item) => {
    item.classList.remove("is-selected");
    item.disabled = true;
  });
  button.classList.add("is-selected");

  state.timer = setTimeout(() => {
    if (state.current < questions.length - 1) {
      state.current += 1;
      renderQuestion();
      return;
    }
    showResult();
  }, 420);
}

function calculateResult() {
  const totals = {};
  const counts = {};

  Object.keys(factors).forEach((key) => {
    totals[key] = 0;
    counts[key] = 0;
  });

  state.answers.forEach((answer) => {
    Object.entries(answer.option.scores).forEach(([key, value]) => {
      totals[key] += value;
      counts[key] += 1;
    });
  });

  const factorScores = {};
  Object.keys(factors).forEach((key) => {
    factorScores[key] = counts[key] ? Math.round(totals[key] / counts[key]) : 50;
  });

  const weightedScore = Object.entries(factors).reduce((sum, [key, factor]) => {
    return sum + factorScores[key] * factor.weight;
  }, 0);

  return {
    score: Math.round(weightedScore),
    factorScores,
  };
}

function getResultCopy(score) {
  if (score >= 82) {
    return {
      title: "个人准备度较高",
      summary: "你的钱、时间、脾气和做事习惯整体比较能承受育儿生活。下一步可以把预算、健康检查和帮手安排写成具体计划。",
    };
  }

  if (score >= 66) {
    return {
      title: "有基础，但需要补短板",
      summary: "你不是完全不适合，但仍有一些个人条件需要先补齐。重点看低分维度，尤其是钱、时间、情绪和支持网络。",
    };
  }

  if (score >= 48) {
    return {
      title: "建议先缓一缓",
      summary: "现在进入育儿生活，可能会明显挤压你的经济、自由时间和心理承受力。先把关键短板处理好，会更负责。",
    };
  }

  return {
    title: "当前个人风险较高",
    summary: "多个基础条件还不稳，贸然进入育儿生活可能让你和孩子都承受过重压力。建议先处理经济安全、情绪稳定和生活自理问题。",
  };
}

function getAdvice(factorScores) {
  const sorted = Object.entries(factorScores).sort((a, b) => a[1] - b[1]);
  const adviceMap = {
    income: "先确认未来 12 到 24 个月的主要收入是否稳定，必要时先提高收入或降低固定开支。",
    cashflow: "记录 3 个月真实花销，算出育儿后每月会多花多少钱，再决定是否能承受。",
    buffer: "优先建立应急金，至少覆盖 6 个月基本生活、医疗和育儿支出。",
    debt: "先处理高息债、逾期债和说不清的债务，不要让孩子出生后继续被债务追着跑。",
    time: "先把普通工作日和周末真正能拿出的时间写出来，不要按理想状态估算。",
    responsibility: "先把还款、体检、缴费、做饭、收拾这些基础事稳定下来。",
    emotional: "如果最近有吼人、摔东西、动手或失控，先处理脾气问题，再考虑孩子。",
    health: "睡眠、身体或情绪已经影响生活时，先找医生或专业人士处理。",
    support: "提前确认谁真的能帮、能帮几天、怎么帮，不要只听口头承诺。",
    values: "想清楚孩子不是用来解决孤独、面子、关系或别人催促的工具。",
    interest: "先想清楚娱乐、自由和睡眠被长期压缩时，你能不能接受。",
    education: "遇到健康和学习问题时，先问医生、老师或正规资料，少信偏方和营销课。",
    risk: "先了解怀孕、生产、产后恢复和产后抑郁等风险，不要只看轻松的一面。",
  };

  return sorted.slice(0, 3).map(([key]) => adviceMap[key]);
}

function showResult() {
  const result = calculateResult();
  const copy = getResultCopy(result.score);

  quizView.hidden = true;
  resultView.hidden = false;
  progressBar.style.width = "100%";
  scoreNumber.textContent = result.score;
  resultTitle.textContent = copy.title;
  resultSummary.textContent = copy.summary;

  factorGrid.innerHTML = "";
  Object.entries(result.factorScores).forEach(([key, value]) => {
    const item = document.createElement("div");
    item.className = "factor-item";
    item.innerHTML = `
      <span class="factor-name">${factors[key].name}</span>
      <span class="factor-track"><span class="factor-fill" style="width: ${value}%"></span></span>
      <span class="factor-score">${value}</span>
    `;
    factorGrid.appendChild(item);
  });

  adviceList.innerHTML = "";
  getAdvice(result.factorScores).forEach((advice) => {
    const item = document.createElement("li");
    item.textContent = advice;
    adviceList.appendChild(item);
  });
}

function restart() {
  clearTimeout(state.timer);
  state.current = 0;
  state.answers = [];
  quizView.hidden = false;
  resultView.hidden = true;
  renderQuestion();
}

backButton.addEventListener("click", () => {
  if (state.current === 0) return;
  state.current -= 1;
  state.answers.splice(state.current, 1);
  renderQuestion();
});

restartButton.addEventListener("click", restart);
againButton.addEventListener("click", restart);

renderQuestion();
