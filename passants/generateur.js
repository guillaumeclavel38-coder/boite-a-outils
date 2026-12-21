// Copie de la logique de bosozoku-notes/workspace/2026-12-18_outils/generateur-passants.html.
// Garder les deux identiques : les listes et la consigne se modifient ici ET dans la page de Mr. Mak.

// Chaque ligne peut être modifiée ou complétée à la main.
// s : 'h' hommes, 'f' femmes, absent = les deux. min / max : âge.
const CORPULENCES = ['très mince', 'un peu rond(e)', 'trapu(e) et costaud(e)', 'petit(e) et menu(e)', 'grand(e) et élancé(e)', 'de taille moyenne avec un petit ventre', 'de corpulence moyenne', 'grand(e) et large d\'épaules'];
// Visages adultes et marqués, comme l'image de style : pas de « rond », « doux » ni « joues pleines » (visages trop mignons, essai du 17/12).
const VISAGES = ['visage long et anguleux', 'visage carré à la mâchoire forte', 'visage fin au menton pointu', 'pommettes hautes et joues creuses', 'visage large aux pommettes marquées', 'grand nez droit', 'nez légèrement busqué', 'petits yeux étroits et paupières lourdes', 'sourcils épais et droits', 'visage ovale à la mâchoire nette'];
// Pas de cheveux très courts pour les femmes : de loin, elles se lisent comme des hommes (essais des 12 et 17/12).
const COIFFURES = [
  { t: 'cheveux en brosse courte', s: 'h' },
  { t: 'raie sur le côté', s: 'h' },
  { t: 'cheveux courts coiffés en arrière', s: 'h' },
  { t: 'cheveux courts ondulés', },
  { t: 'cheveux épais avec une frange', s: 'h', max: 40 },
  { t: 'raie au milieu, cheveux courts', s: 'h', max: 45 },
  { t: 'crâne dégarni', s: 'h', min: 48 },
  { t: 'cheveux rasés très courts', s: 'h' },
  { t: 'carré court avec frange', s: 'f' },
  { t: 'carré court sans frange', s: 'f' },
  { t: 'cheveux permanentés courts', s: 'f', min: 24 },
  { t: 'petit chignon centré derrière la tête', s: 'f' },
  { t: 'coupe courte au bol', s: 'f' },
  { t: 'carré ondulé au-dessus des épaules', s: 'f' }
];
const HAUTS = [
  { t: 't-shirt uni {c}' },
  { t: 't-shirt à larges rayures {c} et blanc cassé' },
  { t: 't-shirt {c} avec une large bande blanche sur la poitrine', max: 60 },
  { t: 'polo {c}' },
  { t: 'chemise {c} à manches courtes' },
  { t: 'chemise hawaïenne {c} à grandes fleurs blanches' },
  { t: 'chemise à petits carreaux {c} et blanc, manches courtes' },
  { t: 'chemise de travail {c} à manches retroussées' },
  { t: 'débardeur blanc', s: 'h', min: 18 },
  { t: 'maillot de sport {c} à manches blanches', max: 45 },
  { t: 'chemisier {c} à petits pois blancs, manches courtes', s: 'f' },
  { t: 'chemisier {c} à petites fleurs, manches courtes', s: 'f' },
  { t: 'chemisier {c} sans manches', s: 'f' },
  { t: 'chemisier {c} à col rond et manches courtes', s: 'f' }
];
// Couleurs profondes et sourdes : pas de pastel (bleu ciel, corail, rose pâle...), trop loin du style du jeu.
const COULEURS_HAUT = [
  ['bleu pétrole', 'bleu'], ['bleu ardoise', 'bleu'], ['bleu denim', 'bleu'], ['ocre', 'jaune'], ['moutarde foncé', 'jaune'],
  ['brique', 'rouge'], ['rouge sombre', 'rouge'], ['bordeaux', 'rouge'], ['vert olive', 'vert'], ['vert mousse', 'vert'],
  ['prune', 'violet'], ['violet grisé', 'violet'], ['rouille', 'orange'], ['brun tabac', 'brun'],
  ['beige sable', 'clair'], ['gris chaud', 'gris']
];
// long : couvre la jambe jusqu'à la cheville. travail : accepte les bottes et les jika-tabi.
const BAS = [
  { t: 'pantalon droit {c}', long: true, travail: true },
  { t: 'pantalon à pinces {c}', long: true },
  { t: 'pantalon de travail {c} resserré aux chevilles', long: true, travail: true },
  { t: 'pantalon de chantier {c} large et resserré aux chevilles', long: true, travail: true, s: 'h', min: 18, max: 65 },
  { t: 'jean droit bleu clair', long: true, f: 'bleu', max: 65 },
  { t: 'pantacourt {c}', s: 'f' },
  { t: 'bermuda {c}' },
  { t: 'bermuda ample {c} au genou, les deux jambes bien séparées', s: 'f' },
  { t: 'bermuda en jean bleu clair', f: 'bleu', max: 45 },
  { t: 'short court {c}', s: 'h', min: 18, max: 45 }
];
const COULEURS_BAS = [
  ['gris moyen', 'gris'], ['gris chaud', 'gris'], ['beige sable', 'clair'], ['blanc cassé', 'clair'],
  ['bleu ardoise', 'bleu'], ['bleu-gris', 'bleu'], ['brun clair', 'brun'], ['brun moyen', 'brun'],
  ['vert olive', 'vert'], ['kaki', 'vert']
];
// Pas de tennis à enfiler, ballerines, sabots ni claquettes : dans les images, ils ressemblent à des pantoufles.
// long : seulement avec un pantalon long. ch : chaussettes ajoutées quand la cheville se voit.
const CHAUSSURES = [
  { t: 'mocassins en cuir brun à semelle foncée', ch: true }, { t: 'mocassins en cuir bordeaux à semelle foncée', ch: true },
  { t: 'baskets basses en cuir blanc à deux bandes velcro, grosse semelle en caoutchouc', ch: true },
  { t: 'baskets basses bleu marine à deux bandes velcro, grosse semelle blanche', ch: true },
  { t: 'baskets basses grises à deux bandes velcro, grosse semelle blanche', ch: true },
  { t: 'chaussures de ville en cuir brun à boucle sur le côté, semelle foncée', s: 'h', min: 22, long: true },
  { t: 'bottines en cuir brun à élastiques sur les côtés, semelle épaisse', long: true },
  { t: 'sandales en cuir brun à deux brides et semelle épaisse' },
  { t: 'sandales japonaises zori à semelle épaisse et lanières foncées' }, { t: 'geta en bois à lanières foncées' },
  { t: 'chaussures basses en cuir brun à bride, boucle et petit talon carré', s: 'f' },
  { t: 'chaussures basses en cuir blanc cassé à bride, boucle et petit talon carré', s: 'f' },
  { t: 'sandales en cuir brun à brides croisées et petit talon carré', s: 'f' },
  { t: 'bottes en caoutchouc vertes, pantalon rentré dedans', travail: true },
  { t: 'bottes en caoutchouc blanches, pantalon rentré dedans', travail: true },
  { t: 'chaussures de chantier montantes jika-tabi bleues à semelle en caoutchouc', travail: true, s: 'h', min: 18 }
];
// 1 à 3 passants sur 4 portent une ceinture (au moins 1 dès 2 passants, jamais tous). Teintes discrètes : une ceinture rouge ou blanche attire trop l'œil.
const CEINTURES = ['ceinture en cuir marron', 'ceinture en cuir brun foncé', 'ceinture en cuir fauve', 'ceinture tressée marron', 'ceinture en toile beige', 'ceinture en toile kaki'];
const SANS_CEINTURE = 'sans ceinture';
// Population du Japon au 1er juillet 1988, en milliers, âge par âge de 16 à 80 ans (ONU, World Population Prospects 2022).
// Le creux à 22 ans est réel : peu de naissances en 1966, année du « cheval de feu ».
const AGE_MIN = 16;
const POP_1988 = [2012, 1953, 1903, 1855, 1854, 1905, 1409, 1774, 1716, 1647, 1595, 1563, 1569, 1590, 1605, 1509, 1579, 1633, 1633, 1695, 1810, 1916, 2070, 2390, 2443, 2356, 1717, 1536, 1806, 1871, 1898, 1912, 1766, 1548, 1567, 1654, 1693, 1657, 1600, 1576, 1561, 1527, 1473, 1433, 1395, 1363, 1337, 1266, 1170, 1079, 1008, 943, 944, 821, 786, 778, 769, 735, 718, 678, 650, 599, 549, 509, 454];
const somme = l => l.reduce((x, y) => x + y, 0);
const AGE_MOYEN_1988 = somme(POP_1988.map((p, i) => p * (AGE_MIN + i))) / somme(POP_1988);
// Tranches du compteur ; leur part de la population de 1988 vient de POP_1988.
const TRANCHES = [[16, 24], [25, 39], [40, 54], [55, 64], [65, 80]].map(([a, b]) => {
  const poids = POP_1988.slice(a - AGE_MIN, b - AGE_MIN + 1);
  return { a, b, poids, part: somme(poids) / somme(POP_1988) };
});
// Phrases qui ont corrigé les défauts du 2e tirage (18/12). En anglais, à recopier telles quelles ; ajoutées seulement aux passants concernés.
const precisions = (p, corps, coiffure, chaussures) => [
  corps.includes('petit ventre') && 'Small round belly that clearly fills the front of the top and rests above the waistband, soft untrained arms and chest, not athletic.',
  p.s === 'f' && `Must read clearly as a woman at first glance, even from far away: feminine face, thin arched eyebrows, softer jaw, slender neck${p.age >= 20 ? ', fuller lips' : ''}.`,
  p.age >= 50 && `Clearly looks ${p.age}, not younger: crow's feet and lines from nose to mouth.`,
  p.age >= 45 && p.age < 62 && !/dégarni|rasés/.test(coiffure) && 'Wide gray streaks at both temples and gray strands through the hair.',
  coiffure.includes('chignon') && 'One small bun exactly centered behind the top of the head, nothing on the side of the head.',
  chaussures.includes('geta') && 'Straps over the toes only, bare heels, nothing around the ankles.'
].filter(Boolean).join(' ');

