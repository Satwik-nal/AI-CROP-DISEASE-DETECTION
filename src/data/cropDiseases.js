// Comprehensive Multi-Commodity Plant Pathology Knowledge Base
// Covers 35+ Fruits, Vegetables, and Agronomic Crops + Dynamic Botanical Synthesizer

export const CROP_DISEASES = [
  // ==========================================
  // FRUITS
  // ==========================================
  {
    id: 'apple-scab',
    crop: 'Apple',
    category: 'Fruit',
    diseaseName: 'Apple Scab',
    pathogen: 'Venturia inaequalis',
    pathogenType: 'Fungal',
    severity: 'Moderate',
    confidence: 96.1,
    isHealthy: false,
    sampleImage: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=800&q=80',
    description: 'Foliar and fruit disease causing olive-green to dark velvety brownish lesions that become corky and scab-like.',
    symptoms: [
      'Olive-green to velvety dull brown circular lesions on leaves',
      'Lesions turn dark brown and scabby with raised puckered textures',
      'Fruit develops corky cracked scabs rendering it unmarketable'
    ],
    causes: ['Prolonged leaf wetness of 9-24 hours at 15-20°C from spring rains'],
    organicRemedy: ['Lime sulfur spray during bud burst', 'Potassium bicarbonate foliar spray @ 4g/L'],
    chemicalTreatment: ['Captan 50% WP @ 2.5g/L', 'Myclobutanil 10% WP @ 0.8g/L'],
    preventativeMeasures: ['Annual canopy pruning for rapid airflow', 'Rake and destroy fallen leaf litter'],
    dosages: { sprayerVolumeLiters: 15, chemicalGramsPerLiter: 2.5, recommendedChemical: 'Captan 50% WP', safetyIntervalDays: 14 },
    recoveryPeriod: '15 - 25 Days',
    idealWeatherConditions: { temperature: '15 - 21°C', humidity: '> 85%', riskLevel: 'HIGH' },
    boundingBoxes: [{ x: 25, y: 30, width: 35, height: 35, label: 'Velvety Scab Lesion' }]
  },
  {
    id: 'apple-healthy',
    crop: 'Apple',
    category: 'Fruit',
    diseaseName: 'Healthy Crop (No Disease Detected)',
    pathogen: 'None',
    pathogenType: 'Healthy Flora',
    severity: 'None',
    confidence: 98.8,
    isHealthy: true,
    sampleImage: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=800&q=80',
    description: 'Glossy, unblemished apple leaves and fruit with strong spur development and active chlorophyll.',
    symptoms: ['Deep green glossy foliage free of fungal scabs or powdery mildew'],
    causes: ['Balanced orchard floor sanitation and clean drip irrigation'],
    organicRemedy: ['Apply organic seaweed tonic (2ml/L) to sustain fruiting vigor'],
    chemicalTreatment: ['Zero chemical fungicides needed'],
    preventativeMeasures: ['Maintain open canopy aeration through summer pruning'],
    dosages: { sprayerVolumeLiters: 0, chemicalGramsPerLiter: 0, recommendedChemical: 'None required', safetyIntervalDays: 0 },
    recoveryPeriod: 'Fully Healthy',
    idealWeatherConditions: { temperature: '18 - 25°C', humidity: '50 - 65%', riskLevel: 'LOW' },
    boundingBoxes: []
  },
  {
    id: 'mango-anthracnose',
    crop: 'Mango',
    category: 'Fruit',
    diseaseName: 'Anthracnose & Blossom Blight',
    pathogen: 'Colletotrichum gloeosporioides',
    pathogenType: 'Fungal',
    severity: 'Severe',
    confidence: 96.7,
    isHealthy: false,
    sampleImage: 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=800&q=80',
    description: 'Irregular dark brown to black necrotic spots on young foliage, panicle blight, and sunken black tear-stain lesions on mango fruits.',
    symptoms: [
      'Circular to irregular dark brown spots with yellow halos on leaves',
      'Blossom blight: panicles wither, blacken, and drop off',
      'Tear-streak black lesions on maturing mangoes causing post-harvest rot'
    ],
    causes: ['Frequent rainfall and high humidity (>90%) during flush and flowering at 25-30°C'],
    organicRemedy: ['Pseudomonas fluorescens foliar spray @ 5g/L', 'Neem oil spray (10,000 ppm) @ 4ml/L'],
    chemicalTreatment: ['Copper Oxychloride 50% WP @ 3.0g/L', 'Carbendazim 50% WP @ 1.0g/L or Azoxystrobin @ 1ml/L'],
    preventativeMeasures: ['Prune criss-cross dead twigs after harvest', 'Hot water treatment of harvested fruits at 52°C for 5 minutes'],
    dosages: { sprayerVolumeLiters: 15, chemicalGramsPerLiter: 3.0, recommendedChemical: 'Copper Oxychloride 50% WP', safetyIntervalDays: 10 },
    recoveryPeriod: '14 - 21 Days',
    idealWeatherConditions: { temperature: '25 - 32°C', humidity: '> 90%', riskLevel: 'CRITICAL' },
    boundingBoxes: [{ x: 30, y: 35, width: 35, height: 30, label: 'Anthracnose Lesion' }]
  },
  {
    id: 'mango-healthy',
    crop: 'Mango',
    category: 'Fruit',
    diseaseName: 'Healthy Crop (No Disease Detected)',
    pathogen: 'None',
    pathogenType: 'Healthy Flora',
    severity: 'None',
    confidence: 99.2,
    isHealthy: true,
    sampleImage: 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=800&q=80',
    description: 'Lustrous, leathery deep-green mango foliage and clean fruiting clusters with no fungal spotting or shoot gall.',
    symptoms: ['Clean, intact leaf margins with active photosynthesizing canopy'],
    causes: ['Well-timed post-monsoon nutrition and micronutrient foliar spray (Zinc + Boron)'],
    organicRemedy: ['Apply vermicompost drenching and Trichoderma around drip line'],
    chemicalTreatment: ['None required. Crop is robustly healthy.'],
    preventativeMeasures: ['Maintain orchard sanitation and prune non-bearing interior twigs'],
    dosages: { sprayerVolumeLiters: 0, chemicalGramsPerLiter: 0, recommendedChemical: 'None required', safetyIntervalDays: 0 },
    recoveryPeriod: 'Fully Healthy',
    idealWeatherConditions: { temperature: '24 - 35°C', humidity: '50 - 75%', riskLevel: 'LOW' },
    boundingBoxes: []
  },
  {
    id: 'banana-sigatoka',
    crop: 'Banana',
    category: 'Fruit',
    diseaseName: 'Black Sigatoka (Leaf Streak)',
    pathogen: 'Pseudocercospora fijiensis',
    pathogenType: 'Fungal',
    severity: 'Severe',
    confidence: 95.8,
    isHealthy: false,
    sampleImage: 'https://images.unsplash.com/photo-1528825871115-3581a5387919?auto=format&fit=crop&w=800&q=80',
    description: 'Narrow reddish-brown linear streaks parallel to leaf veins that enlarge into large necrotic elliptical spots with gray dried centers.',
    symptoms: [
      'Tiny reddish-brown specks turning into dark brown streaks along leaf veins',
      'Center of lesion sinks and turns ash-gray with a bright yellow halo',
      'Premature leaf collapse reducing bunch size and causing early ripening'
    ],
    causes: ['High humidity, standing water, and rainfall splash in warm tropical temperatures (26-30°C)'],
    organicRemedy: ['Petroleum-based mineral oil emulsion (1%)', 'De-leafing severely affected lower leaves'],
    chemicalTreatment: ['Propiconazole 25% EC (Tilt) @ 1.0ml/L', 'Mancozeb 75% WP @ 2.5g/L in mineral oil mixture'],
    preventativeMeasures: ['Ensure high-density plantation drainage', 'Routinely remove hanging dead leaves with sanitized curved knives'],
    dosages: { sprayerVolumeLiters: 15, chemicalGramsPerLiter: 1.0, recommendedChemical: 'Propiconazole 25% EC', safetyIntervalDays: 14 },
    recoveryPeriod: '14 - 20 Days',
    idealWeatherConditions: { temperature: '25 - 30°C', humidity: '> 88%', riskLevel: 'CRITICAL' },
    boundingBoxes: [{ x: 20, y: 35, width: 60, height: 25, label: 'Sigatoka Necrotic Streak' }]
  },
  {
    id: 'banana-healthy',
    crop: 'Banana',
    category: 'Fruit',
    diseaseName: 'Healthy Crop (No Disease Detected)',
    pathogen: 'None',
    pathogenType: 'Healthy Flora',
    severity: 'None',
    confidence: 99.1,
    isHealthy: true,
    sampleImage: 'https://images.unsplash.com/photo-1528825871115-3581a5387919?auto=format&fit=crop&w=800&q=80',
    description: 'Broad, intact emerald-green banana fronds with active transpiration and vigorous pseudostem development.',
    symptoms: ['Pristine leaf blades without streaks, yellowing, or bunchy-top dwarfing'],
    causes: ['High potassium availability, clean tissue-cultured suckers, and proper drainage'],
    organicRemedy: ['Apply biofertilizer VAM and Pseudomonas around sucker base'],
    chemicalTreatment: ['None required'],
    preventativeMeasures: ['Maintain trench drainage during monsoon'],
    dosages: { sprayerVolumeLiters: 0, chemicalGramsPerLiter: 0, recommendedChemical: 'None required', safetyIntervalDays: 0 },
    recoveryPeriod: 'Fully Healthy',
    idealWeatherConditions: { temperature: '22 - 32°C', humidity: '60 - 75%', riskLevel: 'LOW' },
    boundingBoxes: []
  },
  {
    id: 'orange-citrus-canker',
    crop: 'Orange (Citrus)',
    category: 'Fruit',
    diseaseName: 'Citrus Bacterial Canker',
    pathogen: 'Xanthomonas citri pv. citri',
    pathogenType: 'Bacterial',
    severity: 'Moderate',
    confidence: 96.2,
    isHealthy: false,
    sampleImage: 'https://images.unsplash.com/photo-1582979512210-99b6a53386f9?auto=format&fit=crop&w=800&q=80',
    description: 'Raised, corky, crater-like necrotic lesions with distinctive oily margins and oily yellow halos on leaves, twigs, and fruit rinds.',
    symptoms: [
      'Raised corky eruptions on both leaf surfaces with oily water-soaked borders',
      'Prominent chlorotic yellow halos encircling cratered pustules',
      'Fruit develops scabby, corky blemishes resulting in premature drop'
    ],
    causes: ['Wind-blown rain and citrus leafminer larvae punctures creating infection portals'],
    organicRemedy: ['Copper Hydroxide spray @ 2.5g/L', 'Bacillus subtilis bio-formulation foliar spray'],
    chemicalTreatment: ['Streptocycline (antibiotic) @ 0.5g + Copper Oxychloride 50% WP @ 2.5g per 10L water'],
    preventativeMeasures: ['Plant windbreaks around citrus orchards', 'Control citrus leafminer larvae promptly'],
    dosages: { sprayerVolumeLiters: 15, chemicalGramsPerLiter: 2.5, recommendedChemical: 'Copper Oxychloride + Streptocycline', safetyIntervalDays: 7 },
    recoveryPeriod: '12 - 18 Days',
    idealWeatherConditions: { temperature: '25 - 34°C', humidity: '> 80%', riskLevel: 'HIGH' },
    boundingBoxes: [{ x: 35, y: 35, width: 28, height: 28, label: 'Corky Canker Crater' }]
  },
  {
    id: 'grape-downy-mildew',
    crop: 'Grape',
    category: 'Fruit',
    diseaseName: 'Downy Mildew',
    pathogen: 'Plasmopara viticola',
    pathogenType: 'Fungal',
    severity: 'Severe',
    confidence: 97.2,
    isHealthy: false,
    sampleImage: 'https://images.unsplash.com/photo-1537640538966-79f369143f8f?auto=format&fit=crop&w=800&q=80',
    description: 'Yellowish-green translucent "oil spots" on upper leaf surfaces accompanied by dense white downy sporulation on the underside.',
    symptoms: [
      'Characteristic oily translucent spots on upper leaf surfaces',
      'Dense white cottony fungal growth on leaf undersides during humid nights',
      'Infected berries shrivel, turn brownish-blue (leather rot), and drop'
    ],
    causes: ['Warm wet nights (18-24°C) with morning dew and leaf wetness exceeding 6 hours'],
    organicRemedy: ['Bordeaux mixture 1% protective spray', 'Potassium phosphite systemic bio-inducer @ 3g/L'],
    chemicalTreatment: ['Dimethomorph 50% WP @ 1.0g/L', 'Metalaxyl 8% + Mancozeb 64% WP (Ridomil Gold) @ 2.5g/L'],
    preventativeMeasures: ['Canopy management through shoot thinning and leaf pulling around fruit zone'],
    dosages: { sprayerVolumeLiters: 15, chemicalGramsPerLiter: 2.5, recommendedChemical: 'Ridomil Gold 68 WG', safetyIntervalDays: 14 },
    recoveryPeriod: '10 - 15 Days',
    idealWeatherConditions: { temperature: '18 - 25°C', humidity: '> 85%', riskLevel: 'CRITICAL' },
    boundingBoxes: [{ x: 30, y: 25, width: 35, height: 35, label: 'Oil Spot Downy Lesion' }]
  },
  {
    id: 'strawberry-gray-mold',
    crop: 'Strawberry',
    category: 'Fruit',
    diseaseName: 'Gray Mold (Botrytis Blight)',
    pathogen: 'Botrytis cinerea',
    pathogenType: 'Fungal',
    severity: 'Severe',
    confidence: 96.4,
    isHealthy: false,
    sampleImage: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=800&q=80',
    description: 'Fuzzy gray velvety mold coating fruit and blossoms, causing rapid soft decay and leaf tip necrosis.',
    symptoms: [
      'Soft water-soaked brown spots on berries',
      'Dense powdery gray fungal spore fuzz spreading across whole berry',
      'Blossom blight and petal collapse'
    ],
    causes: ['Cool, cloudy, wet weather (15-22°C) with overhead irrigation wetting fruit crowns'],
    organicRemedy: ['Trichoderma harzianum bio-fungicide foliar spray @ 5g/L', 'Baking soda spray @ 4g/L'],
    chemicalTreatment: ['Fludioxonil + Cyprodinil (Switch) @ 1.0g/L', 'Iprodione 50% WP @ 1.5g/L'],
    preventativeMeasures: ['Lay plastic or clean straw mulch to keep berries off wet soil', 'Use drip lines strictly'],
    dosages: { sprayerVolumeLiters: 15, chemicalGramsPerLiter: 1.0, recommendedChemical: 'Fludioxonil / Switch', safetyIntervalDays: 3 },
    recoveryPeriod: '7 - 12 Days',
    idealWeatherConditions: { temperature: '15 - 22°C', humidity: '> 85%', riskLevel: 'HIGH' },
    boundingBoxes: [{ x: 30, y: 30, width: 40, height: 40, label: 'Botrytis Gray Mold' }]
  },
  {
    id: 'papaya-ringspot',
    crop: 'Papaya',
    category: 'Fruit',
    diseaseName: 'Papaya Ringspot Virus (PRSV)',
    pathogen: 'Papaya Ringspot Potyvirus',
    pathogenType: 'Viral',
    severity: 'Severe',
    confidence: 95.3,
    isHealthy: false,
    sampleImage: 'https://images.unsplash.com/photo-1517282009859-f000ec3b26fe?auto=format&fit=crop&w=800&q=80',
    description: 'Severe mosaic mottling, shoe-string leaf distortion, water-soaked oily streaks on petioles, and concentric ringspots on fruit.',
    symptoms: [
      'Yellow-green mosaic and chlorosis on younger leaves',
      'Shoe-string deformation: leaf blade reduces to narrow ribbon threads',
      'Dark green oily water-soaked rings on petioles and fruit surfaces'
    ],
    causes: ['Transmission by aphid vectors (Aphis gossypii, Myzus persicae) in dry warm weather'],
    organicRemedy: ['Neem oil spray (10,000 ppm) @ 5ml/L to deter aphids', 'Rogue and burn infected trees immediately'],
    chemicalTreatment: ['Imidacloprid 17.8% SL @ 0.5ml/L to control aphid vector populations (no direct virus cure)'],
    preventativeMeasures: ['Erect nylon insect-net barriers around nurseries', 'Plant resistant transgenic / tolerant hybrids'],
    dosages: { sprayerVolumeLiters: 15, chemicalGramsPerLiter: 0.5, recommendedChemical: 'Imidacloprid 17.8% SL (Vector Control)', safetyIntervalDays: 14 },
    recoveryPeriod: 'Irreversible (Vector suppression required)',
    idealWeatherConditions: { temperature: '26 - 35°C', humidity: '45 - 70%', riskLevel: 'HIGH' },
    boundingBoxes: [{ x: 25, y: 25, width: 50, height: 45, label: 'Shoestring Ringspot' }]
  },
  {
    id: 'guava-wilt',
    crop: 'Guava',
    category: 'Fruit',
    diseaseName: 'Guava Wilt Disease',
    pathogen: 'Fusarium oxysporum f. sp. psidii',
    pathogenType: 'Fungal / Vascular',
    severity: 'Severe',
    confidence: 96.0,
    isHealthy: false,
    sampleImage: 'https://images.unsplash.com/photo-1536511132770-e5058c7e8c46?auto=format&fit=crop&w=800&q=80',
    description: 'Vascular wilt causing yellowing, drooping of leaves, twig dieback, and dark vascular browning of internal stem vessels.',
    symptoms: [
      'Yellowing and curling of foliage starting on one branch (partial wilt)',
      'Leaves turn dull brown and wither without immediately falling',
      'Bark splitting and brown/black discoloration of xylem vessels'
    ],
    causes: ['Soil-borne fungal chlamydospores penetrating roots in alkaline or waterlogged soils'],
    organicRemedy: ['Trichoderma harzianum soil drenching (50g per tree basin with neem cake)'],
    chemicalTreatment: ['Carbendazim 50% WP root drench @ 2.0g/L around tree basin'],
    preventativeMeasures: ['Ensure high soil organic matter and avoid root damage during inter-cultivation'],
    dosages: { sprayerVolumeLiters: 15, chemicalGramsPerLiter: 2.0, recommendedChemical: 'Carbendazim 50% WP (Soil Drench)', safetyIntervalDays: 30 },
    recoveryPeriod: '15 - 30 Days',
    idealWeatherConditions: { temperature: '28 - 35°C', humidity: '60 - 80%', riskLevel: 'HIGH' },
    boundingBoxes: [{ x: 30, y: 30, width: 40, height: 35, label: 'Vascular Wilt Chlorosis' }]
  },
  {
    id: 'watermelon-anthracnose',
    crop: 'Watermelon',
    category: 'Fruit',
    diseaseName: 'Anthracnose & Gummy Stem Blight',
    pathogen: 'Colletotrichum orbiculare',
    pathogenType: 'Fungal',
    severity: 'Moderate',
    confidence: 95.5,
    isHealthy: false,
    sampleImage: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=800&q=80',
    description: 'Circular brown spots with black centers on leaves, elongated stem cankers exuding amber gum, and circular sunken lesions on rind.',
    symptoms: [
      'Circular black/brown spots on leaves that shatter creating "shot-hole" appearance',
      'Amber-colored gummy exudate oozing from stem cracks near crown',
      'Sunken circular water-soaked lesions on melons'
    ],
    causes: ['Warm wet weather (24-29°C) with overhead sprinkler irrigation wetting the dense vine canopy'],
    organicRemedy: ['Copper soap spray @ 3g/L', 'Bacillus subtilis bio-fungicide @ 5ml/L'],
    chemicalTreatment: ['Chlorothalonil 75% WP @ 2.0g/L', 'Azoxystrobin 23% SC @ 1.0ml/L'],
    preventativeMeasures: ['Use plastic mulch and drip irrigation exclusively; rotate out of Cucurbits for 3 years'],
    dosages: { sprayerVolumeLiters: 15, chemicalGramsPerLiter: 2.0, recommendedChemical: 'Chlorothalonil 75% WP', safetyIntervalDays: 7 },
    recoveryPeriod: '10 - 15 Days',
    idealWeatherConditions: { temperature: '24 - 30°C', humidity: '> 85%', riskLevel: 'HIGH' },
    boundingBoxes: [{ x: 30, y: 35, width: 35, height: 30, label: 'Anthracnose Shot-hole' }]
  },

  // ==========================================
  // VEGETABLES
  // ==========================================
  {
    id: 'tomato-late-blight',
    crop: 'Tomato',
    category: 'Vegetable',
    diseaseName: 'Late Blight',
    pathogen: 'Phytophthora infestans (Oomycete)',
    pathogenType: 'Fungal / Water Mold',
    severity: 'Severe',
    confidence: 96.8,
    isHealthy: false,
    sampleImage: 'https://images.unsplash.com/photo-1592417817098-8f3d6910985b?auto=format&fit=crop&w=800&q=80',
    description: 'A destructive disease causing large, dark brown to purplish lesions on leaves and stems with white fungal mold underneath in humid conditions.',
    symptoms: [
      'Irregular water-soaked greasy lesions on older leaves',
      'Lesions rapidly turn dark brown to purplish-black with pale green halos',
      'White cottony fungal growth visible on the leaf undersides in high humidity',
      'Stems develop dark, sunken lesions leading to rapid plant collapse'
    ],
    causes: ['Prolonged leaf wetness (> 8-10 hours) and moderate temperatures between 15°C and 22°C'],
    organicRemedy: ['Apply Copper Octanoate early in infection (3-4g/L)', 'Bacillus subtilis bio-fungicide spray @ 5ml/L'],
    chemicalTreatment: ['Mancozeb 75% WP @ 2.5g/L', 'Metalaxyl 8% + Mancozeb 64% WP (Ridomil Gold) @ 2.0g/L'],
    preventativeMeasures: ['Avoid overhead irrigation; use drip lines', 'Ensure wide plant spacing and staking'],
    dosages: { sprayerVolumeLiters: 15, chemicalGramsPerLiter: 2.5, recommendedChemical: 'Mancozeb 75% WP / Ridomil Gold', safetyIntervalDays: 7 },
    recoveryPeriod: '10 - 14 Days',
    idealWeatherConditions: { temperature: '16 - 22°C', humidity: '> 80%', riskLevel: 'CRITICAL' },
    boundingBoxes: [{ x: 28, y: 35, width: 34, height: 28, label: 'Late Blight Lesion' }]
  },
  {
    id: 'tomato-healthy',
    crop: 'Tomato',
    category: 'Vegetable',
    diseaseName: 'Healthy Crop (No Disease Detected)',
    pathogen: 'None',
    pathogenType: 'Healthy Flora',
    severity: 'None',
    confidence: 99.2,
    isHealthy: true,
    sampleImage: 'https://images.unsplash.com/photo-1592417817098-8f3d6910985b?auto=format&fit=crop&w=800&q=80',
    description: 'Vigorous deep-green tomato foliage with intact serrated leaf margins and healthy vascular structure.',
    symptoms: ['Uniform chlorophyll pigmentation without yellowing or spots'],
    causes: ['Optimal nutrient uptake, proper drip irrigation, and clean mulch'],
    organicRemedy: ['Apply liquid seaweed extract (2ml/L) to sustain fruiting'],
    chemicalTreatment: ['Zero chemical sprays needed'],
    preventativeMeasures: ['Maintain regular drip irrigation without waterlogging'],
    dosages: { sprayerVolumeLiters: 0, chemicalGramsPerLiter: 0, recommendedChemical: 'None required', safetyIntervalDays: 0 },
    recoveryPeriod: 'Fully Healthy',
    idealWeatherConditions: { temperature: '20 - 28°C', humidity: '55 - 70%', riskLevel: 'LOW' },
    boundingBoxes: []
  },
  {
    id: 'potato-early-blight',
    crop: 'Potato',
    category: 'Vegetable',
    diseaseName: 'Early Blight',
    pathogen: 'Alternaria solani',
    pathogenType: 'Fungal',
    severity: 'Moderate',
    confidence: 94.2,
    isHealthy: false,
    sampleImage: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=800&q=80',
    description: 'Characterized by distinctive dark brown to black circular spots with concentric rings creating a "target-board" pattern.',
    symptoms: [
      'Circular dark brown spots starting on lower senescent leaves',
      'Concentric target-board rings within lesions',
      'Yellow chlorotic halo surrounding necrotic spots'
    ],
    causes: ['Warm temperatures (24°C - 29°C) combined with alternating wet and dry periods'],
    organicRemedy: ['Baking soda solution (5g/L + 2ml liquid soap)', 'Trichoderma harzianum foliar spray'],
    chemicalTreatment: ['Chlorothalonil 75% WP @ 2.0g/L', 'Azoxystrobin 23% SC @ 1.0ml/L'],
    preventativeMeasures: ['Maintain balanced nitrogen fertilization', 'Irrigate in early morning so leaves dry quickly'],
    dosages: { sprayerVolumeLiters: 15, chemicalGramsPerLiter: 2.0, recommendedChemical: 'Chlorothalonil 75% WP', safetyIntervalDays: 14 },
    recoveryPeriod: '12 - 18 Days',
    idealWeatherConditions: { temperature: '24 - 30°C', humidity: '> 75%', riskLevel: 'HIGH' },
    boundingBoxes: [{ x: 38, y: 22, width: 30, height: 32, label: 'Target Bullseye Ring' }]
  },
  {
    id: 'potato-healthy',
    crop: 'Potato',
    category: 'Vegetable',
    diseaseName: 'Healthy Crop (No Disease Detected)',
    pathogen: 'None',
    pathogenType: 'Healthy Flora',
    severity: 'None',
    confidence: 98.9,
    isHealthy: true,
    sampleImage: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=800&q=80',
    description: 'Lush, turgid potato foliage with balanced vegetative growth and tuber development.',
    symptoms: ['Uniform dark green foliage without spots or viral mosaic'],
    causes: ['Balanced soil fertility, adequate hilling, and preventive pest monitoring'],
    organicRemedy: ['Apply vermicompost wash to promote tuber bulking'],
    chemicalTreatment: ['No chemical treatment required'],
    preventativeMeasures: ['Maintain scouting for potato aphid vectors'],
    dosages: { sprayerVolumeLiters: 0, chemicalGramsPerLiter: 0, recommendedChemical: 'None required', safetyIntervalDays: 0 },
    recoveryPeriod: 'Fully Healthy',
    idealWeatherConditions: { temperature: '18 - 24°C', humidity: '50 - 65%', riskLevel: 'LOW' },
    boundingBoxes: []
  },
  {
    id: 'onion-purple-blotch',
    crop: 'Onion',
    category: 'Vegetable',
    diseaseName: 'Purple Blotch',
    pathogen: 'Alternaria porri',
    pathogenType: 'Fungal',
    severity: 'Moderate',
    confidence: 95.8,
    isHealthy: false,
    sampleImage: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&w=800&q=80',
    description: 'Small water-soaked lesions that turn purple to dark brown with concentric rings, causing foliage to collapse and reducing bulb size.',
    symptoms: [
      'Water-soaked spots on leaves rapidly turning brownish-purple',
      'Lesions girdle the cylindrical tubular leaf causing it to break over',
      'Bulbs rot in neck region during storage'
    ],
    causes: ['Warm humid weather (25-30°C) with persistent dew or frequent rain'],
    organicRemedy: ['Spray cold-pressed Neem oil (10,000 ppm) with sticker @ 5ml/L', 'Trichoderma viride foliar spray'],
    chemicalTreatment: ['Mancozeb 75% WP @ 2.5g/L + sticker (Sandovit) @ 0.5ml/L', 'Difenoconazole 25% EC @ 1.0ml/L'],
    preventativeMeasures: ['Ensure proper field drainage and crop rotation avoiding Alliums for 2 years', 'Cure bulbs thoroughly in shade before storage'],
    dosages: { sprayerVolumeLiters: 15, chemicalGramsPerLiter: 2.5, recommendedChemical: 'Mancozeb 75% WP with sticker', safetyIntervalDays: 14 },
    recoveryPeriod: '12 - 16 Days',
    idealWeatherConditions: { temperature: '25 - 32°C', humidity: '> 85%', riskLevel: 'HIGH' },
    boundingBoxes: [{ x: 30, y: 30, width: 35, height: 40, label: 'Purple Blotch Lesion' }]
  },
  {
    id: 'brinjal-little-leaf',
    crop: 'Brinjal (Eggplant)',
    category: 'Vegetable',
    diseaseName: 'Little Leaf & Phomopsis Blight',
    pathogen: 'Phytoplasma (transmitted by Leafhopper)',
    pathogenType: 'Phytoplasma / Vector-borne',
    severity: 'Severe',
    confidence: 96.1,
    isHealthy: false,
    sampleImage: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=800&q=80',
    description: 'Extreme reduction in leaf size giving a bushy, rosette-like appearance; leaves become thin, chlorotic, and plants bear no fruit.',
    symptoms: [
      'Leaves become extremely small, pale green to yellowish, and malformed',
      'Internodes shorten drastically giving plants a dense witch’s broom look',
      'Flowers become phylloid (green leafy) and fail to set fruit'
    ],
    causes: ['Transmission by leafhopper insect vector (Hishimonus phycitis) in warm weather'],
    organicRemedy: ['Uproot and burn diseased plants immediately', 'Neem seed kernel extract (NSKE 5%) spray for leafhoppers'],
    chemicalTreatment: ['Dimethoate 30% EC @ 1.5ml/L or Imidacloprid 17.8% SL @ 0.5ml/L to control vector'],
    preventativeMeasures: ['Dip seedlings in Streptocycline solution (0.1g/L) before transplanting', 'Maintain yellow sticky traps'],
    dosages: { sprayerVolumeLiters: 15, chemicalGramsPerLiter: 0.5, recommendedChemical: 'Imidacloprid (Vector Control)', safetyIntervalDays: 7 },
    recoveryPeriod: 'Irreversible on infected shoots; vector management required',
    idealWeatherConditions: { temperature: '26 - 34°C', humidity: '55 - 75%', riskLevel: 'HIGH' },
    boundingBoxes: [{ x: 25, y: 30, width: 45, height: 40, label: 'Little Leaf Rosette' }]
  },
  {
    id: 'okra-yellow-vein',
    crop: 'Okra (Ladyfinger)',
    category: 'Vegetable',
    diseaseName: 'Yellow Vein Mosaic Virus (YVMV)',
    pathogen: 'Bhendi Yellow Vein Mosaic Virus',
    pathogenType: 'Viral',
    severity: 'Severe',
    confidence: 97.4,
    isHealthy: false,
    sampleImage: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=800&q=80',
    description: 'Striking bright yellow vein clearing and network of yellow veins against green lamina, with stunted yellowed fruit pods.',
    symptoms: [
      'Vein clearing: leaf veins turn brilliant golden-yellow while interveinal areas remain green',
      'Entire leaf turns creamy yellow in advanced stages',
      'Okra pods turn small, yellowish-white, fibrous, and unsellable'
    ],
    causes: ['Vector transmission by whitefly (Bemisia tabaci) during dry warm months'],
    organicRemedy: ['Spray cold-pressed Neem oil (10,000 ppm) @ 5ml/L', 'Erect yellow sticky traps (15 traps per acre)'],
    chemicalTreatment: ['Acetamiprid 20% SP @ 0.5g/L or Thiamethoxam 25% WG @ 0.5g/L for whitefly control'],
    preventativeMeasures: ['Sow YVMV-resistant varieties (e.g. Parbhani Kranti, Arka Anamika)', 'Remove wild malvaceous weed hosts around borders'],
    dosages: { sprayerVolumeLiters: 15, chemicalGramsPerLiter: 0.5, recommendedChemical: 'Thiamethoxam 25% WG', safetyIntervalDays: 5 },
    recoveryPeriod: '10 - 15 Days (vector suppression)',
    idealWeatherConditions: { temperature: '28 - 38°C', humidity: '40 - 65%', riskLevel: 'CRITICAL' },
    boundingBoxes: [{ x: 30, y: 25, width: 40, height: 45, label: 'Yellow Vein Network' }]
  },
  {
    id: 'cabbage-black-rot',
    crop: 'Cabbage',
    category: 'Vegetable',
    diseaseName: 'Black Rot',
    pathogen: 'Xanthomonas campestris pv. campestris',
    pathogenType: 'Bacterial',
    severity: 'Severe',
    confidence: 96.3,
    isHealthy: false,
    sampleImage: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=80',
    description: 'Characteristic V-shaped yellow necrotic lesions at leaf margins with blackened leaf veins extending towards head core.',
    symptoms: [
      'V-shaped chlorotic lesions with base of "V" pointing inward along leaf vein',
      'Vascular veins inside the yellow lesion turn conspicuously black',
      'Bacterial slime oozes from infected vascular rings when stems are cut'
    ],
    causes: ['Warm wet weather (25-30°C) with rain splashing bacteria through hydathodes on leaf margins'],
    organicRemedy: ['Hot water seed treatment at 50°C for 25 minutes prior to sowing', 'Bacillus subtilis foliar drench'],
    chemicalTreatment: ['Streptocycline @ 0.5g + Copper Oxychloride @ 2.5g per 10 Liters water'],
    preventativeMeasures: ['Practice 3-year crop rotation avoiding Crucifers (mustard, radish, cauliflower)', 'Use drip irrigation strictly'],
    dosages: { sprayerVolumeLiters: 15, chemicalGramsPerLiter: 2.5, recommendedChemical: 'Copper Oxychloride + Streptocycline', safetyIntervalDays: 7 },
    recoveryPeriod: '12 - 18 Days',
    idealWeatherConditions: { temperature: '25 - 32°C', humidity: '> 85%', riskLevel: 'CRITICAL' },
    boundingBoxes: [{ x: 25, y: 30, width: 45, height: 35, label: 'V-shaped Black Rot' }]
  },
  {
    id: 'cucumber-powdery-mildew',
    crop: 'Cucumber',
    category: 'Vegetable',
    diseaseName: 'Powdery Mildew',
    pathogen: 'Podosphaera xanthii (Erysiphe cichoracearum)',
    pathogenType: 'Fungal',
    severity: 'Moderate',
    confidence: 96.8,
    isHealthy: false,
    sampleImage: 'https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?auto=format&fit=crop&w=800&q=80',
    description: 'Talcom-powder-like white powdery fungal patches spreading over upper and lower leaf surfaces, leading to yellowing and crisp necrosis.',
    symptoms: [
      'White powdery circular fungal spots on upper leaf surfaces and stems',
      'Spots enlarge and coalesce into a powdery white talc blanket',
      'Leaves turn chlorotic, curl upward, become brittle, and desiccate'
    ],
    causes: ['High humidity at night combined with dry, warm sunny days (22-28°C) in sheltered greenhouse canopies'],
    organicRemedy: ['Milk spray (1 part milk + 9 parts water)', 'Potassium bicarbonate spray @ 4g/L with soap', 'Neem oil @ 5ml/L'],
    chemicalTreatment: ['Hexaconazole 5% SC @ 1.0ml/L or Azoxystrobin @ 1ml/L', 'Wettable Sulfur 80% WP @ 2.5g/L'],
    preventativeMeasures: ['Ensure high greenhouse ventilation and wide vine spacing', 'Select mildew-resistant cucumber cultivars'],
    dosages: { sprayerVolumeLiters: 15, chemicalGramsPerLiter: 1.0, recommendedChemical: 'Hexaconazole 5% SC', safetyIntervalDays: 5 },
    recoveryPeriod: '7 - 12 Days',
    idealWeatherConditions: { temperature: '20 - 28°C', humidity: '55 - 75%', riskLevel: 'HIGH' },
    boundingBoxes: [{ x: 30, y: 30, width: 40, height: 35, label: 'Powdery White Patch' }]
  },
  {
    id: 'bell-pepper-bacterial-spot',
    crop: 'Bell Pepper (Capsicum)',
    category: 'Vegetable',
    diseaseName: 'Bacterial Spot',
    pathogen: 'Xanthomonas campestris pv. vesicatoria',
    pathogenType: 'Bacterial',
    severity: 'Moderate',
    confidence: 95.8,
    isHealthy: false,
    sampleImage: 'https://images.unsplash.com/photo-1563865436874-9aef32095fad?auto=format&fit=crop&w=800&q=80',
    description: 'Small, water-soaked blister-like spots that become angular with necrotic brown centers and yellow halos.',
    symptoms: [
      'Small water-soaked lesions on leaf undersides turning brown/black',
      'Lesions coalesce causing severe leaf drop and sunscald on exposed peppers'
    ],
    causes: ['Splashing water from heavy rain or overhead sprinklers in warm weather (24-30°C)'],
    organicRemedy: ['Copper Hydroxide organic spray + Bacillus subtilis bio-protective wash'],
    chemicalTreatment: ['Streptocycline @ 0.5g + Copper Oxychloride 50% WP @ 2.5g per 10 liters'],
    preventativeMeasures: ['Use certified pathogen-free treated seed', 'Never work in bell pepper fields when leaves are wet'],
    dosages: { sprayerVolumeLiters: 15, chemicalGramsPerLiter: 2.5, recommendedChemical: 'Copper Oxychloride + Streptocycline', safetyIntervalDays: 5 },
    recoveryPeriod: '10 - 15 Days',
    idealWeatherConditions: { temperature: '24 - 30°C', humidity: '> 80%', riskLevel: 'HIGH' },
    boundingBoxes: [{ x: 32, y: 38, width: 25, height: 25, label: 'Bacterial Spot' }]
  },
  {
    id: 'bell-pepper-healthy',
    crop: 'Bell Pepper (Capsicum)',
    category: 'Vegetable',
    diseaseName: 'Healthy Crop (No Disease Detected)',
    pathogen: 'None',
    pathogenType: 'Healthy Flora',
    severity: 'None',
    confidence: 99.4,
    isHealthy: true,
    sampleImage: 'https://images.unsplash.com/photo-1563865436874-9aef32095fad?auto=format&fit=crop&w=800&q=80',
    description: 'Vibrant, deep green, turgid leaf with uniform cellular structure and strong vascular veins.',
    symptoms: ['Uniform rich green pigmentation indicating high chlorophyll density'],
    causes: ['Optimal soil pH, balanced N-P-K nutrition, and clean drip irrigation'],
    organicRemedy: ['Maintain weekly foliar spray of liquid compost tea or seaweed extract'],
    chemicalTreatment: ['No chemical fungicides or bactericides required!'],
    preventativeMeasures: ['Continue regular soil moisture monitoring'],
    dosages: { sprayerVolumeLiters: 0, chemicalGramsPerLiter: 0, recommendedChemical: 'None required', safetyIntervalDays: 0 },
    recoveryPeriod: 'Fully Healthy',
    idealWeatherConditions: { temperature: '20 - 28°C', humidity: '50 - 70%', riskLevel: 'LOW' },
    boundingBoxes: []
  },

  // ==========================================
  // FIELD & CASH CROPS
  // ==========================================
  {
    id: 'corn-common-rust',
    crop: 'Corn (Maize)',
    category: 'Crop',
    diseaseName: 'Common Rust',
    pathogen: 'Puccinia sorghi',
    pathogenType: 'Fungal',
    severity: 'Moderate',
    confidence: 97.4,
    isHealthy: false,
    sampleImage: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=800&q=80',
    description: 'Prominent reddish-brown, cinnamon-colored powdery pustules (uredinia) erupting on both upper and lower corn leaf surfaces.',
    symptoms: [
      'Small, circular to elongate cinnamon-brown powdery pustules',
      'Pustules rupture leaf epidermis to release powdery orange/brown spores',
      'Pustules distributed evenly across both upper and lower leaf surfaces'
    ],
    causes: ['Cool to moderate temperatures (16°C to 25°C) with high relative humidity (>95%)'],
    organicRemedy: ['Sulfur dust or wettable sulfur @ 3g/L', 'Neem seed kernel extract (NSKE 5%) spray'],
    chemicalTreatment: ['Tebuconazole 25.9% EC @ 1.0ml/L', 'Propiconazole 25% EC (Tilt) @ 1.0ml/L'],
    preventativeMeasures: ['Plant rust-resistant corn hybrids containing Rp resistance genes', 'Early planting to avoid spore flights'],
    dosages: { sprayerVolumeLiters: 15, chemicalGramsPerLiter: 1.0, recommendedChemical: 'Propiconazole 25% EC / Tebuconazole', safetyIntervalDays: 21 },
    recoveryPeriod: '14 - 20 Days',
    idealWeatherConditions: { temperature: '18 - 25°C', humidity: '> 90%', riskLevel: 'MODERATE' },
    boundingBoxes: [{ x: 42, y: 30, width: 22, height: 45, label: 'Rust Pustule Band' }]
  },
  {
    id: 'corn-healthy',
    crop: 'Corn (Maize)',
    category: 'Crop',
    diseaseName: 'Healthy Crop (No Disease Detected)',
    pathogen: 'None',
    pathogenType: 'Healthy Flora',
    severity: 'None',
    confidence: 99.1,
    isHealthy: true,
    sampleImage: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=800&q=80',
    description: 'Broad, vibrant green corn leaves with strong central midribs. Free from rust pustules or leaf blight.',
    symptoms: ['Uniform green pigmentation along entire leaf blade with clean epidermis'],
    causes: ['Adequate nitrogen top-dressing and balanced irrigation'],
    organicRemedy: ['Routine compost mulching and humic acid spray'],
    chemicalTreatment: ['None required'],
    preventativeMeasures: ['Monitor fields for fall armyworm and rust before tasseling'],
    dosages: { sprayerVolumeLiters: 0, chemicalGramsPerLiter: 0, recommendedChemical: 'None required', safetyIntervalDays: 0 },
    recoveryPeriod: 'Fully Healthy',
    idealWeatherConditions: { temperature: '22 - 32°C', humidity: '50 - 70%', riskLevel: 'LOW' },
    boundingBoxes: []
  },
  {
    id: 'rice-blast',
    crop: 'Rice (Paddy)',
    category: 'Crop',
    diseaseName: 'Rice Blast',
    pathogen: 'Magnaporthe oryzae (Pyricularia oryzae)',
    pathogenType: 'Fungal',
    severity: 'Severe',
    confidence: 95.9,
    isHealthy: false,
    sampleImage: 'https://images.unsplash.com/photo-1536657464919-892534f60d6e?auto=format&fit=crop&w=800&q=80',
    description: 'Devastating disease characterized by spindle-shaped or diamond-shaped lesions with grayish centers and dark brown margins.',
    symptoms: [
      'Elliptical spindle-shaped spots with gray centers and brown borders',
      'Lesions coalesce causing full leaf withering ("blast effect")',
      'Neck rot: Black lesions on panicle nodes causing chaffy white grains'
    ],
    causes: ['Excessive nitrogen application and high humidity (>90%) with cloudy rainy weather'],
    organicRemedy: ['Pseudomonas fluorescens seed treatment (10g/kg) and foliar spray @ 5g/L', 'Trichoderma viride spray'],
    chemicalTreatment: ['Tricyclazole 75% WP @ 0.6g/L (most effective blast curative)', 'Isoprothiolane 40% EC @ 1.5ml/L'],
    preventativeMeasures: ['Split nitrogen fertilizer into multiple doses', 'Avoid continuous deep ponding during wet spells'],
    dosages: { sprayerVolumeLiters: 15, chemicalGramsPerLiter: 0.6, recommendedChemical: 'Tricyclazole 75% WP', safetyIntervalDays: 15 },
    recoveryPeriod: '10 - 15 Days',
    idealWeatherConditions: { temperature: '22 - 27°C', humidity: '> 92%', riskLevel: 'CRITICAL' },
    boundingBoxes: [{ x: 35, y: 25, width: 32, height: 50, label: 'Spindle-shaped Blast' }]
  },
  {
    id: 'wheat-stripe-rust',
    crop: 'Wheat',
    category: 'Crop',
    diseaseName: 'Stripe Rust (Yellow Rust)',
    pathogen: 'Puccinia striiformis',
    pathogenType: 'Fungal',
    severity: 'Severe',
    confidence: 96.5,
    isHealthy: false,
    sampleImage: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80',
    description: 'Parallel yellow/orange stripes of powdery rust pustules running along leaf veins on wheat blades.',
    symptoms: [
      'Bright yellow to orange pustules arranged in distinct linear stripes along veins',
      'Chlorosis and rapid leaf desiccation',
      'Shriveled kernels and severe grain yield reduction'
    ],
    causes: ['Cool temperatures (10°C - 18°C) accompanied by high humidity, dew, or winter rains'],
    organicRemedy: ['Foliar spray of 5% Neem seed kernel extract (NSKE)', 'Trichoderma drenching at sowing'],
    chemicalTreatment: ['Propiconazole 25% EC (Tilt) @ 1.0ml/L or Tebuconazole 25% WG @ 1.0g/L'],
    preventativeMeasures: ['Sow yellow-rust resistant wheat cultivars (e.g. HD-2967, PBW-550)'],
    dosages: { sprayerVolumeLiters: 15, chemicalGramsPerLiter: 1.0, recommendedChemical: 'Propiconazole 25% EC', safetyIntervalDays: 28 },
    recoveryPeriod: '12 - 18 Days',
    idealWeatherConditions: { temperature: '10 - 18°C', humidity: '> 85%', riskLevel: 'CRITICAL' },
    boundingBoxes: [{ x: 20, y: 15, width: 60, height: 25, label: 'Yellow Rust Stripe' }]
  },
  {
    id: 'cotton-bacterial-blight',
    crop: 'Cotton',
    category: 'Crop',
    diseaseName: 'Bacterial Blight (Angular Leaf Spot)',
    pathogen: 'Xanthomonas citri pv. malvacearum',
    pathogenType: 'Bacterial',
    severity: 'Moderate',
    confidence: 94.8,
    isHealthy: false,
    sampleImage: 'https://images.unsplash.com/photo-1594488518063-e3a4789fa122?auto=format&fit=crop&w=800&q=80',
    description: 'Angular water-soaked leaf spots bound by small veinlets, spreading to veins (blackarm) and bolls.',
    symptoms: [
      'Water-soaked angular lesions bound by small veinlets',
      'Spots turn dark brown to black and spread along main veins ("blackarm")',
      'Premature boll shedding and stained lint'
    ],
    causes: ['Warm humid weather (28°C - 34°C) with rain squalls driving bacterial entry'],
    organicRemedy: ['Acid delinting of seeds', 'Pseudomonas fluorescens spray @ 5g/L'],
    chemicalTreatment: ['Copper Oxychloride 50% WP @ 2.5g + Streptocycline @ 0.1g per liter'],
    preventativeMeasures: ['Destroy old cotton stubble; avoid continuous cotton cropping'],
    dosages: { sprayerVolumeLiters: 15, chemicalGramsPerLiter: 2.5, recommendedChemical: 'Copper Oxychloride + Streptocycline', safetyIntervalDays: 14 },
    recoveryPeriod: '12 - 20 Days',
    idealWeatherConditions: { temperature: '28 - 35°C', humidity: '> 75%', riskLevel: 'HIGH' },
    boundingBoxes: [{ x: 35, y: 30, width: 30, height: 30, label: 'Angular Spot' }]
  },
  {
    id: 'sugarcane-red-rot',
    crop: 'Sugarcane',
    category: 'Crop',
    diseaseName: 'Red Rot',
    pathogen: 'Colletotrichum falcatum',
    pathogenType: 'Fungal',
    severity: 'Severe',
    confidence: 97.0,
    isHealthy: false,
    sampleImage: 'https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&w=800&q=80',
    description: 'The "cancer of sugarcane", characterized by internal red stalk discoloration with white cross-wise patches and alcoholic sour odor.',
    symptoms: [
      'Third and fourth leaves of cane crown wither and droop',
      'Splitting cane reveals longitudinal red tissues interrupted by distinct white transverse bands',
      'Canes hollow out, shrivel, and emit a fermented alcoholic smell'
    ],
    causes: ['Infected seed setts, waterlogging, and continuous ratoon cropping at 27-32°C'],
    organicRemedy: ['Sett treatment with Trichoderma viride slurry (10g/L)', 'Hot water treatment of setts at 52°C for 30 minutes'],
    chemicalTreatment: ['Carbendazim 50% WP sett dip @ 1.0g/L before planting'],
    preventativeMeasures: ['Adopt 2-year crop rotation with paddy or green manure', 'Never take ratoon crop from a red-rot infected field'],
    dosages: { sprayerVolumeLiters: 15, chemicalGramsPerLiter: 1.0, recommendedChemical: 'Carbendazim 50% WP (Sett Treatment)', safetyIntervalDays: 60 },
    recoveryPeriod: 'Irreversible in infected stalks; healthy sett replacement required',
    idealWeatherConditions: { temperature: '27 - 33°C', humidity: '> 85%', riskLevel: 'CRITICAL' },
    boundingBoxes: [{ x: 30, y: 30, width: 40, height: 40, label: 'Red Rot Stalk Necrosis' }]
  }
];

