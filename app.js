const SUBJECTS = [
  "বাংলা ভাষা ও সাহিত্য",
  "ইংরেজি ভাষা ও সাহিত্য",
  "বাংলাদেশ বিষয়াবলি",
  "আন্তর্জাতিক বিষয়াবলি",
  "গাণিতিক যুক্তি",
  "সাধারণ বিজ্ঞান",
  "কম্পিউটার ও তথ্যপ্রযুক্তি",
  "মানসিক দক্ষতা",
  "নৈতিকতা, মূল্যবোধ ও সুশাসন",
  "ভূগোল, পরিবেশ ও দুর্যোগ ব্যবস্থাপনা"
];

// চাইলে এখানেই তোর Client ID বসিয়ে দিতে পারিস, নতুবা UI-এর "API Key সেটআপ" থেকে বসাতে পারবি
const DEFAULT_CLIENT_ID = "973564775335-0qo8atg6tiiboum7pb15udocv59e4ns8.apps.googleusercontent.com";
const DRIVE_SCOPE = "https://www.googleapis.com/auth/drive.file";
const DRIVE_DATA_FILE = "bcs_study_hub_db.json";

const state = {
  subject: SUBJECTS[0],
  date: new Date().toISOString().split("T")[0],
  topic: "",
  accessToken: null,
  driveFileId: null,
  db: {
    entries: [],     // { id, subject, date, topic, sources: [], mcqs: [] }
    examResults: []
  },
  activeMcqs: [],
  timerInterval: null,
  secondsLeft: 0
};

function getClientId() {
  return localStorage.getItem("BCS_GOOGLE_CLIENT_ID") || DEFAULT_CLIENT_ID;
}

function getGeminiKey() {
  return localStorage.getItem("BCS_GEMINI_API_KEY") || "";
}

function initUI() {
  document.getElementById("studyDate").value = state.date;
  document.getElementById("clientIdInput").value = getClientId();
  document.getElementById("geminiKeyInput").value = getGeminiKey();

  const grid = document.getElementById("subjectGrid");
  grid.innerHTML = "";
  SUBJECTS.forEach((subj) => {
    const btn = document.createElement("button");
    btn.className = "subject-btn" + (subj === state.subject ? " active" : "");
    btn.textContent = subj;
    btn.onclick = () => {
      state.subject = subj;
      initUI();
      renderCurrentEntry();
    };
    grid.appendChild(btn);
  });
}

function getOrCreateEntry() {
  const dateVal = document.getElementById("studyDate").value || state.date;
  const topicVal = document.getElementById("topicInput").value.trim();
  state.date = dateVal;
  if (topicVal) state.topic = topicVal;

  let entry = state.db.entries.find(
    (e) => e.subject === state.subject && e.date === state.date
  );
  if (!entry) {
    entry = {
      id: `${state.subject}__${state.date}`,
      subject: state.subject,
      date: state.date,
      topic: state.topic || "সাধারণ অধ্যায়",
      sources: [],
      mcqs: []
    };
    state.db.entries.push(entry);
  } else if (topicVal) {
    entry.topic = topicVal;
  }
  return entry;
}

function renderCurrentEntry() {
  const entry = state.db.entries.find(
    (e) => e.subject === state.subject && e.date === state.date
  );
  const listEl = document.getElementById("sourceList");
  if (!entry || entry.sources.length === 0) {
    listEl.innerHTML = '<li class="muted">এই সাবজেক্ট ও তারিখে এখনো কোনো সোর্স যুক্ত করা হয়নি।</li>';
    return;
  }

  listEl.innerHTML = "";
  entry.sources.forEach((src) => {
    const li = document.createElement("li");
    li.className = "source-item";
    const linkHtml = src.url
      ? `<a href="${src.url}" target="_blank" rel="noopener noreferrer">লিংক খুলুন</a>`
      : `<span>${src.mimeType || "ফাইল"}</span>`;
    li.innerHTML = `<div><strong>[${src.type}]</strong> ${src.name}</div><div>${linkHtml}</div>`;
    listEl.appendChild(li);
  });
}

