const niveaux = {
  niveau1: [
    {
      chapitre: "Hydrocarbures",
      pieces: ["simples", "CₙH₂ₙ₊₂", "CH₄", "eau", "carbone", "oxygène", "dioxyde", "monoxyde", "suie"],
      phrase: [
        "Les alcanes sont des hydrocarbures qui ne contiennent que des liaisons ",
        { id: 1, correct: "simples" },
        ". Leur formule générale est ",
        { id: 2, correct: "CₙH₂ₙ₊₂" },
        ". Le méthane a pour formule brute ",
        { id: 3, correct: "CH₄" },
        ". Lors de la combustion complète, on obtient du dioxyde de carbone et de l’",
        { id: 4, correct: "eau" },
        ". Une combustion incomplète peut produire du ",
        { id: 5, correct: "suie" },
        ", responsable de la suie."
      ]
    },
    {
      chapitre: "Acide-Base",
      pieces: ["H⁺", "OH⁻", "inférieur", "supérieur", "égal", "neutre", "acide", "base"],
      phrase: [
        "Un acide est une espèce chimique capable de libérer des ions ",
        { id: 1, correct: "H⁺" },
        " en solution aqueuse. Une base libère des ions ",
        { id: 2, correct: "OH⁻" },
        ". Le pH d’une solution acide est ",
        { id: 3, correct: "inférieur" },
        " à 7, celui d’une base est ",
        { id: 4, correct: "supérieur" },
        " à 7, et celui d’une solution neutre est ",
        { id: 5, correct: "égal" },
        " à 7."
      ]
    },
    {
      chapitre: "Métaux usuels",
      pieces: ["usuels", "dioxygène", "oxydation", "fer", "cuivre", "aluminium", "rouille"],
      phrase: [
        "Le fer, le cuivre et l’aluminium sont des métaux ",
        { id: 1, correct: "usuels" },
        " utilisés. Le fer rouille au contact de l’eau et du ",
        { id: 2, correct: "dioxygène" },
        " de l’air. Cette réaction est appelée ",
        { id: 3, correct: "oxydation" },
        "."
      ]
    },
    {
      chapitre: "Solutions aqueuses",
      pieces: ["soluté", "solvant", "aqueuse", "salée", "eau", "liquide", "solide"],
      phrase: [
        "Une solution aqueuse est un mélange homogène obtenu en dissolvant une substance, appelée ",
        { id: 1, correct: "soluté" },
        ", dans un liquide appelé ",
        { id: 2, correct: "solvant" },
        ". Lorsque l’eau est le solvant, on parle de solution ",
        { id: 3, correct: "aqueuse" },
        ". Si le soluté est un sel, la solution est dite ",
        { id: 4, correct: "salée" },
        "."
      ]
    }
  ],

  niveau2: [
    {
      chapitre: "Hydrocarbures",
      pieces: ["carbone", "hydrogène", "liaison", "simples", "double", "triple", "alcènes", "alcynes"],
      phrase: [
        "Les hydrocarbures sont des composés formés uniquement d’",
        { id: 1, correct: "carbone" },
        " et d’",
        { id: 2, correct: "hydrogène" },
        ". Les alcanes possèdent uniquement des ",
        { id: 3, correct: "simples" },
        " liaisons, alors que les alcènes en possèdent une ",
        { id: 4, correct: "double" },
        " liaison."
      ]
    },
    {
      chapitre: "Acide-Base",
      pieces: ["diminue", "augmente", "acide", "basique", "neutre", "pH"],
      phrase: [
        "Lorsque l’on verse un acide dans de l’eau, le pH de la solution ",
        { id: 1, correct: "diminue" },
        ". Si l’on ajoute une base, le pH ",
        { id: 2, correct: "augmente" },
        ". Le jus de citron est une solution ",
        { id: 3, correct: "acide" },
        ", tandis que l’eau de Javel est une solution ",
        { id: 4, correct: "basique" },
        "."
      ]
    },
    {
      chapitre: "Métaux usuels",
      pieces: ["gaz", "dihydrogène", "métal", "réaction", "acide", "solution"],
      phrase: [
        "Lorsqu’un métal comme le zinc réagit avec un acide, il se forme un ",
        { id: 1, correct: "solution" },
        " et du ",
        { id: 2, correct: "dihydrogène" },
        " gazeux. C’est une ",
        { id: 3, correct: "réaction" },
        " chimique entre un ",
        { id: 4, correct: "métal" },
        " et un acide."
      ]
    },
    {
      chapitre: "Solutions aqueuses",
      pieces: ["eau", "dilution", "soluté", "concentration", "solution"],
      phrase: [
        "On peut diminuer la concentration d’une solution en ajoutant de l’",
        { id: 1, correct: "eau" },
        " : on parle de ",
        { id: 2, correct: "dilution" },
        ". À l’inverse, on peut l’augmenter en ajoutant plus de ",
        { id: 3, correct: "soluté" },
        "."
      ]
    }
  ],

  niveau3: [
    {
      chapitre: "Hydrocarbures",
      pieces: ["CH₄", "domestique", "alcanes", "gaz", "inflammable"],
      phrase: [
        "La formule brute du méthane est ",
        { id: 1, correct: "CH₄" },
        ". C’est un gaz inflammable utilisé comme gaz ",
        { id: 2, correct: "domestique" },
        ". Il appartient à la famille des ",
        { id: 3, correct: "alcanes" },
        "."
      ]
    },
    {
      chapitre: "Acide-Base",
      pieces: ["acide", "fort", "14", "pH", "neutre"],
      phrase: [
        "Lorsque du jus de citron est versé dans de l’eau, la solution devient ",
        { id: 1, correct: "acide" },
        ". L’acide chlorhydrique est un acide ",
        { id: 2, correct: "fort" },
        ". Une base forte a un pH proche de ",
        { id: 3, correct: "14" },
        "."
      ]
    },
    {
      chapitre: "Métaux usuels",
      pieces: ["léger", "conducteurs", "humidité", "rouille", "métal"],
      phrase: [
        "L’aluminium est un métal ",
        { id: 1, correct: "léger" },
        " qui ne rouille pas. Le cuivre est utilisé dans les fils ",
        { id: 2, correct: "conducteurs" },
        " car il conduit bien l’électricité. Le fer est sensible à l’",
        { id: 3, correct: "humidité" },
        "."
      ]
    },
    {
      chapitre: "Solutions aqueuses",
      pieces: ["sucre", "soluté", "solvant", "liquide", "solide", "gazeuse"],
      phrase: [
        "L’eau sucrée est une solution où le ",
        { id: 1, correct: "sucre" },
        " est le soluté et l’eau est le ",
        { id: 2, correct: "solvant" },
        ". Une solution peut être solide, ",
        { id: 3, correct: "liquide" },
        " ou gazeuse."
      ]
    }
  ]
};

export default niveaux;



