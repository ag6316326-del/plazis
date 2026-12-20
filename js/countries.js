(function () {
  const OF = (window.OF = window.OF || {});
  const raw = `
AD|Andorra|EUR|euro
AE|Emiratos Árabes Unidos|AED|dírham de los Emiratos Árabes Unidos
AF|Afganistán|AFN|afgani
AG|Antigua y Barbuda|XCD|dólar del Caribe Oriental
AL|Albania|ALL|lek
AM|Armenia|AMD|dram armenio
AO|Angola|AOA|kwanza
AR|Argentina|ARS|peso argentino
AT|Austria|EUR|euro
AU|Australia|AUD|dólar australiano
AZ|Azerbaiyán|AZN|manat azerbaiyano
BA|Bosnia y Herzegovina|BAM|marco convertible
BB|Barbados|BBD|dólar de Barbados
BD|Bangladés|BDT|taka
BE|Bélgica|EUR|euro
BF|Burkina Faso|XOF|franco CFA de África Occidental
BG|Bulgaria|EUR|euro
BH|Baréin|BHD|dinar bareiní
BI|Burundi|BIF|franco burundés
BJ|Benín|XOF|franco CFA de África Occidental
BN|Brunéi|BND|dólar de Brunéi|Brunei;Brunéi Darussalam
BO|Bolivia|BOB|boliviano
BR|Brasil|BRL|real brasileño|Brazil
BS|Bahamas|BSD|dólar bahameño
BT|Bután|BTN|ngultrum
BW|Botsuana|BWP|pula
BY|Bielorrusia|BYN|rublo bielorruso|Belarús;Belarus
BZ|Belice|BZD|dólar beliceño
CA|Canadá|CAD|dólar canadiense
CD|República Democrática del Congo|CDF|franco congoleño|Congo Kinshasa;RDC
CF|República Centroafricana|XAF|franco CFA de África Central
CG|Congo|XAF|franco CFA de África Central|República del Congo;Congo Brazzaville
CH|Suiza|CHF|franco suizo
CI|Costa de Marfil|XOF|franco CFA de África Occidental|Costa de Marfil
CL|Chile|CLP|peso chileno
CM|Camerún|XAF|franco CFA de África Central
CN|China|CNY|yuan renminbi|República Popular China
CO|Colombia|COP|peso colombiano
CR|Costa Rica|CRC|colón costarricense
CU|Cuba|CUP|peso cubano
CV|Cabo Verde|CVE|escudo caboverdiano
CY|Chipre|EUR|euro
CZ|Chequia|CZK|corona checa|República Checa;Chequia
DE|Alemania|EUR|euro
DJ|Yibuti|DJF|franco yibutiano
DK|Dinamarca|DKK|corona danesa
DM|Dominica|XCD|dólar del Caribe Oriental
DO|República Dominicana|DOP|peso dominicano
DZ|Argelia|DZD|dinar argelino
EC|Ecuador|USD|dólar estadounidense
EE|Estonia|EUR|euro
EG|Egipto|EGP|libra egipcia
ER|Eritrea|ERN|nakfa
ES|España|EUR|euro
ET|Etiopía|ETB|birr etíope
FI|Finlandia|EUR|euro
FJ|Fiyi|FJD|dólar fiyiano
FM|Micronesia|USD|dólar estadounidense|Estados Federados de Micronesia
FR|Francia|EUR|euro
GA|Gabón|XAF|franco CFA de África Central
GB|Reino Unido|GBP|libra esterlina|Gran Bretaña;Inglaterra;Reino Unido
GD|Granada|XCD|dólar del Caribe Oriental
GE|Georgia|GEL|lari
GH|Ghana|GHS|cedi ghanés
GM|Gambia|GMD|dalasi
GN|Guinea|GNF|franco guineano
GQ|Guinea Ecuatorial|XAF|franco CFA de África Central
GR|Grecia|EUR|euro
GT|Guatemala|GTQ|quetzal
GW|Guinea-Bisáu|XOF|franco CFA de África Occidental|Guinea-Bissau;Guinea-Bisau
GY|Guyana|GYD|dólar guyanés
HK|Hong Kong|HKD|dólar de Hong Kong
HN|Honduras|HNL|lempira
HR|Croacia|EUR|euro
HT|Haití|HTG|gourde
HU|Hungría|HUF|forinto
ID|Indonesia|IDR|rupia indonesia
IE|Irlanda|EUR|euro
IL|Israel|ILS|séquel israelí
IN|India|INR|rupia india
IQ|Irak|IQD|dinar iraquí
IR|Irán|IRR|rial iraní
IS|Islandia|ISK|corona islandesa
IT|Italia|EUR|euro
JM|Jamaica|JMD|dólar jamaiquino
JO|Jordania|JOD|dinar jordano
JP|Japón|JPY|yen
KE|Kenia|KES|chelín keniano
KG|Kirguistán|KGS|som kirguís
KH|Camboya|KHR|riel
KI|Kiribati|AUD|dólar australiano
KM|Comoras|KMF|franco comorense
KN|San Cristóbal y Nieves|XCD|dólar del Caribe Oriental
KP|Corea del Norte|KPW|won norcoreano
KR|Corea del Sur|KRW|won surcoreano|Corea;República de Corea
KW|Kuwait|KWD|dinar kuwaití
KZ|Kazajistán|KZT|tenge
LA|Laos|LAK|kip
LB|Líbano|LBP|libra libanesa
LC|Santa Lucía|XCD|dólar del Caribe Oriental
LI|Liechtenstein|CHF|franco suizo
LK|Sri Lanka|LKR|rupia de Sri Lanka
LR|Liberia|LRD|dólar liberiano
LS|Lesoto|LSL|loti
LT|Lituania|EUR|euro
LU|Luxemburgo|EUR|euro
LV|Letonia|EUR|euro
LY|Libia|LYD|dinar libio
MA|Marruecos|MAD|dírham marroquí
MC|Mónaco|EUR|euro
MD|Moldavia|MDL|leu moldavo
ME|Montenegro|EUR|euro
MG|Madagascar|MGA|ariary
MH|Islas Marshall|USD|dólar estadounidense
MK|Macedonia del Norte|MKD|denar|Macedonia
ML|Malí|XOF|franco CFA de África Occidental
MM|Myanmar|MMK|kyat|Birmania
MN|Mongolia|MNT|tugrik
MO|Macao|MOP|pataca
MR|Mauritania|MRU|ouguiya
MT|Malta|EUR|euro
MU|Mauricio|MUR|rupia de Mauricio
MV|Maldivas|MVR|rufiyaa
MW|Malaui|MWK|kwacha malauí
MX|México|MXN|peso mexicano
MY|Malasia|MYR|ringgit
MZ|Mozambique|MZN|metical
NA|Namibia|NAD|dólar namibio
NE|Níger|XOF|franco CFA de África Occidental
NG|Nigeria|NGN|naira
NI|Nicaragua|NIO|córdoba nicaragüense
NL|Países Bajos|EUR|euro|Holanda;Paises Bajos
NO|Noruega|NOK|corona noruega
NP|Nepal|NPR|rupia nepalí
NR|Nauru|AUD|dólar australiano
NZ|Nueva Zelanda|NZD|dólar neozelandés
OM|Omán|OMR|rial omaní
PA|Panamá|PAB|balboa
PE|Perú|PEN|sol
PG|Papúa Nueva Guinea|PGK|kina
PH|Filipinas|PHP|peso filipino
PK|Pakistán|PKR|rupia pakistaní
PL|Polonia|PLN|esloti
PS|Palestina|ILS|séquel israelí
PT|Portugal|EUR|euro
PW|Palaos|USD|dólar estadounidense
PY|Paraguay|PYG|guaraní
QA|Catar|QAR|rial catarí
RO|Rumanía|RON|leu rumano|Rumania
RS|Serbia|RSD|dinar serbio
RU|Rusia|RUB|rublo ruso
RW|Ruanda|RWF|franco ruandés
SA|Arabia Saudita|SAR|rial saudí
SB|Islas Salomón|SBD|dólar de las Islas Salomón
SC|Seychelles|SCR|rupia seychellense
SD|Sudán|SDG|libra sudanesa
SE|Suecia|SEK|corona sueca
SG|Singapur|SGD|dólar de Singapur
SI|Eslovenia|EUR|euro
SK|Eslovaquia|EUR|euro
SL|Sierra Leona|SLE|leone
SM|San Marino|EUR|euro
SN|Senegal|XOF|franco CFA de África Occidental
SO|Somalia|SOS|chelín somalí
SR|Surinam|SRD|dólar surinamés
SS|Sudán del Sur|SSP|libra sursudanesa
ST|Santo Tomé y Príncipe|STN|dobra
SV|El Salvador|USD|dólar estadounidense
SY|Siria|SYP|libra siria
SZ|Esuatini|SZL|lilangeni|Suazilandia;Eswatini
TD|Chad|XAF|franco CFA de África Central
TG|Togo|XOF|franco CFA de África Occidental
TH|Tailandia|THB|baht
TJ|Tayikistán|TJS|somoni
TL|Timor Oriental|USD|dólar estadounidense|Timor-Leste
TM|Turkmenistán|TMT|manat turcomano
TN|Túnez|TND|dinar tunecino
TO|Tonga|TOP|paanga
TR|Turquía|TRY|lira turca
TT|Trinidad y Tobago|TTD|dólar de Trinidad y Tobago
TV|Tuvalu|AUD|dólar australiano
TW|Taiwán|TWD|nuevo dólar taiwanés
TZ|Tanzania|TZS|chelín tanzano
UA|Ucrania|UAH|grivna
UG|Uganda|UGX|chelín ugandés
US|Estados Unidos|USD|dólar estadounidense|EEUU;EE. UU.;USA;Estados Unidos de América
UY|Uruguay|UYU|peso uruguayo
UZ|Uzbekistán|UZS|som uzbeko
VA|Ciudad del Vaticano|EUR|euro|Vaticano
VC|San Vicente y las Granadinas|XCD|dólar del Caribe Oriental
VE|Venezuela|VES|bolívar|Republica Bolivariana de Venezuela;Venezuela
VN|Vietnam|VND|dong
VU|Vanuatu|VUV|vatu
WS|Samoa|WST|tala
XK|Kosovo|EUR|euro
YE|Yemen|YER|rial yemení
ZA|Sudáfrica|ZAR|rand
ZM|Zambia|ZMW|kwacha zambiano
ZW|Zimbabue|ZWG|moneda de curso legal
`.trim().split(/\n+/);

  const countries = raw.map((line) => {
    const [code, name, currency, currencyName, alias] = line.split("|");
    return {
      code,
      name,
      currency,
      currencyName,
      aliases: alias ? alias.split(";") : []
    };
  });

  const byCode = Object.create(null);
  countries.forEach((c) => { byCode[c.code] = c; });

  const EU = new Set(["AT","BE","BG","HR","CY","CZ","DK","EE","FI","FR","DE","GR","HU","IE","IT","LV","LT","LU","MT","NL","PL","PT","RO","SK","SI","ES","SE","IS","LI","NO"]);
  const SPECIAL = {
    GB: "uk", VE: "ve", MX: "mx", CO: "co", AR: "ar", CL: "cl", PE: "pe", BR: "br",
    UY: "uy", EC: "ec", CR: "cr", PA: "pa", DO: "do", US: "us", PR: "us", CA: "ca",
    CH: "ch", AU: "au", NZ: "nz", JP: "jp"
  };
  const TAX = {
    VE: "RIF", CO: "NIT", MX: "RFC", AR: "CUIT", CL: "RUT", PE: "RUC", EC: "RUC",
    ES: "NIF", UY: "RUT", PA: "RUC", DO: "RNC", BR: "CNPJ", US: "EIN", PR: "EIN",
    GB: "número de sociedad", GT: "NIT", PY: "RUC", BO: "NIT", SV: "NIT", HN: "RTN",
    NI: "RUC", CR: "cédula jurídica"
  };

  OF.countries = countries.slice().sort((a, b) => a.name.localeCompare(b.name, "es"));
  OF.countryByCode = (code) => byCode[code] || null;
  OF.lawKey = (code) => (EU.has(code) ? "eu" : SPECIAL[code] || "default");
  OF.taxLabel = (code) => TAX[code] || "número de identificación fiscal";
  OF.fold = (value) => String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  OF.e = (value) => String(value ?? "").replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));
  OF.paragraphs = (text) => String(text || "").trim().split(/\n\s*\n/).filter(Boolean)
    .map((part) => `<p>${OF.e(part)}</p>`).join("");
  OF.pending = (value, label) => {
    const clean = String(value || "").trim();
    if (clean) return OF.e(clean);
    return `<span class="pendiente">Pendiente de completar: ${OF.e(label)}</span>`;
  };
})();
