const fs = require('fs');
const path = require('path');
const cp = require('child_process');

const DRAWING_B64 = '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';

function getBaseStyle() {
  return `
  @page {
    size: A4 portrait;
    margin: 9mm 11mm 9mm 11mm;
  }
  * {
    box-sizing: border-box;
  }
  body {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    color: #1e293b;
    margin: 0;
    padding: 0;
    font-size: 8.4px;
    line-height: 1.3;
  }
  .page {
    page-break-after: always;
    break-after: page;
    height: 279mm;
    max-height: 279mm;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    overflow: hidden;
  }
  .page:last-child {
    page-break-after: avoid;
    break-after: avoid;
  }
  .header {
    border-bottom: 2.5px solid #c8102e;
    padding-bottom: 4px;
    margin-bottom: 6px;
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
  }
  .header h1 {
    margin: 0;
    color: #c8102e;
    font-size: 14.5px;
    font-weight: 700;
  }
  .header .brand {
    font-size: 15.5px;
    color: #c8102e;
    font-weight: 800;
    letter-spacing: 1px;
    text-align: right;
  }
  .header .brand span {
    display: block;
    font-size: 7.8px;
    color: #64748b;
    font-weight: 500;
    letter-spacing: 0.3px;
  }
  .lang-tag {
    display: inline-block;
    background: #c8102e;
    color: #fff;
    padding: 2px 6px;
    border-radius: 3px;
    font-size: 8.2px;
    font-weight: 700;
    margin-right: 6px;
    vertical-align: middle;
  }
  .subtitle {
    font-size: 9.6px;
    color: #475569;
    margin-top: 2px;
    font-weight: 500;
  }
  .overview-container {
    display: flex;
    gap: 10px;
    margin-bottom: 5px;
    align-items: center;
  }
  .overview-box {
    flex: 1;
    background: #fef2f2;
    border-left: 3.5px solid #c8102e;
    padding: 6px 9px;
    font-size: 8.4px;
  }
  .overview-image {
    width: 132px;
    height: 110px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 4px;
    padding: 4px;
  }
  .overview-image img {
    max-width: 124px;
    max-height: 102px;
    object-fit: contain;
  }
  .highlight-box {
    background-color: #fff5f5;
    border: 1px solid #fecaca;
    border-left: 3.5px solid #c8102e;
    padding: 4px 8px;
    margin-bottom: 5px;
    font-size: 8.2px;
    border-radius: 2px;
  }
  h2 {
    color: #991b1b;
    font-size: 9.4px;
    border-bottom: 1px solid #fecaca;
    padding-bottom: 2px;
    margin-top: 4px;
    margin-bottom: 3px;
    text-transform: uppercase;
    letter-spacing: 0.4px;
  }
  table {
    width: 100%;
    border-collapse: collapse;
    margin-bottom: 4px;
  }
  th, td {
    padding: 2.4px 5px;
    border-bottom: 1px solid #e2e8f0;
    text-align: left;
    font-size: 8.1px;
  }
  th {
    background-color: #fdf2f2;
    color: #7f1d1d;
    font-weight: 600;
    width: 34%;
  }
  td {
    color: #1e293b;
  }
  .drawing-section {
    display: flex;
    gap: 10px;
    align-items: center;
    border: 1px solid #e2e8f0;
    border-radius: 4px;
    padding: 5px 8px;
    background: #ffffff;
    margin-top: 3px;
  }
  .drawing-img-wrap {
    flex: 1.55;
    text-align: center;
  }
  .drawing-img-wrap img {
    max-width: 100%;
    max-height: 145px;
    object-fit: contain;
  }
  .drawing-dims {
    flex: 1;
  }
  .drawing-dims table {
    margin-bottom: 0;
  }
  .drawing-dims th {
    width: 48%;
    font-size: 7.9px;
    padding: 2.2px 4px;
  }
  .drawing-dims td {
    font-size: 7.9px;
    padding: 2.2px 4px;
    font-weight: 600;
  }
  .footer {
    margin-top: auto;
    padding-top: 4px;
    border-top: 1px solid #cbd5e1;
    font-size: 7.6px;
    color: #64748b;
    display: flex;
    justify-content: space-between;
  }
  `;
}

