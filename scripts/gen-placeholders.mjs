// Dev utility: generates elegant SVG placeholder images for seed content.
// Run with: node scripts/gen-placeholders.mjs
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();

const PALETTE = ["#efe8dd", "#e7ded0", "#ede3d6", "#e3dccf", "#eee6da", "#e8e0d3"];

function hash(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return h;
}

function categoryImage(name) {
  const bg = PALETTE[hash(name) % PALETTE.length];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 1200 900">
  <rect width="1200" height="900" fill="${bg}"/>
  <rect x="40" y="40" width="1120" height="820" fill="none" stroke="#1c1c1c" stroke-width="1" opacity="0.35"/>
  <circle cx="600" cy="380" r="150" fill="none" stroke="#1c1c1c" stroke-width="1.5" opacity="0.5"/>
  <text x="600" y="700" font-family="Georgia, 'Times New Roman', serif" font-size="46" letter-spacing="2" fill="#1c1c1c" text-anchor="middle">${escapeXml(name)}</text>
  <text x="600" y="750" font-family="Georgia, serif" font-size="18" letter-spacing="6" fill="#6b6459" text-anchor="middle">TCM DECO</text>
</svg>`;
}

function productImage(name, seed) {
  const bg = PALETTE[hash(seed) % PALETTE.length];
  const rot = (hash(seed) % 7) - 3;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1000" viewBox="0 0 1000 1000">
  <rect width="1000" height="1000" fill="${bg}"/>
  <g transform="rotate(${rot} 500 460)">
    <rect x="300" y="260" width="400" height="400" fill="none" stroke="#1c1c1c" stroke-width="1.5" opacity="0.55"/>
    <ellipse cx="500" cy="460" rx="140" ry="170" fill="none" stroke="#1c1c1c" stroke-width="1" opacity="0.4"/>
  </g>
  <text x="500" y="770" font-family="Georgia, 'Times New Roman', serif" font-size="34" letter-spacing="1" fill="#1c1c1c" text-anchor="middle">${escapeXml(name)}</text>
  <text x="500" y="810" font-family="Georgia, serif" font-size="15" letter-spacing="5" fill="#6b6459" text-anchor="middle">TCM DECO</text>
</svg>`;
}

function reviewPhoto(clientName, seed) {
  const bg = PALETTE[(hash(seed) + 2) % PALETTE.length];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800">
  <rect width="800" height="800" fill="${bg}"/>
  <rect x="60" y="60" width="680" height="680" fill="none" stroke="#1c1c1c" stroke-width="1" opacity="0.3"/>
  <g opacity="0.55" stroke="#1c1c1c" stroke-width="1.5" fill="none">
    <rect x="330" y="360" width="140" height="100" rx="8"/>
    <circle cx="400" cy="410" r="30"/>
    <rect x="380" y="345" width="40" height="18" rx="3"/>
  </g>
  <text x="400" y="540" font-family="Georgia, serif" font-size="24" fill="#1c1c1c" text-anchor="middle">Photo envoyee par ${escapeXml(clientName)}</text>
  <text x="400" y="575" font-family="Georgia, serif" font-size="14" letter-spacing="4" fill="#6b6459" text-anchor="middle">CLIENT TCM DECO</text>
</svg>`;
}

function escapeXml(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

async function main() {
  const categories = [
    ["miroirs", "Miroirs"],
    ["luminaires", "Luminaires"],
    ["vases-objets", "Vases & Objets"],
    ["meubles-appoint", "Meubles d'appoint"],
    ["textile-coussins", "Textile & Coussins"],
  ];

  const products = [
    ["miroir-soleil-laiton", "Miroir Soleil Laiton"],
    ["miroir-arche-noir", "Miroir Arche Noir"],
    ["lampadaire-arc-beige", "Lampadaire Arc Beige"],
    ["suspension-rotin-lune", "Suspension Rotin Lune"],
    ["vase-ceramique-organique", "Vase Ceramique Organique"],
    ["set-bougies-albatre", "Set de Bougies Albatre"],
    ["table-basse-travertin", "Table Basse Travertin"],
    ["console-bois-naturel", "Console Bois Naturel"],
    ["coussin-lin-terracotta", "Coussin Lin Terracotta"],
    ["plaid-laine-chine", "Plaid Laine Chine"],
  ];

  const reviewClients = [
    "Sara", "Yassine", "Imane", "Omar", "Salma", "Mehdi", "Nour", "Adam", "Lina", "Rayan",
    "Khadija", "Hamza", "Douae", "Youssef", "Chaimae", "Anas", "Meryem", "Ilyas", "Hajar", "Amine",
  ];

  const catDir = path.join(ROOT, "public", "categories");
  const prodDir = path.join(ROOT, "public", "products");
  const revDir = path.join(ROOT, "public", "reviews");
  await mkdir(catDir, { recursive: true });
  await mkdir(prodDir, { recursive: true });
  await mkdir(revDir, { recursive: true });

  for (const [slug, name] of categories) {
    await writeFile(path.join(catDir, `${slug}.svg`), categoryImage(name), "utf-8");
  }

  let reviewIdx = 0;
  for (const [slug, name] of products) {
    for (let i = 1; i <= 3; i++) {
      await writeFile(
        path.join(prodDir, `${slug}-${i}.svg`),
        productImage(name, `${slug}-${i}`),
        "utf-8"
      );
    }
    for (let r = 1; r <= 2; r++) {
      const client = reviewClients[reviewIdx % reviewClients.length];
      reviewIdx++;
      await writeFile(
        path.join(revDir, `${slug}-${r}.svg`),
        reviewPhoto(client, `${slug}-${r}`),
        "utf-8"
      );
    }
  }

  console.log("Placeholders generated.");
}

main();
