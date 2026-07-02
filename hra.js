let aktualniSada = [];
let index = 0;
let otoceno = false;
let neznameKarty = [];
let cisloKola = 1;

function zamichej(pole) {
  const vysledek = [...pole];
  for (let i = vysledek.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [vysledek[i], vysledek[j]] = [vysledek[j], vysledek[i]];
  }
  return vysledek;
}

function noveKolo(sada, kolo) {
  aktualniSada = zamichej(sada);
  cisloKola = kolo;
  index = 0;
  otoceno = false;
  neznameKarty = [];

  document.getElementById('podnadpis-kolo').textContent =
    'Kolo ' + cisloKola + ' · Procvič si pojmy z manuálu aplikace VITAKARTA';

  document.getElementById('souhrn').hidden = true;
  document.getElementById('scena').hidden = false;
  document.querySelector('.tlacitka-hodnoceni').hidden = false;

  vykresliKartu();
}

function vykresliKartu() {
  const karta = aktualniSada[index];
  document.getElementById('text-heslo').textContent = karta.heslo;
  document.getElementById('text-vysvetleni').textContent = karta.vysvetleni;

  document.getElementById('karta').classList.remove('otocena');
  otoceno = false;

  document.getElementById('progress-text').textContent =
    'Karta ' + (index + 1) + ' z ' + aktualniSada.length;
  const procento = Math.round((index / aktualniSada.length) * 100);
  document.getElementById('progress-vypln').style.width = procento + '%';
}

function otocitKartu() {
  otoceno = !otoceno;
  document.getElementById('karta').classList.toggle('otocena', otoceno);
}

function oznacitKartu(znamJi) {
  if (!znamJi) {
    neznameKarty.push(aktualniSada[index]);
  }

  if (index < aktualniSada.length - 1) {
    index++;
    vykresliKartu();
  } else {
    dokoncitKolo();
  }
}

function dokoncitKolo() {
  document.getElementById('scena').hidden = true;
  document.querySelector('.tlacitka-hodnoceni').hidden = true;

  const celkem = aktualniSada.length;
  const pocetZnam = celkem - neznameKarty.length;

  const souhrn = document.getElementById('souhrn');
  souhrn.hidden = false;

  const nadpis = document.getElementById('souhrn-nadpis');
  const text = document.getElementById('souhrn-text');
  const btnDalsiKolo = document.getElementById('btn-dalsi-kolo');

  document.getElementById('progress-text').textContent = 'Kolo ' + cisloKola + ' dokončeno';
  document.getElementById('progress-vypln').style.width = '100%';

  if (neznameKarty.length === 0) {
    nadpis.textContent = '🏆 Skvělá práce!';
    text.textContent = 'Umíš všech ' + celkem + ' kartiček z tohoto kola.';
    btnDalsiKolo.hidden = true;
  } else {
    nadpis.textContent = 'Kolo ' + cisloKola + ' dokončeno';
    text.textContent = 'Umíš ' + pocetZnam + ' z ' + celkem + '. Stále se učíš ' + neznameKarty.length + '.';
    btnDalsiKolo.hidden = false;
  }
}

document.getElementById('karta').addEventListener('click', otocitKartu);
document.getElementById('btn-znam').addEventListener('click', () => oznacitKartu(true));
document.getElementById('btn-neznam').addEventListener('click', () => oznacitKartu(false));
document.getElementById('btn-dalsi-kolo').addEventListener('click', () => noveKolo(neznameKarty, cisloKola + 1));
document.getElementById('btn-restart').addEventListener('click', () => noveKolo(KARTICKY, 1));

noveKolo(KARTICKY, 1);
