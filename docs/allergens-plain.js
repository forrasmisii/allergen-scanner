var ALLERGEN_RULES = [
  {
    id: "dairy", label: "Dairy / Milk", color: "#3B82F6",
    ingredients: [
      { keyword: "tej", label: "tej (milk)", severity: "danger" },
      { keyword: "tejpor", label: "tejpor (milk powder)", severity: "danger" },
      { keyword: "tejfehérje", label: "tejfehérje (milk protein)", severity: "danger" },
      { keyword: "tejsavó", label: "tejsavó (whey)", severity: "danger" },
      { keyword: "tejsav", label: "tejsav (lactic acid — may be dairy)", severity: "warning" },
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
      { keyword: "lactic acid", label: "lactic acid (may be dairy)", severity: "warning" },
    ],
  },
  {
    id: "gluten", label: "Gluten", color: "#F59E0B",
    ingredients: [
      { keyword: "búza", label: "búza (wheat)", severity: "danger" },
      { keyword: "búzaliszt", label: "búzaliszt (wheat flour)", severity: "danger" },
      { keyword: "árpa", label: "árpa (barley)", severity: "danger" },
      { keyword: "rozs", label: "rozs (rye)", severity: "danger" },
      { keyword: "tönköly", label: "tönköly (spelt)", severity: "danger" },
      { keyword: "zab", label: "zab (oats)", severity: "warning" },
      { keyword: "wheat", label: "wheat", severity: "danger" },
      { keyword: "wheat flour", label: "wheat flour", severity: "danger" },
      { keyword: "barley", label: "barley", severity: "danger" },
      { keyword: "rye", label: "rye", severity: "danger" },
      { keyword: "spelt", label: "spelt", severity: "danger" },
      { keyword: "oats", label: "oats", severity: "warning" },
      { keyword: "malt", label: "malt (usually barley)", severity: "warning" },
      { keyword: "gluten", label: "gluten", severity: "danger" },
    ],
  },
  {
    id: "egg", label: "Egg", color: "#EAB308",
    ingredients: [
      { keyword: "tojás", label: "tojás (egg)", severity: "danger" },
      { keyword: "tojásfehérje", label: "tojásfehérje (egg white)", severity: "danger" },
      { keyword: "egg", label: "egg", severity: "danger" },
      { keyword: "albumin", label: "albumin (egg white protein)", severity: "danger" },
      { keyword: "ovomucin", label: "ovomucin", severity: "danger" },
    ],
  },
  {
    id: "soy", label: "Soy", color: "#84CC16",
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
    id: "nuts", label: "Tree Nuts", color: "#A16207",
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