const hasard = n => Math.floor(Math.random() * n);
// Indice tiré au hasard, en proportion des poids donnés.
const pondere = poids => { let r = Math.random() * somme(poids), i = 0; while (i < poids.length - 1 && (r -= poids[i]) >= 0) i++; return poids[i] > 0 ? i : poids.findIndex(p => p > 0); };
// Tranche de chaque passant : au hasard, en proportion du retard de chaque tranche sur 1988, compte tenu des passants déjà tirés.
// Une tranche en avance n'est pas tirée ; au fil des tirages, le compteur rejoint la population réelle.
function tranches(compte, n) {
  const c = [...compte.tranches], res = [];
  for (let k = 1; k <= n; k++) {
    const i = pondere(TRANCHES.map((t, j) => Math.max(0, t.part * (compte.total + k) - c[j])));
    c[i]++; res.push(i);
  }
  return res;
}
const COMPTE_VIDE = () => ({ total: 0, sommeAges: 0, tranches: TRANCHES.map(() => 0) });
const melange = l => { const r = [...l]; for (let i = r.length - 1; i > 0; i--) { const j = hasard(i + 1); [r[i], r[j]] = [r[j], r[i]]; } return r; };
const accord = (t, s) => s === 'f' ? t.replace(/\(e\)/g, 'e') : t.replace(/\(e\)/g, '');
const convient = (o, p) => (!o.s || o.s === p.s) && (!o.min || p.age >= o.min) && (!o.max || p.age <= o.max);

