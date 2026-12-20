// Page du générateur : tirage, copie, historique et partage. La logique du tirage est dans generateur.js.
(() => {
  const $ = id => document.getElementById(id);
  const HIST = 'historique-passants', MAX_HIST = 15;
  const lireJson = (cle, defaut) => { try { return JSON.parse(localStorage.getItem(cle)) ?? defaut; } catch { return defaut; } };
  const ecrireJson = (cle, v) => { try { localStorage.setItem(cle, JSON.stringify(v)); } catch {} };
  const dateCourte = t => new Date(t).toLocaleString('fr-FR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });

  const etat = (texte, genre) => { $('etat').textContent = texte; $('etat').className = genre || ''; };

  async function copier(texte) {
    try { await navigator.clipboard.writeText(texte); return true; } catch {}
    const t = $('texte'); t.value = texte; t.removeAttribute('readonly'); t.select(); t.setSelectionRange(0, texte.length);
    let ok = false; try { ok = document.execCommand('copy'); } catch {}
    t.setAttribute('readonly', ''); return ok;
  }
  const annoncerCopie = ok => ok
    ? etat('Copié : colle-le dans Tripo.', 'ok')
    : etat('Copie refusée : appuie longuement dans le texte, « Tout sélectionner », puis « Copier ».', 'erreur');

  function afficher(tirage) {
    $('liste').replaceChildren(...tirage.passants.map(t => { const li = document.createElement('li'); li.textContent = t; return li; }));
    $('texte').value = tirage.prompt;
    $('recopier').disabled = false;
  }

  function dessinerHistorique() {
    const h = lireJson(HIST, []), zone = $('historique');
    if (!h.length) return;
    zone.replaceChildren(...h.map((t, i) => {
      const d = document.createElement('details');
      const s = document.createElement('summary');
      s.textContent = `${dateCourte(t.date)}${i === 0 ? ' (dernier)' : ''} : ${t.passants.map(p => p.split(',')[0]).join(', ')}`;
      const ol = document.createElement('ol');
      ol.append(...t.passants.map(p => { const li = document.createElement('li'); li.textContent = p; return li; }));
      const r = document.createElement('div'); r.className = 'rangee';
      const b = document.createElement('button'); b.type = 'button'; b.textContent = 'Copier ce prompt';
      b.onclick = async () => { afficher(t); annoncerCopie(await copier(t.prompt)); scrollTo({ top: 0, behavior: 'smooth' }); };
      r.append(b); d.append(s, ol, r); return d;
    }));
  }

  // Nombre de passants choisi, retenu pour la prochaine fois.
  const nombre = () => +document.querySelector('input[name=nombre]:checked').value;
  const libelle = () => { const n = nombre(); $('tirer').textContent = `Tirer ${n} passant${n > 1 ? 's' : ''} et copier`; };
  const n0 = lireJson('nombre-passants', 4);
  const r0 = document.querySelector(`input[name=nombre][value="${n0}"]`); if (r0) r0.checked = true;
  libelle();
  $('nombre').addEventListener('change', () => { libelle(); ecrireJson('nombre-passants', nombre()); });

  // Compteur des âges déjà tirés sur ce téléphone : le tirage complète les tranches en retard sur 1988.
  const lireCompte = () => { const c = lireJson('compteur-ages', null); return c && c.tranches && c.tranches.length === TRANCHES.length ? c : COMPTE_VIDE(); };
  let compte = lireCompte();
  const pc = x => `${Math.round(x * 100)} %`;
  function dessinerCompteur() {
    const moy = Math.round(AGE_MOYEN_1988);
    $('moyenne').textContent = compte.total
      ? `${compte.total} passant${compte.total > 1 ? 's' : ''} tiré${compte.total > 1 ? 's' : ''}, âge moyen ${Math.round(compte.sommeAges / compte.total)} ans (Japon 1988, de 16 à 80 ans : ${moy} ans).`
      : `Aucun passant tiré pour l'instant. Âge moyen au Japon en 1988, de 16 à 80 ans : ${moy} ans.`;
    $('compteur').replaceChildren(...TRANCHES.map((t, i) => {
      const li = document.createElement('li'), part = compte.total ? compte.tranches[i] / compte.total : 0;
      const nom = document.createElement('span'); nom.textContent = `${t.a} à ${t.b} ans`;
      const chiffres = document.createElement('span'); chiffres.className = 'chiffres';
      chiffres.textContent = `${compte.tranches[i]} tiré${compte.tranches[i] > 1 ? 's' : ''} (${pc(part)}) · 1988 : ${pc(t.part)}`;
      const piste = document.createElement('div'), tires = document.createElement('div'), cible = document.createElement('div');
      piste.className = 'piste'; tires.className = 'tires'; cible.className = 'cible';
      tires.style.width = `${Math.min(100, part / 0.4 * 100)}%`; cible.style.left = `${t.part / 0.4 * 100}%`;
      piste.append(tires, cible); li.append(nom, chiffres, piste);
      return li;
    }));
  }
  $('zero').addEventListener('click', () => {
    if (!confirm('Remettre le compteur des âges à zéro ?')) return;
    compte = COMPTE_VIDE(); ecrireJson('compteur-ages', compte); dessinerCompteur();
  });

  $('tirer').addEventListener('click', () => {
    const anciens = lireJson('tenues', []);
    const gens = tirer(anciens, nombre(), compte);
    gens.forEach(g => { compte.total++; compte.sommeAges += g.age; compte.tranches[g.tranche]++; });
    ecrireJson('compteur-ages', compte); dessinerCompteur();
    ecrireJson('tenues', [...anciens, ...gens.map(g => g.cle)].slice(-400));
    const tirage = { date: Date.now(), passants: gens.map(g => g.texte), prompt: prompt(gens) };
    ecrireJson(HIST, [tirage, ...lireJson(HIST, [])].slice(0, MAX_HIST));
    afficher(tirage); dessinerHistorique();
    copier(tirage.prompt).then(annoncerCopie); // appelé tout de suite dans le clic : exigé par Safari
  });
  $('recopier').addEventListener('click', async () => annoncerCopie(await copier($('texte').value)));

  // Partage (téléphone) : envoyer le prompt ou l'image vers une autre appli.
  if (navigator.share) {
    $('partager-texte').hidden = false;
    $('partager-texte').onclick = () => $('texte').value
      ? navigator.share({ title: 'Prompt passants', text: $('texte').value }).catch(() => {})
      : etat('Fais d\'abord un tirage.', 'erreur');
    fetch('reference_passant.png').then(r => r.blob()).then(blob => {
      const f = new File([blob], 'reference_passant.png', { type: 'image/png' });
      if (!navigator.canShare || !navigator.canShare({ files: [f] })) return;
      $('partager-image').hidden = false;
      $('partager-image').onclick = () => navigator.share({ files: [f], title: 'reference_passant.png' }).catch(() => {});
    }).catch(() => {});
  }

  const h = lireJson(HIST, []);
  if (h.length) { afficher(h[0]); etat(`Dernier tirage : ${dateCourte(h[0].date)}`); }
  dessinerHistorique();
  dessinerCompteur();
})();
