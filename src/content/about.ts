/* About page: qualifications, in the order of the timeline (oldest first) */
export type Qualification = { year: string; title: string; by: string; isCurrent?: boolean };

export const qualifications: Qualification[] = [
  {
    year: '2014',
    title: 'Advanced Diploma in Nutritional Studies, Level 5',
    by: 'London College of Nutrition',
  },
  {
    year: '2019',
    title: 'Postgraduate Diploma, Functional Blood Chemistry Analysis',
    by: 'ODX Academy',
  },
  { year: '2025', title: 'Mitochondria Mastery Course', by: 'Integrative Medicine Academy' },
  {
    year: '2025',
    title: 'BSc (Hons), Nutritional Science',
    by: 'Middlesex University, in collaboration with CNELM',
  },
  { year: '2026', title: 'Nutrigenomics Certification', by: 'Nutrigenetic Research Institute' },
  {
    year: 'In progress',
    title: 'MSc, Neuroscience and Psychology of Mental Health',
    by: 'Postgraduate diploma stage completed; dissertation pending',
    isCurrent: true,
  },
];