// n : nombre de passants, de 1 à 4. Âges selon 1988 et le compteur ; hommes et femmes aussi équilibrés que possible.
function tirer(anciens = [], n = 4, compte = COMPTE_VIDE()) {
  const lesTranches = tranches(compte, n);
  for (let essai = 0; essai < 500; essai++) {
    const pris = new Set(), familles = new Set();
    const choisir = (liste, p, test = () => true) => {
      const o = melange(liste).find(x => !pris.has(x.t) && convient(x, p) && test(x));
      if (o) pris.add(o.t);
      return o;
    };
    const alterne = melange(['h', 'f']);
    const sexes = melange(Array.from({ length: n }, (_, i) => alterne[i % 2]));
    const ages = lesTranches.map(i => ({ i, age: TRANCHES[i].a + pondere(TRANCHES[i].poids) })).sort((x, y) => x.age - y.age);
    const corps = melange(CORPULENCES), visages = melange(VISAGES);
    const nb = n === 1 ? hasard(2) : 1 + hasard(n - 1);
    const tailles = melange([...melange(CEINTURES).slice(0, nb), ...Array(n - nb).fill(SANS_CEINTURE)]);
    const gens = ages.map(({ i: tranche, age }, i) => {
      const p = { s: sexes[i], age };
      const coiffure = choisir(COIFFURES, p), haut = choisir(HAUTS, p), bas = choisir(BAS, p);
      if (!coiffure || !haut || !bas) return null;
      const ch = melange(COULEURS_HAUT).find(c => !familles.has(c[1]));
      const famH = haut.t.includes('{c}') ? ch[1] : 'clair';
      if (haut.t.includes('{c}')) familles.add(ch[1]);
      const cb = melange(COULEURS_BAS).find(c => !pris.has('bas ' + c[0]) && c[1] !== famH);
      if (!cb || (bas.f && bas.f === famH)) return null;
      if (bas.t.includes('{c}')) pris.add('bas ' + cb[0]);
      const chaussures = choisir(CHAUSSURES, p, x => (!x.travail || bas.travail) && (!x.long || bas.long));
      if (!chaussures) return null;
      const cheveux = p.age < 45 ? 'noirs' : p.age < 62 ? 'noirs avec un peu de gris' : p.age < 72 ? 'gris' : 'blancs';
      const tenue = haut.t.replace('{c}', ch[0]) + ', ' + bas.t.replace('{c}', cb[0]);
      return {
        cle: tenue, tranche, age,
        precisions: precisions(p, corps[i], coiffure.t, chaussures.t),
        texte: `${p.s === 'f' ? 'femme' : 'homme'} de ${p.age} ans, ${accord(corps[i], p.s)}, ${visages[i]}, ${coiffure.t} (cheveux ${cheveux}), ${tenue}, ${tailles[i]}, ${chaussures.t}${chaussures.ch && !bas.long ? ', chaussettes blanches courtes' : ''}.`
      };
    });
    if (gens.every(Boolean) && !gens.some(g => anciens.includes(g.cle))) return gens;
  }
  throw new Error('Aucun tirage possible');
}