function connectGoogleDrive() {
  const clientId = getClientId().trim();
  if (!clientId || clientId.includes("PASTE_YOUR")) {
    alert("আগে 'API Key সেটআপ'-এ গিয়ে সঠিক Google Client ID বসান।");
    return;
  }
  if (!window.google || !google.accounts || !google.accounts.oauth2) {
    alert("Google লগইন স্ক্রিপ্ট এখনো লোড হয়নি, কয়েক সেকেন্ড পর আবার চেষ্টা করুন।");
    return;
  }

  const tokenClient = google.accounts.oauth2.initTokenClient({
    client_id: clientId,
    scope: DRIVE_SCOPE,
    callback: async (resp) => {
      if (resp.error) {
        alert("লগইন সম্পন্ন হয়নি: " + resp.error);
        return;
      }
      state.accessToken = resp.access_token;
      const badge = document.getElementById("driveStatus");
      badge.textContent = "Google Drive সংযুক্ত";
      badge.classList.add("connected");
      await loadDatabaseFromDrive();
    }
  });

  tokenClient.requestAccessToken({ prompt: "consent" });
}

async function loadDatabaseFromDrive() {
  if (!state.accessToken) return;
  const q = encodeURIComponent(`name='${DRIVE_DATA_FILE}' and trashed=false`);
  const res = await fetch(`https://www.googleapis.com/drive/v3/files?q=${q}&fields=files(id,name)`, {
    headers: { Authorization: `Bearer ${state.accessToken}` }
  });
  const data = await res.json();

  if (data.files && data.files.length > 0) {
    state.driveFileId = data.files[0].id;
    const fileRes = await fetch(`https://www.googleapis.com/drive/v3/files/${state.driveFileId}?alt=media`, {
      headers: { Authorization: `Bearer ${state.accessToken}` }
    });
    const savedDb = await fileRes.json();
    if (savedDb && Array.isArray(savedDb.entries)) {
      state.db = savedDb;
      renderCurrentEntry();
    }
  } else {
    await saveDatabaseToDrive();
  }
}