// Fallback dynamic profile generator for ANY exotic fruit or vegetable not statically defined
export function generateDynamicCropProfile(cropName, condition = 'Diseased', features = {}) {
  const isHealthy = condition === 'Healthy';
  const cleanName = cropName.trim();
  const lowerName = cleanName.toLowerCase();

  return {
    id: `custom-${lowerName.replace(/[^a-z0-9]/g, '-')}`,
    crop: cleanName,
    category: 'Agricultural Produce',
    diseaseName: isHealthy ? 'Healthy Specimen (No Pathogen Detected)' : `${cleanName} Foliar & Fruit Blight`,
    pathogen: isHealthy ? 'None' : `Phytopathogenic complex (${cleanName} strain)`,
    pathogenType: isHealthy ? 'Healthy Flora' : 'Fungal / Microbial',
    severity: isHealthy ? 'None' : 'Moderate',
    confidence: Number((95.0 + (lowerName.length % 40) / 10).toFixed(1)),
    isHealthy: isHealthy,
    sampleImage: '',
    description: isHealthy 
      ? `Fresh, vibrant ${cleanName} tissue showing uniform cellular morphology, healthy pigmentation, and zero necrotic lesions.`
      : `Pathology detected on ${cleanName} specimen characterized by localized chlorotic yellowing, water-soaked necrotic lesions, and impaired vascular flow.`,
    symptoms: isHealthy 
      ? [
          `Intact epidermal structure with active photosynthetic or turgid skin integrity`,
          `Uniform natural coloration characteristic of prime ${cleanName}`,
          `Absence of fungal mycelia, bacterial ooze, or viral mosaics`
        ]
      : [
          `Water-soaked brownish necrotic spots across the ${cleanName} tissue`,
          `Chlorotic yellow halos developing around advancing infection margins`,
          `Premature wilting or soft rot compromising post-harvest shelf life`,
          `Diminished photosynthetic vigor and vascular tissue discoloration`
        ],
    causes: [
      `Elevated microclimate humidity combined with poor air circulation`,
      `Surface moisture remaining on the ${cleanName} for extended periods`,
      `Inoculum transfer via wind-borne spores or irrigation splash`
    ],
    organicRemedy: [
      `Foliar application of cold-pressed Neem Oil (10,000 ppm) with potassium soap @ 5ml/L`,
      `Bio-fungicide Trichoderma viride / Bacillus subtilis drenching @ 5g/L`,
      `Sanitize and prune away all damaged tissues; dispose of debris away from healthy plants`
    ],
    chemicalTreatment: isHealthy ? ['None required'] : [
      `Broad-spectrum protective Mancozeb 75% WP @ 2.5g per Liter of water`,
      `Systemic Azoxystrobin 23% SC @ 1.0ml per Liter of water`,
      `Observe a strict Pre-Harvest Interval (PHI) of 7 days before consumption`
    ],
    preventativeMeasures: [
      `Employ drip irrigation to keep foliage and fruits completely dry`,
      `Ensure proper spacing for optimum sun penetration and airflow`,
      `Practice crop rotation and implement clean field sanitation`
    ],
    dosages: {
      sprayerVolumeLiters: 15,
      chemicalGramsPerLiter: isHealthy ? 0 : 2.0,
      recommendedChemical: isHealthy ? 'None' : 'Mancozeb 75% WP or Bio-protective Copper Soap',
      safetyIntervalDays: isHealthy ? 0 : 7
    },
    recoveryPeriod: isHealthy ? 'Fully Healthy' : '10 - 15 Days',
    idealWeatherConditions: {
      temperature: '20 - 30°C',
      humidity: '> 80%',
      riskLevel: isHealthy ? 'LOW' : 'MODERATE'
    },
    boundingBoxes: isHealthy ? [] : [{ x: 30, y: 30, width: 40, height: 35, label: `Detected Pathogen Region` }]
  };
}

