"use strict";

const scenes = {
  station: {
    name: "Station", point: [103, 420], title: "Set a destination.",
    story: "You could still draw the kitchen from memory. The chipped blue tile, the window that stuck in rain. You pull out your phone and save the address under one word: Home.",
    gps: "Fastest route found via Garden Gate.",
    choices: [["Follow the fastest route", "gate"], ["Take the market sidewalk", "market"]],
  },
  gate: {
    name: "Garden Gate", point: [274, 412], title: "The street has a lock.",
    story: "The guide you remember called this a public lane. A guard points to the new fence. The lane is now maintained by the people whose names are already on his list.",
    gps: "Recalculating. The direct lane to Home requires a resident credential.",
    choices: [["Detour through the market", "market"], ["Apply for a visitor pass", "office"]],
  },
  office: {
    name: "Permit Office", point: [461, 427], title: "A simpler name.",
    story: "The kiosk flags the spacing in your name. The clerk offers to print the first syllable and asks you to leave your strongly scented lunch at the desk. This is the shortest route still available to you.",
    gps: "Temporary access available. Visiting permission expires at dusk.",
    choices: [["Accept the temporary pass", "porch", "pass"], ["Keep your name and take the sidewalk", "market"]],
  },
  market: {
    name: "Market", point: [130, 222], title: "Someone knows the way.",
    story: "Noor is folding the awning at the corner shop. She's lived above it for eleven years. Her building still uses a guest buzzer for her deliveries. She can walk you to the old house or introduce you to the people reopening the courtyard.",
    gps: "Two public routes available. Walking with Noor adds six minutes.",
    choices: [["Walk with Noor to the courtyard", "yard"], ["Ask Noor to show you the old house", "porch"]],
  },
  porch: {
    name: "Old Address", point: [538, 113], title: "You have arrived.",
    story: "The woman at the door brings out a chair and a cup of tea. The blue tile is gone. When you ask if you can stay past dusk, she takes the cup inside and says the spare room belongs to her daughter.",
    gps: "Destination reached. Access to stay is unavailable.",
    choices: [["Keep the address pinned", "pinned"], ["Bring the memory to the courtyard", "yard"]],
  },
  yard: {
    name: "Courtyard", point: [361, 203], title: "Who gets a key?",
    story: "The courtyard has a table and a roof. Noor and the neighbors are deciding whether the side gate should still close at six. A resident offers you their personal spare key. Noor asks if you'll help bring a shared access proposal to the vote.",
    gps: "Public passage ends at six. After-hours access depends on the key policy.",
    choices: [["Help propose shared keys and closing shifts", "shared", "shared"], ["Accept one resident's spare key", "spare"], ["Leave the pin at the old address", "pinned"]],
  },
  pinned: {
    name: "Old Address", title: "The pin stays.",
    story: "You keep the old address on your map. You can visit the porch when invited. When the door closes, you remember the kitchen exactly as it was this morning.",
    gps: "YOU · Visit by invitation. NOOR · Public sidewalk. COURTYARD · Residents after six.",
  },
  spare: {
    name: "Courtyard", title: "A key for one.",
    story: "You return after six and let yourself in. Noor waves from outside. Your neighbor can lend you their key but the residents still control who can have one.",
    gps: "YOU · Borrowed access. NOOR · Daytime access. GATE · Resident-controlled.",
  },
  shared: {
    name: "Courtyard", title: "A route worth keeping.",
    story: "The neighbors vote to try the proposal for a month. Noor puts her name down for Friday closings and hands you a second key. On your phone, the old address is still starred. You add the courtyard beside it.",
    gps: "YOU AND NOOR · Shared after-hours access for one month. GATE · Reviewed together at the next vote.",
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
  ["reset", "guide", "help", "map-status", "position", "scene-title", "narrative", "navigation", "choices", "log-count", "log"]
    .map(id => [id, document.getElementById(id)])
);

let walk;

function restart() {
  walk = { location: "station", log: [], pass: false, shared: false };
  render();
}

function choose([label, next, flag]) {
  const from = scenes[walk.location].name;
  if (flag) walk[flag] = true;
  walk.log.push(`${from} — ${label}.`);
  walk.location = next;
  render();
}

function render() {
  const scene = scenes[walk.location];
  elements.position.textContent = scene.choices ? `CURRENT STOP / ${scene.name}` : "WALK COMPLETE";
  elements["map-status"].textContent = walk.shared ? "SHARED ACCESS" : walk.pass ? "TEMPORARY PASS" : "PUBLIC ACCESS";
  elements["scene-title"].textContent = scene.title;
  elements.narrative.textContent = scene.story;
  elements.navigation.textContent = scene.gps;
  elements.choices.replaceChildren(...(scene.choices ?? [["Walk again"]]).map((choice, index) => {
    const button = document.createElement("button");
    const shortcut = document.createElement("kbd");
    button.type = "button";
    button.className = "choice";
    shortcut.textContent = scene.choices ? String(index + 1) : "↺";
    shortcut.setAttribute("aria-hidden", "true");
    button.append(choice[0], shortcut);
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
    restricted: (from === "gate" && to === "porch") || (from === "office" && to === "porch" && !walk.pass && !open.has("porch")),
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

  const current = places.find(id => scenes[id].name === scene.name);
  for (const id of places) {
    const { point: [x, y], name } = scenes[id];
    const here = id === current;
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
  map.setAttribute("aria-label", `Neighborhood map. You are at ${scene.name}. ${scene.gps}`);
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

restart();
elements.guide.showModal();