async function saveDatabaseToDrive() {
  if (!state.accessToken) return;
  const metadata = { name: DRIVE_DATA_FILE, mimeType: "application/json" };
  const bodyContent = JSON.stringify(state.db, null, 2);

  if (!state.driveFileId) {
    const form = new FormData();
    form.append("metadata", new Blob([JSON.stringify(metadata)], { type: "application/json" }));
    form.append("file", new Blob([bodyContent], { type: "application/json" }));

    const createRes = await fetch("https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id", {
      method: "POST",
      headers: { Authorization: `Bearer ${state.accessToken}` },
      body: form
    });
    const created = await createRes.json();
    state.driveFileId = created.id;
  } else {
    await fetch(`https://www.googleapis.com/upload/drive/v3/files/${state.driveFileId}?uploadType=media`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${state.accessToken}`,
        "Content-Type": "application/json"
      },
      body: bodyContent
    });
  }
}

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result.split(",")[1]);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function handleAddSource() {
  const entry = getOrCreateEntry();
  const fileInput = document.getElementById("fileInput");
  const linkVal = document.getElementById("linkInput").value.trim();

  if (linkVal) {
    entry.sources.push({
      type: "লিংক",
      name: linkVal,
      url: linkVal,
      addedAt: new Date().toISOString()
    });
    document.getElementById("linkInput").value = "";
  }

  for (const file of fileInput.files) {
    const isSmallTextOrImage = file.type.startsWith("image/") || file.type === "text/plain";
    const base64Data = isSmallTextOrImage && file.size < 4 * 1024 * 1024
      ? await fileToBase64(file)
      : null;

    entry.sources.push({
      type: file.type.startsWith("image/") ? "ছবি" : (file.type.startsWith("video/") ? "ভিডিও" : "ডকুমেন্ট"),
      name: file.name,
      mimeType: file.type || "application/octet-stream",
      inlineData: base64Data,
      addedAt: new Date().toISOString()
    });
  }

  fileInput.value = "";
  renderCurrentEntry();

  if (state.accessToken) {
    await saveDatabaseToDrive();
    alert("সোর্স সংযুক্ত হয়েছে এবং Google Drive-এ সেভ করা হয়েছে!");
  } else {
    alert("সোর্স যুক্ত হয়েছে। স্থায়ীভাবে Google Drive-এ রাখতে 'Google দিয়ে লগইন' করুন।");
  }
}

async function callGemini(promptParts) {
  const apiKey = getGeminiKey().trim();
  if (!apiKey) {
    alert("আগে 'API Key সেটআপ'-এ গিয়ে Gemini API Key বসান।");
    return null;
  }

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ role: "user", parts: promptParts }]
    })
  });
  const data = await res.json();
  if (data.error) {
    alert("Gemini API এরর: " + data.error.message);
    return null;
  }
  return data.candidates?.[0]?.content?.parts?.[0]?.text || "";
}

function collectSourcesByScope(scope) {
  const currentEntry = getOrCreateEntry();
  if (scope === "topic") return [currentEntry];
  if (scope === "subject") return state.db.entries.filter((e) => e.subject === state.subject);
  return state.db.entries;
}

async function handleGenerateMcq() {
  const scope = document.getElementById("examScope").value;
  const count = Number(document.getElementById("questionCount").value);
  const scopedEntries = collectSourcesByScope(scope);

  const parts = [];
  const sourceSummaries = [];

  for (const ent of scopedEntries) {
    for (const s of ent.sources || []) {
      sourceSummaries.push(`সাবজেক্ট: ${ent.subject}, তারিখ: ${ent.date}, টপিক: ${ent.topic}, সোর্স: ${s.name} (${s.url || s.type})`);
      if (s.inlineData && s.mimeType && s.mimeType.startsWith("image/")) {
        parts.push({ inlineData: { mimeType: s.mimeType, data: s.inlineData } });
      }
    }
  }

  if (sourceSummaries.length === 0) {
    alert("নির্বাচিত অংশে কোনো সোর্স পাওয়া যায়নি। আগে সোর্স যোগ করুন।");
    return;
  }

  const promptText = `
তুমি একজন বিসিএস প্রস্তুতি সহায়ক শিক্ষক। নিচে দেওয়া সোর্সের তথ্য ও সংযুক্ত ছবির ভেতরে যা আছে, শুধুমাত্র সেগুলোর ভিত্তিতে ঠিক ${count}টি বহুনির্বাচনী প্রশ্ন (MCQ) তৈরি করো।
সোর্সের বাইরে থেকে কোনো নতুন তথ্য বানিয়ে প্রশ্ন করবে না।
উত্তর অবশ্যই নিচের শুদ্ধ JSON অ্যারে ফরম্যাটে দাও, অতিরিক্ত কোনো কথা বা markdown চিহ্ন ছাড়া:
[
  {
    "question": "প্রশ্ন",
    "options": ["অপশন ক", "অপশন খ", "অপশন গ", "অপশন ঘ"],
    "answerIndex": 0,
    "explanation": "সোর্স অনুযায়ী সংক্ষিপ্ত ব্যাখ্যা",
    "sourceRef": "কোন সোর্স থেকে নেওয়া"
  }
]

সোর্স তালিকা:
${sourceSummaries.join("\n")}
`;
  parts.unshift({ text: promptText });

  document.getElementById("mcqArea").innerHTML = '<p class="muted">AI প্রশ্ন তৈরি করছে, অনুগ্রহ করে অপেক্ষা করুন...</p>';
  const rawText = await callGemini(parts);
  if (!rawText) return;

  try {
    const cleaned = rawText.replace(/```json|```/gi, "").trim();
    const mcqs = JSON.parse(cleaned);
    state.activeMcqs = mcqs;
    const currentEntry = getOrCreateEntry();
    currentEntry.mcqs.push(...mcqs);
    if (state.accessToken) await saveDatabaseToDrive();
    renderMcqs(false);
  } catch (err) {
    document.getElementById("mcqArea").innerHTML = `<pre>${rawText}</pre>`;
  }
}

function renderMcqs(showResult, userAnswers = {}) {
  const area = document.getElementById("mcqArea");
  if (!state.activeMcqs || state.activeMcqs.length === 0) {
    area.innerHTML = "";
    return;
  }

  let html = "";
  state.activeMcqs.forEach((q, idx) => {
    const chosen = userAnswers[idx];
    html += `<div class="mcq-box"><strong>প্রশ্ন ${idx + 1}: ${q.question}</strong>`;
    (q.options || []).forEach((opt, oIdx) => {
      const checked = chosen === oIdx ? "checked" : "";
      html += `
        <label class="option-label">
          <input type="radio" name="q_${idx}" value="${oIdx}" ${checked} />
          ${opt}
        </label>
      `;
    });
    if (showResult) {
      const isRight = chosen === q.answerIndex;
      html += `<div style="margin-top:8px; color:${isRight ? "var(--success)" : "var(--danger)"}; font-weight:600;">
        সঠিক উত্তর: ${q.options[q.answerIndex]} | সোর্স: ${q.sourceRef || "আপলোডকৃত সোর্স"}
      </div>
      <div class="muted">${q.explanation || ""}</div>`;
    }
    html += `</div>`;
  });

  if (!showResult) {
    html += `<div style="margin-top:12px;"><button id="submitExamBtn" class="btn btn-primary">পরীক্ষা জমা দিন</button></div>`;
  }
  area.innerHTML = html;

  const submitBtn = document.getElementById("submitExamBtn");
  if (submitBtn) submitBtn.onclick = finishExam;
}

function startExam() {
  if (!state.activeMcqs.length) {
    alert("আগে MCQ তৈরি করুন।");
    return;
  }
  clearInterval(state.timerInterval);
  state.secondsLeft = Number(document.getElementById("examMinutes").value) * 60;
  renderMcqs(false);

  const updateTimer = () => {
    const mins = Math.floor(state.secondsLeft / 60);
    const secs = state.secondsLeft % 60;
    document.getElementById("examTimerBar").textContent =
      `বাকি সময়: ${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
    if (state.secondsLeft <= 0) {
      clearInterval(state.timerInterval);
      finishExam();
    }
    state.secondsLeft -= 1;
  };

  updateTimer();
  state.timerInterval = setInterval(updateTimer, 1000);
}

async function finishExam() {
  clearInterval(state.timerInterval);
  const answers = {};
  let correct = 0;
  let wrong = 0;

  state.activeMcqs.forEach((q, idx) => {
    const selected = document.querySelector(`input[name="q_${idx}"]:checked`);
    if (selected) {
      const val = Number(selected.value);
      answers[idx] = val;
      if (val === q.answerIndex) correct += 1;
      else wrong += 1;
    }
  });

  // বিসিএস ০.৫০ নেগেটিভ মার্কিং
  const score = correct - wrong * 0.5;
  document.getElementById("examTimerBar").textContent =
    `পরীক্ষা সম্পন্ন! সঠিক: ${correct}, ভুল: ${wrong}, মোট নম্বর: ${score}`;

  state.db.examResults.push({
    date: new Date().toISOString(),
    subject: state.subject,
    correct,
    wrong,
    score
  });
  if (state.accessToken) await saveDatabaseToDrive();
  renderMcqs(true, answers);
}

async function handleChat() {
  const input = document.getElementById("chatInput");
  const msg = input.value.trim();
  if (!msg) return;
  input.value = "";

  const log = document.getElementById("chatLog");
  log.innerHTML += `<div class="chat-msg user"><strong>তুমি:</strong> ${msg}</div>`;

  const entry = getOrCreateEntry();
  const sourceNames = entry.sources.map((s) => s.name).join(", ") || "কোনো সোর্স নেই";
  const reply = await callGemini([
    {
      text: `বর্তমান সাবজেক্ট: ${state.subject}, তারিখ: ${state.date}, সোর্সসমূহ: ${sourceNames}। সহজ বাংলায় উত্তর দাও:\n${msg}`
    }
  ]);

  if (reply) {
    log.innerHTML += `<div class="chat-msg ai"><strong>Gemini:</strong> ${reply}</div>`;
    log.scrollTop = log.scrollHeight;
  }
}

document.getElementById("loginBtn").onclick = connectGoogleDrive;
document.getElementById("syncDriveBtn").onclick = loadDatabaseFromDrive;
document.getElementById("settingsBtn").onclick = () => {
  const panel = document.getElementById("settingsPanel");
  panel.style.display = panel.style.display === "none" ? "block" : "none";
};
document.getElementById("saveKeysBtn").onclick = () => {
  localStorage.setItem("BCS_GOOGLE_CLIENT_ID", document.getElementById("clientIdInput").value.trim());
  localStorage.setItem("BCS_GEMINI_API_KEY", document.getElementById("geminiKeyInput").value.trim());
  alert("চাবি দুটো সেভ হয়েছে!");
  document.getElementById("settingsPanel").style.display = "none";
};
document.getElementById("addSourceBtn").onclick = handleAddSource;
document.getElementById("generateMcqBtn").onclick = handleGenerateMcq;
document.getElementById("startExamBtn").onclick = startExam;
document.getElementById("sendChatBtn").onclick = handleChat;

initUI();
renderCurrentEntry();