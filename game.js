"use strict";

const scenes = {
  station: {
    name: "Station", point: [103, 420],
    purpose: "Start your walk to the house you remember as Home.",
    rule: "The station is public. You don't need a pass to leave.",
    story: "You remember the chipped blue tile in the kitchen. You save the old address as Home and check the map.",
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
    story: "The owner brings out a chair and a cup of tea. The blue tile is gone, and the spare room belongs to her daughter.",
    choices: [
      ["End here and keep the old address", "pinned", "Keep the house marked as Home on your map."],
      ["Go to the Courtyard", "yard", "Find out who can use the neighborhood's shared space."],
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
      ["End here and keep the old address", "pinned", "Leave the courtyard access rules as they are."],
    ],
  },
  pinned: {
    title: "The old address stays pinned.",
    story: "You keep the old address on your map. You can visit the porch when invited. When the door closes, you remember the kitchen exactly as it was this morning.",
    gps: "You can visit the Old House by invitation. Anyone can use the Courtyard before 6 p.m. Only key holders can enter after that.",
  },
  spare: {
    title: "You have a borrowed key.",
    story: "You return after six and let yourself in. Noor waves from outside. Your neighbor can lend you their key but the residents still control who can have one.",
    gps: "You can enter after 6 p.m. with the borrowed key. Noor can enter during public hours.",
  },
  shared: {
    title: "You and Noor share access.",
    story: "The neighbors vote to try the proposal for a month. Noor puts her name down for Friday closings and hands you a second key. On your phone, the old address is still starred. You add the courtyard beside it.",
    gps: "You and Noor can enter after 6 p.m. for one month. The neighbors will review the rules together.",
  },
};

const places = Object.keys(scenes).filter(id => scenes[id].point);
const streets = [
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
  ["reset", "guide", "help", "map-status", "position", "scene-title", "purpose", "narrative", "rule-label", "navigation", "choices-title", "choices", "place-list", "log-count", "log"]
    .map(id => [id, document.getElementById(id)])
);

let walk;

function restart() {
  walk = { location: "station", stop: "station", log: [], pass: false, shared: false };
  render();
}

function choose([label, next, , flag]) {
  const from = scenes[walk.location].name;
  if (flag) walk[flag] = true;
  walk.log.push(`${from} — ${label}.`);
  walk.location = next;
  if (scenes[next].point) walk.stop = next;
  render();
}

function render() {
  const scene = scenes[walk.location];
  const ended = !scene.choices;
  elements.position.textContent = ended ? "WALK COMPLETE" : "YOU ARE HERE";
  elements["map-status"].textContent = walk.shared ? "Shared keys approved" : walk.pass ? "Visitor pass issued" : "No visitor pass";
  elements["scene-title"].textContent = ended ? scene.title : scene.name;
  elements.purpose.textContent = scene.purpose ?? "";
  elements.purpose.hidden = ended;
  elements.narrative.textContent = scene.story;
  elements["rule-label"].textContent = ended ? "Who can enter now" : "Access rule";
  elements.navigation.textContent = ended ? scene.gps : scene.rule;
  elements["choices-title"].hidden = ended;
  elements.choices.replaceChildren(...(scene.choices ?? [["Walk again"]]).map((choice, index) => {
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
    button.onclick = scene.choices ? () => choose(choice) : () => restart();
    return button;
  }));
  elements["log-count"].textContent = `(${walk.log.length})`;
  const entries = walk.log.length ? walk.log : ["Your walk begins at the station."];
  elements.log.replaceChildren(...entries.map(entry => {
    const item = document.createElement("li");
    item.textContent = entry;
    return item;
  }));
  drawMap(scene);
  elements["scene-title"].focus();
}

function drawLine(points, width, color, dash = []) {
  context.beginPath();
  context.setLineDash(dash);
  context.lineWidth = width;
  context.strokeStyle = color;
  context.lineJoin = "round";
  context.lineCap = "round";
  points.forEach(([x, y], index) => {
    if (index) context.lineTo(x, y);
    else context.moveTo(x, y);
  });
  context.stroke();
  context.setLineDash([]);
}

function drawMap(scene) {
  if (!context) return;
  context.clearRect(0, 0, map.width, map.height);
  drawLine([[642, -10], [625, 110], [657, 234], [628, 365], [682, 545]], 87, "#b9cbc3");
  context.fillStyle = "#d6d2bd";
  for (let x = 33; x < 600; x += 54) {
    for (let y = 31; y < 510; y += 49) {
      context.fillRect(x, y, 42, 37);
    }
  }
  const open = new Set(scene.choices?.map(([, target]) => target));
  const routes = streets.map(([from, to, bends]) => ({
    points: [scenes[from].point, ...bends, scenes[to].point],
    active: (from === walk.location && open.has(to)) || (to === walk.location && open.has(from)),
    restricted: (from === "gate" && to === "porch") || (from === "office" && to === "porch" && !walk.pass),
  }));
  for (const { points, active, restricted } of routes) {
    drawLine(points, 15, "#fbf7ea");
    drawLine(points, 3, restricted ? "#a33d26" : "#a7a593", restricted ? [5, 7] : []);
    if (active && !restricted) drawLine(points, 6, "#315744");
  }
  drawLine([[319, 128], [440, 128], [440, 384], [319, 384]], 3, "#a33d26", [5, 6]);
  if (walk.shared) drawLine([scenes.market.point, ...streets[6][2], scenes.yard.point], 6, "#315744");
  context.font = "bold 13px monospace";
  context.fillStyle = "#714534";
  context.fillText("PRIVATE LANE", 322, 357);
  context.fillStyle = "#456a60";
  context.save();
  context.translate(675, 235);
  context.rotate(Math.PI / 2);
  context.fillText("RIVER", 0, 0);
  context.restore();

  for (const id of places) {
    const { point: [x, y], name } = scenes[id];
    const here = id === walk.stop;
    context.beginPath();
    context.arc(x, y, here ? 12 : 8, 0, Math.PI * 2);
    context.fillStyle = here ? "#a33d26" : "#315744";
    context.fill();
    context.lineWidth = 3;
    context.strokeStyle = "#fcf8ed";
    context.stroke();
    context.font = "bold 18px system-ui";
    const width = context.measureText(name).width;
    context.fillStyle = "#fcf8ed";
    context.fillRect(x - 7, y + 15, width + 14, 26);
    context.fillStyle = "#242a24";
    context.fillText(name, x, y + 34);
  }
  map.setAttribute("aria-label", `Neighborhood map. You are at ${scenes[walk.stop].name}. ${scene.rule ?? scene.gps}`);
}

elements.help.onclick = () => elements.guide.showModal();
elements.guide.addEventListener("close", () => elements.help.focus());
elements.reset.onclick = () => restart();
document.addEventListener("keydown", event => {
  if (elements.guide.open || event.altKey || event.ctrlKey || event.metaKey || event.repeat) return;
  const index = ["1", "2", "3"].indexOf(event.key);
  const choice = scenes[walk.location].choices?.[index];
  if (choice) choose(choice);
});

elements["place-list"].replaceChildren(...places.flatMap(id => {
  const { name, purpose, rule } = scenes[id];
  const term = document.createElement("dt");
  const description = document.createElement("dd");
  term.textContent = name;
  description.textContent = `${purpose} ${rule}`;
  return [term, description];
}));

restart();
elements.guide.showModal();
