"use strict";

const originalScenes = {
  room: {
    name: "Your Apartment", point: [54, 318],
    purpose: "This is where you live now.\nSet out from here to find the home you remember.",
    rule: "You have a key to this apartment. You can come and go.",
    story: "The radiator clicks. Your bag is still by the door. This is where your mail comes, where your key fits. Yet you can almost hear someone setting another place at that old kitchen table. You don't know whether you want to go back there or just get out of here.",
    choices: [
      ["Step outside and head to the Station", "station", "Take your keys. Look up the house you remember."],
    ],
  },
  station: {
    name: "Station", point: [103, 420],
    purpose: "Choose a route to the house you grew up in.",
    rule: "The station is public. You don't need a pass to leave.",
    story: "You were born here. You know which shops close early and where the sidewalk floods after rain. You still don’t know what you’d say if someone asked where you belong. You save your childhood address as Home and check the map.",
    choices: [
      ["Go to Garden Gate", "gate", "Check whether you can use the shortcut."],
      ["Go to the Market", "market", "Take a public sidewalk and meet Noor."],
    ],
  },
  gate: {
    name: "Garden Gate", point: [274, 412],
    purpose: "A shortcut to the Old House.",
    rule: "Only residents can use this gate. The Permit Office offers visitors a separate route.",
    story: "A guard checks the residents' list. Your name isn't on it.",
    choices: [
      ["Go to the Market", "market", "Take the public route around the fence."],
      ["Go to the Permit Office", "office", "Ask about a temporary visitor pass."],
    ],
  },
  office: {
    name: "Permit Office", point: [461, 427],
    purpose: "Get a temporary pass for a separate route to the Old House.",
    rule: "The pass expires at dusk. The clerk asks you to shorten your name on the pass and leave your lunch at the desk.",
    story: "The kiosk flags the spaces in your name. The clerk offers to print only the first syllable.",
    choices: [
      ["Accept the visitor pass", "porch", "Use the shortened name, leave your lunch, and go to the Old House.", "pass"],
      ["Decline and go to the Market", "market", "Keep your full name and your lunch. No pass needed."],
    ],
  },
  market: {
    name: "Market", point: [130, 222],
    purpose: "Meet Noor, who knows the public paths to the Old House and the Courtyard.",
    rule: "The market and its sidewalks are open to everyone.",
    story: "Noor has lived above the corner shop for eleven years. Her building still lists her as a guest. She offers to walk with you.",
    choices: [
      ["Go to the Courtyard with Noor", "yard", "Meet the neighbors and help decide who gets a key."],
      ["Go to the Old House with Noor", "porch", "Visit the address you saved as Home."],
    ],
  },
  porch: {
    name: "Old House", point: [538, 113],
    purpose: "Visit the address you saved as Home.",
    rule: "The current owner allows porch visits by invitation. You can't stay overnight.",
    story: "The owner brings out a chair and a cup of tea. The blue tile is gone. From the porch, you hear her daughter setting the table. You recognize the sound before you remember why it matters.",
    choices: [
      ["Mark your apartment as Home", "returnHome", "Keep the old house on the map and head back to your apartment."],
      ["Go to the Courtyard", "yard", "Find out who can use the neighborhood's shared space."],
      ["Keep walking without a destination", "leave", "Clear the destination for tonight and leave the porch."],
    ],
  },
  yard: {
    name: "Courtyard", point: [361, 203],
    purpose: "Help decide who can use the neighborhood's shared courtyard.",
    rule: "Everyone can enter until 6 p.m. After that, only key holders can enter.",
    story: "A resident offers you their spare key. Noor asks you to help propose a shared set of keys and a schedule for closing the gate.",
    choices: [
      ["Propose shared keys", "shared", "Ask the neighbors to vote on shared access and closing shifts.", "shared"],
      ["Borrow the spare key", "spare", "You can come back after 6 p.m. Noor still needs a key."],
      ["Mark your apartment as Home", "returnHome", "Head back to your apartment. The courtyard keeps its current rules."],
    ],
  },
  returnHome: {
    title: "You mark your apartment as Home.",
    reflection: "We spend a lifetime looking for a place where our souls feel at home.",
    art: "apartment",
    artAlt: "Back in the apartment, the traveler puts their key down beside a warm lamp.",
    story: "You were hoping for that kitchen, the blue tile, and a place already set for you. You open the map and rename the address Old House. When you get to your apartment, you pause before typing Home. You still can’t say where you belong. Tonight, though, this is where you want to go.",
    gps: "You can visit the Old House by invitation. Anyone can use the Courtyard before 6 p.m. Only key holders can enter after that.",
  },
  leave: {
    title: "No destination set.",
    reflection: "Who am I? Where do I come from? Where am I going?",
    art: "no-destination",
    artAlt: "The traveler walks into the snowy evening, with two paths ahead.",
    story: "You thank her for the tea and slip your phone into your pocket. You still have the key to your apartment. You could go back tonight. You could walk a little farther. For once, the next turn is yours to choose.",
    gps: "Your apartment key still works. The Old House is open by invitation. You leave the next destination blank.",
  },
  spare: {
    title: "You have a borrowed key.",
    reflection: "Does having a key really make it home?",
    art: "borrowed-key",
    artAlt: "The traveler holds a key inside the courtyard while Noor waves from outside the gate.",
    story: "You return after six and let yourself in. Noor waves from outside. Your neighbor can lend you their key but the residents still control who can have one.",
    gps: "You can enter after 6 p.m. with the borrowed key. Noor can enter during public hours.",
  },
  shared: {
    title: "You and Noor share access.",
    reflection: "Can we make room for each other here, too?",
    art: "shared-keys",
    artAlt: "Noor offers the traveler a key as neighbors set a table inside the open courtyard.",
    story: "The neighbors vote to try the proposal for a month. Noor puts her name down for Friday closings and hands you a second key. On your phone, the old address is still starred. You add the courtyard beside it.",
    gps: "You and Noor can enter after 6 p.m. for one month. The neighbors will review the rules together.",
  },
};

