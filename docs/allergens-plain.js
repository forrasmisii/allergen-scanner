var ALLERGEN_RULES = [
  {
    id: "dairy", label: "Tejtermék / Tej", color: "#3B82F6",
    ingredients: [
      { keyword: "tej",          label: "Tej",                       wiki: "tejfehérje-allergia",         severity: "danger" },
      { keyword: "tejpor",       label: "Tejpor",                    wiki: "tejfehérje-allergia",         severity: "danger" },
      { keyword: "tejfehérje",   label: "Tejfehérje",                wiki: "tejfehérje-allergia",         severity: "danger" },
      { keyword: "tejsavó",      label: "Tejsavó (savófehérje)",     wiki: "whey protein",               severity: "danger" },
      { keyword: "tejsav",       label: "Tejsav",                    wiki: "tejsav élelmiszer",          severity: "danger" },
      { keyword: "kazein",       label: "Kazein",                    wiki: "kazein allergia",            severity: "danger" },
      { keyword: "vaj",          label: "Vaj",                       wiki: "tejfehérje-allergia",         severity: "danger" },
      { keyword: "tejszín",      label: "Tejszín",                   wiki: "tejfehérje-allergia",         severity: "danger" },
      { keyword: "sajt",         label: "Sajt",                      wiki: "tejfehérje-allergia",         severity: "danger" },
      { keyword: "joghurt",      label: "Joghurt",                   wiki: "tejfehérje-allergia",         severity: "danger" },
      { keyword: "milk",         label: "Tej (milk)",                wiki: "milk allergy",               severity: "danger" },
      { keyword: "milk powder",  label: "Tejpor (milk powder)",      wiki: "milk allergy",               severity: "danger" },
      { keyword: "milk protein", label: "Tejfehérje (milk protein)", wiki: "milk allergy",               severity: "danger" },
      { keyword: "whey",         label: "Savófehérje (whey)",        wiki: "milk allergy",               severity: "danger" },
      { keyword: "casein",       label: "Kazein (casein)",           wiki: "casein allergy",             severity: "danger" },
      { keyword: "caseinate",    label: "Kazeinát (caseinate)",      wiki: "casein allergy",             severity: "danger" },
      { keyword: "lactalbumin",  label: "Laktalbúmin",               wiki: "milk allergy",               severity: "danger" },
      { keyword: "lactoglobulin",label: "Laktoglobulin",             wiki: "milk allergy",               severity: "danger" },
      { keyword: "lactose",      label: "Laktóz",                    wiki: "laktózintolerancia",         severity: "danger" },
      { keyword: "butter",       label: "Vaj (butter)",              wiki: "milk allergy",               severity: "danger" },
      { keyword: "cream",        label: "Tejszín (cream)",           wiki: "milk allergy",               severity: "danger" },
      { keyword: "cheese",       label: "Sajt (cheese)",             wiki: "milk allergy",               severity: "danger" },
      { keyword: "lactic acid",  label: "Tejsav (lactic acid)",      wiki: "lactic acid food",           severity: "danger" },
    ],
  },
  {
    id: "gluten", label: "Glutén", color: "#F59E0B",
    ingredients: [
      { keyword: "búza",       label: "Búza",                     wiki: "lisztérzékenység",    severity: "danger" },
      { keyword: "búzaliszt",  label: "Búzaliszt",                wiki: "lisztérzékenység",    severity: "danger" },
      { keyword: "árpa",       label: "Árpa",                     wiki: "gluténérzékenység",   severity: "danger" },
      { keyword: "rozs",       label: "Rozs",                     wiki: "lisztérzékenység",    severity: "danger" },
      { keyword: "tönköly",    label: "Tönköly (spelt)",          wiki: "lisztérzékenység",    severity: "danger" },
      { keyword: "zab",        label: "Zab (glutén lehetséges)",  wiki: "gluténérzékenység",   severity: "warning" },
      { keyword: "wheat",      label: "Búza (wheat)",             wiki: "wheat allergy",       severity: "danger" },
      { keyword: "wheat flour",label: "Búzaliszt (wheat flour)",  wiki: "wheat allergy",       severity: "danger" },
      { keyword: "barley",     label: "Árpa (barley)",            wiki: "gluten-related disorders", severity: "danger" },
      { keyword: "rye",        label: "Rozs (rye)",               wiki: "gluten-related disorders", severity: "danger" },
      { keyword: "spelt",      label: "Tönköly (spelt)",          wiki: "gluten-related disorders", severity: "danger" },
      { keyword: "oats",       label: "Zab (oats)",               wiki: "gluten-related disorders", severity: "warning" },
      { keyword: "malt",       label: "Maláta (malt, árpából)",   wiki: "gluten-related disorders", severity: "warning" },
      { keyword: "gluten",     label: "Glutén",                   wiki: "gluténérzékenység",   severity: "danger" },
    ],
  },
  {
    id: "egg", label: "Tojás", color: "#EAB308",
    ingredients: [
      { keyword: "tojás",         label: "Tojás",                      wiki: "tojásallergia",    severity: "danger" },
      { keyword: "tojásfehérje",  label: "Tojásfehérje",               wiki: "tojásallergia",    severity: "danger" },
      { keyword: "egg",           label: "Tojás (egg)",                wiki: "egg allergy",      severity: "danger" },
      { keyword: "albumin",       label: "Albumin (tojásfehérje)",     wiki: "egg allergy",      severity: "danger" },
      { keyword: "ovomucin",      label: "Ovomucin (tojás)",           wiki: "egg allergy",      severity: "danger" },
    ],
  },
  {
    id: "soy", label: "Szója", color: "#84CC16",
    ingredients: [
      { keyword: "szója",      label: "Szója",                  wiki: "szójaalllergia",   severity: "danger" },
      { keyword: "szójaliszt", label: "Szójaliszt",             wiki: "soy allergy",      severity: "danger" },
      { keyword: "soy",        label: "Szója (soy)",            wiki: "soy allergy",      severity: "danger" },
      { keyword: "soya",       label: "Szója (soya)",           wiki: "soy allergy",      severity: "danger" },
      { keyword: "soybean",    label: "Szójabab (soybean)",     wiki: "soy allergy",      severity: "danger" },
      { keyword: "tofu",       label: "Tofu (szójából)",        wiki: "soy allergy",      severity: "danger" },
      { keyword: "tempeh",     label: "Tempeh (szójából)",      wiki: "soy allergy",      severity: "danger" },
    ],
  },
  {
    id: "nuts", label: "Diófélék", color: "#A16207",
    ingredients: [
      { keyword: "dió",       label: "Dió",                wiki: "dióallergia",        severity: "danger" },
      { keyword: "mandula",   label: "Mandula",            wiki: "mandulaallergia",    severity: "danger" },
      { keyword: "mogyoró",   label: "Mogyoró",            wiki: "mogyoróallergia",    severity: "danger" },
      { keyword: "kesudió",   label: "Kesudió",            wiki: "tree nut allergy",   severity: "danger" },
      { keyword: "pisztácia", label: "Pisztácia",          wiki: "tree nut allergy",   severity: "danger" },
      { keyword: "almond",    label: "Mandula (almond)",   wiki: "tree nut allergy",   severity: "danger" },
      { keyword: "walnut",    label: "Dió (walnut)",       wiki: "tree nut allergy",   severity: "danger" },
      { keyword: "hazelnut",  label: "Mogyoró (hazelnut)", wiki: "tree nut allergy",   severity: "danger" },
      { keyword: "cashew",    label: "Kesudió (cashew)",   wiki: "tree nut allergy",   severity: "danger" },
      { keyword: "pistachio", label: "Pisztácia",          wiki: "tree nut allergy",   severity: "danger" },
      { keyword: "pecan",     label: "Pekándió (pecan)",   wiki: "tree nut allergy",   severity: "danger" },
      { keyword: "macadamia", label: "Makadámdió",         wiki: "tree nut allergy",   severity: "danger" },
    ],
  },
  {
    id: "preservatives", label: "Problémás tartósítószerek", color: "#EC4899",
    ingredients: [
      { keyword: "e200",             label: "E200 — Szorbinsav",                     wiki: "szorbinsav",             severity: "warning" },
      { keyword: "e202",             label: "E202 — Kálium-szorbát",                 wiki: "kálium-szorbát",         severity: "warning" },
      { keyword: "szorbinsav",       label: "Szorbinsav (E200)",                     wiki: "szorbinsav",             severity: "warning" },
      { keyword: "kálium-szorbát",   label: "Kálium-szorbát (E202)",                 wiki: "kálium-szorbát",         severity: "warning" },
      { keyword: "potassium sorbate",label: "Kálium-szorbát (potassium sorbate)",    wiki: "potassium sorbate food", severity: "warning" },
      { keyword: "e210",             label: "E210 — Benzoesav",                      wiki: "benzoesav élelmiszer",   severity: "danger" },
      { keyword: "e211",             label: "E211 — Nátrium-benzoát",                wiki: "nátrium-benzoát",        severity: "danger" },
      { keyword: "e212",             label: "E212 — Kálium-benzoát",                 wiki: "benzoate food additive", severity: "danger" },
      { keyword: "e213",             label: "E213 — Kalcium-benzoát",                wiki: "benzoate food additive", severity: "danger" },
      { keyword: "benzoesav",        label: "Benzoesav (E210)",                      wiki: "benzoesav",              severity: "danger" },
      { keyword: "nátrium-benzoát",  label: "Nátrium-benzoát (E211)",                wiki: "nátrium-benzoát",        severity: "danger" },
      { keyword: "sodium benzoate",  label: "Nátrium-benzoát (sodium benzoate)",     wiki: "sodium benzoate allergy",severity: "danger" },
      { keyword: "benzoate",         label: "Benzoát",                               wiki: "benzoate food additive", severity: "danger" },
      { keyword: "e220",             label: "E220 — Kén-dioxid (SO₂)",               wiki: "kén-dioxid élelmiszer",  severity: "danger" },
      { keyword: "e221",             label: "E221 — Nátrium-szulfit",                wiki: "sulphite food allergy",  severity: "danger" },
      { keyword: "e222",             label: "E222 — Nátrium-hidrogén-szulfit",       wiki: "sulphite food allergy",  severity: "danger" },
      { keyword: "e223",             label: "E223 — Nátrium-metabiszulfit",          wiki: "sulphite food allergy",  severity: "danger" },
      { keyword: "e224",             label: "E224 — Kálium-metabiszulfit",           wiki: "sulphite food allergy",  severity: "danger" },
      { keyword: "e228",             label: "E228 — Kálium-hidrogén-szulfit",        wiki: "sulphite food allergy",  severity: "danger" },
      { keyword: "kén-dioxid",       label: "Kén-dioxid (E220)",                     wiki: "sulphite food allergy",  severity: "danger" },
      { keyword: "szulfit",          label: "Szulfit",                               wiki: "sulphite food allergy",  severity: "danger" },
      { keyword: "sulphite",         label: "Szulfit (sulphite)",                    wiki: "sulphite food allergy",  severity: "danger" },
      { keyword: "sulfite",          label: "Szulfit (sulfite)",                     wiki: "sulphite food allergy",  severity: "danger" },
      { keyword: "sulphur dioxide",  label: "Kén-dioxid (sulphur dioxide)",          wiki: "sulphite food allergy",  severity: "danger" },
      { keyword: "sulfur dioxide",   label: "Kén-dioxid (sulfur dioxide)",           wiki: "sulphite food allergy",  severity: "danger" },
      { keyword: "e249",             label: "E249 — Kálium-nitrit",                  wiki: "nitrit élelmiszer",      severity: "warning" },
      { keyword: "e250",             label: "E250 — Nátrium-nitrit",                 wiki: "nátrium-nitrit",         severity: "warning" },
      { keyword: "e251",             label: "E251 — Nátrium-nitrát",                 wiki: "nitrit élelmiszer",      severity: "warning" },
      { keyword: "e252",             label: "E252 — Kálium-nitrát",                  wiki: "nitrit élelmiszer",      severity: "warning" },
      { keyword: "nátrium-nitrit",   label: "Nátrium-nitrit (E250)",                 wiki: "nátrium-nitrit",         severity: "warning" },
      { keyword: "sodium nitrite",   label: "Nátrium-nitrit (sodium nitrite)",       wiki: "sodium nitrite health",  severity: "warning" },
      { keyword: "e320",             label: "E320 — BHA (butilhidroxianizol)",       wiki: "butylated hydroxyanisole", severity: "warning" },
      { keyword: "e321",             label: "E321 — BHT (butilhidroxitoluol)",       wiki: "butylated hydroxytoluene", severity: "warning" },
      { keyword: "bha",              label: "BHA — Butilhidroxianizol (E320)",       wiki: "butylated hydroxyanisole", severity: "warning" },
      { keyword: "bht",              label: "BHT — Butilhidroxitoluol (E321)",       wiki: "butylated hydroxytoluene", severity: "warning" },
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
        matches.push({ label: ing.label, wiki: ing.wiki, severity: ing.severity });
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
