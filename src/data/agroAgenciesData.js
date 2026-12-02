// Directory of Certified Agro-Agencies, Krishi Seva Kendras, and Farm Clinics

export const AGRO_AGENCIES = [
  {
    id: 'agency-1',
    name: 'Kisan Agro Seva Kendra & Seed Depot',
    type: 'Pesticides & Seeds',
    badge: 'Govt Certified Dealer',
    licenseNo: 'LIC/AGRI/2023/8892',
    rating: 4.8,
    reviewsCount: 142,
    distanceKm: 1.4,
    address: 'Plot 12, Main Mandi Road, Opp. Grain Silos',
    phone: '+91 98765 43210',
    openHours: 'Open Today: 7:30 AM – 8:00 PM',
    isOpenNow: true,
    hasAgronomistOnsite: true,
    agronomistName: 'Dr. Ramesh Sharma (B.Sc. Agriculture)',
    paymentMethods: ['UPI / GPay / PhonePe', 'Cash', 'Kisan Credit Card (KCC)'],
    medicinesStocked: [
      'Mancozeb 75% WP',
      'Metalaxyl + Mancozeb (Ridomil Gold)',
      'Chlorothalonil 75% WP',
      'Propiconazole 25% EC (Tilt)',
      'Tebuconazole 25.9% EC',
      'Tricyclazole 75% WP',
      'Copper Oxychloride 50% WP',
      'Cymoxanil + Mancozeb 72% WP',
      'Imidacloprid 17.8% SL',
      'Spiromesifen / Abamectin Miticide',
      'Neem Oil 10,000 ppm'
    ],
    latOffset: 0.012,
    lngOffset: -0.015
  },
  {
    id: 'agency-2',
    name: 'IFFCO Kisan Seva Center (Cooperative)',
    type: 'Govt Cooperative & Fertilizers',
    badge: 'Authorized Govt Depot',
    licenseNo: 'IFFCO/COOP/PB-041',
    rating: 4.9,
    reviewsCount: 289,
    distanceKm: 2.3,
    address: 'Cooperative Society Complex, State Highway 10',
    phone: '+91 98140 11223',
    openHours: 'Open Today: 8:00 AM – 6:30 PM',
    isOpenNow: true,
    hasAgronomistOnsite: true,
    agronomistName: 'Sardar Balwinder Singh (Extension Officer)',
    paymentMethods: ['Direct Benefit Transfer (DBT)', 'KCC Card', 'UPI', 'Cash'],
    medicinesStocked: [
      'Mancozeb 75% WP',
      'Copper Oxychloride 50% WP',
      'Streptocycline Sulfate',
      'Azoxystrobin 23% SC',
      'Hexaconazole 5% SC',
      'Bio-NPK Consortia',
      'Trichoderma viride'
    ],
    latOffset: -0.018,
    lngOffset: 0.011
  },
  {
    id: 'agency-3',
    name: 'National Seeds & Crop Protection Agency',
    type: 'Certified Seeds & Chemicals',
    badge: 'NSC Authorized',
    licenseNo: 'LIC/DEALER/7741',
    rating: 4.7,
    reviewsCount: 96,
    distanceKm: 3.1,
    address: 'Shop 8-9, Near Kisan Bhavan, Old Bus Stand',
    phone: '+91 94172 33445',
    openHours: 'Open Today: 8:00 AM – 7:30 PM',
    isOpenNow: true,
    hasAgronomistOnsite: false,
    agronomistName: 'Fertilizer Dealer Staff',
    paymentMethods: ['Cash', 'UPI', 'Debit Card'],
    medicinesStocked: [
      'Propiconazole 25% EC (Tilt)',
      'Chlorothalonil 75% WP',
      'Metalaxyl + Mancozeb (Ridomil Gold)',
      'Tricyclazole 75% WP',
      'Fludioxonil + Cyprodinil (Switch)',
      'Captan 50% WP',
      'Sulfur 80% WP',
      'Imidacloprid 17.8% SL'
    ],
    latOffset: 0.024,
    lngOffset: 0.022
  },
  {
    id: 'agency-4',
    name: 'District Krishi Vigyan Kendra (KVK) & Clinic',
    type: 'Govt Extension & Plant Clinic',
    badge: 'ICAR / State Agri University',
    licenseNo: 'ICAR/KVK/CLINIC-09',
    rating: 4.9,
    reviewsCount: 412,
    distanceKm: 4.2,
    address: 'ICAR Research Complex, University Farm Gate 3',
    phone: '1800-180-1551',
    openHours: 'Open Today: 9:00 AM – 5:00 PM',
    isOpenNow: true,
    hasAgronomistOnsite: true,
    agronomistName: 'Govt Senior Pathology Scientists Panel',
    paymentMethods: ['Free Diagnostic Consultation', 'Subsidized Bio-Agents'],
    medicinesStocked: [
      'Trichoderma harzianum (Pure Culture)',
      'Pseudomonas fluorescens Bio-Pesticide',
      'Bacillus subtilis Bio-Fungicide',
      'Certified Hybrid Seeds',
      'Soil Testing Kits'
    ],
    latOffset: -0.028,
    lngOffset: -0.019
  },
  {
    id: 'agency-5',
    name: 'Green Harvest Bio-Inputs & Organic Clinic',
    type: 'Organic Bio-Pesticides',
    badge: 'Certified Organic Inputs',
    licenseNo: 'ORG/INP/2024/1102',
    rating: 4.8,
    reviewsCount: 68,
    distanceKm: 4.9,
    address: 'Near Canal Bridge, Green Agro Mall',
    phone: '+91 97800 55667',
    openHours: 'Open Today: 8:30 AM – 7:00 PM',
    isOpenNow: true,
    hasAgronomistOnsite: true,
    agronomistName: 'Anita Patel (Organic Farming Specialist)',
    paymentMethods: ['UPI', 'Cash', 'KCC Card'],
    medicinesStocked: [
      'Cold-Pressed Neem Oil (10,000 ppm)',
      'Bordeaux Mixture Paste',
      'Wettable Sulfur 80% WP',
      'Trichoderma viride',
      'Pseudomonas fluorescens',
      'Potassium Bicarbonate Organic Soap'
    ],
    latOffset: 0.035,
    lngOffset: -0.008
  }
];

// Helper to filter agencies stocking the specific recommended medicine
export function filterAgenciesByMedicine(medicineName, agencies = AGRO_AGENCIES) {
  if (!medicineName) return agencies;
  const searchKey = medicineName.toLowerCase().split(' ')[0];
  return agencies.map(agency => {
    const hasInStock = agency.medicinesStocked.some(med => 
      med.toLowerCase().includes(searchKey)
    );
    return {
      ...agency,
      isTargetMedicineInStock: hasInStock
    };
  });
}
