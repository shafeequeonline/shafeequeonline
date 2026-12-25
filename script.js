// A small sample of codes; the full app has all 790.
const PLACES = {
  A: ["Augsburg", "Bavaria"],
  B: ["Berlin", "Berlin"],
  D: ["Düsseldorf", "North Rhine-Westphalia"],
  DD: ["Dresden", "Saxony"],
  F: ["Frankfurt am Main", "Hesse"],
  H: ["Hanover", "Lower Saxony"],
  HB: ["Bremen", "Bremen"],
  HD: ["Heidelberg", "Baden-Württemberg"],
  HH: ["Hamburg", "Hamburg"],
  K: ["Cologne", "North Rhine-Westphalia"],
  L: ["Leipzig", "Saxony"],
  M: ["Munich", "Bavaria"],
  N: ["Nuremberg", "Bavaria"],
  S: ["Stuttgart", "Baden-Württemberg"],
  WOB: ["Wolfsburg", "Lower Saxony"],
};
const FINDER = "https://kennzeichen-finder.mshafeequemsn.workers.dev/kennzeichen/";

const input = document.getElementById("code");
const place = document.getElementById("place");
const chips = [...document.querySelectorAll(".chips button")];

function lookUp() {
  const code = input.value.toUpperCase().replace(/[^A-ZÄÖÜ]/g, "");
  if (code !== input.value) input.value = code;
  chips.forEach((chip) => chip.setAttribute("aria-pressed", String(chip.textContent === code)));

  place.replaceChildren();
  if (!code) {
    place.textContent = "Try M, HH or WOB.";
  } else if (Object.hasOwn(PLACES, code)) {
    const [city, state] = PLACES[code];
    const name = document.createElement("strong");
    name.textContent = city;
    place.append(name, city === state ? " City state" : ` ${state}`);
  } else {
    const link = document.createElement("a");
    link.href = FINDER + encodeURIComponent(code.toLowerCase());
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = `Look up ${code} in the full app`;
    place.append(link);
  }
}

input.addEventListener("input", lookUp);
chips.forEach((chip) =>
  chip.addEventListener("click", () => {
    input.value = chip.textContent;
    lookUp();
  })
);
lookUp();

const copy = document.getElementById("copy");
if (navigator.clipboard) {
  copy.hidden = false;
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("mshafeequemsn@icloud.com");
      copy.textContent = "Email copied";
    } catch {
      copy.textContent = "Couldn’t copy";
    }
    setTimeout(() => (copy.textContent = "Copy email"), 2000);
  });
}

document.getElementById("year").textContent = new Date().getFullYear();