// Consigne du 18/12, corrigée le 21/12 : proportions propres à chaque personne, mains à la bonne taille (essai réussi sur un homme trapu et une femme de 74 ans). La garder en anglais.
const CONSIGNE = `Use the reference image as the exact model for the drawing style, coloring, edges, A-pose, direction of the hands and feet, framing and plain gray background, but never for the body. Replace the person completely with the one described above: different face, age, build, body proportions, hairstyle, clothes, colors and shoes. Do not keep the T-shirt, trousers, shoes, hair, face, body shape or hand size of the reference. BODY PROPORTIONS, very important: true anatomy of this exact person, like a real person in a photograph, not a fashion figure and not a heroic manga figure. Total height: about 7 heads for average and tall adults, 6.5 for short, round or stocky people and after 65. Legs from crotch to soles a little less than half of the total height. HANDS IN PROPORTION: from wrist to middle fingertip each hand is as long as the face from chin to hairline, never longer; wrists narrower than the palms, forearms never heavier than the upper arms. Women and elderly people have small slim hands and slim forearms; men have a man's shoulders, chest and narrow hips, and slightly broader hands. POSTURE: upright, straight back, neck vertical and clearly visible, head directly above the shoulders. EDGES: painted without line art, every edge, fold, seam, pocket, finger and collar is shown only by a darker tone of its own local color. No black or dark gray outline anywhere. Only the eyes, eyebrows, nostrils and mouth line are dark and sharp. LEGS AND FEET: legs are parallel vertical columns with a clear strip of background between them. Both feet point straight at the camera, perfectly parallel, each shoe seen exactly from the front, strongly foreshortened, not duck feet. ARMS AND HANDS: symmetrical A-pose, arms straight at 45 degrees, wide empty space between arms and torso, back of the hands toward the viewer, all five fingers straight, fanned apart and visible, thumbs on the inner side. Palms never face the viewer. FACE: gritty 1990s Japanese seinen OVA anime, adult realistic proportions, narrow eyes with heavy upper eyelids and small irises, long well-defined nose, marked cheekbones, clean jaw. Gentle, calm, ordinary expression, soft relaxed eyebrows, not angry, not a thug. No big round eyes, no baby face. AGE AND BUILD: both must be obvious at first glance. From 50 years old, clear wrinkles around the eyes and mouth and visible gray hair; from 65, deep wrinkles and thinner neck and arms. Thin, stout, stocky or broad bodies keep a clearly different silhouette. CLOTHES: exactly as described, summer 1988, top neatly tucked in, close to the body, few folds, nothing hanging, no bag, no jewelry, no glasses, no logo, no text. A belt only if the description gives one. SHOES: real outdoor footwear, solid, with a thick sole in a different color. Never slippers, no laces. COLORS: deep, muted and slightly warm, never pastel, never bright, no black garment. SHADING: flat cel-shaded colors with a few light single-tone crisp shadows, no dark shadow under the chin, nose or hair. VIEW: strict orthographic front view, full body from head to feet, centered, nothing cropped, no floor, no cast shadow.`;

