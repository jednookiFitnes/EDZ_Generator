# AGENTS.md / GEMINI.md
<!-- ruleset-version: 1.4 -->

`%USER%` oznacza bieżącą nazwę profilu Windows. Ścieżkę OneDrive ustal ze zmiennej `OneDrive` lub z katalogu `OneDrive` w profilu użytkownika.

## Language Policy

* **User Communication**: Always communicate with the user in **Polish** (unless explicitly requested otherwise).

* **EPLAN Multilingual Fields**: Always populate multilingual EPLAN article attributes (`P_ARTICLE_DESCR1`, `P_ARTICLE_DESCR2`, `P_ARTICLE_NOTE`) in all three required languages: **Polish (`pl_PL`)**, **English (`en_US`)**, and **German (`de_DE`)** using exact syntax:
  `pl_PL@Opis po polsku;en_US@English description;de_DE@Deutsche Beschreibung;`

* **Trilingual Datasheet PDF (DTR)**: Every generated technical datasheet PDF (`<SanitizedPartNr>_datasheet.pdf`) must be a **single PDF file** containing three complete language versions arranged in strict sequential order: **1. Polish (`PL`)** $\rightarrow$ **2. English (`ENG`)** $\rightarrow$ **3. German (`DE`)**, with each language section starting on a new page.

* **Git Commits**: Write commit messages in **Polish** following Conventional Commits (e.g., `feat(edz): dodanie artykułu PXC.3270531`).

## 1. Project Overview & Repository Structure

**EPLAN EDZ Generator** automates the creation of structurally valid **`.edz`** (*EPLAN Data Archive Zipped*) article exchange packages for **EPLAN Electric P8** and **EPLAN Pro Panel** based on PDF datasheets, technical specifications, manufacturer URLs, and product images.

