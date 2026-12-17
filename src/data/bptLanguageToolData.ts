import {
  AppLanguageMode,
  BptGlossaryTerm,
  ExamPhraseItem,
  QUESTION_TYPE_META,
  QuestionType,
} from '../model/bptModels';

export function questionTypeLabel(
  type: QuestionType,
  mode: AppLanguageMode,
  includeMarks = true
): string {
  const meta = QUESTION_TYPE_META[type];
  if (mode === AppLanguageMode.ENGLISH) {
    return includeMarks ? `${meta.shortLabel} • ${meta.marksLabel}` : meta.shortLabel;
  }
  if (mode === AppLanguageMode.HINDI) {
    switch (type) {
      case QuestionType.VERY_SHORT:
        return includeMarks ? 'अति लघु • 2 अंक' : 'अति लघु';
      case QuestionType.SHORT:
        return includeMarks ? 'लघु उत्तरीय • 5 अंक' : 'लघु उत्तरीय';
      case QuestionType.LONG:
        return includeMarks ? 'दीर्घ उत्तरीय • 10–15 अंक' : 'दीर्घ उत्तरीय';
    }
  }
  switch (type) {
    case QuestionType.VERY_SHORT:
      return includeMarks ? 'Very Short / अति लघु • 2M' : 'Very Short / अति लघु';
    case QuestionType.SHORT:
      return includeMarks ? 'Short / लघु • 5M' : 'Short / लघु';
    case QuestionType.LONG:
      return includeMarks ? 'Long / दीर्घ • 10–15M' : 'Long / दीर्घ';
  }
}

export function navLabel(key: string, mode: AppLanguageMode): string {
  if (mode === AppLanguageMode.HINDI) {
    switch (key) {
      case 'semesters':
        return 'सेमेस्टर';
      case 'search':
        return 'खोजें';
      case 'language':
        return 'EN/हिंदी';
      case 'saved':
        return 'सेव्ड';
      case 'guide':
        return 'गाइड';
      default:
        return key;
    }
  }
  switch (key) {
    case 'semesters':
      return 'Semesters';
    case 'search':
      return 'Search';
    case 'language':
      return 'EN/हिंदी';
    case 'saved':
      return 'Saved';
    case 'guide':
      return 'Guide';
    default:
      return key;
  }
}

export const GLOSSARY_CATEGORIES: string[] = [
  'All',
  'Anatomy',
  'Physiology',
  'Biomechanics',
  'Therapy',
  'Ortho & Neuro',
  'Cardio & Sports',
];

