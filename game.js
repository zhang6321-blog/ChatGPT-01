const STORY = {
  intro:
    "夜色吞没了旧王都。你是被流放的抄写官，唯一能进入禁书塔的人。塔门前，一位自称‘档案守门人’的 AI NPC 正在等待。",
  ending:
    "塔顶钟声响起，你用对话解开了三重试炼。禁书塔向你开放，新的篇章开始了。",
  stages: [
    {
      narration: "【第一关：身份确认】你必须证明自己不是盗书者。",
      npcPrompt: "守门人：说出你来此的目的，并表明你尊重知识的理由。",
      accept: ["求知", "学习", "知识", "修复", "真相"],
      hint: "提示：可围绕‘求知/真相/修复历史’表达。",
      onPass: "守门人：动机可信。你可以进入回廊。"
    },
    {
      narration: "【第二关：价值选择】你在‘救一人’与‘救一城’之间做选择。",
      npcPrompt: "守门人：回答你的选择，并说明代价。",
      accept: ["一城", "多数", "代价", "平衡", "责任"],
      hint: "提示：需要体现‘选择 + 代价意识’。",
      onPass: "守门人：你理解了抉择从不完美。"
    },
    {
      narration: "【第三关：直面过去】你必须承认一个失败，才能获得最终权限。",
      npcPrompt: "守门人：告诉我你曾经的失败，以及你从中学到了什么。",
      accept: ["失败", "错误", "反思", "成长", "承担"],
      hint: "提示：给出失败并说明成长。",
      onPass: "守门人：你已具备守护禁书的资格。"
    }
  ]
};

const logEl = document.getElementById("log");
const formEl = document.getElementById("chat-form");
const inputEl = document.getElementById("player-input");

let stageIndex = 0;
let isFinished = false;

function addMessage(role, text) {
  const p = document.createElement("p");
  p.className = `msg ${role}`;
  const label =
    role === "player" ? "你" : role === "npc" ? "NPC" : "旁白";
  p.textContent = `${label}：${text}`;
  logEl.appendChild(p);
  logEl.scrollTop = logEl.scrollHeight;
}

function currentStage() {
  return STORY.stages[stageIndex];
}

function evaluateInput(input, stage) {
  const normalized = input.trim().toLowerCase();
  return stage.accept.some((keyword) => normalized.includes(keyword));
}

function startGame() {
  addMessage("narrator", STORY.intro);
  addMessage("narrator", currentStage().narration);
  addMessage("npc", currentStage().npcPrompt);
}

formEl.addEventListener("submit", (event) => {
  event.preventDefault();
  if (isFinished) {
    return;
  }

  const text = inputEl.value.trim();
  if (!text) {
    return;
  }

  addMessage("player", text);

  const stage = currentStage();
  if (evaluateInput(text, stage)) {
    addMessage("npc", stage.onPass);
    stageIndex += 1;

    if (stageIndex >= STORY.stages.length) {
      addMessage("narrator", STORY.ending);
      isFinished = true;
      inputEl.disabled = true;
      return;
    }

    addMessage("narrator", currentStage().narration);
    addMessage("npc", currentStage().npcPrompt);
  } else {
    addMessage("npc", `守门人：你的回答还不够。${stage.hint}`);
  }

  inputEl.value = "";
  inputEl.focus();
});

startGame();
