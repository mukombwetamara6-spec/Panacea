// Preloaded historical datasets and Zimbabwe corridor metadata for Panacea-OS

export interface LegacyRegistrySample {
  id: string;
  clinic: string;
  date: string;
  title: string;
  rawText: string;
  imageBlobMock: string; // Base64 simulated handwriting clinic sheet
  mimeType: string;
}

export interface CorridorNode {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  malariaRisk: number; // 0.0 - 1.0
  waterborneRisk: number; // 0.0 - 1.0
  activeCases: number;
  clinicNodes: string[];
  vulnerabilityMsg: string;
}

export interface SyntheticVariable {
  name: string;
  mean: number;
  stdDev: number;
  units: string;
}

export const LEGACY_REGISTRY_SAMPLES: LegacyRegistrySample[] = [
  {
    id: "sample-1",
    clinic: "Masvingo Central Post",
    date: "2026-06-15",
    title: "Page 104: Acute Fever Log Sheet",
    rawText: "Patient: Chipo Chinyandura | Age: 34 | Sex: Female\nSymptoms: Severe shivering, joint pain, temperature spiking 39.4°C.\nResidence: Masvingo Rural Corridor.\nClinical Assessment: Suspected Plasmodium falciparum malaria.\nAction: Administer standard course of Artemether-Lumefantrine (Coartem) immediately. Inform local health desk.",
    imageBlobMock: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=", // Minimal 1px mock
    mimeType: "image/png"
  },
  {
    id: "sample-2",
    clinic: "Beitbridge Transit Outpost",
    date: "2026-06-16",
    title: "Page 87: Respiratory Symptom Ledger",
    rawText: "Patient: Farai Moyo | Age: 19 | Sex: Male\nSymptoms: Persistent cough (>3 weeks), chest pain, intense night sweat, weight loss.\nResidence: Beitbridge Transit Cargo Terminal.\nClinical Assessment: Probable Mycobacterium tuberculosis.\nAction: Isolated sputum culture ordered. Referral to regional clinic 5 for standard DOTS course (Rifampicin blend).",
    imageBlobMock: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=",
    mimeType: "image/png"
  },
  {
    id: "sample-3",
    clinic: "Mbare Poly Clinic (Harare)",
    date: "2026-06-17",
    title: "Page 49: Water-borne Influx Record",
    rawText: "Patient: Theresa Musona | Age: 48 | Sex: Female\nSymptoms: Acute watery diarrhea, rapid pulse, dehydration index: severe.\nResidence: Mbare high-density sector.\nClinical Assessment: High-risk water-borne gastroenteritis (suspected Vibrio cholerae).\nAction: Admitted to hydration unit. 2L saline hydration IV administered + oral rehydration packets. Strict observation.",
    imageBlobMock: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=",
    mimeType: "image/png"
  }
];

export const ZIMBABWE_CORRIDOR_MAP: CorridorNode[] = [
  {
    id: "cor-1",
    name: "Harare Node (Mbare & Epworth)",
    latitude: -17.8252,
    longitude: 31.0335,
    malariaRisk: 0.15,
    waterborneRisk: 0.72,
    activeCases: 140,
    clinicNodes: ["Mbare Poly-Clinic", "Epworth Center", "Harare Central Hospital"],
    vulnerabilityMsg: "High urban density. Recurrent municipal supply disruptions aggravate cholera indexes during summer storm spikes."
  },
  {
    id: "cor-2",
    name: "Chivhu Transit Node",
    latitude: -19.0211,
    longitude: 30.8922,
    malariaRisk: 0.38,
    waterborneRisk: 0.31,
    activeCases: 34,
    clinicNodes: ["Chivhu Central", "Chivhu Highway Outpost"],
    vulnerabilityMsg: "Critical highway transit hub. Active cargo logistics stopover with transient density risks."
  },
  {
    id: "cor-3",
    name: "Mvuma Junction Post",
    latitude: -19.2792,
    longitude: 30.7853,
    malariaRisk: 0.49,
    waterborneRisk: 0.28,
    activeCases: 29,
    clinicNodes: ["Mvuma General Area", "Mvuma Rural Clinic"],
    vulnerabilityMsg: "Inland farming sectors. Malaria vector activity rises along slow-moving agricultural drainages."
  },
  {
    id: "cor-4",
    name: "Masvingo Hub Node",
    latitude: -20.0737,
    longitude: 30.8328,
    malariaRisk: 0.68,
    waterborneRisk: 0.42,
    activeCases: 89,
    clinicNodes: ["Masvingo Central", "Mutirikwi Outpost", "Mucheke Center"],
    vulnerabilityMsg: "Proximity to Lake Mutirikwi irrigation canals fuels high vector breeding coefficients."
  },
  {
    id: "cor-5",
    name: "Rutenga Junction Outpost",
    latitude: -21.2008,
    longitude: 30.7719,
    malariaRisk: 0.79,
    waterborneRisk: 0.35,
    activeCases: 45,
    clinicNodes: ["Rutenga Station Post", "Rutenga Highway Dispensary"],
    vulnerabilityMsg: "Semi-arid Lowveld. Extreme heat surges followed by rain pockets trigger explosive vector outbreaks."
  },
  {
    id: "cor-6",
    name: "Beitbridge Transit Terminal",
    latitude: -22.2167,
    longitude: 29.9833,
    malariaRisk: 0.88,
    waterborneRisk: 0.58,
    activeCases: 112,
    clinicNodes: ["Beitbridge Cargo Hub", "Limpopo River Crossing Clinic"],
    vulnerabilityMsg: "Hottest region. High mobility border terminal. Limpopo floodings correlate directly with malaria peaks."
  }
];

export const SYNTHETIC_VARIABLES: SyntheticVariable[] = [
  { name: "Systolic Blood Pressure", mean: 121, stdDev: 14, units: "mmHg" },
  { name: "Diastolic Blood Pressure", mean: 79, stdDev: 9, units: "mmHg" },
  { name: "Body Temperature", mean: 37.1, stdDev: 0.9, units: "°C" },
  { name: "Blood Glucose Level", mean: 98, stdDev: 22, units: "mg/dL" },
  { name: "Hemoglobin Count", mean: 13.8, stdDev: 1.8, units: "g/dL" }
];
