---
trigger: model_decision
description: "Apply when creating or validating EPLAN article metadata, product grouping, mounting data, function templates or Pro Panel geometry in part.xml."
---

# EPLAN article fields

## 2. EPLAN Article Parameter & XML Standards

Every generated article must include complete, accurate metadata adhering to the standards below:

### A. "General" Tab (`ogólne.png`)

* **Craft / Discipline**: `P_ARTICLE_CRAFT_ELECTRICAL="1"` (Electrical engineering).

* **Part Number** (`P_ARTICLE_PARTNR`): Exact identifier matching the article subfolder name (`<Manufacturer>.<SanitizedPartNr>`, e.g., `SIE.5SG6206`).

* **Type Number** (`P_ARTICLE_TYPENR`): Exact manufacturer model designation from datasheet (e.g., `5SG6206`).

* **Order Number** (`P_ARTICLE_ORDERNR`): Manufacturer catalog / ordering code.

* **Manufacturer** (`P_ARTICLE_MANUFACTURER`): Short manufacturer code registered in `KNOWN_MANUFACTURERS` (e.g., `SIE`, `PXC`, `ELB`, `ESKA`, `LIN`, `PF`, `EFB`, `HP`, `MURR`).

* **Designation 1** (`P_ARTICLE_DESCR1`) – **Multilingual (`pl_PL`, `en_US`, `de_DE`)**:

  * Concise, accurate functional description along with key technical parameters (e.g., `Obudowa górna revos 24 - boczna, z dławikiem M32, Ø 16 - 25 mm`, `Obudowa cokołowa revos 16H - z pokrywą, 2x dławik M32, Ø 16 - 25 mm`, `Wkładka bezpiecznikowa NEOZED D02 63A gG`).

* **Designation 2** (`P_ARTICLE_DESCR2`) – **Multilingual or Universal**:

  * Series, subtype, rating, or frame size (e.g., `D02, 400V AC / 250V DC`).

* **Description / Note** (`P_ARTICLE_NOTE`) – **Multilingual (`pl_PL`, `en_US`, `de_DE`)**:

  * Comprehensive technical specification: standards, rated voltage/current, tripping characteristic, mounting method, approvals.

### B. Product Grouping Hierarchy (STRICT ENFORCEMENT)

Incorrect classification breaks filtering and navigation in EPLAN Parts Management. Always assign exact official IDs:

1. **Product Top Group (`P_ARTICLE_PRODUCTTOPGROUP`)**:

   * `1` = Electrical engineering (*Elektrotechnika*)

   * `2` = Fluid power (*Płyny*)

   * `3` = Mechanics (*Mechanika*)

   * `4` = Process engineering (*Inżynieria procesowa*)

2. **Product Group (`P_ARTICLE_PRODUCTGROUP`)**:

   * `2` = Relays, contactors (*Przekaźniki, styczniki*)

   * `3` = Terminals (*Zaciski i złączki szynowe*)

   * `4` = Plugs & connectors (*Wtyki i złącza*)

   * `5` = Converters & isolators (*Przetworniki i separatory*)

   * `6` = Protection devices: fuses, MCB, MPCB, RCD (*Zabezpieczenia*)

   * `9` = Electric motors AC/DC, servomotors (*Silniki elektryczne*)

   * `10` = Measuring instruments (*Aparatura pomiarowa*)

   * `12` = Sensors, switches, pushbuttons (*Czujniki, łączniki, przyciski*)

   * `13` = Transformers (*Transformatory*)

   * `26` = PLC, IPC, HMI panels (*Sterowniki PLC, IPC, HMI*)

   * `29` = **Cables** (*Kable*)

   * `30` = Power supplies & converters (*Zasilacze i przetwornice*)

   * `49` = Housings & enclosures (*Obudowy i puszki mechaniczne*)