// Le texte pour 4 passants est celui essayé dans Tripo ; de 1 à 3, seuls les nombres et les accords changent.
const prompt = gens => {
  const n = gens.length, un = n === 1;
  return `Crée ${un ? '1 passant pour mon jeu : 1 image, un seul personnage' : `${n} passants pour mon jeu : ${n} images séparées, un seul personnage par image`}. Aucun modèle 3D.

RÉGLAGES : ${un ? '1 bloc « Generate Image », relié' : `${n} blocs « Generate Image », chacun relié`} à reference_passant.png et à aucune autre image. Modèle GPT Image 2.5, format 3:4, 1 image par bloc.

${un ? "LE PASSANT : un habitant japonais ordinaire d'une ville du bord de mer, à l'été 1988. Traduis la description" : `LES ${n} PASSANTS : des habitants japonais ordinaires d'une ville du bord de mer, à l'été 1988. Traduis chaque description`} en anglais sans rien enlever, ajouter ni changer. Les phrases déjà en anglais sont à recopier mot pour mot.
${gens.map((g, i) => `${'ABCD'[i]} : ${g.texte}${g.precisions ? ' ' + g.precisions : ''}`).join('\n')}

CONSIGNE DE ${un ? "L'IMAGE" : 'CHAQUE IMAGE'} : la description du passant, puis tout le texte anglais ci-dessous, recopié mot pour mot, sans le résumer ni le raccourcir. Fais une seule image par passant : ne relance et ne refais aucune image de toi-même.
"${CONSIGNE}"`;
};
