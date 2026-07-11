export const SYLLABUS = {
  physics: {
    jamb: [
      { id: 'ph_mechanics',      label: 'Mechanics',             keywords: ['velocity','acceleration','force','mass','weight','friction','momentum','energy','work','power','motion','inertia','gravity','projectile','displacement','speed','distance','torque','equilibrium','pressure','density','upthrust','buoyancy','archimedes','pascal','bernoulli','fluid','elastic','spring','simple machine','pulley','lever','inclined','circular','centripetal','angular'] },
      { id: 'ph_waves',          label: 'Waves & Sound',         keywords: ['wave','frequency','wavelength','amplitude','sound','vibration','oscillation','resonance','interference','diffraction','transverse','longitudinal','node','antinode','standing wave','stationary wave','echo','doppler','pitch','loudness','ultrasound'] },
      { id: 'ph_optics',         label: 'Optics & Light',        keywords: ['light','lens','mirror','refraction','reflection','image','focal','prism','spectrum','colour','color','visible','infrared','ultraviolet','real image','virtual image','magnification','total internal reflection','critical angle','optical fibre','eye','short sight','long sight','concave','convex','plane mirror','refractive index'] },
      { id: 'ph_electricity',    label: 'Electricity',           keywords: ['current','voltage','resistance','circuit','electric','charge','capacitor','conductor','ohm','watt','battery','cell','emf','potential difference','power','energy','rheostat','ammeter','voltmeter','galvanometer','kirchhoff','wheatstone','resistor','series','parallel','electromotive'] },
      { id: 'ph_magnetism',      label: 'Magnetism',             keywords: ['magnetic','field','magnet','flux','induction','electromagnet','coil','solenoid','force on conductor','motor','generator','transformer','alternating','direct current','ac','dc','inductance','faraday','lenz'] },
      { id: 'ph_heat',           label: 'Heat & Thermodynamics', keywords: ['heat','temperature','thermal','specific heat','latent heat','expansion','conduction','convection','radiation','gas law','boyle','charles','pressure law','absolute temperature','kelvin','thermometer','calorimeter','evaporation','vapour','humidity','dew point','greenhouse'] },
      { id: 'ph_modern',         label: 'Modern Physics',        keywords: ['atom','nuclear','radioactive','decay','electron','proton','neutron','quantum','photon','x-ray','photoelectric','fission','fusion','half life','isotope','cathode ray','thermionic','semiconductor','diode','transistor','rectifier'] },
      { id: 'ph_measurement',    label: 'Measurement & Units',   keywords: ['unit','measurement','metre','kilogram','second','dimension','error','significant','scalar','vector','precision','accuracy','vernier','micrometer','scale'] },
    ],
    waec: [
      { id: 'ph_mechanics',      label: 'Mechanics',             keywords: ['velocity','acceleration','force','mass','weight','friction','momentum','energy','work','power','motion','inertia','gravity','projectile','displacement','speed','distance','torque','equilibrium','pressure','density','upthrust','buoyancy','archimedes','pascal','bernoulli','fluid','elastic','spring','simple machine','pulley','lever','inclined','circular','centripetal','angular'] },
      { id: 'ph_waves',          label: 'Waves & Sound',         keywords: ['wave','frequency','wavelength','amplitude','sound','vibration','oscillation','resonance','interference','diffraction','transverse','longitudinal','node','antinode','standing wave','stationary wave','echo','doppler','pitch','loudness','ultrasound'] },
      { id: 'ph_optics',         label: 'Optics & Light',        keywords: ['light','lens','mirror','refraction','reflection','image','focal','prism','spectrum','colour','color','visible','infrared','ultraviolet','real image','virtual image','magnification','total internal reflection','critical angle','optical fibre','eye','short sight','long sight','concave','convex','plane mirror','refractive index'] },
      { id: 'ph_electricity',    label: 'Electricity',           keywords: ['current','voltage','resistance','circuit','electric','charge','capacitor','conductor','ohm','watt','battery','cell','emf','potential difference','power','energy','rheostat','ammeter','voltmeter','galvanometer','kirchhoff','wheatstone','resistor','series','parallel','electromotive'] },
      { id: 'ph_magnetism',      label: 'Magnetism & EM',        keywords: ['magnetic','field','magnet','flux','induction','electromagnet','coil','solenoid','force on conductor','motor','generator','transformer','alternating','direct current','ac','dc','inductance','faraday','lenz'] },
      { id: 'ph_heat',           label: 'Heat & Thermodynamics', keywords: ['heat','temperature','thermal','specific heat','latent heat','expansion','conduction','convection','radiation','gas law','boyle','charles','pressure law','absolute temperature','kelvin','thermometer','calorimeter','evaporation','vapour','humidity','dew point'] },
      { id: 'ph_modern',         label: 'Modern Physics',        keywords: ['atom','nuclear','radioactive','decay','electron','proton','neutron','quantum','photon','x-ray','photoelectric','fission','fusion','half life','isotope','cathode ray','thermionic','semiconductor','diode','transistor','rectifier'] },
    ],
  },

  mathematics: {
    jamb: [
      { id: 'ma_number',         label: 'Number & Numeration',   keywords: ['fraction','decimal','percentage','ratio','proportion','logarithm','index','indices','surd','number base','modular','set','venn','binary','octal','hexadecimal','approximation','significant figure','standard form','sequence','series','arithmetic progression','geometric progression','ap','gp'] },
      { id: 'ma_algebra',        label: 'Algebra',               keywords: ['equation','inequality','quadratic','linear','simultaneous','polynomial','factor','remainder','partial fraction','function','mapping','graph','variation','direct','inverse','joint','matrix','determinant','binary operation','expression','expand','factorize','simplify'] },
      { id: 'ma_geometry',       label: 'Geometry & Mensuration',keywords: ['triangle','circle','polygon','angle','parallel','perpendicular','bearing','locus','construction','theorem','pythagoras','area','perimeter','volume','surface area','cone','cylinder','sphere','prism','pyramid','sector','arc','chord','tangent','inscribed','circumscribed'] },
      { id: 'ma_trigonometry',   label: 'Trigonometry',          keywords: ['sine','cosine','tangent','sin','cos','tan','angle','trigonometric','identity','equation','radian','degree','elevation','depression','bearing','pythagoras','hypotenuse'] },
      { id: 'ma_statistics',     label: 'Statistics & Probability', keywords: ['mean','median','mode','range','standard deviation','variance','probability','frequency','histogram','bar chart','pie chart','ogive','cumulative','data','average','distribution','combination','permutation','arrangement','selection'] },
      { id: 'ma_calculus',       label: 'Calculus',              keywords: ['differentiate','integrate','derivative','gradient','rate of change','maximum','minimum','turning point','integration','definite','indefinite','area under','velocity','acceleration','limit'] },
    ],
    waec: [
      { id: 'ma_number',         label: 'Number & Numeration',   keywords: ['fraction','decimal','percentage','ratio','proportion','logarithm','index','indices','surd','number base','modular','set','venn','binary','sequence','series','arithmetic progression','geometric progression','ap','gp'] },
      { id: 'ma_algebra',        label: 'Algebra',               keywords: ['equation','inequality','quadratic','linear','simultaneous','polynomial','factor','remainder','partial fraction','function','mapping','graph','variation','direct','inverse','matrix','determinant','binary operation','expression','expand','factorize'] },
      { id: 'ma_geometry',       label: 'Geometry & Mensuration',keywords: ['triangle','circle','polygon','angle','parallel','perpendicular','bearing','locus','construction','theorem','pythagoras','area','perimeter','volume','surface area','cone','cylinder','sphere','prism','pyramid','sector','arc','chord','tangent'] },
      { id: 'ma_trigonometry',   label: 'Trigonometry',          keywords: ['sine','cosine','tangent','sin','cos','tan','trigonometric','identity','radian','degree','elevation','depression','bearing'] },
      { id: 'ma_statistics',     label: 'Statistics & Probability', keywords: ['mean','median','mode','range','standard deviation','variance','probability','frequency','histogram','bar chart','pie chart','ogive','cumulative','data','average','distribution','combination','permutation'] },
    ],
  },

  english: {
    jamb: [
      { id: 'en_comprehension',  label: 'Comprehension',         keywords: ['passage','text','paragraph','author','suggest','imply','infer','title','tone','mood','attitude','according','passage above','following passage'] },
      { id: 'en_vocabulary',     label: 'Vocabulary',            keywords: ['meaning','word','synonym','antonym','opposite','conveys','underlined','closest','nearest','best conveys','option that best','replace'] },
      { id: 'en_grammar',        label: 'Grammar & Usage',       keywords: ['grammatically','correct sentence','incorrectly','error','tense','verb','noun','pronoun','adjective','adverb','preposition','conjunction','clause','phrase','subject','predicate','agreement','singular','plural'] },
      { id: 'en_idioms',         label: 'Idioms & Oral Forms',   keywords: ['idiom','expression','figurative','phrasal','proverb','saying','idiomatic','literal','stress','intonation','rhyme','emphasis'] },
    ],
    waec: [
      { id: 'en_comprehension',  label: 'Comprehension',         keywords: ['passage','text','paragraph','author','suggest','imply','infer','title','tone','mood','attitude','according','passage above','following passage'] },
      { id: 'en_vocabulary',     label: 'Vocabulary',            keywords: ['meaning','word','synonym','antonym','opposite','conveys','underlined','closest','nearest','best conveys','option that best','replace'] },
      { id: 'en_grammar',        label: 'Grammar & Usage',       keywords: ['grammatically','correct sentence','incorrectly','error','tense','verb','noun','pronoun','adjective','adverb','preposition','conjunction','clause','phrase','subject','predicate','agreement','singular','plural'] },
      { id: 'en_idioms',         label: 'Idioms & Oral Forms',   keywords: ['idiom','expression','figurative','phrasal','proverb','saying','idiomatic','stress','intonation','rhyme'] },
    ],
  },

  biology: {
    jamb: [
      { id: 'bi_cell',           label: 'Cell Biology',          keywords: ['cell','nucleus','membrane','cytoplasm','mitochondria','chloroplast','organelle','osmosis','diffusion','active transport','mitosis','meiosis','chromosome','dna','rna','gene','protein synthesis'] },
      { id: 'bi_nutrition',      label: 'Nutrition',             keywords: ['nutrition','food','carbohydrate','protein','fat','lipid','vitamin','mineral','enzyme','digestion','absorption','photosynthesis','chlorophyll','glucose','starch','respiration','aerobic','anaerobic','atp'] },
      { id: 'bi_transport',      label: 'Transport & Circulation', keywords: ['blood','heart','artery','vein','capillary','haemoglobin','pulse','circulation','lymph','plasma','platelet','red blood cell','white blood cell','transpiration','xylem','phloem','root','stem'] },
      { id: 'bi_reproduction',   label: 'Reproduction',          keywords: ['reproduction','gamete','sperm','egg','ovum','fertilization','seed','germination','flower','pollination','embryo','placenta','menstrual','sexual','asexual','clone','vegetative'] },
      { id: 'bi_genetics',       label: 'Genetics & Evolution',  keywords: ['genetics','gene','allele','dominant','recessive','phenotype','genotype','heredity','mendel','mutation','natural selection','evolution','adaptation','variation','darwin','species','population'] },
      { id: 'bi_ecology',        label: 'Ecology & Environment', keywords: ['ecosystem','habitat','food chain','food web','producer','consumer','decomposer','population','community','biome','photosynthesis','respiration','carbon cycle','nitrogen cycle','water cycle','pollution','conservation','biotic','abiotic'] },
    ],
    waec: [
      { id: 'bi_cell',           label: 'Cell Biology',          keywords: ['cell','nucleus','membrane','cytoplasm','mitochondria','chloroplast','organelle','osmosis','diffusion','active transport','mitosis','meiosis','chromosome','dna','rna','gene'] },
      { id: 'bi_nutrition',      label: 'Nutrition & Metabolism',keywords: ['nutrition','food','carbohydrate','protein','fat','lipid','vitamin','mineral','enzyme','digestion','absorption','photosynthesis','chlorophyll','glucose','starch','respiration','aerobic','anaerobic','atp'] },
      { id: 'bi_transport',      label: 'Transport Systems',     keywords: ['blood','heart','artery','vein','capillary','haemoglobin','pulse','circulation','lymph','plasma','platelet','red blood cell','white blood cell','transpiration','xylem','phloem'] },
      { id: 'bi_reproduction',   label: 'Reproduction & Growth', keywords: ['reproduction','gamete','sperm','egg','ovum','fertilization','seed','germination','flower','pollination','embryo','placenta','menstrual','sexual','asexual','vegetative'] },
      { id: 'bi_genetics',       label: 'Genetics & Evolution',  keywords: ['genetics','gene','allele','dominant','recessive','phenotype','genotype','heredity','mendel','mutation','natural selection','evolution','adaptation','variation','darwin','species'] },
      { id: 'bi_ecology',        label: 'Ecology',               keywords: ['ecosystem','habitat','food chain','food web','producer','consumer','decomposer','population','community','biome','carbon cycle','nitrogen cycle','water cycle','pollution','conservation','biotic','abiotic'] },
    ],
  },

  chemistry: {
    jamb: [
      { id: 'ch_atomic',         label: 'Atomic Structure',      keywords: ['atom','electron','proton','neutron','orbital','shell','energy level','periodic table','element','isotope','atomic number','mass number','electron configuration','valence','noble gas','alkali','halogen','transition metal'] },
      { id: 'ch_bonding',        label: 'Chemical Bonding',      keywords: ['bond','ionic','covalent','metallic','electronegativity','polar','nonpolar','intermolecular','van der waals','hydrogen bond','lattice','crystal','hybridization','dative','coordinate'] },
      { id: 'ch_stoichiometry',  label: 'Stoichiometry & Mole',  keywords: ['mole','molar mass','stoichiometry','formula','equation','limiting reagent','yield','empirical','molecular formula','avogadro','concentration','molarity','solution','titration','standardisation'] },
      { id: 'ch_states',         label: 'States of Matter & Gas',keywords: ['gas','liquid','solid','pressure','volume','temperature','boyle','charles','ideal gas','vapour','evaporation','boiling','melting','sublimation','kinetic theory','diffusion','effusion'] },
      { id: 'ch_acids',          label: 'Acids, Bases & Salts',  keywords: ['acid','base','salt','ph','neutral','indicator','titration','buffer','hydrolysis','oxide','hydroxide','strong acid','weak acid','alkali','neutralization','dissociation'] },
      { id: 'ch_redox',          label: 'Redox & Electrochemistry', keywords: ['oxidation','reduction','redox','oxidizing agent','reducing agent','oxidation state','electrochemistry','electrolysis','electrode','cathode','anode','cell','standard electrode potential','rusting','corrosion'] },
      { id: 'ch_organic',        label: 'Organic Chemistry',     keywords: ['organic','hydrocarbon','alkane','alkene','alkyne','benzene','alcohol','aldehyde','ketone','acid','ester','amine','polymer','isomer','functional group','reaction','addition','substitution','elimination','fermentation'] },
      { id: 'ch_kinetics',       label: 'Reaction Kinetics & Equilibrium', keywords: ['rate','equilibrium','catalyst','activation energy','le chatelier','reversible','concentration','temperature','pressure','kp','kc','exothermic','endothermic','enthalpy','entropy','hess'] },
    ],
    waec: [
      { id: 'ch_atomic',         label: 'Atomic Structure',      keywords: ['atom','electron','proton','neutron','orbital','shell','energy level','periodic table','element','isotope','atomic number','mass number','electron configuration','valence','noble gas','alkali','halogen','transition metal'] },
      { id: 'ch_bonding',        label: 'Chemical Bonding',      keywords: ['bond','ionic','covalent','metallic','electronegativity','polar','nonpolar','intermolecular','van der waals','hydrogen bond','lattice','crystal','hybridization','dative'] },
      { id: 'ch_stoichiometry',  label: 'Stoichiometry & Mole',  keywords: ['mole','molar mass','stoichiometry','formula','equation','limiting reagent','yield','empirical','molecular formula','avogadro','concentration','molarity','solution','titration'] },
      { id: 'ch_states',         label: 'States of Matter',      keywords: ['gas','liquid','solid','pressure','volume','temperature','boyle','charles','ideal gas','vapour','evaporation','boiling','melting','sublimation','kinetic theory','diffusion'] },
      { id: 'ch_acids',          label: 'Acids, Bases & Salts',  keywords: ['acid','base','salt','ph','neutral','indicator','titration','buffer','hydrolysis','oxide','hydroxide','strong acid','weak acid','alkali','neutralization'] },
      { id: 'ch_redox',          label: 'Redox & Electrochemistry', keywords: ['oxidation','reduction','redox','oxidizing agent','reducing agent','oxidation state','electrochemistry','electrolysis','electrode','cathode','anode','cell','rusting','corrosion'] },
      { id: 'ch_organic',        label: 'Organic Chemistry',     keywords: ['organic','hydrocarbon','alkane','alkene','alkyne','benzene','alcohol','aldehyde','ketone','acid','ester','amine','polymer','isomer','functional group','fermentation'] },
    ],
  },
};

export function getTopicsForSubject(subject, exam) {
  return SYLLABUS[subject]?.[exam] || SYLLABUS[subject]?.waec || SYLLABUS[subject]?.jamb || [];
}

export function filterByTopic(questions, subject, topicId, exam) {
  const topics = getTopicsForSubject(subject, exam);
  const topic  = topics.find(t => t.id === topicId);
  if (!topic) return [];
  // For biology/chemistry: all questions are WAEC, so don't filter by exam board
  const subjectOnly = ['biology','chemistry'];
  const examFilter  = questions.filter(q =>
    q.subject === subject &&
    (subjectOnly.includes(subject) || exam === 'all' || q.exam === exam)
  );
  return examFilter.filter(q =>
    topic.keywords.some(kw =>
      q.q.toLowerCase().includes(kw) ||
      q.o.some(o => o[1].toLowerCase().includes(kw))
    )
  );
}