function buildHtml(imgSrc, drawingSrc) {
  return `<!DOCTYPE html>
<html lang="pl">
<head>
  <meta charset="UTF-8">
  <title>Aignep 04F09225N0 (FL04F09225N0) - Karta Katalogowa / Technical Datasheet / Datenblatt</title>
  <style>${getBaseStyle()}</style>
</head>
<body>

  <!-- PAGE 1: POLSKI (PL) -->
  <div class="page">
    <div>
      <div class="header">
        <div>
          <h1><span class="lang-tag">PL</span>Aignep 04F09225N0 (FL04F09225N0)</h1>
          <div class="subtitle">Zawór elektromagnetyczny membranowy 2/2 NO, pośredniego działania, G 1", DN25, NBR (bez cewki)</div>
        </div>
        <div class="brand">AIGNEP<span>FLUIDITY · Seria 04F</span></div>
      </div>

      <div class="overview-container">
        <div class="overview-box">
          <strong>04F09225N0 / FL04F09225N0:</strong> Dwudrogowy, dwupołożeniowy (2/2) zawór elektromagnetyczny membranowy pośredniego działania (wspomagany serwo) w wykonaniu normalnie otwartym (NO – otwarty bez zasilania, zamyka się po podaniu napięcia na cewkę). Korpus wykonany z mosiądzu CW617N z przyłączami gwintowanymi G 1" oraz uszczelnieniem membranowym z gumy nitrylowej NBR. Wersja ze standardowym trzpieniem cewki Ø 10 mm i nakrętką M8×1, dostarczana <strong>bez cewki elektromagnetycznej</strong> (kompatybilna z cewkami Aignep serii SOL10 / SOL11).
        </div>
        <div class="overview-image">
          <img src="${imgSrc}" alt="Aignep FL04F09225N0">
        </div>
      </div>

      <div class="highlight-box">
        <strong>Kluczowe parametry:</strong> Funkcja 2/2 NO • Przyłącze G 1" • Przelot DN 25 • Przepływ Kv: 182,8 l/min (10,97 m³/h) • Ciśnienie różnicowe Pmin/Pmax: 0,15 – 9,5 bar (do 10 bar wg kat. Aignep) • Ciśnienie maks. PN: 25 bar • Temp. medium: -10 °C do +90 °C
      </div>

      <h2>Dane podstawowe i identyfikacyjne</h2>
      <table>
        <tr><th>Producent</th><td>Aignep S.p.A. (Via Don Giuseppe Bazzoli 34, 25070 Bione (BS), Włochy)</td></tr>
        <tr><th>Seria i kod producenta</th><td>FLUIDITY Seria 04F / Kod producenta: 04F09225N0 (04F 09 2 25 N 0)</td></tr>
        <tr><th>Kod katalogowy (dystrybutor)</th><td>FL04F09225N0 (Pneumat System Sp. z o.o.)</td></tr>
        <tr><th>Identyfikator EPLAN</th><td>AIGNEP.FL04F09225N0</td></tr>
        <tr><th>Klasyfikacja EPLAN</th><td>Nadgrupa: 2 (Płyny) / Grupa: 44 (Zawory hydrauliczne i pneumatyczne) / Podgrupa: 1 (Ogólne)</td></tr>
        <tr><th>Oznaczenie literowe</th><td>Y (Elektrozawór / element wykonawczy sterowany elektrycznie)</td></tr>
      </table>

      <h2>Parametry techniczne i materiałowe</h2>
      <table>
        <tr><th>Zasada działania i funkcja</th><td>Zawór membranowy pośredniego działania (serwo), 2/2-drogowy, normalnie otwarty (NO)</td></tr>
        <tr><th>Przyłącze gwintowane</th><td>G 1" (gwint wewnętrzny ISO 228 / BSPP, oznaczenie portu: 1 IN, 2 OUT)</td></tr>
        <tr><th>Średnica nominalna (DN)</th><td>25 mm</td></tr>
        <tr><th>Współczynnik przepływu (Kv)</th><td>182,8 l/min (10,97 m³/h)</td></tr>
        <tr><th>Zakres ciśnienia różnicowego (OPD)</th><td>Pmin = 0,15 bar (wymagane do przesterowania) / Pmax = 9,5 bar (wg karty Pneumat; do 10 bar AC/DC wg Aignep)</td></tr>
        <tr><th>Maksymalne ciśnienie wejściowe (PN)</th><td>25 bar</td></tr>
        <tr><th>Maksymalna lepkość medium</th><td>25 cSt (mm²/s)</td></tr>
        <tr><th>Media robocze</th><td>Woda, powietrze, nieagresywne ciecze i gazy, oleje mineralne, benzyna, olej napędowy, olej opałowy</td></tr>
        <tr><th>Zakres temperatur</th><td>Medium: -10 °C do +90 °C (NBR) | Otoczenie: -10 °C do +80 °C</td></tr>
        <tr><th>Materiały konstrukcyjne</th><td>Korpus: mosiądz CW617N | Uszczelnienia / membrana: NBR | Trzpień, iglica, sprężyna: stal nierdzewna (AISI 430FR)</td></tr>
        <tr><th>Napęd / kompatybilna cewka</th><td>Trzpień Ø 10 mm, nakrętka M8×1 (moment 2,5 Nm ± 0,5); cewki Aignep SOL10 (22 mm) / SOL11 (30 mm) — brak w zestawie</td></tr>
        <tr><th>Wymiary gabarytowe / Masa</th><td>95,0 × 101,1 × 65,0 mm (dł. × wys. × gł.) | Masa netto: 0,914 kg (914 g, bez cewki)</td></tr>
      </table>

      <h2>Rysunek wymiarowy i przyłączeniowy (Seria 04F — rozmiar 1")</h2>
      <div class="drawing-section">
        <div class="drawing-img-wrap">
          <img src="${drawingSrc}" alt="Rysunek techniczny Aignep 04F">
        </div>
        <div class="drawing-dims">
          <table>
            <tr><th>Rozmiar (przyłącze)</th><td>1" (G 1")</td></tr>
            <tr><th>A (Pneumat B) – Długość</th><td>95,0 mm</td></tr>
            <tr><th>B (Pneumat C) – Wysokość</th><td>101,1 mm</td></tr>
            <tr><th>C (Pneumat D) – Szer./Gł.</th><td>65,0 mm</td></tr>
            <tr><th>G – Gwint nakrętki</th><td>M8 × 1</td></tr>
            <tr><th>Średnica trzpienia</th><td>Ø 10 mm</td></tr>
            <tr><th>Moment nakrętki</th><td>2,5 Nm ± 0,5</td></tr>
          </table>
        </div>
      </div>
    </div>
    <div class="footer">
      <span>Aignep 04F09225N0 (FL04F09225N0) • Pakiet wymiany artykułu EPLAN Electric P8 (EDZ)</span>
      <span>Strona 1 z 3 (PL)</span>
    </div>
  </div>

  <!-- PAGE 2: ENGLISH (ENG) -->
  <div class="page">
    <div>
      <div class="header">
        <div>
          <h1><span class="lang-tag">ENG</span>Aignep 04F09225N0 (FL04F09225N0)</h1>
          <div class="subtitle">2/2-Way Normally Open (NO) Servo-Assisted Diaphragm Solenoid Valve, G 1", DN25, NBR (Body Only)</div>
        </div>
        <div class="brand">AIGNEP<span>FLUIDITY · Series 04F</span></div>
      </div>

      <div class="overview-container">
        <div class="overview-box">
          <strong>04F09225N0 / FL04F09225N0:</strong> Two-way, two-position (2/2) servo-assisted (pilot-operated) diaphragm solenoid valve in Normally Open (NO – open when de-energized, closes upon coil energization) configuration. Precision-forged CW617N brass body with G 1" female threaded ports and oil-resistant NBR diaphragm seals. Fitted with Ø 10 mm stainless armature tube and M8×1 lock nut, supplied <strong>without solenoid coil</strong> (compatible with Aignep SOL10 / SOL11 series coils).
        </div>
        <div class="overview-image">
          <img src="${imgSrc}" alt="Aignep FL04F09225N0">
        </div>
      </div>

      <div class="highlight-box">
        <strong>Key Specifications:</strong> Function 2/2 NO • Port G 1" • Orifice DN 25 • Flow Kv: 182.8 l/min (10.97 m³/h) • Differential pressure Pmin/Pmax: 0.15 – 9.5 bar (up to 10 bar per Aignep catalog) • Max pressure PN: 25 bar • Fluid temp.: -10 °C to +90 °C
      </div>

      <h2>Basic &amp; Identification Data</h2>
      <table>
        <tr><th>Manufacturer</th><td>Aignep S.p.A. (Via Don Giuseppe Bazzoli 34, 25070 Bione (BS), Italy)</td></tr>
        <tr><th>Series &amp; Manufacturer Code</th><td>FLUIDITY Series 04F / Manufacturer Part No.: 04F09225N0 (04F 09 2 25 N 0)</td></tr>
        <tr><th>Distributor Order Code</th><td>FL04F09225N0 (Pneumat System Sp. z o.o.)</td></tr>
        <tr><th>EPLAN Part Number</th><td>AIGNEP.FL04F09225N0</td></tr>
        <tr><th>EPLAN Classification</th><td>Top Group: 2 (Fluid power) / Group: 44 (Valves) / Subgroup: 1 (General)</td></tr>
        <tr><th>Letter Code</th><td>Y (Solenoid valve / Electrically actuated valve)</td></tr>
      </table>

      <h2>Technical &amp; Material Specifications</h2>
      <table>
        <tr><th>Operating Principle &amp; Function</th><td>Servo-assisted (pilot-operated) diaphragm solenoid valve, 2/2-way Normally Open (NO)</td></tr>
        <tr><th>Threaded Port Connection</th><td>G 1" (ISO 228 / BSPP female parallel thread, port markings: 1 IN, 2 OUT)</td></tr>
        <tr><th>Nominal Orifice (DN)</th><td>25 mm</td></tr>
        <tr><th>Flow Coefficient (Kv)</th><td>182.8 l/min (10.97 m³/h)</td></tr>
        <tr><th>Operating Diff. Pressure (OPD)</th><td>Pmin = 0.15 bar (min. pilot differential) / Pmax = 9.5 bar (Pneumat datasheet; up to 10 bar AC/DC per Aignep)</td></tr>
        <tr><th>Max. Allowable Pressure (PN)</th><td>25 bar</td></tr>
        <tr><th>Maximum Fluid Viscosity</th><td>25 cSt (mm²/s)</td></tr>
        <tr><th>Compatible Fluids</th><td>Water, compressed air, neutral liquids and gases, mineral oils, petrol, diesel, heating oil</td></tr>
        <tr><th>Temperature Range</th><td>Medium: -10 °C to +90 °C (NBR) | Ambient: -10 °C to +80 °C</td></tr>
        <tr><th>Materials of Construction</th><td>Body: Brass CW617N | Seals / Diaphragm: NBR | Armature tube, core, springs: Stainless steel (AISI 430FR)</td></tr>
        <tr><th>Operator / Compatible Coils</th><td>Ø 10 mm operator stem, M8×1 nut (2.5 Nm ± 0.5); Aignep SOL10 (22 mm) / SOL11 (30 mm) coils — not included</td></tr>
        <tr><th>Overall Dimensions / Weight</th><td>95.0 × 101.1 × 65.0 mm (L × H × D) | Net weight: 0.914 kg (914 g, without coil)</td></tr>
      </table>

      <h2>Dimensional &amp; Cross-Section Drawing (Series 04F — Size 1")</h2>
      <div class="drawing-section">
        <div class="drawing-img-wrap">
          <img src="${drawingSrc}" alt="Aignep 04F Technical Drawing">
        </div>
        <div class="drawing-dims">
          <table>
            <tr><th>Size (Port Thread)</th><td>1" (G 1")</td></tr>
            <tr><th>A (Pneumat B) – Length</th><td>95.0 mm</td></tr>
            <tr><th>B (Pneumat C) – Height</th><td>101.1 mm</td></tr>
            <tr><th>C (Pneumat D) – Depth</th><td>65.0 mm</td></tr>
            <tr><th>G – Retaining Nut</th><td>M8 × 1</td></tr>
            <tr><th>Operator Stem Dia.</th><td>Ø 10 mm</td></tr>
            <tr><th>Tightening Torque</th><td>2.5 Nm ± 0.5</td></tr>
          </table>
        </div>
      </div>
    </div>
    <div class="footer">
      <span>Aignep 04F09225N0 (FL04F09225N0) • EPLAN Electric P8 Article Exchange Package (EDZ)</span>
      <span>Page 2 of 3 (ENG)</span>
    </div>
  </div>

  <!-- PAGE 3: DEUTSCH (DE) -->
  <div class="page">
    <div>
      <div class="header">
        <div>
          <h1><span class="lang-tag">DE</span>Aignep 04F09225N0 (FL04F09225N0)</h1>
          <div class="subtitle">2/2-Wege-Magnetventil vorgesteuert, Membranventil stromlos offen (NO), G 1", DN25, NBR (ohne Spule)</div>
        </div>
        <div class="brand">AIGNEP<span>FLUIDITY · Serie 04F</span></div>
      </div>

      <div class="overview-container">
        <div class="overview-box">
          <strong>04F09225N0 / FL04F09225N0:</strong> Vorgesteuertes 2/2-Wege-Membranmagnetventil (Servosteuerung) in stromlos offener Ausführung (NO – im spannungslosen Zustand geöffnet, schließt bei Bestromung der Magnetspule). Massives Messinggehäuse CW617N mit G 1"-Innengewindeanschlüssen und ölbeständiger NBR-Membrandichtung. Ausgestattet mit Ø 10 mm Ankerrohr aus Edelstahl und M8×1 Befestigungsmutter, Lieferung <strong>ohne Magnetspule</strong> (passend für Aignep Spulenserie SOL10 / SOL11).
        </div>
        <div class="overview-image">
          <img src="${imgSrc}" alt="Aignep FL04F09225N0">
        </div>
      </div>

      <div class="highlight-box">
        <strong>Hauptmerkmale:</strong> Funktion 2/2 NO • Anschluss G 1" • Nennweite DN 25 • Kv-Wert: 182,8 l/min (10,97 m³/h) • Differenzdruck Pmin/Pmax: 0,15 – 9,5 bar (bis 10 bar lt. Aignep) • Max. Betriebsdruck PN: 25 bar • Medientemp.: -10 °C bis +90 °C
      </div>

      <h2>Basis- und Identifikationsdaten</h2>
      <table>
        <tr><th>Hersteller</th><td>Aignep S.p.A. (Via Don Giuseppe Bazzoli 34, 25070 Bione (BS), Italien)</td></tr>
        <tr><th>Serie &amp; Hersteller-Code</th><td>FLUIDITY Serie 04F / Hersteller-Teilenummer: 04F09225N0 (04F 09 2 25 N 0)</td></tr>
        <tr><th>Händler-Bestellnummer</th><td>FL04F09225N0 (Pneumat System Sp. z o.o.)</td></tr>
        <tr><th>EPLAN Artikelnummer</th><td>AIGNEP.FL04F09225N0</td></tr>
        <tr><th>EPLAN Klassifizierung</th><td>Obergruppe: 2 (Fluidtechnik) / Gruppe: 44 (Ventile) / Untergruppe: 1 (Allgemein)</td></tr>
        <tr><th>Kennbuchstabe</th><td>Y (Magnetventil / Elektrisch betätigtes Ventil)</td></tr>
      </table>

      <h2>Technische Daten und Werkstoffe</h2>
      <table>
        <tr><th>Wirkungsweise &amp; Funktion</th><td>Vorgesteuertes Membranmagnetventil, 2/2-Wege, stromlos offen (NO)</td></tr>
        <tr><th>Gewindeanschluss</th><td>G 1" (ISO 228 / BSPP Innengewinde, Anschlussbezeichnung: 1 IN, 2 OUT)</td></tr>
        <tr><th>Nennweite (DN)</th><td>25 mm</td></tr>
        <tr><th>Durchflussfaktor (Kv)</th><td>182,8 l/min (10,97 m³/h)</td></tr>
        <tr><th>Differenzdruckbereich (OPD)</th><td>Pmin = 0,15 bar (erforderlicher Steuerdruck) / Pmax = 9,5 bar (Pneumat Datenblatt; bis 10 bar AC/DC lt. Aignep)</td></tr>
        <tr><th>Max. Eingangsdruck (PN)</th><td>25 bar</td></tr>
        <tr><th>Maximale Viskosität</th><td>25 cSt (mm²/s)</td></tr>
        <tr><th>Zulässige Medien</th><td>Wasser, Druckluft, neutrale Flüssigkeiten und Gase, Mineralöle, Benzin, Diesel, Heizöl</td></tr>
        <tr><th>Temperaturbereich</th><td>Medium: -10 °C bis +90 °C (NBR) | Umgebung: -10 °C bis +80 °C</td></tr>
        <tr><th>Werkstoffe</th><td>Gehäuse: Messing CW617N | Dichtungen / Membran: NBR | Ankerrohr, Kern, Federn: Edelstahl (AISI 430FR)</td></tr>
        <tr><th>Antrieb / Kompatible Spulen</th><td>Ankerrohr Ø 10 mm, Mutter M8×1 (2,5 Nm ± 0,5); Aignep Spulen SOL10 (22 mm) / SOL11 (30 mm) — nicht enthalten</td></tr>
        <tr><th>Abmessungen / Gewicht</th><td>95,0 × 101,1 × 65,0 mm (L × H × T) | Nettogewicht: 0,914 kg (914 g, ohne Spule)</td></tr>
      </table>

      <h2>Maßzeichnung und Schnittbild (Serie 04F — Baugröße 1")</h2>
      <div class="drawing-section">
        <div class="drawing-img-wrap">
          <img src="${drawingSrc}" alt="Aignep 04F Maßzeichnung">
        </div>
        <div class="drawing-dims">
          <table>
            <tr><th>Anschlussgröße</th><td>1" (G 1")</td></tr>
            <tr><th>A (Pneumat B) – Baulänge</th><td>95,0 mm</td></tr>
            <tr><th>B (Pneumat C) – Bauhöhe</th><td>101,1 mm</td></tr>
            <tr><th>C (Pneumat D) – Bautiefe</th><td>65,0 mm</td></tr>
            <tr><th>G – Befestigungsmutter</th><td>M8 × 1</td></tr>
            <tr><th>Ankerrohrdurchmesser</th><td>Ø 10 mm</td></tr>
            <tr><th>Anzugsdrehmoment</th><td>2,5 Nm ± 0,5</td></tr>
          </table>
        </div>
      </div>
    </div>
    <div class="footer">
      <span>Aignep 04F09225N0 (FL04F09225N0) • EPLAN Electric P8 Artikelaustauschpaket (EDZ)</span>
      <span>Seite 3 von 3 (DE)</span>
    </div>
  </div>

</body>
</html>`;
}

const imgPath = path.resolve('EDZ/AIGNEP/AIGNEP.FL04F09225N0/FL04F09225N0.png');
const pdfPath = path.resolve('EDZ/AIGNEP/AIGNEP.FL04F09225N0/FL04F09225N0_datasheet.pdf');
const imgSrc = 'data:image/png;base64,' + fs.readFileSync(imgPath).toString('base64');
const drawingSrc = 'data:image/png;base64,' + DRAWING_B64;

const tempHtmlPath = path.resolve('scripts/FL04F09225N0_datasheet.html');
fs.writeFileSync(tempHtmlPath, buildHtml(imgSrc, drawingSrc), 'utf8');
const cmd = `node "${path.resolve('scripts/html_to_pdf.js')}" "${tempHtmlPath}" "${pdfPath}"`;
cp.execSync(cmd, { stdio: 'inherit' });
if (fs.existsSync(tempHtmlPath)) fs.unlinkSync(tempHtmlPath);
console.log('Generated trilingual datasheet:', pdfPath, fs.statSync(pdfPath).size, 'bytes');
