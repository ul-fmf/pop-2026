// Nariše sliko v GeoGebri in jo izvozi kot .svg in .ggb (navodila v CLAUDE.md, razdelek »Slike«).
//
// Uporaba:
//   node orodja/geogebra-izvoz.mjs <pot/brez/koncnice> "<ukaz 1>" "<ukaz 2>" ...
// Primer:
//   node orodja/geogebra-izvoz.mjs naloge/koordinatni-sistem/slike/tocke-trikotnik-ploscina \
//     "A = (-3, -1)" "B = (3, -1)" "C = (1, 3)" "t = Polygon(A, B, C)"
//
// Neobvezno: --okno=xmin,xmax,ymin,ymax (privzeto -5.5,5.5,-5.5,5.5).
// Skripta odpre spletno GeoGebro (geogebra.org) v Chromu brez okna, zato potrebuje internet,
// Google Chrome in knjižnico puppeteer-core (enkrat: cd orodja && npm install).
import puppeteer from "puppeteer-core";
import fs from "node:fs";

const argumenti = process.argv.slice(2);
const moznosti = argumenti.filter((a) => a.startsWith("--"));
const [cilj, ...ukazi] = argumenti.filter((a) => !a.startsWith("--"));
if (!cilj || ukazi.length === 0) {
  console.error('Uporaba: node orodja/geogebra-izvoz.mjs <pot/brez/koncnice> "<ukaz>" ...');
  process.exit(1);
}

// Enoten videz vseh slik. Okno naj ima enak razpon na obeh oseh, sicer enota ni enako dolga.
const nastavitve = { sirina: 480, visina: 480, okno: [-5.5, 5.5, -5.5, 5.5] };
const okno = moznosti.find((m) => m.startsWith("--okno="));
if (okno) nastavitve.okno = okno.slice(7).split(",").map(Number);
const [xmin, xmax, ymin, ymax] = nastavitve.okno;
const razmerje = (xmax - xmin) / (ymax - ymin);
nastavitve.visina = Math.round(nastavitve.sirina / razmerje);

const chrome = {
  darwin: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  win32: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  linux: "/usr/bin/google-chrome",
}[process.platform];

const brskalnik = await puppeteer.launch({ executablePath: chrome, headless: true });
try {
  const stran = await brskalnik.newPage();
  await stran.setContent(`<html><body><div id="ggb"></div>
<script src="https://www.geogebra.org/apps/deployggb.js"></script></body></html>`);
  await stran.waitForFunction(() => typeof GGBApplet !== "undefined", { timeout: 60000 });
  await stran.evaluate((n) => {
    new GGBApplet({
      appName: "classic", width: n.sirina, height: n.visina,
      showToolBar: false, showAlgebraInput: false, showMenuBar: false,
      perspective: "G", language: "sl",
      appletOnLoad: () => { window.ggbPripravljen = true; },
    }, true).inject("ggb");
  }, nastavitve);
  await stran.waitForFunction(() => window.ggbPripravljen, { timeout: 120000 });

  const rezultat = await stran.evaluate(async (n, ukazi) => {
    const g = window.ggbApplet;
    g.setAxesVisible(true, true);
    g.setGridVisible(true);
    g.setAxisLabels(1, "x", "y");
    g.setCoordSystem(...n.okno);
    // Mreža in oznake na oseh na vsako enoto, mreža brez pomožnih črt.
    g.setXML(g.getXML()
      .replace(/gridType="\d+"/, 'gridType="0"')
      .replace(/(<axis id="[01]")/g, '$1 tickDistance="1"')
      .replace(/<lineStyle /, '<grid distX="1" distY="1" distTheta="0.5235987755982988"/>\n<lineStyle '));
    const napake = [];
    for (const u of ukazi) if (!g.evalCommand(u)) napake.push(u);
    for (const o of g.getAllObjectNames()) {
      const tip = g.getObjectType(o);
      if (tip === "point") {
        g.setColor(o, 0, 0, 0);
        g.setPointSize(o, 4);
        g.setLabelVisible(o, true);
        g.setLabelStyle(o, 0); // samo ime točke
      } else if (tip === "triangle" || tip === "polygon") {
        g.setColor(o, 0, 80, 160);
        g.setFilling(o, 0.15);
        g.setLabelVisible(o, false);
      } else {
        // daljice, premice, grafi funkcij ...
        g.setColor(o, 0, 80, 160);
        g.setLineThickness(o, 5);
        g.setLabelVisible(o, false);
      }
    }
    const svg = await new Promise((r) => g.exportSVG(r));
    return { svg, ggb: g.getBase64(), napake };
  }, nastavitve, ukazi);

  if (rezultat.napake.length) {
    console.error("GeoGebra ni razumela ukazov:", rezultat.napake);
    process.exitCode = 1;
  } else {
    fs.writeFileSync(`${cilj}.svg`, rezultat.svg);
    fs.writeFileSync(`${cilj}.ggb`, Buffer.from(rezultat.ggb, "base64"));
    console.log(`Shranjeno: ${cilj}.svg, ${cilj}.ggb`);
  }
} finally {
  await brskalnik.close();
}
