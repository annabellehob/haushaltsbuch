// ==========================================================================
// Haushaltsbuch – Logik
// Aufgaben: Einträge erfassen und prüfen, im Browser speichern,
// Liste und Kennzahlen anzeigen, Ausgaben nach Kategorie auswerten.
// ==========================================================================

const formular = document.getElementById("eintragsformular");
const eintragsliste = document.getElementById("eintragsliste");
const listeLeer = document.getElementById("listeLeer");
const diagramm = document.getElementById("diagramm");
const allesLoeschenKnopf = document.getElementById("allesLoeschen");

// Alle Einträge werden hier gehalten und im Browser gespeichert
let eintraege = [];


// --- Speichern und Laden (localStorage) -----------------------------------

function speichern() {
  localStorage.setItem("haushaltsbuch", JSON.stringify(eintraege));
}

function laden() {
  const gespeichert = localStorage.getItem("haushaltsbuch");
  if (gespeichert) {
    eintraege = JSON.parse(gespeichert);
  }
}


// --- Betrag als Euro formatieren, z.B. 1234.5 -> "1.234,50 €" --------------

function formatiereEuro(betrag) {
  return betrag.toLocaleString("de-DE", {
    style: "currency",
    currency: "EUR"
  });
}


// --- Betrag einlesen: Komma oder Punkt erlauben ---------------------------

function leseBetrag(text) {
  // Kommas durch Punkte ersetzen, damit parseFloat damit umgehen kann
  const zahl = parseFloat(text.replace(",", "."));
  return zahl;
}


// --- Fehlermeldung anzeigen / löschen -------------------------------------

function zeigeFehler(feldId, meldungId, nachricht) {
  document.getElementById(meldungId).textContent = nachricht;
  document.getElementById(meldungId).classList.add("sichtbar");
  document.getElementById(feldId).classList.add("ungueltig");
}

function loescheFehler(feldId, meldungId) {
  document.getElementById(meldungId).textContent = "";
  document.getElementById(meldungId).classList.remove("sichtbar");
  document.getElementById(feldId).classList.remove("ungueltig");
}


// --- Anzeige aktualisieren (Kennzahlen, Liste, Diagramm) ------------------

function aktualisiereAnzeige() {
  let summeEinnahmen = 0;
  let summeAusgaben = 0;

  eintragsliste.innerHTML = "";

  eintraege.forEach(function (eintrag, index) {
    if (eintrag.typ === "einnahme") {
      summeEinnahmen += eintrag.betrag;
    } else {
      summeAusgaben += eintrag.betrag;
    }

    // Tabellenzeile aufbauen
    const zeile = document.createElement("tr");

    const zelleBeschreibung = document.createElement("td");
    zelleBeschreibung.textContent = eintrag.beschreibung;

    const zelleKategorie = document.createElement("td");
    zelleKategorie.textContent = eintrag.kategorie;

    const zelleBetrag = document.createElement("td");
    zelleBetrag.className = "rechts " +
      (eintrag.typ === "einnahme" ? "betrag-einnahme" : "betrag-ausgabe");
    const vorzeichen = eintrag.typ === "einnahme" ? "+" : "−";
    zelleBetrag.textContent = vorzeichen + " " + formatiereEuro(eintrag.betrag);

    const zelleLoeschen = document.createElement("td");
    const loeschenKnopf = document.createElement("button");
    loeschenKnopf.className = "loeschen";
    loeschenKnopf.textContent = "×";
    loeschenKnopf.title = "Eintrag löschen";
    loeschenKnopf.addEventListener("click", function () {
      loescheEintrag(index);
    });
    zelleLoeschen.appendChild(loeschenKnopf);

    zeile.appendChild(zelleBeschreibung);
    zeile.appendChild(zelleKategorie);
    zeile.appendChild(zelleBetrag);
    zeile.appendChild(zelleLoeschen);
    eintragsliste.appendChild(zeile);
  });

  // Kennzahlen setzen
  document.getElementById("summeEinnahmen").textContent = formatiereEuro(summeEinnahmen);
  document.getElementById("summeAusgaben").textContent = formatiereEuro(summeAusgaben);

  // Saldo berechnen und je nach Vorzeichen einfärben
  const saldo = summeEinnahmen - summeAusgaben;
  const saldoFeld = document.getElementById("saldo");
  saldoFeld.textContent = formatiereEuro(saldo);
  saldoFeld.classList.remove("wert-einnahme", "wert-ausgabe");
  if (saldo > 0) {
    saldoFeld.classList.add("wert-einnahme");
  } else if (saldo < 0) {
    saldoFeld.classList.add("wert-ausgabe");
  }

  // Hinweis anzeigen, wenn keine Einträge da sind
  listeLeer.style.display = eintraege.length === 0 ? "block" : "none";

  zeichneDiagramm();
}


