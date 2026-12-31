"use strict";

// Les exemples, calculs et simulations restent dans le navigateur.
const references = {
  prompt: ["OpenAI · Conception des prompts", "https://developers.openai.com/api/docs/guides/prompt-engineering"],
  context: ["Anthropic · Gestion du contexte des agents", "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents"],
  cot: ["Wei et al. (2022) · Chain-of-Thought Prompting", "https://arxiv.org/abs/2201.11903"],
  reasoning: ["OpenAI · Modèles de raisonnement", "https://developers.openai.com/api/docs/guides/reasoning"],
  sampling: ["Hugging Face · Paramètres de génération", "https://huggingface.co/docs/transformers/main_classes/text_generation"],
  limit: ["Anthropic · Paramètre max_tokens", "https://platform.claude.com/docs/en/api/messages"],
  window: ["OpenAI · Gestion de la fenêtre de contexte", "https://developers.openai.com/api/docs/guides/conversation-state"]
};
const notes = [
  [
    "Le Prompt Engineering concerne la façon de formuler une demande. Le Context Engineering concerne les informations disponibles pour y répondre. Les deux influencent la qualité du résultat.",
    [
      "prompt",
      "context"
    ]
  ],
  [
    "Un LLM génère une réponse à partir des informations qu’il reçoit et de ce qu’il a appris. Un prompt définit la tâche à réaliser. Pour l’améliorer, on peut tester différentes formulations sur les mêmes données, puis comparer les réponses à des critères précis.",
    [
      "prompt"
    ]
  ],
  [
    "Un prompt basique suffit pour une question simple. Quand le résultat doit convenir à un public précis ou respecter une longueur, ces critères gagnent à être explicites. On peut alors vérifier la présence des trois notions et compter les phrases.",
    [
      "prompt"
    ]
  ],
  [
    "L’instruction indique l’action. Le contexte précise l’objectif ou le public. Les données constituent la matière à traiter. Le format définit la présentation du résultat. Le bouton de copie rassemble ces quatre rubriques.",
    [
      "prompt"
    ]
  ],
  [
    "En zero-shot, le modèle s’appuie sur la consigne seule pour comprendre la tâche. En few-shot, quelques exemples guident la réponse. On peut notamment illustrer les cas ambigus. Ces exemples restent dans le contexte de la requête, sans réentraînement du modèle.",
    [
      "prompt"
    ]
  ],
  [
    "Le Chain-of-Thought utilise des étapes intermédiaires pour traiter une tâche complexe. Pour contrôler un résultat, on peut demander un calcul court et vérifiable. Certains modèles raisonnent déjà en interne et répondent bien à une consigne directe.",
    "Le prompting structuré organise explicitement les informations avec des rubriques ou des balises. Ces deux techniques peuvent se combiner.",
    [
      "cot",
      "reasoning"
    ]
  ],
  [
    "La température modifie la répartition des probabilités. Une valeur basse favorise les choix déjà probables. Top-k garde un nombre fixe de candidats. Top-p garde le plus petit ensemble des candidats les plus probables dont la probabilité cumulée atteint le seuil choisi.",
    "La simulation utilise cinq mots fictivement représentés par un token chacun. Elle applique la température, top-k puis top-p, avec renormalisation des probabilités. Pour comparer les effets, réinitialisez les réglages entre deux essais. Le paramètre max_tokens fixe un plafond de sortie. Les noms et les options varient selon l’API.",
    [
      "sampling",
      "limit"
    ]
  ],
  [
    "Une application choisit le contenu à envoyer à chaque appel. Si elle doit répondre sur un document, elle peut rechercher les passages utiles et les joindre à la requête. Le modèle n’a pas automatiquement accès aux documents de l’utilisateur.",
    [
      "context"
    ]
  ],
  [
    "Pour diagnostiquer une mauvaise réponse, regardez ce qui pose problème. Si le résultat est juste mais mal présenté, précisez le format dans le prompt. Si les données sont périmées, vérifiez la source transmise et sa date.",
    [
      "prompt",
      "context"
    ]
  ],
  [
    "Le message actuel peut être complété par ces cinq composants. L’historique correspond aux échanges de la conversation. La mémoire est facultative et dépend de l’application. Un outil peut calculer une valeur ou interroger un service à la demande.",
    [
      "context"
    ]
  ],
  [
    "La sélection réduit le bruit, la structuration distingue les rôles des différentes informations et la compression économise des tokens. Avant d’utiliser un résumé, vérifiez les dates, les chiffres et les exceptions dans le document original.",
    [
      "context"
    ]
  ],
  [
    "Dans cet exemple, le total atteint 8 500 tokens pour une capacité de 8 000. En résumant l’historique de 2 500 à 500 tokens, on arrive à 6 500 tokens. Il reste alors 1 500 tokens libres.",
    "La capacité dépend du modèle. La sortie peut avoir sa propre limite et certains modèles comptabilisent aussi les tokens de raisonnement. Un dépassement peut entraîner une erreur ou une troncature.",
    [
      "window",
      "context"
    ]
  ],
  [
    "Pour évaluer les améliorations, réutilisez plusieurs demandes identiques, y compris un cas ambigu ou incomplet. Changez une seule variable à la fois et vérifiez les faits à partir des sources originales.",
    [
      "prompt",
      "context"
    ]
  ]
];

