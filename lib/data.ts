export type Service = {
  id: string;
  number: string;
  name: string;
  description: string;
  detail: string[];
  tests: string[];
  tat: string;
};

export const labInfo = {
  name: "Campath Lab | Cam Health Care Pvt. Ltd.",
  address: "SCF 35, Phase XI, Sector-65, Mohali (Punjab) - 160062",
  phone: "0172-2230000",
  whatsapp: "+91-9646353299",
  email: "campathlabmohali@gmail.com",
  director: "directorcampathlab@gmail.com",
};

export const services: Service[] = [
  {
    id: "immuno-assay",
    number: "01",
    name: "Immuno Assay",
    description:
      "Deals with the functioning of immune systems and measures its malfunction using advanced immunological techniques",
    detail: [
      "Our immuno assay diagnostics are run on calibrated automated analyzers designed to detect hormones, tumor markers, and infectious markers with high analytical sensitivity.",
      "Every run is controlled with strict quality checks and validation protocols so clinicians receive dependable values for treatment planning and follow-up monitoring.",
    ],
    tests: [
      "Thyroid Profile (T3, T4, TSH)",
      "Vitamin B12 and Vitamin D",
      "Fertility Hormone Panel",
      "Cardiac Markers",
      "Tumor Marker Panels",
    ],
    tat: "6-24 hours depending on panel complexity",
  },
  {
    id: "microbiology",
    number: "02",
    name: "MicroBiology",
    description:
      "Study of microscopic organisms to identify infections and guide appropriate treatment protocols",
    detail: [
      "Our microbiology section isolates and identifies bacterial, fungal, and parasitic organisms through standardized culture and sensitivity processes.",
      "We support antibiotic stewardship by generating actionable sensitivity reports that help physicians choose the most effective antimicrobial therapy.",
    ],
    tests: [
      "Urine Culture & Sensitivity",
      "Blood Culture",
      "Sputum Culture",
      "Stool Routine & Culture",
      "Fungal Screening",
    ],
    tat: "24-72 hours depending on organism growth",
  },
  {
    id: "histopathology",
    number: "03",
    name: "HistoPathology",
    description:
      "Microscopic examination of tissue samples to detect disease, cancer, and abnormal cell structures",
    detail: [
      "Histopathology services include biopsy processing, tissue sectioning, staining, and slide interpretation by experienced professionals.",
      "With robust sample tracking and quality workflows, we ensure report consistency for oncology, inflammatory disease, and organ pathology assessment.",
    ],
    tests: [
      "Biopsy Histopathology",
      "FNAC Support Screening",
      "Special Staining Panels",
      "Tumor Tissue Evaluation",
      "Inflammatory Lesion Studies",
    ],
    tat: "48-96 hours based on specimen type",
  },
  {
    id: "biochemistry",
    number: "04",
    name: "Biochemistry",
    description:
      "Chemical identification of enzymes, proteins, and metabolites for accurate disease profiling",
    detail: [
      "Automated biochemistry analyzers process routine and advanced chemistry profiles with internal controls for precision and reproducibility.",
      "From metabolic disorders to organ function assessment, our biochemical reports offer quick and clinically meaningful insights.",
    ],
    tests: [
      "Liver Function Test (LFT)",
      "Kidney Function Test (KFT)",
      "Lipid Profile",
      "Blood Glucose and HbA1c",
      "Electrolyte Panel",
    ],
    tat: "4-12 hours for routine chemistry",
  },
  {
    id: "serology",
    number: "05",
    name: "Serology",
    description:
      "Scientific study of serum and bodily fluids to detect antibodies and diagnose infections",
    detail: [
      "Our serology unit detects antigen-antibody reactions for infectious and autoimmune markers using validated screening and confirmatory methods.",
      "Testing workflows are optimized for rapid turnaround while maintaining strict quality control and traceable documentation.",
    ],
    tests: [
      "Dengue Serology",
      "Typhoid (Widal/TyphiDot)",
      "Hepatitis Marker Panels",
      "HIV Screening",
      "CRP and RA Factor",
    ],
    tat: "6-24 hours depending on test batch",
  },
  {
    id: "haematology",
    number: "06",
    name: "Haematology",
    description:
      "Study of blood morphology and physiology including complete blood count and related disorders",
    detail: [
      "Haematology diagnostics cover routine counts, clotting studies, and peripheral smear evaluations performed with automated counters and expert review.",
      "Our workflow supports early detection and monitoring of anemia, infections, platelet disorders, and hematologic conditions.",
    ],
    tests: [
      "Complete Blood Count (CBC)",
      "ESR and Peripheral Smear",
      "Coagulation Profile (PT/INR)",
      "Reticulocyte Count",
      "Blood Grouping and Rh Typing",
    ],
    tat: "2-8 hours for routine blood panels",
  },
];

export const features = [
  "Non Touch Technology",
  "Bi-directional interface for reporting",
  "Fully automated online processing",
  "Highly technically qualified staff",
  "Management on professional guidelines",
  "Accuracy of analytical reports",
  "Striving best for customer care safety",
  "EQAS Enrolled (External Quality Assurance)",
  "Home blood collection across Tricity",
];

export const packages = [
  { name: "Basic Health", tests: 15, price: 499, popular: false },
  { name: "Essential Care", tests: 35, price: 999, popular: false },
  { name: "Comprehensive", tests: 65, price: 1799, popular: true },
  { name: "Full Body Premium", tests: 90, price: 2999, popular: false },
  { name: "Women Wellness", tests: 42, price: 1499, popular: false },
  { name: "Senior Citizen Care", tests: 58, price: 1699, popular: false },
  { name: "Diabetes Monitoring", tests: 24, price: 899, popular: false },
  { name: "Cardiac Risk Package", tests: 30, price: 1299, popular: false },
];

export const individualTests = [
  { name: "Complete Blood Count (CBC)", sample: "Blood", tat: "6 Hrs", price: 350 },
  { name: "Lipid Profile", sample: "Blood", tat: "8 Hrs", price: 650 },
  { name: "Liver Function Test", sample: "Blood", tat: "8 Hrs", price: 700 },
  { name: "Kidney Function Test", sample: "Blood", tat: "8 Hrs", price: 650 },
  { name: "HbA1c", sample: "Blood", tat: "6 Hrs", price: 550 },
  { name: "Thyroid Profile", sample: "Blood", tat: "12 Hrs", price: 900 },
  { name: "Vitamin D", sample: "Blood", tat: "24 Hrs", price: 1200 },
  { name: "Vitamin B12", sample: "Blood", tat: "24 Hrs", price: 1100 },
  { name: "Dengue NS1", sample: "Blood", tat: "6 Hrs", price: 900 },
  { name: "Urine Routine", sample: "Urine", tat: "4 Hrs", price: 200 },
  { name: "Urine Culture", sample: "Urine", tat: "48 Hrs", price: 850 },
  { name: "Stool Routine", sample: "Stool", tat: "8 Hrs", price: 300 },
  { name: "CRP", sample: "Blood", tat: "8 Hrs", price: 500 },
  { name: "PT / INR", sample: "Blood", tat: "4 Hrs", price: 400 },
  { name: "Blood Group & Rh", sample: "Blood", tat: "4 Hrs", price: 250 },
];