const places = Object.keys(originalScenes).filter(id => originalScenes[id].point);
const streets = [
  ["room", "station", [[53, 375]]],
  ["station", "gate", [[180, 420], [180, 412]]],
  ["station", "market", [[103, 320], [130, 320]]],
  ["gate", "market", [[274, 280], [130, 280]]],
  ["gate", "office", [[380, 412], [380, 427]]],
  ["gate", "porch", [[294, 412], [294, 112]]],
  ["office", "porch", [[538, 427]]],
  ["market", "yard", [[190, 222], [190, 203]]],
  ["market", "porch", [[130, 113]]],
  ["porch", "yard", [[453, 113], [453, 203]]],
];
const map = document.querySelector("#map");
const context = map.getContext("2d");
const elements = Object.fromEntries(
  ["reset", "guide", "help", "map-status", "position", "scene-title", "purpose", "narrative", "rule-label", "navigation", "choices-title", "choices", "place-list", "log-count", "log", "footer-title", "opening-dialog", "opening-image", "apartment-illustration", "apartment-image", "ending-dialog", "ending-title", "ending-image", "ending-reflection", "ending-story", "ending-illustration", "ending-page-image", "ending-page-reflection"]
    .map(id => [id, document.getElementById(id)])
);

const englishUi = {
  here: "YOU ARE HERE", complete: "WALK COMPLETE",
  shared: "Shared keys approved", pass: "Visitor pass issued", noPass: "No visitor pass", home: "Home",
  access: "Access rule", outcome: "Who can enter now", again: "Walk again",
  logStart: "Your walk begins at your apartment.",
  openingAlt: "A person holds their apartment key and pictures a warm kitchen with an extra bowl set out.",
  privateLane: "PRIVATE LANE", river: "RIVER", north: "N",
  mapLocation: (name, rule) => `Neighborhood map. You are at ${name}. ${rule}`,
};
const textElements = [...document.querySelectorAll("[data-i18n]")];
for (const element of textElements) englishUi[element.dataset.i18n] = element.textContent;

const languageSelectors = [...document.querySelectorAll("[data-language]")];
let ui = englishUi;
let scenes = originalScenes;
let walk;
let pendingOpening = true;

function preferredLanguage() {
  try {
    return localStorage.getItem("way-home-language") ?? "en";
  } catch {
    return "en";
  }
}

function setLanguage(requested) {
  const language = Object.hasOwn(translations, requested) ? requested : "en";
  const locale = translations[language];
  ui = locale?.ui ?? englishUi;
  scenes = locale ? Object.fromEntries(Object.entries(originalScenes).map(([id, original]) => {
    const translated = locale.scenes[id];
    const scene = { ...original, ...translated };
    if (original.choices) {
      scene.choices = original.choices.map(([, next, , flag], index) => {
        const [label, detail] = translated.choices[index];
        return [label, next, detail, flag];
      });
    }
    return [id, scene];
  })) : originalScenes;

  document.documentElement.lang = language;
  const title = `${ui.title} ${ui.subtitle}`;
  document.title = title;
  elements["footer-title"].textContent = title.toLocaleUpperCase(language);
  for (const element of textElements) element.textContent = ui[element.dataset.i18n];
  for (const selector of languageSelectors) selector.value = language;
  try {
    localStorage.setItem("way-home-language", language);
  } catch {
    // The active language still works when storage is unavailable.
  }

  elements["place-list"].replaceChildren(...places.flatMap(id => {
    const { name, purpose, rule } = scenes[id];
    const term = document.createElement("dt");
    const description = document.createElement("dd");
    term.textContent = name;
    description.textContent = `${purpose} ${rule}`;
    return [term, description];
  }));
  if (walk) render(false);
}

