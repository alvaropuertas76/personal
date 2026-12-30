// Los 110 objetos del catálogo Messier, en orden. La primera letra es el tipo
// (n nebulosa, g galaxia, c cúmulo, o otro) y las otras tres, la constelación.
const CODES = `
  nTau cAqr cCVn cSco cSer cSco cSco nSgr cOph cOph
  cSct cOph cHer cOph cPeg nSer nSgr cSgr cOph nSgr
  cSgr cSgr cSgr oSgr cSgr cSct nVul cSgr cCyg cCap
  gAnd gAnd gTri cPer cGem cAur cAur cAur cCyg oUMa
  cCMa nOri nOri cCnc cTau cPup cPup cHya gVir cMon
  gCVn cCas cCom cSgr cSgr cLyr nLyr gVir gVir gVir
  gVir cOph gCVn gCom gLeo gLeo cCnc cHya cSgr cSgr
  cSge cAqr oAqr gPsc cSgr nPer gCet nOri cLep cSco
  gUMa gUMa gHya gVir gCom gVir gVir gCom gVir gVir
  gCom cHer cPup gCVn gLeo gLeo nUMa gCom gCom gCom
  gUMa gDra cCas gVir gLeo gCVn cOph gUMa gUMa gAnd
`.trim().split(/\s+/);

const TYPES = { n: 'nebulosa', g: 'galaxia', c: 'cumulo', o: 'otro' };

const CONSTELLATIONS = {
  And: { es: "Andrómeda", en: "Andromeda" },
  Aqr: { es: "Acuario", en: "Aquarius" },
  Aur: { es: "Auriga", en: "Auriga" },
  CMa: { es: "Can Mayor", en: "Canis Major" },
  CVn: { es: "Perros de Caza", en: "Canes Venatici" },
  Cap: { es: "Capricornio", en: "Capricornus" },
  Cas: { es: "Casiopea", en: "Cassiopeia" },
  Cet: { es: "Ballena", en: "Cetus" },
  Cnc: { es: "Cáncer", en: "Cancer" },
  Com: { es: "Cabellera de Berenice", en: "Coma Berenices" },
  Cyg: { es: "Cisne", en: "Cygnus" },
  Dra: { es: "Dragón", en: "Draco" },
  Gem: { es: "Géminis", en: "Gemini" },
  Her: { es: "Hércules", en: "Hercules" },
  Hya: { es: "Hidra", en: "Hydra" },
  Leo: { es: "Leo", en: "Leo" },
  Lep: { es: "Liebre", en: "Lepus" },
  Lyr: { es: "Lira", en: "Lyra" },
  Mon: { es: "Unicornio", en: "Monoceros" },
  Oph: { es: "Ofiuco", en: "Ophiuchus" },
  Ori: { es: "Orión", en: "Orion" },
  Peg: { es: "Pegaso", en: "Pegasus" },
  Per: { es: "Perseo", en: "Perseus" },
  Psc: { es: "Piscis", en: "Pisces" },
  Pup: { es: "Popa", en: "Puppis" },
  Sco: { es: "Escorpio", en: "Scorpius" },
  Sct: { es: "Escudo", en: "Scutum" },
  Ser: { es: "Serpiente", en: "Serpens" },
  Sge: { es: "Flecha", en: "Sagitta" },
  Sgr: { es: "Sagitario", en: "Sagittarius" },
  Tau: { es: "Tauro", en: "Taurus" },
  Tri: { es: "Triángulo", en: "Triangulum" },
  UMa: { es: "Osa Mayor", en: "Ursa Major" },
  Vir: { es: "Virgo", en: "Virgo" },
  Vul: { es: "Zorra", en: "Vulpecula" },
};

const NAMES = {
  1: { es: "Nebulosa del Cangrejo", en: "Crab Nebula" },
  6: { es: "Cúmulo de la Mariposa", en: "Butterfly Cluster" },
  7: { es: "Cúmulo de Ptolomeo", en: "Ptolemy Cluster" },
  8: { es: "Nebulosa de la Laguna", en: "Lagoon Nebula" },
  11: { es: "Cúmulo del Pato Salvaje", en: "Wild Duck Cluster" },
  13: { es: "Cúmulo de Hércules", en: "Hercules Cluster" },
  16: { es: "Nebulosa del Águila", en: "Eagle Nebula" },
  17: { es: "Nebulosa Omega", en: "Omega Nebula" },
  20: { es: "Nebulosa Trífida", en: "Trifid Nebula" },
  24: { es: "Nube estelar de Sagitario", en: "Sagittarius Star Cloud" },
  27: { es: "Nebulosa Dumbbell", en: "Dumbbell Nebula" },
  31: { es: "Galaxia de Andrómeda", en: "Andromeda Galaxy" },
  33: { es: "Galaxia del Triángulo", en: "Triangulum Galaxy" },
  42: { es: "Nebulosa de Orión", en: "Orion Nebula" },
  44: { es: "Cúmulo del Pesebre", en: "Beehive Cluster" },
  45: { es: "Las Pléyades", en: "The Pleiades" },
  51: { es: "Galaxia del Remolino", en: "Whirlpool Galaxy" },
  57: { es: "Nebulosa del Anillo", en: "Ring Nebula" },
  63: { es: "Galaxia del Girasol", en: "Sunflower Galaxy" },
  64: { es: "Galaxia del Ojo Negro", en: "Black Eye Galaxy" },
  81: { es: "Galaxia de Bode", en: "Bode's Galaxy" },
  82: { es: "Galaxia del Cigarro", en: "Cigar Galaxy" },
  97: { es: "Nebulosa del Búho", en: "Owl Nebula" },
  101: { es: "Galaxia del Molinete", en: "Pinwheel Galaxy" },
  104: { es: "Galaxia del Sombrero", en: "Sombrero Galaxy" },
};

/** [{ number, type, constellation: { es, en }, name: { es, en } | undefined }] */
export const MESSIER = CODES.map((code, index) => ({
  number: index + 1,
  type: TYPES[code[0]],
  constellation: CONSTELLATIONS[code.slice(1)],
  name: NAMES[index + 1],
}));