3. **Critical Product Subgroup Rules (`P_ARTICLE_PRODUCTSUBGROUP`)**:

   * **Electric Motors (asynchronous, synchronous, servomotors)**:

     * `P_ARTICLE_PRODUCTTOPGROUP="1"`, `P_ARTICLE_PRODUCTGROUP="9"`, `P_ARTICLE_PRODUCTSUBGROUP="1"` (*General / Ogólne*).

     * Mandatory code letter: `P_ARTICLE_CODELETTER="M"`.

   * **Pre-assembled Cables with Factory Connectors (copper/fiber patchcords, RJ45, DisplayPort, HDMI, USB, active extension cables, sensor cordsets)**:

     * `P_ARTICLE_PRODUCTTOPGROUP="1"`, `P_ARTICLE_PRODUCTGROUP="29"`, `P_ARTICLE_PRODUCTSUBGROUP="184"` (*Prefabricated / Konfekcjonowane*).

     * **NEVER classify pre-assembled cables as Subgroup `1` (General)!**

   * **Bulk / Spool Cables without Connectors** (e.g., raw industrial Ethernet FC TP cable sold by meter):

     * `P_ARTICLE_PRODUCTTOPGROUP="1"`, `P_ARTICLE_PRODUCTGROUP="29"`, `P_ARTICLE_PRODUCTSUBGROUP="1"` (*General / Ogólne*).

   * **DIN-Rail Terminals**:

     * `P_ARTICLE_PRODUCTTOPGROUP="1"`, `P_ARTICLE_PRODUCTGROUP="3"`, `P_ARTICLE_PRODUCTSUBGROUP="4"` (*Terminal*).

### C. "Mounting Data" Tab (`dane_montażowe.png`) & Media Paths

* **Weight** (`P_ARTICLE_WEIGHT`): Mass in kilograms $[\text{kg}]$ using a dot `.` decimal separator (e.g., $150\text{ g} \rightarrow \text{"0.15"}$).

* **Dimensions**: Width (`P_ARTICLE_WIDTH`), Height (`P_ARTICLE_HEIGHT`), Depth (`P_ARTICLE_DEPTH`) in millimeters $[\text{mm}]$ (dot `.` decimal separator, pure numbers without unit suffixes).

* **Mounting Space** (`P_ARTICLE_MOUNTINGSPACE`): Footprint area $=\text{Width} \times \text{Height}$ in $[\text{mm}^2]$ (e.g., `"2227.5"`).

* **Image File** (`P_ARTICLE_PICTUREFILE`): EPLAN path macro with backslashes: `$(MD_IMG)\<Manufacturer>\<SanitizedPartNr>.png` (bundled inside `.edz` at `items/picture/<Manufacturer>/<SanitizedPartNr>.png`).

* **Datasheet / DTR Document File** (`P_ARTICLE_DOCUMENTFILE`): EPLAN path macro with backslashes: `$(MD_DOC)\<Manufacturer>\<SanitizedPartNr>_datasheet.pdf` (bundled inside `.edz` at `items/documents/<Manufacturer>/<SanitizedPartNr>_datasheet.pdf`).

### D. Terminal Logic & Function Templates (`functiontemplate`)

Define accurate terminal connection points inside `<variant>` based on the official wiring diagram:

* Supply terminals (`A1`, `A2`, `L+`, `M`, etc.),

* Input/control terminals (`E0`, `E1`, `I1`, etc.),

* Output contacts COM/NC/NO (`11, 12, 14`, `13, 14`, etc.) with valid `functiondefcategory`, `functiondefgroup`, and `functiondefid`.

* **3-Phase Motors**: `functiondefcategory="1000"`, `functiondefgroup="1"`, `functiondefid="1"`, terminals `U1, V1, W1, PE` (or 6-terminal block `U1, V1, W1, U2, V2, W2, PE`), symbol `IEC_symbol;1;20;0`.

### E. EPLAN Pro Panel: Clearances, Drilling Patterns & 3D Macros

* **Cooling / Service Clearances**: Populate `P_ARTICLE_CLEARANCE_LEFT`, `P_ARTICLE_CLEARANCE_RIGHT`, `P_ARTICLE_CLEARANCE_TOP`, `P_ARTICLE_CLEARANCE_BOTTOM` (in $[\text{mm}]$) from manufacturer documentation.

* **Drilling Pattern (`.construction.xml`)**: For panel/screw-mounted devices (transformers, open-frame/chassis power supplies, heavy drives), generate `items/partxml/<Manufacturer>.<SanitizedPartNr>.construction.xml` with exact hole spacing and diameters, and link it in `part.xml` via `P_ARTICLE_CONSTRUCTION_FILE`.

* **3D Macros (`.ema` / `.ems` / `.step`)**: EPLAN natively uses `.ema`/`.ems`. If the user provides a `.step` CAD model, bundle it in the working folder and generate a helper C# script automating `.ema` macro creation in EPLAN Pro Panel.