// --- Ausgaben nach Kategorie als Balken zeichnen --------------------------

function zeichneDiagramm() {
  // Ausgaben je Kategorie zusammenzählen
  const proKategorie = {};
  eintraege.forEach(function (eintrag) {
    if (eintrag.typ === "ausgabe") {
      if (!proKategorie[eintrag.kategorie]) {
        proKategorie[eintrag.kategorie] = 0;
      }
      proKategorie[eintrag.kategorie] += eintrag.betrag;
    }
  });

  const kategorien = Object.keys(proKategorie);

  if (kategorien.length === 0) {
    diagramm.innerHTML = '<p class="leer-hinweis">Noch keine Ausgaben erfasst.</p>';
    return;
  }

  // Höchsten Wert finden, damit die Balken passend skaliert werden
  let hoechster = 0;
  kategorien.forEach(function (kategorie) {
    if (proKategorie[kategorie] > hoechster) {
      hoechster = proKategorie[kategorie];
    }
  });

  diagramm.innerHTML = "";
  kategorien.forEach(function (kategorie) {
    const betrag = proKategorie[kategorie];
    const breite = Math.round((betrag / hoechster) * 100);

    const zeile = document.createElement("div");
    zeile.className = "diagramm-zeile";
    zeile.innerHTML =
      '<div class="diagramm-beschriftung">' +
      "<span>" + kategorie + "</span>" +
      '<span class="diagramm-betrag">' + formatiereEuro(betrag) + "</span>" +
      "</div>" +
      '<div class="balken-hintergrund">' +
      '<div class="balken" style="width: ' + breite + '%"></div>' +
      "</div>";
    diagramm.appendChild(zeile);
  });
}


// --- Einträge hinzufügen und löschen --------------------------------------

function loescheEintrag(index) {
  eintraege.splice(index, 1);
  speichern();
  aktualisiereAnzeige();
}

formular.addEventListener("submit", function (ereignis) {
  ereignis.preventDefault();

  loescheFehler("beschreibung", "fehlerBeschreibung");
  loescheFehler("betrag", "fehlerBetrag");

  const beschreibung = document.getElementById("beschreibung").value.trim();
  const betragText = document.getElementById("betrag").value.trim();
  const typ = document.getElementById("typ").value;
  const kategorie = document.getElementById("kategorie").value;

  let gueltig = true;

  if (beschreibung === "") {
    zeigeFehler("beschreibung", "fehlerBeschreibung", "Bitte eine Beschreibung eingeben.");
    gueltig = false;
  }

  const betrag = leseBetrag(betragText);
  if (betragText === "" || isNaN(betrag) || betrag <= 0) {
    zeigeFehler("betrag", "fehlerBetrag", "Bitte einen Betrag größer als 0 eingeben.");
    gueltig = false;
  }

  if (!gueltig) {
    return;
  }

  eintraege.push({
    beschreibung: beschreibung,
    betrag: betrag,
    typ: typ,
    kategorie: kategorie
  });

  speichern();
  aktualisiereAnzeige();
  formular.reset();
  document.getElementById("beschreibung").focus();
});

allesLoeschenKnopf.addEventListener("click", function () {
  if (eintraege.length === 0) {
    return;
  }
  const sicher = confirm("Wirklich alle Einträge löschen?");
  if (sicher) {
    eintraege = [];
    speichern();
    aktualisiereAnzeige();
  }
});


// --- Start ----------------------------------------------------------------

laden();
aktualisiereAnzeige();