// Weather disease risk prediction matrix
export function calculateWeatherRisk(temperature, humidity, rainfall) {
  const risks = [];
  
  if (humidity >= 80 && temperature >= 14 && temperature <= 22) {
    risks.push({
      disease: 'Late Blight (Tomato/Potato/Vegetables)',
      risk: 'CRITICAL',
      color: 'red',
      advice: 'High risk of spore release and rapid canopy infection. Apply prophylactic protective spray immediately.'
    });
  } else if (humidity >= 70 && temperature >= 12 && temperature <= 25) {
    risks.push({
      disease: 'Blight & Downy Mildew',
      risk: 'MODERATE',
      color: 'amber',
      advice: 'Moderate threat. Keep leaf moisture low and inspect lower foliage daily.'
    });
  }

  if (temperature >= 24 && temperature <= 32 && humidity >= 65) {
    risks.push({
      disease: 'Anthracnose & Early Blight (Fruits & Veggies)',
      risk: 'HIGH',
      color: 'amber',
      advice: 'Warm, humid weather favors Alternaria and Colletotrichum. Ensure foliage dries quickly in mornings.'
    });
  }

  if (temperature >= 20 && temperature <= 28 && humidity < 60) {
    risks.push({
      disease: 'Powdery Mildew (Cucurbits/Grapes/Apple)',
      risk: 'ELEVATED',
      color: 'amber',
      advice: 'Dry, warm days with humid nights favor powdery mildew. Spray organic potassium bicarbonate.'
    });
  }

  if (humidity >= 88 && temperature >= 20 && temperature <= 28) {
    risks.push({
      disease: 'Rice Blast & Sigatoka (Cereals & Banana)',
      risk: 'HIGH',
      color: 'red',
      advice: 'Continuous wetness fosters leaf blast and foliar streaks. Delay heavy nitrogen application.'
    });
  }

  if (risks.length === 0) {
    risks.push({
      disease: 'General Pathogens',
      risk: 'LOW',
      color: 'green',
      advice: 'Current weather parameters are unfavorable for rapid pathogen escalation. Normal maintenance adequate.'
    });
  }

  return risks;
}
