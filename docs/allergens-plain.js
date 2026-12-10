var ALLERGEN_RULES = [
  {
    id: "dairy", label: "Tejtermék / Tej", color: "#3B82F6",
    ingredients: [
      { keyword: "tej", label: "tej (milk)", severity: "danger" },
      { keyword: "tejpor", label: "tejpor (milk powder)", severity: "danger" },
      { keyword: "tejfehérje", label: "tejfehérje (milk protein)", severity: "danger" },
      { keyword: "tejsavó", label: "tejsavó (whey)", severity: "danger" },
      // tejsav = lactic acid, konkrétan problémás tejtartalom miatt → danger
      { keyword: "tejsav", label: "tejsav (lactic acid — tejből)", severity: "danger" },
      { keyword: "kazein", label: "kazein (casein)", severity: "danger" },
      { keyword: "vaj", label: "vaj (butter)", severity: "danger" },
      { keyword: "tejszín", label: "tejszín (cream)", severity: "danger" },
      { keyword: "sajt", label: "sajt (cheese)", severity: "danger" },
      { keyword: "joghurt", label: "joghurt", severity: "danger" },
      { keyword: "milk", label: "milk", severity: "danger" },
      { keyword: "milk powder", label: "milk powder", severity: "danger" },
      { keyword: "milk protein", label: "milk protein", severity: "danger" },
      { keyword: "whey", label: "whey", severity: "danger" },
      { keyword: "casein", label: "casein", severity: "danger" },
      { keyword: "caseinate", label: "caseinate", severity: "danger" },
      { keyword: "lactalbumin", label: "lactalbumin", severity: "danger" },
      { keyword: "lactoglobulin", label: "lactoglobulin", severity: "danger" },
      { keyword: "lactose", label: "lactose", severity: "danger" },
      { keyword: "butter", label: "butter", severity: "danger" },
      { keyword: "cream", label: "cream", severity: "danger" },
      { keyword: "cheese", label: "cheese", severity: "danger" },
      { keyword: "lactic acid", label: "lactic acid (tejből eredő)", severity: "danger" },
    ],
  },
  {
    id: "gluten", label: "Glutén", color: "#F59E0B",
    ingredients: [
      { keyword: "búza", label: "búza (wheat)", severity: "danger" },
      { keyword: "búzaliszt", label: "búzaliszt (wheat flour)", severity: "danger" },
      { keyword: "árpa", label: "árpa (barley)", severity: "danger" },
      { keyword: "rozs", label: "rozs (rye)", severity: "danger" },
      { keyword: "tönköly", label: "tönköly (spelt)", severity: "danger" },
      { keyword: "zab", label: "zab (oats — glutén-tartalom lehetséges)", severity: "warning" },
      { keyword: "wheat", label: "wheat", severity: "danger" },
      { keyword: "wheat flour", label: "wheat flour", severity: "danger" },
      { keyword: "barley", label: "barley", severity: "danger" },
      { keyword: "rye", label: "rye", severity: "danger" },
      { keyword: "spelt", label: "spelt", severity: "danger" },
      { keyword: "oats", label: "oats", severity: "warning" },
      { keyword: "malt", label: "malt (maláta, általában árpából)", severity: "warning" },
      { keyword: "gluten", label: "gluten", severity: "danger" },
    ],
  },
  {
    id: "egg", label: "Tojás", color: "#EAB308",
    ingredients: [
      { keyword: "tojás", label: "tojás (egg)", severity: "danger" },
      { keyword: "tojásfehérje", label: "tojásfehérje (egg white)", severity: "danger" },
      { keyword: "egg", label: "egg", severity: "danger" },
      { keyword: "albumin", label: "albumin (tojásfehérje-protein)", severity: "danger" },
      { keyword: "ovomucin", label: "ovomucin", severity: "danger" },
    ],
  },
  {
    id: "soy", label: "Szója", color: "#84CC16",
    ingredients: [
      { keyword: "szója", label: "szója (soy)", severity: "danger" },
      { keyword: "szójaliszt", label: "szójaliszt (soy flour)", severity: "danger" },
      { keyword: "soy", label: "soy", severity: "danger" },
      { keyword: "soya", label: "soya", severity: "danger" },
      { keyword: "soybean", label: "soybean", severity: "danger" },
      { keyword: "tofu", label: "tofu", severity: "danger" },
      { keyword: "tempeh", label: "tempeh", severity: "danger" },
    ],
  },
  {
    id: "nuts", label: "Diófélék", color: "#A16207",
    ingredients: [
      { keyword: "dió", label: "dió (walnut)", severity: "danger" },
      { keyword: "mandula", label: "mandula (almond)", severity: "danger" },
      { keyword: "mogyoró", label: "mogyoró (hazelnut)", severity: "danger" },
      { keyword: "kesudió", label: "kesudió (cashew)", severity: "danger" },
      { keyword: "pisztácia", label: "pisztácia (pistachio)", severity: "danger" },
      { keyword: "almond", label: "almond", severity: "danger" },
      { keyword: "walnut", label: "walnut", severity: "danger" },
      { keyword: "hazelnut", label: "hazelnut", severity: "danger" },
      { keyword: "cashew", label: "cashew", severity: "danger" },
      { keyword: "pistachio", label: "pistachio", severity: "danger" },
      { keyword: "pecan", label: "pecan", severity: "danger" },
      { keyword: "macadamia", label: "macadamia", severity: "danger" },
    ],
  },
  {
    id: "preservatives", label: "Problémás tartósítószerek", color: "#EC4899",
    ingredients: [
      // Szorbátok
      { keyword: "e200", label: "E200 — szorbinsav (szorbát)", severity: "warning" },
      { keyword: "e202", label: "E202 — kálium-szorbát", severity: "warning" },
      { keyword: "szorbinsav", label: "szorbinsav (E200)", severity: "warning" },
      { keyword: "kálium-szorbát", label: "kálium-szorbát (E202)", severity: "warning" },
      { keyword: "potassium sorbate", label: "potassium sorbate (E202)", severity: "warning" },
      // Benzoátok — erős allergiakiváltók
      { keyword: "e210", label: "E210 — benzoesav", severity: "danger" },
      { keyword: "e211", label: "E211 — nátrium-benzoát (asztmakiváltó)", severity: "danger" },
      { keyword: "e212", label: "E212 — kálium-benzoát", severity: "danger" },
      { keyword: "e213", label: "E213 — kalcium-benzoát", severity: "danger" },
      { keyword: "benzoesav", label: "benzoesav (E210)", severity: "danger" },
      { keyword: "nátrium-benzoát", label: "nátrium-benzoát (E211)", severity: "danger" },
      { keyword: "sodium benzoate", label: "sodium benzoate (E211)", severity: "danger" },
      { keyword: "benzoate", label: "benzoate", severity: "danger" },
      // Szulfitok — asztmás/szulfitérzékeny személyeknek
      { keyword: "e220", label: "E220 — kén-dioxid (SO₂)", severity: "danger" },
      { keyword: "e221", label: "E221 — nátrium-szulfit", severity: "danger" },
      { keyword: "e222", label: "E222 — nátrium-hidrogén-szulfit", severity: "danger" },
      { keyword: "e223", label: "E223 — nátrium-metabiszulfit", severity: "danger" },
      { keyword: "e224", label: "E224 — kálium-metabiszulfit", severity: "danger" },
      { keyword: "e228", label: "E228 — kálium-hidrogén-szulfit", severity: "danger" },
      { keyword: "kén-dioxid", label: "kén-dioxid (E220)", severity: "danger" },
      { keyword: "szulfit", label: "szulfit", severity: "danger" },
      { keyword: "sulphite", label: "sulphite / sulfite", severity: "danger" },
      { keyword: "sulfite", label: "sulfite", severity: "danger" },
      { keyword: "sulphur dioxide", label: "sulphur dioxide (E220)", severity: "danger" },
      { keyword: "sulfur dioxide", label: "sulfur dioxide (E220)", severity: "danger" },
      // Nitritek — feldolgozott húsokban
      { keyword: "e249", label: "E249 — kálium-nitrit", severity: "warning" },
      { keyword: "e250", label: "E250 — nátrium-nitrit (feldolgozott hús)", severity: "warning" },
      { keyword: "e251", label: "E251 — nátrium-nitrát", severity: "warning" },
      { keyword: "e252", label: "E252 — kálium-nitrát", severity: "warning" },
      { keyword: "nátrium-nitrit", label: "nátrium-nitrit (E250)", severity: "warning" },
      { keyword: "sodium nitrite", label: "sodium nitrite (E250)", severity: "warning" },
      // BHA/BHT — antioxidáns tartósítók
      { keyword: "e320", label: "E320 — BHA (butilhidroxianizol)", severity: "warning" },
      { keyword: "e321", label: "E321 — BHT (butilhidroxitoluol)", severity: "warning" },
      { keyword: "bha", label: "BHA (E320)", severity: "warning" },
      { keyword: "bht", label: "BHT (E321)", severity: "warning" },
    ],
  },
];

window.analyzeIngredients = function(ingredientsText) {
  if (!ingredientsText) return [];
  var normalized = ingredientsText.toLowerCase();
  var findings = [];
  for (var i = 0; i < ALLERGEN_RULES.length; i++) {
    var allergen = ALLERGEN_RULES[i];
    var matches = [];
    for (var j = 0; j < allergen.ingredients.length; j++) {
      var ing = allergen.ingredients[j];
      if (normalized.indexOf(ing.keyword.toLowerCase()) !== -1) {
        matches.push({ label: ing.label, severity: ing.severity });
      }
    }
    if (matches.length > 0) {
      findings.push({
        allergenId: allergen.id,
        label: allergen.label,
        color: allergen.color,
        matches: matches,
        hasDanger: matches.some(function(m) { return m.severity === 'danger'; }),
      });
    }
  }
  return findings;
};