* **Project Root (JEDYNA ŚCIEŻKA PROJEKTU)**: `C:\Dev\Trinitec\Eplan EDZ generator\`
  * **Lokalny katalog projektu**: Kod, Git i katalog artykułów prowadź w `C:\Dev\Trinitec\Eplan EDZ generator\`. Na aktywny Pulpit kopiuj tylko paczki z bieżącego zadania.

* **`EDZ/<Manufacturer>/<Manufacturer>.<SanitizedPartNr>/`**: Główny folder roboczy artykułu podzielony według producentów (np. `EDZ/RIT/RIT.5840600/`, `EDZ/PXC/PXC.3270531/`) zawierający:

  * Trójjęzyczną kartę techniczną / DTR PDF (`PL` $\rightarrow$ `ENG` $\rightarrow$ `DE`): `<SanitizedPartNr>_datasheet.pdf`

  * Zdjęcie produktu PNG: `<SanitizedPartNr>.png`

  * Wygenerowany pakiet wymiany artykułu: `<Manufacturer>.<SanitizedPartNr>.edz`

* **`Desktop/EDZ/`** (`C:\Users\%USER%\OneDrive - Trinitec\Pulpit\EDZ`): Folder na Pulpicie użytkownika, do którego automatycznie kopiowane są WYŁĄCZNIE pliki `.edz` wygenerowane w ramach BIEŻĄCEGO zapytania do natychmiastowego importu w EPLAN.

* **BEZWZGLĘDNY ZAKAZ PRZYWRACANIA USUNIĘTYCH PLIKÓW NA PULPICIE**: Gdy użytkownik usunie pliki `.edz` z folderu na Pulpicie, oznacza to, że zostały już zaimportowane do bazy EPLAN i nie są więcej potrzebne na Pulpicie. Obowiązuje CAŁKOWITY ZAKAZ ich ponownego kopiowania, przywracania czy uzupełniania z poprzednich zadań. Kopiowane na Pulpit mogą być WYŁĄCZNIE pliki nowo utworzone dla aktualnego polecenia.

* **BEZWZGLĘDNY ZAKAZ GENEROWANIA PACZEK ZIP**: Całkowity zakaz tworzenia archiwów `.zip` (paczki zip zostały usunięte z projektu i nie są już generowane).

* **`scripts/generate_edz.js`**: Core `.edz` generator engine with UTF-8 ZIP handling, automatic Desktop EDZ copying, `KNOWN_MANUFACTURERS` dictionary, and persistent `CATALOG` article registry.

* **`scripts/create_batch_zip.js`**: Packs multiple `.edz` files from a task into a flat `EDZ/<YYMMDD>/<YYMMDD>-<HHMMSS>.zip` archive.

* **`scripts/verify_xml.js`**: Validates XML structure, entity escaping, and tag closure inside generated `.edz` packages.

* **`scripts/verify_grouping.js`**: Audits `Product Grouping` hierarchy across all generated `.edz` files.

* **`scripts/html_to_pdf.js`**: Renders generated trilingual HTML datasheets into vector PDFs using headless Microsoft Edge.

* **`parametry_screeny/`**: Reference EPLAN screenshots (`ogólne.png`, `dane_montażowe.png`) defining mandatory parameter standards.

* **`.agents/skills/eplan-edz-generator/`**: Dedicated agent skill definitions.

## 2. Article metadata

Before populating or validating `part.xml`, read [EPLAN article fields](.agents/rules/article-fields.md). Check required values against manufacturer evidence. Keep the missing-data stop and language requirements below.

## Article generation

For research, DTR creation, registry updates, validation and desktop delivery use [eplan-edz-generator](.agents/skills/eplan-edz-generator/SKILL.md).

## 4. Critical Rules & Guardrails

1. **ZERO Hallucination of Technical Data (Stop & Ask User on Missing Data)**:

   * **STRICT PROHIBITION**: Never guess, estimate, extrapolate, or fabricate any technical data—including dimensions (`WIDTH`, `HEIGHT`, `DEPTH`), weight (`WEIGHT`), mounting clearances, drilling hole spacing, electrical ratings (voltage, current, power, tripping curves), order numbers, or terminal markings/pinouts (`functiontemplate`).

   * **Authoritative Sources Only**: Rely exclusively on user-supplied documents, official manufacturer PDF datasheets, and official manufacturer websites.

   * **Mandatory User Consultation**: If any required parameter cannot be verified in official manufacturer sources, **immediately pause execution** for that article, clearly report to the user which parameters were found and which are missing, and ask the user how to proceed (e.g., manual input of missing dimensions/pins, providing another datasheet, or explicit approval to omit specific non-critical fields).

2. **Direct Execution Only (ZERO Subagents)**:

   * Execute all operations (web research, datasheet extraction, image processing, script updates, EDZ generation, and verification) **directly in the main agent thread**.

   * **NEVER** call `invoke_subagent` or delegate tasks to subagents / Boost mode.

3. **Mandatory Trilingual Datasheet PDF (`PL`** $\rightarrow$ **`ENG`** $\rightarrow$ **`DE` in One File)**:

   * Every article **must** have a generated `<SanitizedPartNr>_datasheet.pdf` (DTR) containing all three language versions inside a single PDF file in strict sequential order: **1. Polish (`PL`)** $\rightarrow$ **2. English (`ENG`)** $\rightarrow$ **3. German (`DE`)**, separated by page breaks.

   * Never generate single-language datasheets or split languages into separate PDF files.

4. **Catalog Registry Protection (`scripts/generate_edz.js`)**:

   * **Append / Update Only**: Never delete, overwrite, or truncate existing historical articles in `CATALOG` or entries in `KNOWN_MANUFACTURERS` when adding new parts.

5. **XML & Multilingual String Escaping**:

   * **No Semicolons in Descriptions**: Never use literal semicolons `;` inside the text of `P_ARTICLE_DESCR1`, `P_ARTICLE_DESCR2`, or `P_ARTICLE_NOTE` (use commas `,` or `/` instead), as `;` is EPLAN's language delimiter.

   * Always escape XML special characters (`&amp;`, `&lt;`, `&gt;`, `&quot;`, `&apos;`) in all XML attributes.

6. **Numeric Attribute Formatting**:

   * Always use a dot `.` as the decimal separator (never a comma `,`) and omit unit strings in numeric XML fields (`P_ARTICLE_WEIGHT`, `P_ARTICLE_WIDTH`, `P_ARTICLE_HEIGHT`, `P_ARTICLE_DEPTH`, `P_ARTICLE_MOUNTINGSPACE`, `P_ARTICLE_CLEARANCE_*`).

7. **Internal `.edz` Path Slashes vs EPLAN Macro Slashes**:

   * Inside ZIP archive entry headers (`.edz`), always use forward slashes `/` (`manifest.xml`, `items/partxml/part.xml`, `items/picture/...`, `items/documents/...`).

   * Inside `part.xml` attribute values for `P_ARTICLE_PICTUREFILE` and `P_ARTICLE_DOCUMENTFILE`, always use EPLAN macro backslashes (`$(MD_IMG)\<Mfg>\<File>.png`, `$(MD_DOC)\<Mfg>\<File>.pdf`).
