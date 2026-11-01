// Hinglish Sub Translator — English subtitles -> Hinglish (Roman Hindi)
// Dictionary + phrase based, 100% client-side.

"use strict";

// ---------- Contractions ----------
const CONTRACTIONS = {
  "i'm": "i am", "you're": "you are", "he's": "he is", "she's": "she is",
  "it's": "it is", "we're": "we are", "they're": "they are",
  "i've": "i have", "you've": "you have", "we've": "we have", "they've": "they have",
  "i'll": "i will", "you'll": "you will", "he'll": "he will", "she'll": "she will",
  "we'll": "we will", "they'll": "they will", "it'll": "it will",
  "don't": "do not", "doesn't": "does not", "didn't": "did not",
  "can't": "can not", "cannot": "can not", "won't": "will not",
  "isn't": "is not", "aren't": "are not", "wasn't": "was not", "weren't": "were not",
  "haven't": "have not", "hasn't": "has not", "hadn't": "had not",
  "couldn't": "could not", "shouldn't": "should not", "wouldn't": "would not",
  "let's": "let us", "that's": "that is", "what's": "what is", "who's": "who is",
  "where's": "where is", "there's": "there is", "here's": "here is"
};

// ---------- Multi-word phrases (checked longest-first) ----------
const PHRASES = {
  "thank you so much": "bahut bahut dhanyavaad",
  "thank you very much": "bahut bahut dhanyavaad",
  "i don't know": "mujhe nahi pata",
  "i do not know": "mujhe nahi pata",
  "i don't understand": "mujhe samajh nahi aaya",
  "i do not understand": "mujhe samajh nahi aaya",
  "what are you doing": "tum kya kar rahe ho",
  "what do you mean": "tumhara matlab kya hai",
  "leave me alone": "mujhe akela chhod do",
  "as soon as possible": "jitni jaldi ho sake",
  "thank you": "dhanyavaad",
  "i love you": "main tumse pyaar karta hoon",
  "love you": "tumse pyaar hai",
  "i know": "mujhe pata hai",
  "do not worry": "fikar mat karo",
  "don't worry": "fikar mat karo",
  "let us go": "chalo chalte hain",
  "let's go": "chalo chalte hain",
  "what happened": "kya hua",
  "where are you": "tum kahan ho",
  "how are you": "tum kaise ho",
  "i am fine": "main theek hoon",
  "i am sorry": "mujhe maaf karo",
  "i am coming": "main aa raha hoon",
  "i am going": "main ja raha hoon",
  "i understand": "main samajh gaya",
  "i promise": "main waada karta hoon",
  "i need you": "mujhe tumhari zaroorat hai",
  "i miss you": "mujhe tumhari yaad aati hai",
  "good morning": "suprabhaat",
  "good night": "shubh raatri",
  "good luck": "shubhkamnayein",
  "happy birthday": "janamdin mubarak",
  "be careful": "dhyaan se",
  "right now": "abhi ke abhi",
  "of course": "bilkul",
  "wait a minute": "ek minute ruko",
  "shut up": "chup karo",
  "get out": "bahar niklo",
  "come here": "idhar aao",
  "come on": "chalo na",
  "go away": "chale jao",
  "trust me": "mujh par bharosa karo",
  "believe me": "mera yakeen karo",
  "excuse me": "maaf kijiye",
  "see you soon": "jald milenge",
  "see you": "phir milenge",
  "are you okay": "tum theek ho",
  "do not move": "hilo mat",
  "don't move": "hilo mat",
  "stay here": "yahi ruko",
  "follow me": "mere peeche aao",
  "help me": "meri madad karo",
  "my love": "meri jaan",
  "oh my god": "hey bhagwan",
  "what the hell": "yeh kya bakwaas hai",
  "are you crazy": "tum pagal ho kya",
  "sit down": "baith jao",
  "stand up": "khade ho jao",
  "wake up": "uth jao",
  "hurry up": "jaldi karo",
  "be quiet": "chup raho",
  "listen to me": "meri baat suno",
  "look at me": "meri taraf dekho",
  "tell me": "mujhe batao",
  "give me": "mujhe do",
  "take care": "apna dhyaan rakhna",
  "thank god": "bhagwan ka shukr hai",
  "a lot": "bahut",
  "good bye": "alvida",
  "for you": "tumhare liye",
  "for me": "mere liye",
  "with me": "mere saath",
  "with you": "tumhare saath",
  "to me": "mujhe",
  "not now": "abhi nahi",
  "will be fine": "theek ho jayega",
  "will be": "ho jayega"
};
const PHRASE_KEYS = Object.keys(PHRASES).sort((a, b) => b.split(" ").length - a.split(" ").length);