function restart(showOpening = true) {
  walk = { location: "room", stop: "room", log: [], pass: false, shared: false };
  render(false);
  if (showOpening) elements["opening-dialog"].showModal();
}

function choose(index) {
  const [, next, , flag] = scenes[walk.location].choices[index];
  if (flag) walk[flag] = true;
  walk.log.push({ from: walk.location, index });
  walk.location = next;
  const scene = scenes[next];
  if (scene.point) walk.stop = next;
  else if (next === "returnHome") walk.stop = "room";
  render(Boolean(scene.choices));
  if (!scene.choices) elements["ending-dialog"].showModal();
}

function render(focus = true) {
  const scene = scenes[walk.location];
  const ended = !scene.choices;
  elements.position.textContent = ended ? ui.complete : ui.here;
  elements["map-status"].textContent = walk.shared ? ui.shared : walk.pass ? ui.pass : ui.noPass;
  elements["scene-title"].textContent = ended ? scene.title : scene.name;
  elements["scene-title"].classList.toggle("place-title", !ended);
  elements.purpose.textContent = scene.purpose ?? "";
  elements.purpose.hidden = ended;
  elements["opening-image"].setAttribute("aria-label", ui.openingAlt);
  elements["apartment-illustration"].hidden = walk.location !== "room";
  elements["apartment-image"].alt = ui.openingAlt;
  elements["ending-illustration"].hidden = !ended;
  if (ended) {
    const imageUrl = `assets/ending-${scene.art}.jpg`;
    for (const id of ["ending-image", "ending-page-image"]) {
      elements[id].alt = scene.artAlt;
      elements[id].src = imageUrl;
    }
    for (const id of ["ending-reflection", "ending-page-reflection"]) {
      elements[id].textContent = scene.reflection ?? "";
      elements[id].hidden = !scene.reflection;
    }
    elements["ending-title"].textContent = scene.title;
    elements["ending-story"].textContent = scene.story;
  }
  elements.narrative.textContent = scene.story;
  elements["rule-label"].textContent = ended ? ui.outcome : ui.access;
  elements.navigation.textContent = ended ? scene.gps : scene.rule;
  elements["choices-title"].hidden = ended;
  elements.choices.replaceChildren(...(scene.choices ?? [[ui.again]]).map((choice, index) => {
    const [label, , detail] = choice;
    const button = document.createElement("button");
    const copy = document.createElement("span");
    const title = document.createElement("strong");
    const shortcut = document.createElement("kbd");
    button.type = "button";
    button.className = "choice";
    title.textContent = label;
    copy.append(title);
    if (detail) {
      const note = document.createElement("small");
      note.textContent = detail;
      copy.append(note);
    }
    shortcut.textContent = ended ? "↺" : String(index + 1);
    shortcut.setAttribute("aria-hidden", "true");
    button.append(copy, shortcut);
    button.onclick = scene.choices ? () => choose(index) : () => restart();
    return button;
  }));
  elements["log-count"].textContent = `(${walk.log.length})`;
  const entries = walk.log.length ? walk.log.map(({ from, index }) =>
    `${scenes[from].name} — ${scenes[from].choices[index][0]}`
  ) : [ui.logStart];
  elements.log.replaceChildren(...entries.map(entry => {
    const item = document.createElement("li");
    item.textContent = entry;
    return item;
  }));
  drawMap(scene);
  if (focus) elements["scene-title"].focus();
}

function drawLine(points, width, color, dash = [], rounded = false) {
  context.beginPath();
  context.setLineDash(dash);
  context.lineWidth = width;
  context.strokeStyle = color;
  context.lineJoin = "round";
  context.lineCap = "round";
  points.forEach(([x, y], index) => {
    if (index === 0) context.moveTo(x, y);
    else if (rounded && index < points.length - 1) {
      const [nextX, nextY] = points[index + 1];
      context.quadraticCurveTo(x, y, (x + nextX) / 2, (y + nextY) / 2);
    } else context.lineTo(x, y);
  });
  context.stroke();
  context.setLineDash([]);
}