export const GLOSSARY_TERMS: BptGlossaryTerm[] = [
  // Anatomy
  { id: 'g_abd', english: 'Abduction', hindi: 'अपवर्तन / बाहर ले जाना', hinglish: 'apavartan', category: 'Anatomy', meaningHindi: 'अंग को शरीर की मध्य रेखा से दूर ले जाने की गति।', meaningEnglish: 'Movement of a limb away from the midline of the body.' },
  { id: 'g_add', english: 'Adduction', hindi: 'अभिवर्तन / पास लाना', hinglish: 'abhivartan', category: 'Anatomy', meaningHindi: 'अंग को शरीर की मध्य रेखा की ओर लाने की गति।', meaningEnglish: 'Movement of a limb toward the midline of the body.' },
  { id: 'g_flex', english: 'Flexion', hindi: 'आकुंचन / मोड़ना', hinglish: 'aakunchan modna', category: 'Anatomy', meaningHindi: 'जोड़ के बीच का कोण कम होना (मोड़ना)।', meaningEnglish: 'Bending movement that decreases the angle between two bones.' },
  { id: 'g_ext', english: 'Extension', hindi: 'प्रसारण / सीधा करना', hinglish: 'prasaran seedha karna', category: 'Anatomy', meaningHindi: 'जोड़ के बीच का कोण बढ़ना (सीधा करना)।', meaningEnglish: 'Straightening movement that increases the joint angle.' },
  { id: 'g_brach', english: 'Brachial Plexus', hindi: 'ब्रेकियल प्लेक्सस (बाँह तंत्रिका जाल)', hinglish: 'baanh nas jaal', category: 'Anatomy', meaningHindi: 'C5 से T1 नसों का जाल जो कंधे, बाँह और हाथ को सप्लाई देता है।', meaningEnglish: 'C5–T1 spinal nerve network innervating the upper limb.' },
  { id: 'g_rot', english: 'Rotator Cuff', hindi: 'रोटेटर कफ (कंधा स्थिरक मांसपेशियाँ)', hinglish: 'kandha manspeshi', category: 'Anatomy', meaningHindi: 'कंधे के जोड़ को स्थिर रखने वाली 4 मांसपेशियाँ (SITS)।', meaningEnglish: 'Four scapulohumeral muscles (SITS) stabilizing the shoulder.' },
  { id: 'g_carp', english: 'Carpal Tunnel', hindi: 'कार्पल टनल (कलाई सुरंग)', hinglish: 'kalai surang', category: 'Anatomy', meaningHindi: 'कलाई का मार्ग जिससे मीडियन नर्व और फ्लेक्सर टेंडन गुजरते हैं।', meaningEnglish: 'Narrow anterior wrist passage containing the median nerve.' },
  { id: 'g_diaph', english: 'Diaphragm', hindi: 'डायाफ्राम (मध्यपट)', hinglish: 'madhyapat sans peshii', category: 'Anatomy', meaningHindi: 'छाती और पेट के बीच स्थित श्वसन की प्रमुख गुंबदनुमा मांसपेशी।', meaningEnglish: 'Primary dome-shaped inspiratory muscle innervated by C3–C5.' },
  { id: 'g_lig', english: 'Ligament', hindi: 'स्नायुबंधन (लिगामेंट)', hinglish: 'snayubandhan haddi jod', category: 'Anatomy', meaningHindi: 'हड्डी को हड्डी से जोड़ने वाला मजबूत रेशेदार ऊतक।', meaningEnglish: 'Fibrous connective tissue connecting bone to bone.' },
  { id: 'g_tend', english: 'Tendon', hindi: 'कंडरा (टेंडन)', hinglish: 'kandara peshii haddi', category: 'Anatomy', meaningHindi: 'मांसपेशी को हड्डी से जोड़ने वाला रेशेदार ऊतक।', meaningEnglish: 'Fibrous cord attaching skeletal muscle to bone.' },
  { id: 'g_syn', english: 'Synovial Joint', hindi: 'साइनोवियल जोड़ (चल संधि)', hinglish: 'chal sandhi jod', category: 'Anatomy', meaningHindi: 'द्रव (Synovial fluid) से भरा स्वतंत्र गतिशील जोड़।', meaningEnglish: 'Freely movable joint enclosed in a fluid-filled capsule.' },
  { id: 'g_sciat', english: 'Sciatic Nerve', hindi: 'सायटिक नर्व (नितंब तंत्रिका)', hinglish: 'kamar pair nas', category: 'Anatomy', meaningHindi: 'शरीर की सबसे बड़ी व लंबी तंत्रिका (L4–S3) जो पैर तक जाती है।', meaningEnglish: 'Largest peripheral nerve supplying posterior thigh and leg.' },

  // Physiology
  { id: 'g_homeo', english: 'Homeostasis', hindi: 'समस्थिति (होमियोस्टेसिस)', hinglish: 'samsthiti santulan', category: 'Physiology', meaningHindi: 'शरीर के आंतरिक वातावरण को स्थिर बनाए रखने की क्षमता।', meaningEnglish: 'Maintenance of a stable internal physiological environment.' },
  { id: 'g_ap', english: 'Action Potential', hindi: 'क्रिया विभव (विद्युत आवेग)', hinglish: 'vidyut aaveg', category: 'Physiology', meaningHindi: 'तंत्रिका या मांसपेशी झिल्ली में चलने वाला तीव्र विद्युत संकेत।', meaningEnglish: 'Rapid electrical impulse traveling along a nerve or muscle.' },
  { id: 'g_nmj', english: 'Neuromuscular Junction', hindi: 'तंत्रिका-मांसपेशी संधि (NMJ)', hinglish: 'nas peshii jor', category: 'Physiology', meaningHindi: 'वह स्थान जहाँ मोटर न्यूरॉन एसिटाइलकोलीन द्वारा मांसपेशी को सक्रिय करता है।', meaningEnglish: 'Chemical synapse between a motor neuron and muscle fiber.' },
  { id: 'g_sarc', english: 'Sarcomere', hindi: 'सार्कोमियर', hinglish: 'manspeshi ikai', category: 'Physiology', meaningHindi: 'दो Z-रेखाओं के बीच कंकाल मांसपेशी की मूल संकुचन इकाई।', meaningEnglish: 'Basic contractile unit of striated muscle between Z-discs.' },
  { id: 'g_spind', english: 'Muscle Spindle', hindi: 'मसल स्पिंडल (तर्कु ग्राह्य)', hinglish: 'khinchav grahi', category: 'Physiology', meaningHindi: 'मांसपेशी की लंबाई व खिंचाव की गति महसूस करने वाला संवेदी अंग।', meaningEnglish: 'Sensory stretch receptor detecting muscle length changes.' },
  { id: 'g_gto', english: 'Golgi Tendon Organ', hindi: 'गॉल्जी टेंडन ऑर्गन (GTO)', hinglish: 'tanav grahi', category: 'Physiology', meaningHindi: 'टेंडन में अत्यधिक तनाव महसूस कर मांसपेशी को ढीला करने वाला अंग।', meaningEnglish: 'Tension receptor triggering autogenic inhibition.' },
  { id: 'g_vo2', english: 'VO2 Max', hindi: 'अधिकतम ऑक्सीजन ग्रहण क्षमता', hinglish: 'oxygen kshamta', category: 'Physiology', meaningHindi: 'अधिकतम व्यायाम में उपयोग की जाने वाली ऑक्सीजन की सर्वोच्च दर।', meaningEnglish: 'Maximal rate of oxygen consumption during exhaustive exercise.' },
  { id: 'g_infl', english: 'Inflammation', hindi: 'प्रदाह / सूजन', hinglish: 'sujan jalan', category: 'Physiology', meaningHindi: 'चोट या संक्रमण के प्रति ऊतक की रक्षात्मक प्रतिक्रिया (लाली, गर्मी, सूजन, दर्द)।', meaningEnglish: 'Vascular tissue defense response to injury or infection.' },

  // Biomechanics
  { id: 'g_rom', english: 'Range of Motion (ROM)', hindi: 'गति की सीमा', hinglish: 'jod gati seema', category: 'Biomechanics', meaningHindi: 'किसी जोड़ द्वारा की जा सकने वाली कुल कोणीय गति (डिग्री में)।', meaningEnglish: 'Full angular movement potential of a joint in degrees.' },
  { id: 'g_gait', english: 'Gait Cycle', hindi: 'चाल चक्र (चलने का क्रम)', hinglish: 'chalne ka chakra', category: 'Biomechanics', meaningHindi: 'एक पैर की एड़ी के स्पर्श से उसी पैर के अगले स्पर्श तक की प्रक्रिया (60% स्टांस, 40% स्विंग)।', meaningEnglish: 'Sequence from one heel strike to the next on the same foot.' },
  { id: 'g_lever', english: 'Lever', hindi: 'उत्तोलक (लीवर)', hinglish: 'uttolak', category: 'Biomechanics', meaningHindi: 'हड्डी, जोड़ (आलंब) और मांसपेशी बल की यांत्रिक प्रणाली।', meaningEnglish: 'Rigid bar (bone) rotating around a joint fulcrum.' },
  { id: 'g_qang', english: 'Q-Angle', hindi: 'क्वाड्रिसेप्स कोण (Q-Angle)', hinglish: 'ghutna kon', category: 'Biomechanics', meaningHindi: 'ASIS, पटेला और टिबियल ट्यूबरोसिटी के बीच का संरेखण कोण।', meaningEnglish: 'Angle indicating quadriceps pull alignment on the patella.' },
  { id: 'g_prop', english: 'Proprioception', hindi: 'अंग-स्थिति बोध (प्रोप्रियोसेप्शन)', hinglish: 'ang sthiti bodh', category: 'Biomechanics', meaningHindi: 'बिना देखे जोड़ों व अंगों की स्थिति और गति महसूस करने की क्षमता।', meaningEnglish: 'Internal sense of joint position and limb movement.' },
  { id: 'g_lumb', english: 'Lumbo-Pelvic Rhythm', hindi: 'कमर-श्रोणि लय', hinglish: 'kamar jhukav', category: 'Biomechanics', meaningHindi: 'आगे झुकने पर कमर की रीढ़ और कूल्हे के बीच समन्वित गति।', meaningEnglish: 'Coordinated lumbar spine and hip movement during trunk bending.' },
  { id: 'g_kyph', english: 'Kyphosis', hindi: 'कुबड़ापन / काइफोसिस', hinglish: 'kubadapan', category: 'Biomechanics', meaningHindi: 'पीठ के ऊपरी (थोरेसिक) हिस्से का अत्यधिक आगे की ओर मुड़ना।', meaningEnglish: 'Excessive posterior convexity (rounding) of the thoracic spine.' },
  { id: 'g_lord', english: 'Lordosis', hindi: 'लॉर्डोसिस (अंदरूनी झुकाव)', hinglish: 'kamar ka gaddha', category: 'Biomechanics', meaningHindi: 'गर्दन या कमर की रीढ़ का आगे की ओर बढ़ा हुआ वक्र।', meaningEnglish: 'Increased anterior concavity of cervical or lumbar spine.' },

  // Exercise & Electrotherapy
  { id: 'g_gonio', english: 'Goniometry', hindi: 'गोनियोमेट्री (जोड़ कोण मापन)', hinglish: 'kon mapna', category: 'Therapy', meaningHindi: 'गोनियोमीटर उपकरण से जोड़ की गति सीमा (ROM) मापने की विधि।', meaningEnglish: 'Measurement of joint angles using a universal goniometer.' },
  { id: 'g_mmt', english: 'Manual Muscle Testing', hindi: 'मैनुअल मसल टेस्टिंग (MMT)', hinglish: 'manspeshi shakti janch', category: 'Therapy', meaningHindi: 'हाथ द्वारा प्रतिरोध देकर मांसपेशी की शक्ति (ग्रेड 0–5) मापना।', meaningEnglish: 'Clinical grading of muscle strength from MRC 0 to 5.' },
  { id: 'g_pnf', english: 'PNF', hindi: 'प्रोप्रियोसेप्टिव न्यूरोमस्कुलर फैसिलिटेशन', hinglish: 'tircha vyayam', category: 'Therapy', meaningHindi: 'तिरछे-सर्पिल पैटर्न व स्ट्रेच-प्रतिरोध से मांसपेशीय नियंत्रण बढ़ाना।', meaningEnglish: 'Diagonal spiral exercise patterns facilitating motor response.' },
  { id: 'g_mait', english: 'Maitland Mobilization', hindi: 'मैटलैंड जोड़ मोबिलाइजेशन', hinglish: 'jod kholna', category: 'Therapy', meaningHindi: 'दर्द (ग्रेड I–II) व जकड़न (ग्रेड III–IV) हेतु लयबद्ध पैसिव जोड़ गति।', meaningEnglish: 'Graded passive joint oscillations for pain relief and ROM.' },
  { id: 'g_tens', english: 'TENS', hindi: 'ट्रांसक्यूटेनियस इलेक्ट्रिकल नर्व स्टिमुलेशन', hinglish: 'dard bijli sikaai', category: 'Therapy', meaningHindi: 'त्वचा पर इलेक्ट्रोड द्वारा दर्द निवारण हेतु निम्न-आवृत्ति विद्युत चिकित्सा।', meaningEnglish: 'Low-frequency electrical current used for pain modulation.' },
  { id: 'g_ift', english: 'Interferential Therapy (IFT)', hindi: 'इंटरफेरेंशियल थेरेपी', hinglish: 'gahri bijli sikaai', category: 'Therapy', meaningHindi: 'दो मध्यम-आवृत्ति धाराओं के मिलन से गहरे दर्द व सूजन का उपचार।', meaningEnglish: 'Crossing medium-frequency currents producing deep beat frequency.' },
  { id: 'g_swd', english: 'Shortwave Diathermy (SWD)', hindi: 'शॉर्टवेव डायथर्मी (गहरी सिकाई)', hinglish: 'gahri garmi sikaai', category: 'Therapy', meaningHindi: '27.12 MHz विद्युत-चुंबकीय तरंगों से गहरे जोड़ों की ऊष्मा चिकित्सा।', meaningEnglish: 'Deep thermal modality operating at 27.12 MHz frequency.' },
  { id: 'g_us', english: 'Therapeutic Ultrasound', hindi: 'थेराप्यूटिक अल्ट्रासाउंड', hinglish: 'dhwani tarang chikitsa', category: 'Therapy', meaningHindi: '1 व 3 MHz ध्वनि तरंगों से ऊतक उपचार व स्कार को मुलायम करना।', meaningEnglish: 'High-frequency acoustic waves promoting tissue healing.' },
  { id: 'g_cryo', english: 'Cryotherapy', hindi: 'बर्फ चिकित्सा (क्रायोथेरेपी)', hinglish: 'barf sikaai', category: 'Therapy', meaningHindi: 'तीव्र चोट, सूजन, दर्द व स्पास्टिसिटी कम करने हेतु ठंड का उपयोग।', meaningEnglish: 'Therapeutic application of cold to reduce acute edema and pain.' },
  { id: 'g_sd', english: 'Strength-Duration Curve', hindi: 'स्ट्रेंथ-ड्यूरेशन (SD) वक्र', hinglish: 'nas janch graph', category: 'Therapy', meaningHindi: 'विभिन्न अवधि के करंट पर तंत्रिका व मांसपेशी की क्षति जांचने का ग्राफ।', meaningEnglish: 'Electrodiagnostic plot assessing muscle innervation status.' },
  { id: 'g_ionto', english: 'Iontophoresis', hindi: 'आयंटोफोरेसिस', hinglish: 'current se dawa', category: 'Therapy', meaningHindi: 'डायरेक्ट करंट द्वारा दवा के आयनों को त्वचा के अंदर पहुँचाना।', meaningEnglish: 'Transdermal delivery of medicinal ions via direct current.' },
  { id: 'g_hydro', english: 'Hydrotherapy', hindi: 'जल चिकित्सा (हाइड्रोथेरेपी)', hinglish: 'pani vyayam', category: 'Therapy', meaningHindi: 'पानी की उछाल (Buoyancy) व गर्मी के साथ जोड़ों का सुरक्षित व्यायाम।', meaningEnglish: 'Aquatic exercise utilizing buoyancy and hydrostatic pressure.' },

  // Ortho & Neuro
  { id: 'g_frac', english: 'Fracture', hindi: 'अस्थिभंग (हड्डी टूटना)', hinglish: 'haddi tootna', category: 'Ortho & Neuro', meaningHindi: 'हड्डी की निरंतरता का टूट जाना (पूर्ण या आंशिक)।', meaningEnglish: 'Disruption in the structural continuity of a bone.' },
  { id: 'g_oa', english: 'Osteoarthritis (OA)', hindi: 'ऑस्टियोआर्थराइटिस (जोड़ घिसना)', hinglish: 'jod ghisna gathiya', category: 'Ortho & Neuro', meaningHindi: 'उम्र व भार से जोड़ की उपास्थि (Cartilage) का घिसना व दर्द।', meaningEnglish: 'Degenerative wear-and-tear arthritis of articular cartilage.' },
  { id: 'g_ra', english: 'Rheumatoid Arthritis (RA)', hindi: 'रूमेटॉइड आर्थराइटिस (गठिया)', hinglish: 'gathiya sujan', category: 'Ortho & Neuro', meaningHindi: 'ऑटोइम्यून रोग जिसमें छोटे जोड़ों में सममित सूजन व सुबह की जकड़न होती है।', meaningEnglish: 'Systemic autoimmune chronic inflammatory polyarthritis.' },
  { id: 'g_pivd', english: 'PIVD / Disc Herniation', hindi: 'स्लिप डिस्क (कमर नस दबना)', hinglish: 'slip disc nas dabna', category: 'Ortho & Neuro', meaningHindi: 'रीढ़ की इंटरवर्टेब्रल डिस्क का बाहर निकलकर तंत्रिका जड़ को दबाना।', meaningEnglish: 'Prolapse of nucleus pulposus compressing spinal nerve roots.' },
  { id: 'g_scol', english: 'Scoliosis', hindi: 'स्कोलियोसिस (रीढ़ का टेढ़ापन)', hinglish: 'reedh tedhapan', category: 'Ortho & Neuro', meaningHindi: 'रीढ़ की हड्डी का दाईं या बाईं ओर S या C आकार में मुड़ जाना।', meaningEnglish: 'Lateral curvature and rotation of the vertebral column.' },
  { id: 'g_spast', english: 'Spasticity', hindi: 'स्पास्टिसिटी (मांसपेशीय अकड़न)', hinglish: 'manspeshi akdan', category: 'Ortho & Neuro', meaningHindi: 'UMN चोट में तेज खिंचाव पर मांसपेशी का अचानक कड़ा प्रतिरोध।', meaningEnglish: 'Velocity-dependent increase in tonic stretch reflexes.' },
  { id: 'g_hemi', english: 'Hemiplegia', hindi: 'हेमिप्लेजिया (अर्धांगघात / लकवा)', hinglish: 'lakwa aadha sharir', category: 'Ortho & Neuro', meaningHindi: 'स्ट्रोक के कारण शरीर के एक पूरे आधे हिस्से (हाथ-पैर) का लकवा।', meaningEnglish: 'Paralysis of one entire side of the body following stroke.' },
  { id: 'g_sci', english: 'Spinal Cord Injury (SCI)', hindi: 'मेरुदंड की चोट', hinglish: 'reedh ki nas chot', category: 'Ortho & Neuro', meaningHindi: 'रीढ़ की नस क्षतिग्रस्त होने से चोट के स्तर से नीचे संवेदना व गति की हानि।', meaningEnglish: 'Damage to spinal cord causing motor, sensory, or autonomic loss.' },
  { id: 'g_park', english: "Parkinson's Disease", hindi: 'पार्किंसन रोग (कंपवात)', hinglish: 'kampan rog', category: 'Ortho & Neuro', meaningHindi: 'डोपामाइन की कमी से कंपन, जकड़न, धीमी गति व संतुलन की समस्या।', meaningEnglish: 'Neurodegenerative basal ganglia disorder (TRAP features).' },
  { id: 'g_atax', english: 'Ataxia', hindi: 'अटैक्सिया (समन्वय की कमी)', hinglish: 'ladkhadana santulan', category: 'Ortho & Neuro', meaningHindi: 'सेरिबेलम या सेंसरी क्षति से चाल व अंगों के संतुलन में लड़खड़ाहट।', meaningEnglish: 'Lack of voluntary coordination of muscle movements.' },
  { id: 'g_bell', english: "Bell's Palsy", hindi: 'बेल्स पाल्सी (चेहरे का लकवा)', hinglish: 'chehre ka lakwa', category: 'Ortho & Neuro', meaningHindi: '7वीं कपाल तंत्रिका (Facial Nerve) के LMN लकवे से आधा चेहरा ढीला पड़ना।', meaningEnglish: 'Acute unilateral lower motor neuron facial nerve paralysis.' },
  { id: 'g_bppv', english: 'BPPV (Vertigo)', hindi: 'स्थितिजन्य चक्कर (BPPV)', hinglish: 'chakkar aana', category: 'Ortho & Neuro', meaningHindi: 'अंतःकर्ण के कण खिसकने से सिर हिलाने पर तीव्र चक्कर आना (Epley से उपचार)।', meaningEnglish: 'Benign positional vertigo treated via canalith repositioning.' },
  { id: 'g_amp', english: 'Amputation', hindi: 'अंग-विच्छेदन', hinglish: 'ang katna', category: 'Ortho & Neuro', meaningHindi: 'गंभीर चोट, संक्रमण या गैंग्रीन के कारण अंग को शल्यक्रिया द्वारा हटाना।', meaningEnglish: 'Surgical or traumatic removal of a limb or extremity.' },

  // Cardio, Sports & Research
  { id: 'g_copd', english: 'COPD', hindi: 'क्रोनिक ऑब्सट्रक्टिव पल्मोनरी डिजीज', hinglish: 'dama khansi fefda', category: 'Cardio & Sports', meaningHindi: 'धूम्रपान/प्रदूषण से फेफड़ों में स्थायी वायुमार्ग अवरोध (क्रोनिक ब्रोंकाइटिस + एम्फायसेमा)।', meaningEnglish: 'Chronic progressive airflow limitation in the lungs.' },
  { id: 'g_acbt', english: 'ACBT', hindi: 'सक्रिय श्वास चक्र तकनीक', hinglish: 'balgam nikalna sans', category: 'Cardio & Sports', meaningHindi: 'फेफड़ों से बलगम निकालने हेतु ब्रीदिंग कंट्रोल, गहरा श्वास व हफिंग का चक्र।', meaningEnglish: 'Active Cycle of Breathing Technique for airway clearance.' },
  { id: 'g_pd', english: 'Postural Drainage', hindi: 'पॉश्चरल ड्रेनेज (स्थितिजन्य निकासी)', hinglish: 'balgam nikasi', category: 'Cardio & Sports', meaningHindi: 'गुरुत्वाकर्षण की सहायता से विभिन्न स्थितियों में फेफड़ों का बलगम निकालना।', meaningEnglish: 'Gravity-assisted positioning to drain bronchial secretions.' },
  { id: 'g_cabg', english: 'CABG (Bypass)', hindi: 'कोरोनरी आर्टरी बाईपास ग्राफ्टिंग', hinglish: 'heart bypass', category: 'Cardio & Sports', meaningHindi: 'अवरुद्ध हृदय धमनी के लिए वैकल्पिक रक्त मार्ग बनाने की ओपन-हार्ट सर्जरी।', meaningEnglish: 'Surgical revascularization of blocked coronary arteries.' },
  { id: 'g_dysp', english: 'Dyspnea', hindi: 'श्वास कष्ट (सांस फूलना)', hinglish: 'sans phoolna', category: 'Cardio & Sports', meaningHindi: 'सांस लेने में कठिनाई या घुटन महसूस होना।', meaningEnglish: 'Subjective sensation of labored or uncomfortable breathing.' },
  { id: 'g_acl', english: 'ACL Tear', hindi: 'ACL स्नायुबंधन फटना', hinglish: 'ghutna ligament fatna', category: 'Cardio & Sports', meaningHindi: 'खेल में अचानक मुड़ने से घुटने के एंटीरियर क्रूसिएट लिगामेंट का फटना।', meaningEnglish: 'Rupture of anterior cruciate ligament stabilizing the knee.' },
  { id: 'g_spr', english: 'Sprain vs Strain', hindi: 'मोच (Sprain) बनाम खिंचाव (Strain)', hinglish: 'moch khinchav', category: 'Cardio & Sports', meaningHindi: 'Sprain = लिगामेंट की चोट (जोड़); Strain = मांसपेशी या टेंडन की चोट।', meaningEnglish: 'Sprain injures ligaments; strain injures muscle or tendon.' },
  { id: 'g_plyo', english: 'Plyometrics', hindi: 'प्लायोमेट्रिक प्रशिक्षण', hinglish: 'koodna shakti vyayam', category: 'Cardio & Sports', meaningHindi: 'विस्फोटक खेल शक्ति बढ़ाने हेतु तीव्र खिंचाव-संकुचन (उछल-कूद) व्यायाम।', meaningEnglish: 'Explosive jump/stretch-shortening drills for athletic power.' },
  { id: 'g_rct', english: 'RCT (Research)', hindi: 'रैंडमाइज्ड कंट्रोल्ड ट्रायल', hinglish: 'shodh parikshan', category: 'Cardio & Sports', meaningHindi: 'किसी उपचार की प्रभावशीलता सिद्ध करने वाला सर्वोत्तम यादृच्छिक शोध अध्ययन।', meaningEnglish: 'Gold-standard randomized experimental clinical study design.' },
  { id: 'g_icf', english: 'ICF Model', hindi: 'WHO ICF कार्यक्षमता मॉडल', hinglish: 'viklangta model', category: 'Cardio & Sports', meaningHindi: 'क्षति, गतिविधि और सामाजिक भागीदारी के आधार पर स्वास्थ्य मूल्यांकन प्रणाली।', meaningEnglish: 'WHO framework classifying functioning and disability.' },
];