// ---------- Single words ----------
const WORDS = {
  "i": "main", "you": "tum", "he": "woh", "she": "woh", "we": "hum", "they": "woh log",
  "me": "mujhe", "him": "use", "us": "humein", "them": "unhe", "it": "yeh",
  "my": "mera", "your": "tumhara", "his": "uska", "her": "uski", "our": "hamara", "their": "unka",
  "this": "yeh", "that": "woh", "what": "kya", "why": "kyun", "where": "kahan", "when": "kab",
  "who": "kaun", "how": "kaise", "which": "konsa",
  "am": "hoon", "is": "hai", "are": "ho", "was": "tha", "were": "the",
  "hello": "namaste", "hi": "namaste", "yes": "haan", "no": "nahi", "not": "nahi",
  "please": "kripya", "sorry": "maaf karo", "okay": "theek hai", "ok": "theek hai",
  "bye": "alvida", "welcome": "swagat hai",
  "good": "accha", "bad": "bura", "great": "badhiya", "fine": "theek",
  "morning": "subah", "night": "raat", "day": "din", "today": "aaj", "tomorrow": "kal",
  "yesterday": "kal", "now": "ab", "time": "waqt",
  "love": "pyaar", "life": "zindagi", "death": "maut", "world": "duniya",
  "man": "aadmi", "woman": "aurat", "boy": "ladka", "girl": "ladki",
  "friend": "dost", "brother": "bhai", "sister": "behen", "mother": "maa",
  "father": "pita", "son": "beta", "daughter": "beti", "family": "parivaar",
  "god": "bhagwan", "money": "paisa", "house": "ghar", "home": "ghar",
  "go": "jao", "come": "aao", "know": "jaanta", "want": "chahta", "need": "chahiye",
  "see": "dekho", "look": "dekho", "listen": "suno", "wait": "ruko", "stop": "ruko",
  "give": "do", "take": "lo", "tell": "batao", "say": "kaha", "speak": "bolo",
  "help": "madad", "kill": "maar", "die": "mar", "live": "jee", "run": "bhaag",
  "walk": "chal", "sit": "baith", "sleep": "so", "eat": "khao", "drink": "piyo",
  "bring": "lao", "find": "dhoondh", "start": "shuru", "open": "khol", "close": "band",
  "here": "yahan", "there": "wahan", "always": "hamesha", "never": "kabhi nahi",
  "again": "phir", "very": "bahut", "much": "bahut", "little": "thoda",
  "big": "bada", "small": "chhota", "new": "naya", "old": "purana", "young": "jawaan",
  "happy": "khush", "sad": "udaas", "angry": "gussa", "afraid": "dar", "scared": "dara hua",
  "right": "sahi", "wrong": "galat", "true": "sach", "lie": "jhooth",
  "thing": "cheez", "things": "cheezein", "way": "raasta", "people": "log",
  "place": "jagah", "door": "darwaza", "water": "paani", "fire": "aag",
  "heart": "dil", "mind": "dimaag", "eyes": "aankhen", "hand": "haath",
  "head": "sir", "face": "chehra", "name": "naam", "work": "kaam",
  "talk": "baat", "ask": "pooch", "answer": "jawaab", "question": "sawaal",
  "problem": "mushkil", "story": "kahani", "believe": "vishwas",
  "remember": "yaad", "forget": "bhool", "hope": "ummed", "think": "soch",
  "mean": "matlab", "really": "sach me", "actually": "asal me", "maybe": "shayad",
  "also": "bhi", "too": "bhi", "only": "sirf", "just": "bas",
  "already": "pehle se", "soon": "jald", "late": "der", "early": "jaldi",
  "fast": "tez", "slow": "dheere", "together": "saath", "alone": "akela",
  "back": "peeche", "up": "upar", "down": "neeche", "out": "bahar",
  "before": "pehle", "after": "baad", "with": "ke saath", "without": "ke bina",
  "for": "ke liye", "from": "se", "of": "ka", "and": "aur", "or": "ya", "but": "lekin",
  "if": "agar", "because": "kyunki", "so": "isliye", "until": "jab tak",
  "every": "har", "all": "sab", "some": "kuch", "any": "koi",
  "everyone": "sab", "someone": "koi", "something": "kuch", "nothing": "kuch nahi",
  "everything": "sab kuch", "no one": "koi nahi",
  "one": "ek", "two": "do", "three": "teen", "first": "pehla", "last": "aakhri",
  "next": "agla", "more": "aur", "same": "waisa hi", "different": "alag",
  "other": "dusra", "own": "apna", "sure": "pakka",
  "get": "mil", "got": "mila", "make": "bana", "made": "banaya",
  "do": "kar", "did": "kiya", "done": "ho gaya", "can": "sakta",
  "could": "sakta tha", "should": "chahiye", "must": "hoga",
  "keep": "rakh", "let": "do", "put": "rakh", "try": "koshish karo",
  "seem": "lagta", "feel": "mehsoos", "leave": "chhod", "call": "bulao",
  "sir": "sahab", "madam": "madam", "mr": "shree", "mrs": "shreemati",
  "king": "raja", "queen": "rani", "war": "jung", "fight": "ladai",
  "blood": "khoon", "city": "sheher", "village": "gaon", "country": "desh",
  "school": "school", "car": "gaadi", "phone": "phone", "room": "kamra",
  "food": "khana", "book": "kitaab", "road": "sadak", "sky": "aasmaan",
  "sun": "sooraj", "moon": "chaand", "star": "sitara", "rain": "baarish",
  "truth": "sachchai", "dream": "sapna", "smile": "muskurahat", "tears": "aansu",
  "voice": "awaaz", "song": "gaana", "promise": "waada", "danger": "khatra",
  "safe": "surakshit", "free": "aazaad", "king": "raja"
};