// Motif géométrique de la couverture.
for (const group of ["upper","lower"]) {
  const upper = group === "upper";
  for (let i=0; i<32; i++) {
    const angle = i/31;
    const oval = document.createElementNS("http://www.w3.org/2000/svg","ellipse");
    oval.setAttribute("rx",222);
    oval.setAttribute("ry",66 + 27*angle);
    oval.setAttribute("transform", "translate(" + (upper ? 245+110*angle : 355-110*angle) + " " +
      (upper ? 172+85*angle : 448-85*angle) + ") rotate(" + (upper ? -29+60*angle : 151+60*angle) + ")");
    document.getElementById(group).append(oval);
  }
}
const $ = selector => document.querySelector(selector);
const $$ = selector => Array.from(document.querySelectorAll(selector));
const slides = $$(".slide");
const pad = n => String(n).padStart(2, "0");
const number = n => n.toLocaleString("fr-FR");
const last = slides.length - 1;
const plan = $("#outline"), notebook = $("#notebook");
let current = 0;

function renderNotes() {
  const copy = notes[current].slice();
  const links = Array.isArray(copy.at(-1)) ? copy.pop() : [];
  $("#note-number").textContent = "Notes pour l’oral   /   " + pad(current + 1);
  $("#note-title").textContent = slides[current].dataset.title;
  $("#note-text").replaceChildren(...copy.map(text => {
    const p = document.createElement("p");
    p.textContent = text;
    return p;
  }));
  $("#references").replaceChildren(...links.map(key => {
    const a = document.createElement("a");
    [a.textContent, a.href] = references[key];
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.textContent += " ↗";
    return a;
  }));
  $("#earlier").disabled = current === 0;
  $("#later").disabled = current === last;
  notebook.scrollTop = 0;
}

function go(index, updateUrl = true) {
  const target = Math.min(last, Math.max(index, 0));
  document.documentElement.style.setProperty("--distance", target > current ? "1.1rem" : "-1.1rem");
  current = target;
  const active = slides[current];
  const dark = active.dataset.theme === "dark";
  document.body.classList.toggle("dark", dark);
  $('meta[name="theme-color"]').content = dark ? "#0d403b" : "#faf5e8";
  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === current);
    $("#progress").children[i].setAttribute("aria-current", i === current);
    $("#progress").children[i].classList.toggle("visited", i < current);
    $("#jump").children[i].setAttribute("aria-current", i === current);
  });
  $("#progress").style.setProperty("--progress", (current / last * 100) + "%");
  $("#position").textContent = pad(current + 1);
  $("#prev").disabled = current === 0;
  const forward = $("#forward");
  forward.title = current === last ? "Revenir au début" : "Diapositive suivante (→)";
  forward.setAttribute("aria-label", forward.title);
  forward.querySelector("use").setAttribute("href", current === last ? "#reset" : "#next");
  $("#status").textContent = "Diapositive " + (current + 1) + " sur " + slides.length + ". " + active.dataset.title;
  if (updateUrl) history.replaceState(null, "", "#" + (current + 1));
  if (notebook.open) renderNotes();
  $("#slides").scrollTop = 0;
}