export const EXAM_PHRASES: ExamPhraseItem[] = [
  { english: 'Define / What is...?', hindi: 'परिभाषा लिखिए / ...क्या है?', usageTip: 'Write a crisp 2–3 line textbook definition first.' },
  { english: 'Enumerate / Enlist', hindi: 'सूचीबद्ध कीजिए / नाम लिखिए', usageTip: 'Use numbered bullet points — no long paragraphs needed.' },
  { english: 'Classify / Types of...', hindi: 'वर्गीकरण कीजिए / प्रकार लिखिए', usageTip: 'Draw a quick tree/flowchart diagram for extra marks.' },
  { english: 'Etiology & Risk Factors', hindi: 'कारण एवं जोखिम कारक', usageTip: 'Split into Congenital, Traumatic, Degenerative, Infectious.' },
  { english: 'Pathophysiology', hindi: 'रोगक्रियाविज्ञान (रोग कैसे होता है)', usageTip: 'Write step-by-step arrows (Cause → Tissue Change → Symptom).' },
  { english: 'Clinical Features (Signs & Symptoms)', hindi: 'क्लिनिकल लक्षण एवं चिह्न', usageTip: 'Separate patient complaints (Symptoms) from exam findings (Signs).' },
  { english: 'Differential Diagnosis', hindi: 'विभेदक निदान (मिलते-जुलते रोग)', usageTip: 'List 2–3 similar conditions and 1 key differentiating sign.' },
  { english: 'Special Tests / Assessment', hindi: 'विशेष क्लिनिकल परीक्षण / मूल्यांकन', usageTip: 'Mention Starting Position, Therapist Action & Positive Sign.' },
  { english: 'Indications', hindi: 'संकेत (किन रोगों में उपयोगी है)', usageTip: 'List 4–5 key conditions where the modality/exercise is effective.' },
  { english: 'Contraindications & Precautions', hindi: 'निषेध एवं सावधानियाँ (कब न दें)', usageTip: 'Always separate Absolute Contraindications from Relative ones.' },
  { english: 'Physiotherapy Management', hindi: 'फिजियोथेरेपी प्रबंधन', usageTip: 'Divide into Short-Term Goals, Long-Term Goals & Phase-wise PT.' },
  { english: 'Applied / Clinical Anatomy', hindi: 'व्यावहारिक / क्लिनिकल एनाटॉमी', usageTip: 'Highlight nerve injury, deformity name, and functional deficit.' },
  { english: 'Prognosis & Complications', hindi: 'रोग का परिणाम एवं जटिलताएँ', usageTip: 'List early vs late complications clearly (e.g., DVT, contracture).' },
  { english: 'Home Exercise Program (HEP)', hindi: 'घरेलू व्यायाम एवं रोगी शिक्षा', usageTip: 'Add ergonomics, posture advice & frequency to finish Long answers strongly.' },
];

export function searchGlossary(query: string, category: string): BptGlossaryTerm[] {
  const trimmed = query.trim().toLowerCase();
  return GLOSSARY_TERMS.filter((term) => {
    const catMatch = category === 'All' || term.category === category;
    if (!catMatch) return false;
    if (!trimmed) return true;
    return (
      term.english.toLowerCase().includes(trimmed) ||
      term.hindi.toLowerCase().includes(trimmed) ||
      term.hinglish.toLowerCase().includes(trimmed) ||
      term.meaningHindi.toLowerCase().includes(trimmed) ||
      term.meaningEnglish.toLowerCase().includes(trimmed)
    );
  });
}

export function findTermsInText(combinedText: string): BptGlossaryTerm[] {
  const lower = combinedText.toLowerCase();
  return GLOSSARY_TERMS.filter((term) => {
    const baseEnglish = term.english.split(' (')[0].toLowerCase();
    return baseEnglish.length >= 3 && lower.includes(baseEnglish);
  }).slice(0, 6);
}