// ---------- Translation engine ----------
let lastStats = { lines: 0, changed: 0 };

function translateLine(line) {
  // Protect bracketed notes like [music] or (laughs) and HTML tags like <i>
  const protectedParts = [];
  let work = line.replace(/<[^>]+>|\[[^\]]*\]|\([^)]*\)/g, (m) => {
    protectedParts.push(m);
    return " \u0001" + (protectedParts.length - 1) + "\u0002 ";
  });

  let s = " " + work.toLowerCase() + " ";
  // Expand contractions
  for (const [k, v] of Object.entries(CONTRACTIONS)) {
    s = s.split(" " + k.replace(/'/g, "’") + " ").join(" " + v + " ");
    s = s.split(" " + k + " ").join(" " + v + " ");
  }
  // Tokenize into word / separator parts, keeping separators
  const tokens = s.split(/([a-z0-9'’\-]+)/); // words at odd indices
  const isWord = (t) => /^[a-z0-9'’\-]+$/.test(t);

  // Build a word sequence with positions to try phrases
  let out = [];
  let i = 0;
  // We work on a simpler model: extract words in order, note separators between them.
  const words = [];
  const seps = [];
  for (let idx = 0; idx < tokens.length; idx++) {
    if (idx % 2 === 1) words.push(tokens[idx]);
    else seps.push(tokens[idx]);
  }
  let consumed = new Array(words.length).fill(null);
  let wi = 0;
  while (wi < words.length) {
    let matched = false;
    for (const key of PHRASE_KEYS) {
      const kw = key.split(" ");
      if (wi + kw.length > words.length) continue;
      let ok = true;
      for (let j = 0; j < kw.length; j++) {
        if (words[wi + j] !== kw[j]) { ok = false; break; }
      }
      if (ok) {
        consumed[wi] = PHRASES[key];
        for (let j = 1; j < kw.length; j++) consumed[wi + j] = "";
        wi += kw.length;
        matched = true;
        break;
      }
    }
    if (!matched) {
      consumed[wi] = WORDS[words[wi]] || null; // null => keep original
      wi += 1;
    }
  }
  // Rebuild
  let result = "";
  for (let w = 0; w < words.length; w++) {
    result += seps[w] || "";
    if (consumed[w] === "") continue;
    if (consumed[w] === null) result += words[w];
    else result += consumed[w];
  }
  result += seps[seps.length - 1] || "";
  result = result.trim().replace(/\s+/g, " ").replace(/\s+([,.!?;:])/g, "$1");

  // Restore protected parts
  result = result.replace(/\u0001(\d+)\u0002/g, (_, n) => protectedParts[+n]);

  // Capitalize the first letter of the result and after . ! ?
  result = result.replace(/(^\s*[a-z])|([.!?]\s+[a-z])/g, (m) => m.toUpperCase());
  return result;
}

function translateTextLine(line) {
  const trimmed = line.trim();
  if (!trimmed) return line;
  const out = translateLine(trimmed);
  if (out.toLowerCase() !== trimmed.toLowerCase()) lastStats.changed++;
  return out;
}

// ---------- SRT / VTT handling ----------
const TIME_RE = /\d{1,2}:\d{2}:\d{2}[.,]\d{3}\s*-->|\d{2}:\d{2}[.,]\d{3}\s*-->/;

function parseSubtitles(text) {
  const clean = text.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
  const isVTT = /^\s*WEBVTT/.test(clean);
  const blocks = clean.split(/\n\s*\n/);
  const entries = [];
  let timed = false;
  for (const rawBlock of blocks) {
    let lines = rawBlock.split("\n").map((l) => l.trim()).filter((l) => l !== "");
    if (!lines.length) continue;
    if (isVTT && /^WEBVTT/.test(lines[0])) lines = lines.slice(1); // header line
    if (!lines.length) continue;
    if (isVTT && (lines[0].startsWith("NOTE") || lines[0] === "STYLE" || lines[0] === "REGION")) continue;
    const timeIdx = lines.findIndex((l) => TIME_RE.test(l));
    if (timeIdx >= 0) {
      timed = true;
      entries.push({
        index: timeIdx > 0 ? lines.slice(0, timeIdx).join("\n") : (isVTT ? null : String(entries.length + 1)),
        time: lines[timeIdx],
        text: lines.slice(timeIdx + 1).join("\n")
      });
    } else {
      entries.push({ index: null, time: null, text: lines.join("\n") });
    }
  }
  const format = isVTT ? "vtt" : (timed ? "srt" : "txt");
  return { entries, format };
}

function buildOutput(entries, format) {
  const body = entries.map((e) => {
    if (e.time) return (e.index ? e.index + "\n" : "") + e.time + "\n" + e.text;
    return e.text;
  }).join("\n\n");
  if (format === "vtt") return "WEBVTT\n\n" + body + "\n";
  return body + "\n";
}

const SAMPLE = `1
00:00:01,000 --> 00:00:03,500
Hello, how are you?

2
00:00:04,000 --> 00:00:06,500
I don't know what happened here.

3
00:00:07,000 --> 00:00:09,500
Thank you so much. I love you.

4
00:00:10,000 --> 00:00:12,500
Get out of here right now!

5
00:00:13,000 --> 00:00:15,500
Please help me. I am coming.

6
00:00:16,000 --> 00:00:18,500
Don't worry. Everything will be fine.`;

// ---------- UI ----------
const $ = (id) => document.getElementById(id);
let outputMode = "srt";
let parsedCache = [];

$("sampleBtn").addEventListener("click", () => { $("inputText").value = SAMPLE; });
$("fileInput").addEventListener("change", (e) => {
  const f = e.target.files[0];
  if (!f) return;
  const reader = new FileReader();
  reader.onload = () => { $("inputText").value = String(reader.result); };
  reader.readAsText(f);
});

$("translateBtn").addEventListener("click", () => {
  const input = $("inputText").value;
  if (!input.trim()) { $("stats").textContent = "⚠️ Pehle subtitles daalo ya sample load karo."; return; }
  lastStats = { lines: 0, changed: 0 };
  const { entries, format } = parseSubtitles(input);
  outputMode = format;
  parsedCache = entries.map((e) => {
    const translatedLines = e.text.split("\n").map((l) => { lastStats.lines++; return translateTextLine(l); });
    return { ...e, originalText: e.text, text: translatedLines.join("\n") };
  });
  $("outputText").value = buildOutput(parsedCache, outputMode).trim();
  $("downloadBtn").disabled = false;
  $("copyBtn").disabled = false;
  $("stats").textContent = "✅ Ho gaya! " + parsedCache.length + " subtitle blocks (" + outputMode.toUpperCase() + " format), " + lastStats.changed + " lines Hinglish me badli gayi.";
  // Preview (max 60)
  const list = $("previewList");
  list.innerHTML = "";
  parsedCache.slice(0, 60).forEach((e) => {
    const div = document.createElement("div");
    div.className = "pv";
    const t = document.createElement("div"); t.className = "t"; t.textContent = e.time || "";
    const o = document.createElement("div"); o.className = "o"; o.textContent = e.originalText;
    const h = document.createElement("div"); h.className = "h"; h.textContent = e.text;
    div.appendChild(t); div.appendChild(o); div.appendChild(h);
    list.appendChild(div);
  });
  $("previewCard").hidden = parsedCache.length === 0;
});

$("downloadBtn").addEventListener("click", () => {
  const blob = new Blob([$("outputText").value + "\n"], { type: "text/plain;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "subtitles-hinglish." + outputMode;
  a.click();
  URL.revokeObjectURL(a.href);
});

$("copyBtn").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText($("outputText").value); $("copyBtn").textContent = "✅ Copy ho gaya"; }
  catch { $("outputText").select(); document.execCommand("copy"); $("copyBtn").textContent = "✅ Copy ho gaya"; }
  setTimeout(() => { $("copyBtn").textContent = "📋 Copy karo"; }, 2000);
});