function drawWinterMapBase() {
  context.fillStyle = "#e8decd";
  context.fillRect(0, 0, map.width, map.height);

  // Repeatable grain keeps the paper from flickering each time the route changes.
  for (let i = 0; i < 8500; i++) {
    const x = (i * 89.37 + Math.sin(i) * 61) % map.width;
    const y = (i * 131.93) % map.height;
    context.fillStyle = i % 3 === 0 ? "#67574219" : "#fffaf753";
    context.fillRect(x, y, i % 3 + 1, 1);
  }

  const river = [[645, -12], [630, 55], [639, 118], [660, 181], [655, 240], [626, 310], [637, 364], [665, 418], [679, 475], [695, 543]];
  drawLine(river, 78, "#f7eee1");
  drawLine(river, 65, "#a4b6c1");
  drawLine(river.map(([x, y]) => [x + 13, y]), 2, "#dce1dc");

  context.fillStyle = "#a79a871f";
  for (let row = 0; row < 7; row++) {
    for (let column = 0; column < 9; column++) {
      const x = 25 + column * 65 + (row % 2) * 10;
      const y = 29 + row * 67;
      const width = 21 + (row + column * 13) % 23;
      context.fillRect(x, y, width, 23);
      context.fillRect(x + 4, y + 29, width - 3, 9);
    }
  }

  for (const [left, top] of [[26, 62], [235, 22], [575, 264], [40, 447], [566, 450]]) {
    for (let i = 0; i < 9; i++) {
      const x = left + (i * 17) % 48;
      const y = top + (i * 11) % 41;
      context.beginPath();
      context.moveTo(x, y - 7);
      context.lineTo(x - 4, y + 4);
      context.lineTo(x + 4, y + 4);
      context.closePath();
      context.fillStyle = i % 2 ? "#708078a0" : "#536d66ab";
      context.fill();
    }
  }
}

function drawLandmark(id, x, y) {
  context.save();
  context.translate(x, y - 48);

  const sky = context.createLinearGradient(0, -27, 0, 24);
  sky.addColorStop(0, id === "porch" ? "#efc185" : "#a9b5c8");
  sky.addColorStop(1, "#f8edd8");
  context.beginPath();
  context.arc(0, 0, 28, 0, Math.PI * 2);
  context.fillStyle = sky;
  context.fill();
  context.strokeStyle = "#fff7e4";
  context.lineWidth = 3;
  context.stroke();
  context.clip();

  context.beginPath();
  context.ellipse(-4, 24, 39, 15, -.09, 0, Math.PI * 2);
  context.fillStyle = "#fbf4e7";
  context.fill();
  drawLine([[-20, 14], [-18, -7], [-19, -15]], 1, "#706468");
  drawLine([[-18, -5], [-23, -10]], 1, "#706468");
  drawLine([[-18, -2], [-13, -10]], 1, "#706468");

  context.fillStyle = "#f1e5ce";
  context.strokeStyle = "#695f64";
  context.lineWidth = 2;

  if (id === "gate") {
    for (const post of [-10, 7]) {
      context.fillRect(post, -10, 4, 20);
      context.strokeRect(post, -10, 4, 20);
    }
    drawLine([[-6, 5], [-6, -3], [0, -6], [7, -3], [7, 5]], 2, "#695f64");
  } else if (id === "yard") {
    context.fillStyle = "#aa6a44";
    context.fillRect(-12, 0, 24, 4);
    drawLine([[-8, 4], [-9, 11]], 2, "#695f64");
    drawLine([[8, 4], [9, 11]], 2, "#695f64");
    context.fillStyle = "#e6ad68";
    context.fillRect(-3, -7, 6, 7);
  } else {
    context.fillRect(-12, -4, 24, 14);
    context.strokeRect(-12, -4, 24, 14);
    context.beginPath();
    context.moveTo(-15, -4);
    context.lineTo(0, id === "porch" ? -16 : -12);
    context.lineTo(15, -4);
    context.closePath();
    context.fillStyle = id === "market" ? "#a05c45" : "#586178";
    context.fill();
    context.fillStyle = "#e9ab58";
    context.fillRect(-8, 0, 5, 6);
    context.fillRect(3, 0, 5, 6);
    if (id === "market") {
      for (let stripe = 0; stripe < 6; stripe++) {
        context.fillStyle = stripe % 2 ? "#f5dfb9" : "#a05c45";
        context.fillRect(-12 + stripe * 4, -4, 4, 5);
      }
    }
    if (id === "office") drawLine([[0, -3], [0, 10]], 2, "#695f64");
    if (id === "station") drawLine([[-17, 13], [17, 13]], 2, "#695f64");
  }
  context.restore();
}