slides.forEach((slide,i) => {
  const label = pad(i + 1) + " · " + slide.dataset.title;
  slide.setAttribute("aria-label", label);
  const brand = document.createElement("div");
  brand.className = "print-brand";
  brand.append($(".identity").cloneNode(true));
  const pageNumber = document.createElement("span");
  pageNumber.className = "mono";
  pageNumber.textContent = pad(i+1) + " / " + pad(slides.length);
  brand.append(pageNumber);
  slide.append(brand);
  const stop = document.createElement("button");
  stop.title = label;
  stop.setAttribute("aria-label", label);
  stop.onclick = () => go(i);
  $("#progress").append(stop);
  const link = document.createElement("button");
  const num = document.createElement("span");
  num.textContent = pad(i + 1);
  link.append(num,slide.dataset.title);
  link.onclick = () => { plan.close(); go(i); };
  $("#jump").append(link);
});
$("#count").textContent = pad(slides.length);
const followHash = () => go(Number.parseInt(location.hash.slice(1),10) - 1 || 0, false);
window.addEventListener("hashchange",followHash);
followHash();

$("#prev").onclick = $("#earlier").onclick = () => go(current - 1);
$("#forward").onclick = () => go(current === last ? 0 : current + 1);
$("#later").onclick = () => go(current + 1);
$("#plan").onclick = () => {
  plan.showModal();
  $("#jump").children[current].focus();
};
$("#speaker").onclick = () => { renderNotes(); notebook.showModal(); };
$$("dialog").forEach(dialog => {
  dialog.querySelector("[data-close]").onclick = () => dialog.close();
  dialog.addEventListener("click", e => {
    const r = dialog.getBoundingClientRect();
    if (e.target === dialog && (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom)) dialog.close();
  });
});

const fullscreen = $("#fullscreen");
fullscreen.hidden = !document.fullscreenEnabled;
fullscreen.onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch { fullscreen.title = "Plein écran indisponible dans ce navigateur"; }
};
document.addEventListener("fullscreenchange", () => {
  const full = !!document.fullscreenElement;
  fullscreen.querySelector("use").setAttribute("href",full ? "#shrink" : "#full");
  fullscreen.title = full ? "Quitter le plein écran (F)" : "Plein écran (F)";
  fullscreen.setAttribute("aria-label", fullscreen.title);
});

window.addEventListener("keydown", event => {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  const key = event.key.toLowerCase();
  if (plan.open || notebook.open) {
    if (key === "p" && plan.open) plan.close();
    if (key === "n" && notebook.open) notebook.close();
    if (notebook.open && key === "arrowright") go(current + 1);
    if (notebook.open && key === "arrowleft") go(current - 1);
    return;
  }
  if (event.target.matches("input") && !["p","f","n"].includes(key)) return;
  if (key === " " && event.target.closest("button")) return;
  switch(key) {
    case "pageup": case "arrowleft": go(current - 1); break;
    case "pagedown": case "arrowright": case " ": go(current + 1); break;
    case "home": go(0); break;
    case "end": go(last); break;
    case "p": $("#plan").click(); break;
    case "n": $("#speaker").click(); break;
    case "f": fullscreen.click(); break;
    default: return;
  }
  event.preventDefault();
});

let touch;
$("#slides").addEventListener("touchstart", event => {
  touch = event.touches.length === 1 && !event.target.closest("button,label,input") ? event.touches[0] : null;
}, {passive:true});
$("#slides").addEventListener("touchend", event => {
  if (!touch) return;
  const dx = event.changedTouches[0].clientX - touch.clientX;
  const dy = event.changedTouches[0].clientY - touch.clientY;
  if (Math.abs(dx)>56 && Math.abs(dx)>2*Math.abs(dy)) go(current - Math.sign(dx));
  touch = null;

}, {passive:true});

