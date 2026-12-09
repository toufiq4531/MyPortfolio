/**
 * Publications, newest first.
 *
 * Fields
 *   id       short unique key; also used as the BibTeX key unless `bibkey` is set
 *   title    paper title
 *   authors  author names in order, written as they appear in the paper.
 *            Your name (profile.citationName) is highlighted automatically.
 *   venue    full venue name
 *   short    optional short venue label shown as a tag (e.g. "SANER")
 *   year     number or null. Entries with a year show up in the year filter.
 *   type     one of: 'conference' | 'journal' | 'review' (under review) | 'progress' (in progress)
 *   status   optional short note shown next to the venue ("Presented", "Under review", ...)
 *   links    { pdf, doi, code, slides }: any that are null are hidden.
 *            `doi` is just the DOI (10.xxxx/...), the link is built for you.
 *   bibtex   optional: paste an exact BibTeX entry here to override the generated one.
 */
export const publications = [
  {
    id: 'chakroborti-backports',
    title: 'Who Actually Backported This? Inherited AI Attribution in Software Backports',
    authors: ['Debasish Chakroborti', 'Palash Roy', 'Chanchal Roy', 'Banani Roy', 'M. Tofiqul Islam', 'Sara Milham Zaman'],
    venue: '34th IEEE International Conference on Software Analysis, Evolution and Reengineering',
    short: 'SANER',
    // The 34th SANER is the 2027 edition (SANER 2024 was the 31st).
    // TODO: confirm the year and status (accepted / to appear).
    year: 2027,
    type: 'conference',
    status: null,
    links: { pdf: null, doi: null, code: null, slides: null }, // TODO: add links when available
  },
  {
    id: 'islam-mediabias',
    title: 'DeBERTa-BiLSTM: A Hybrid Deep Learning Framework for Detecting Media Bias in Bangladeshi News Media',
    authors: ['M. Tofiqul Islam', 'H. Mahmud Shanto', 'S. Saha Pranto', 'M. Saef Ullah Miah'],
    venue: 'IEEE Access',
    short: 'IEEE Access',
    year: null,   // TODO: publication year
    type: 'journal',
    status: null, // TODO: "Published" / "In press" / "Under review"?
    links: { pdf: null, doi: null, code: null, slides: null }, // TODO
  },
  {
    id: 'islam-shilling',
    title: 'Breaking the Camouflage: Detecting LLM-Based Shilling Attacks via Semantic Consistency Analysis',
    authors: ['M. Tofiqul Islam', 'M. Saef Ullah Miah'],
    venue: 'IEEE Access',
    short: 'IEEE Access',
    year: null,   // TODO: publication year
    type: 'journal',
    status: null, // TODO: "Published" / "In press" / "Under review"?
    links: { pdf: null, doi: null, code: null, slides: null }, // TODO
  },
  {
    id: 'islam-cesarean',
    title: 'An Explainable CatBoost Framework for Predicting Cesarean Section Delivery Utilization Patterns in Bangladesh',
    authors: ['M. Tofiqul Islam', 'H. Mahmud Shanto', 'S. Saha Pranto', 'Kamruddin Nur'],
    venue: 'IEEE 2nd International Conference on Quantum Photonics, Artificial Intelligence & Networking',
    short: 'QPAIN',
    year: null, // TODO: conference year
    type: 'conference',
    status: 'Presented',
    links: { pdf: null, doi: null, code: null, slides: null }, // TODO
  },
  {
    id: 'islam-football',
    title: 'Quantifying the Impact of Injuries on Football Player Market Value Drop: A Machine Learning and Explainability Study',
    authors: ['M. Tofiqul Islam', 'H. Mahmud Shanto', 'S. Saha Pranto', 'Tohedul Islam'],
    venue: 'IEEE 2nd International Conference on Quantum Photonics, Artificial Intelligence & Networking',
    short: 'QPAIN',
    year: null, // TODO: conference year
    type: 'conference',
    status: 'Presented',
    links: { pdf: null, doi: null, code: null, slides: null }, // TODO
  },
  {
    id: 'shanto-depth',
    title: 'The Evolution of Monocular Depth Estimation: From Spatial Regression to Generative Foundations and the Reliability Gaps',
    authors: ['H. Mahmud Shanto', 'M. Tofiqul Islam', 'S. Saha Pranto', 'Tanvir Ahmed', 'Rifath Mahmud'],
    venue: 'AIUB Journal of Science and Engineering',
    short: 'AJSE',
    year: null,
    type: 'review',
    status: 'Under review',
    links: { pdf: null, doi: null, code: null, slides: null },
  },
  {
    id: 'islam-liteisp',
    title: 'Lite-ISP: Joint Self-Supervised Nighttime Image Enhancement and Monocular Depth Estimation for Edge Devices',
    authors: ['M. Tofiqul Islam', 'H. Mahmud Shanto', 'S. Saha Pranto', 'Tanvir Ahmed', 'Rifath Mahmud'],
    venue: 'Thesis',
    short: 'Thesis',
    year: null,
    type: 'progress',
    status: 'In progress',
    links: { pdf: null, doi: null, code: null, slides: null },
  },
];

/** Labels for the type filter, in display order. */
export const publicationTypes = {
  journal: 'Journal',
  conference: 'Conference',
  review: 'Under review',
  progress: 'In progress',
};
