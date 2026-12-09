/**
 * Experience and education timelines, newest first.
 *
 * start / end   free text shown as-is ("Sep 2026"). Use end: null for "Present".
 * detail        optional sentence under the entry.
 * hidden: true  keeps an entry in the file without showing it on the site.
 */
export const experience = [
  {
    role: 'Software Engineering Researcher',
    org: 'USask Software Research Lab (SRLab)',
    place: 'Saskatoon, Canada',
    start: 'Sep 2026',
    end: null,
    detail: null,
  },
  {
    role: 'Graduate Teaching Assistant',
    org: 'University of Saskatchewan',
    place: 'Saskatoon, Canada',
    start: 'Sep 2026',
    end: null,
    detail: null, // TODO: optional, e.g. which course(s) you assist
  },
  {
    role: 'Research Intern (remote)',
    org: 'Applied Intelligence and Informatics Lab',
    place: 'Nottingham, UK',
    start: 'Feb 2026',
    end: 'Jun 2026',
    detail: null,
  },
  {
    role: 'Research Assistant',
    org: 'Ubiquitous, Cloud and Human-Computer Interaction (UCH) Research Group, AIUB',
    place: 'Dhaka, Bangladesh',
    start: 'Nov 2025',
    end: 'May 2026',
    detail: null,
  },
  {
    role: 'Python Developer Intern',
    org: 'Cognifyz Technologies',
    place: 'Remote',
    start: 'Oct 2025',
    end: 'Nov 2025',
    detail: 'Wrote Python scripts for automation and data processing, and worked on machine learning prototypes.',
  },
  {
    role: 'International Student Advisor Intern',
    org: 'ScholarSync',
    place: 'Remote',
    start: 'Feb 2025',
    end: 'Aug 2025',
    detail: 'Helped international students with admissions questions and document review.',
  },
  // Listed on LinkedIn only. TODO: confirm what these were (job, course, virtual program?) before showing them.
  {
    role: 'Prompt Engineer',
    org: 'Rochester Institute of Technology',
    place: 'Rochester, NY, USA',
    start: 'Oct 2025',
    end: 'Dec 2025',
    detail: null,
    hidden: true,
  },
  {
    role: 'AI Powered Data Analyst',
    org: 'Rochester Institute of Technology',
    place: 'Rochester, NY, USA',
    start: 'Oct 2025',
    end: 'Dec 2025',
    detail: null,
    hidden: true,
  },
];

export const education = [
  {
    role: 'M.Sc. in Computer Science',
    org: 'University of Saskatchewan',
    place: 'Saskatoon, Canada',
    start: 'Sep 2026',
    end: null,
    detail: null, // TODO: optional, supervisor name(s)
  },
  {
    role: 'B.Sc. in Computer Science and Engineering',
    org: 'American International University-Bangladesh (AIUB)',
    place: 'Dhaka, Bangladesh',
    start: 'Sep 2022',
    end: 'Jun 2026',
    detail: 'CGPA 3.96',
  },
  {
    role: 'Higher Secondary Certificate (Science)',
    org: 'Dhaka City College',
    place: 'Dhaka, Bangladesh',
    start: '2019',
    end: '2021',
    detail: 'GPA 5.00',
  },
];
