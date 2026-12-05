## 3. Standard Execution Workflow

Execute the following 5 steps in strict sequence whenever asked to generate one or more EDZ articles:

### Step 1: Directory Setup by Manufacturer

1. Determine the manufacturer short code `<Manufacturer>` (e.g. `RIT`, `SIE`, `PXC`, `WIE`).

2. Sanitize `<PartNr>` for filesystem paths (replace `/`, `\`, `:`, `*`, `?`, `"`, `<`, `>`, `|` with `-` or `_`) and create:
   `EDZ/<Manufacturer>/<Manufacturer>.<SanitizedPartNr>/`

### Step 2: Verification of Official Data, Product Image & Trilingual DTR Generation

1. **Data Extraction & Mandatory Completeness Check (Stop & Ask on Missing Data)**:

   * Extract exact technical parameters, dimensions ($W \times H \times D$), weight, clearances, and terminal logic **exclusively** from provided official manufacturer PDFs or official manufacturer websites.

   * **STOP & ASK PROTOCOL**: If any required parameter (especially physical dimensions, weight, electrical ratings, or terminal connection markings) cannot be found in official manufacturer documentation or on the manufacturer's website, **DO NOT GUESS OR FABRICATE IT**. Immediately halt generation for that item, list the found vs. missing parameters to the user in Polish, and ask the user how to proceed (e.g., whether the user will provide the missing values, supply an alternative datasheet, or authorize leaving specific optional fields blank).

   * Extract or download the official product image and save as a clean PNG in `EDZ/<Manufacturer>/<Manufacturer>.<SanitizedPartNr>/<SanitizedPartNr>.png`.

2. **Mandatory Trilingual Technical Datasheet (DTR) in a Single PDF (`PL`** $\rightarrow$ **`ENG`** $\rightarrow$ **`DE`)**:

   * For every verified article, generate a clean, comprehensive HTML technical specification (`scripts/<SanitizedPartNr>_datasheet.html`) using direct file-writing tools or a Node.js script (**never** use multiline PowerShell echo/heredoc pipes containing `<` or `>`).

   * The HTML document **must** contain three complete, consecutive language sections inside a single file, separated by explicit CSS page breaks (`page-break-after: always;` / `break-after: page;`), in this exact order:

     1. **Section 1 – Polish (`PL`)**: *Karta katalogowa / Dokumentacja Techniczno-Ruchowa (DTR)*

     2. **Section 2 – English (`ENG`)**: *Technical Datasheet / Product Specification*

     3. **Section 3 – German (`DE`)**: *Technisches Datenblatt / Produktdokumentation*

   * Each language section must include: header with Manufacturer, Part Number, Order Number, and embedded product image (`<SanitizedPartNr>.png`), functional description, full verified technical parameters table (electrical, mechanical, environmental), physical dimensions & mounting clearances, terminal connection / pinout table, and compliance standards/approvals.

   * Render the HTML into a single vector PDF via headless Edge:

     ```
     node scripts/html_to_pdf.js "scripts/<SanitizedPartNr>_datasheet.html" "EDZ/<Manufacturer>/<Manufacturer>.<SanitizedPartNr>/<SanitizedPartNr>_datasheet.pdf"
     ```

   * Verify the generated PDF exists, has size $> 0\text{ bytes}$, and contains all three language sections (`PL` $\rightarrow$ `ENG` $\rightarrow$ `DE`), then delete the temporary `.html` file from `scripts/`.

### Step 3: Registry Update, `.edz` Generation & Desktop Sync

1. Append or update the article entry inside `CATALOG` (and manufacturer in `KNOWN_MANUFACTURERS` if new) inside `scripts/generate_edz.js`.

2. Run the generator:

   ```
   node scripts/generate_edz.js "<Manufacturer>.<SanitizedPartNr>"
   ```

3. Confirm `EDZ/<Manufacturer>/<Manufacturer>.<SanitizedPartNr>/<Manufacturer>.<SanitizedPartNr>.edz` is created and automatically copied to the user's Desktop `EDZ` folder (use the actual destination printed by `generate_edz.js`).

### Step 4: Integrity & Compliance Verification

1. Validate XML syntax and tag closure:

   ```
   node scripts/verify_xml.js "EDZ/<Manufacturer>/<Manufacturer>.<SanitizedPartNr>/<Manufacturer>.<SanitizedPartNr>.edz"
   ```

2. Validate Product Grouping compliance:

   ```
   node scripts/verify_grouping.js
   ```

3. Inspect archive entries via `tar.exe -tf "<PathToFile>.edz"` (confirming `manifest.xml`, `part.xml`, `.png`, and trilingual `_datasheet.pdf` are present).

### Step 5: User Report with MANDATORY Clickable `file:///` Links

At the end of every completion report:

1. Present a clean Markdown summary table of all generated articles (Part Nr, Manufacturer, Grouping `Top/Group/Subgroup`, Dimensions $W \times H \times D\text{ [mm]}$, Weight $[\text{kg}]$, DTR PDF status `PL/ENG/DE`, Description).

2. **STRICT REQUIREMENT**: Provide clickable `file:///` Markdown links (with URL-encoded spaces `%20` and Polish diacritics, e.g., `%C5%82` for `ł`, and forward slashes `/`) pointing to:

   * Every created article folder:
     `[EDZ/<Manufacturer>/<Manufacturer>.<SanitizedPartNr>](file:///C:/Dev/Trinitec/Eplan%20EDZ%20generator/EDZ/<Manufacturer>/<Manufacturer>.<SanitizedPartNr>)`

   * Every generated `.edz` file:
     `[<Manufacturer>.<SanitizedPartNr>.edz](file:///C:/Dev/Trinitec/Eplan%20EDZ%20generator/EDZ/<Manufacturer>/<Manufacturer>.<SanitizedPartNr>/<Manufacturer>.<SanitizedPartNr>.edz)`

   * The Desktop EDZ folder:
     Generate the link from the resolved desktop output path (PowerShell: `([uri](Get-Item -LiteralPath $desktopEdz).FullName).AbsoluteUri`).