function drawMap(scene) {
  const home = walk.location === "returnHome" ? "room" : walk.location === "room" || walk.location === "leave" ? null : "porch";
  const homeLabel = home ? ` ${ui.home} — ${scenes[home].name}.` : "";
  map.setAttribute("aria-label", ui.mapLocation(scenes[walk.stop].name, scene.rule ?? scene.gps) + homeLabel);
  if (!context) return;
  drawWinterMapBase();
  const open = new Set(scene.choices?.map(([, target]) => target));
  const routes = streets.map(([from, to, bends]) => ({
    points: [scenes[from].point, ...bends, scenes[to].point],
    active: (from === walk.location && open.has(to)) || (to === walk.location && open.has(from)),
    restricted: (from === "gate" && to === "porch") || (from === "office" && to === "porch" && !walk.pass),
  }));
  for (const { points } of routes) drawLine(points, 9, "#f8f1e2", [], true);
  for (const { points, restricted } of routes) {
    drawLine(points, restricted ? 4 : 2, restricted ? "#8b243b" : "#aca392", restricted ? [13, 8] : [], true);
  }
  for (const { points, active, restricted } of routes) {
    if (active && !restricted) drawLine(points, 5, "#145d60", [], true);
  }
  if (walk.shared) {
    const [, , bends] = streets.find(([from, to]) => from === "market" && to === "yard");
    drawLine([scenes.market.point, ...bends, scenes.yard.point], 5, "#145d60", [], true);
  }
  context.font = "bold 13px monospace";
  context.fillStyle = "#714534";
  context.fillText(ui.privateLane, 322, 357);
  context.fillStyle = "#45556e";
  context.font = "bold 16px Georgia";
  context.fillText(ui.north, 671, 33);
  drawLine([[677, 43], [677, 67]], 2, "#45556e");
  drawLine([[672, 50], [677, 43], [682, 50]], 2, "#45556e");
  context.save();
  context.translate(675, 235);
  context.rotate(Math.PI / 2);
  context.fillText(ui.river, 0, 0);
  context.restore();

  for (const id of places) {
    const { point: [x, y], name } = scenes[id];
    const here = id === walk.stop;
    drawLandmark(id, x, y);
    drawLine([[x, y - 20], [x, y - 5]], 2, "#8b735f");
    if (here) {
      const glow = context.createRadialGradient(x, y, 6, x, y, 28);
      glow.addColorStop(0, "#edb66cda");
      glow.addColorStop(1, "#edb66c00");
      context.fillStyle = glow;
      context.fillRect(x - 28, y - 28, 56, 56);
    }
    context.beginPath();
    context.arc(x, y, here ? 12 : 7, 0, Math.PI * 2);
    context.fillStyle = here ? "#a95126" : "#5b6474";
    context.fill();
    context.lineWidth = 3;
    context.strokeStyle = "#fcf8ed";
    context.stroke();
    if (here) {
      context.beginPath();
      context.moveTo(x + 5, y - 6);
      context.lineTo(x + 2, y + 6);
      context.lineTo(x - 1, y + 1);
      context.lineTo(x - 6, y);
      context.closePath();
      context.fillStyle = "#fff6df";
      context.fill();
    }
    context.font = "bold 22px Georgia";
    const label = id === home ? `★ ${name}` : name;
    const width = Math.min(context.measureText(label).width, 156);
    const left = Math.max(10, Math.min(x - width / 2, map.width - width - 10));
    context.fillStyle = here ? "#f8dfb9" : "#f7efe3";
    context.fillRect(left - 7, y + 15, width + 14, 28);
    context.fillStyle = "#292b38";
    context.fillText(label, left, y + 36, width);
  }
}

elements.help.onclick = () => elements.guide.showModal();
elements.guide.addEventListener("close", () => {
  if (pendingOpening) {
    pendingOpening = false;
    elements["opening-dialog"].showModal();
  } else {
    elements.help.focus();
  }
});
elements["opening-dialog"].addEventListener("close", () => elements["scene-title"].focus());
elements["ending-dialog"].addEventListener("close", () => elements["scene-title"].focus());
elements.reset.onclick = () => restart();
document.addEventListener("keydown", event => {
  if (elements.guide.open || elements["opening-dialog"].open || elements["ending-dialog"].open || event.altKey || event.ctrlKey || event.metaKey || event.repeat) return;
  const index = ["1", "2", "3"].indexOf(event.key);
  if (scenes[walk.location].choices?.[index]) choose(index);
});

for (const selector of languageSelectors) {
  selector.addEventListener("change", () => setLanguage(selector.value));
}
setLanguage(preferredLanguage());
restart(false);
elements.guide.showModal();