$("#copy-prompt").onclick = async () => {
  const text = $$("#sample > div").map(el => el.querySelector("dt").firstChild.textContent + "\n" + el.querySelector("dd").innerText).join("\n\n");
  let copied = false;
  try {
    await navigator.clipboard.writeText(text);
    copied = true;
  } catch {
    const range = document.createRange();
    range.selectNodeContents($("#sample"));
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    copied = document.execCommand("copy");
    if (copied) selection.removeAllRanges();
  }
  const caption = $("#copy-prompt span");
  caption.textContent = copied ? "Prompt copié" : "Sélection à copier";
  setTimeout(() => { caption.textContent = "Copier le prompt"; }, 2100);
};

// Échantillonnage sur un vocabulaire fictif limité à cinq possibilités.
const candidates = [["bleu",.45],["gris",.3],["clair",.13],["sombre",.08],["rose",.04]];
function probabilities(){
  const [temp, k, p] = ["temp","k","p"].map(id => {
    const value = Number($("#"+id).value);
    $("#"+id+"-read").value = number(value);
    return value;
  });
  const normalize = values => {
    const total = values.reduce((sum,item) => sum + item, 0);
    return values.map(x => x / total);
  };
  const top = normalize(candidates.map(([,w],i) => i < k ? w ** (1/temp) : 0));
  let sum = 0;
  const probs = normalize(top.map(w => {
    if (sum + 1e-10 >= p) return 0;
    sum += w;
    return w;
  }));
  probs.forEach((prob, i) => {
    const bar = $("#bars").children[i];
    bar.classList.toggle("cut", prob === 0);
    bar.querySelector(".bar-track span").style.width = (prob*100)+"%";
    bar.querySelector("b").textContent = number(Math.round(prob*1000)/10) + " %";
  });
}
candidates.forEach(([name]) => {
  const row = document.createElement("div");
  row.className = "bar";
  row.innerHTML = "<span>" + name + '</span><div class="bar-track"><span></span></div><b></b>';
  $("#bars").append(row);
});
$$(".sliders input").forEach(input => input.oninput = probabilities);
$("#restore").onclick = () => {
  $$(".sliders input").forEach(input => input.value = input.defaultValue);
  probabilities();
};
probabilities();

function toggle(button, callback) {
  button.onclick = () => {
    button.setAttribute("aria-pressed", button.getAttribute("aria-pressed") !== "true");
    callback(button.getAttribute("aria-pressed") === "true");
  };
}
function budget() {
  const compressed = $("#compress").getAttribute("aria-pressed") === "true";
  const past = compressed ? 500 : 2500;
  const docs = Number($("#docs").value);
  const costs = [500,past,docs,1000];
  const total = costs.reduce((a,b) => a+b);
  const free = 8000 - total;
  const scale = Math.max(total,8000);
  $("#history-cost").textContent = number(past);
  $("#docs-cost").textContent = number(docs);
  $("#total").textContent = number(total) + " tokens prévus";
  $$(".stack div").forEach((part,i) => part.style.width = (costs[i]/scale*100) + "%");
  $(".stack").classList.toggle("over",free<0);
  $(".stack").style.setProperty("--excess", Math.max(0,-free/scale*100) + "%");
  $("#balance").classList.toggle("over",free<0);
  $("#balance").textContent = free < 0 ?
    number(-free) + " tokens en trop. " + (compressed ? "Réduisez les documents." : "Résumez l’historique ou réduisez les documents.") :
    free > 0 ? "Il reste " + number(free) + " tokens après réservation de la réponse." :
    "La fenêtre est pleine. Prévoyez une marge si la réponse peut s’allonger.";
}
toggle($("#compress"),budget);
$("#docs").oninput = budget;
budget();
