/* chatbot.js — simple rule-based chatbot with predefined responses */

const AFC_BOT_RULES = [
  { keys: ["hi", "hello", "salam", "assalam"], reply: "Assalam-o-Alaikum! Main aap ka fitness coach bot hoon. Aap mujh se BMI, calories, workout, diet ya motivation ke baray mein pooch sakte hain." },
  { keys: ["bmi"], reply: "Aap ka BMI 'BMI' page par calculate ho chuka hoga. 18.5–24.9 range normal mani jati hai. Check karne ke liye BMI tab par jayein." },
  { keys: ["calorie", "calories"], reply: "Aap ki daily calorie need 'Calories' page par calculate hoti hai. Weight loss ke liye maintenance se ~500 kcal kam khayein." },
  { keys: ["workout", "exercise"], reply: "Aap ka current workout plan 'Workout' page par set hai. Consistency sab se zyada zaroori hai — chhote steps rozana behtar hain bade steps kabhi kabhi se." },
  { keys: ["diet", "food", "khana"], reply: "Aap ka diet plan 'Diet' page par mojood hai. Zyada paani piyein, processed food kam karein, aur protein har meal mein shamil karein." },
  { keys: ["water"], reply: "Rozana kam az kam 8 glasses paani piyein. Tracker page par har glass tick kar sakte hain!" },
  { keys: ["streak"], reply: "Streak tab barhta hai jab aap ek din ke sab targets (water + meals + workout) mukammal karte hain. Har din tracker zaroor complete karein!" },
  { keys: ["motivation", "motivate", "tired", "lazy"], reply: "Har chhota qadam matter karta hai. Aap already yahan hain — yehi sab se bara step hai. Bas aaj ka ek task complete kar lein, kal khud behtar lagega!" },
  { keys: ["thanks", "shukriya", "thank"], reply: "Khushi hui madad kar ke! Fitness journey mein hamesha yahan hoon." }
];

const AFC_BOT_QUICK = [
  "BMI kya hota hai?",
  "Aaj kitna paani peena chahiye?",
  "Mujhe motivation chahiye",
  "Streak kaise barhta hai?"
];

function afcBotReply(text) {
  const lower = text.toLowerCase();
  for (const rule of AFC_BOT_RULES) {
    if (rule.keys.some(k => lower.includes(k))) return rule.reply;
  }
  return "Maazrat, yeh sawal abhi mere predefined jawabaat mein nahi hai. Aap BMI, calories, workout, diet, water ya motivation ke baray mein pooch sakte hain.";
}

document.addEventListener("DOMContentLoaded", () => {
  AFC.requireAuth();

  const chatWindow = document.getElementById("chatWindow");
  const chatForm = document.getElementById("chatForm");
  const chatInput = document.getElementById("chatInput");
  const quickWrap = document.getElementById("quickQuestions");

  let history = AFC.get(AFC_KEYS.CHAT, []);

  function addBubble(text, who, persist = true) {
    const bubble = document.createElement("div");
    bubble.className = "afc-msg " + who;
    bubble.textContent = text;
    chatWindow.appendChild(bubble);
    chatWindow.scrollTop = chatWindow.scrollHeight;
    if (persist) {
      history.push({ text, who });
      AFC.set(AFC_KEYS.CHAT, history);
    }
  }

  function handleSend(text) {
    if (!text.trim()) return;
    addBubble(text, "user");
    setTimeout(() => addBubble(afcBotReply(text), "bot"), 350);
  }

  // Render quick-question buttons
  AFC_BOT_QUICK.forEach(q => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "afc-quick-btn";
    btn.textContent = q;
    btn.addEventListener("click", () => handleSend(q));
    quickWrap.appendChild(btn);
  });

  chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = chatInput.value;
    chatInput.value = "";
    handleSend(text);
  });

  // Restore previous chat, or greet for the first time
  if (history.length === 0) {
    addBubble("Assalam-o-Alaikum! Main aap ka AI Fitness Coach bot hoon. Neeche diye gaye buttons try karein ya apna sawal type karein.", "bot");
  } else {
    history.forEach(m => addBubble(m.text, m.who, false));
  }
});
