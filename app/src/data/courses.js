export const COURSE_PALETTE = [
  { code:'PHIL 204', title:'Ethics of Technology',    prof:'Prof. R. Saeed',  credits:3, dept:'Philosophy', cov:'cover-ink',   tag:'Core' },
  { code:'CS 301',   title:'Data Structures II',      prof:'Dr. A. Bhatti',   credits:4, dept:'Computer Sci.', cov:'cover-terra', tag:'Lab' },
  { code:'HIST 110', title:'Modern Empires',          prof:'Prof. M. Yusra',  credits:3, dept:'History', cov:'cover-gold',  tag:'Seminar' },
  { code:'MATH 220', title:'Real Analysis',           prof:'Dr. K. Iqbal',    credits:4, dept:'Mathematics', cov:'cover-cream', tag:'Core' },
  { code:'ENG 215',  title:'Postcolonial Lit.',       prof:'Prof. S. Daud',   credits:3, dept:'English', cov:'cover-green', tag:'Elective' },
  { code:'PSY 102',  title:'Mind & Behaviour',        prof:'Dr. N. Hashmi',   credits:3, dept:'Psychology', cov:'cover-terra', tag:'Open' },
];

export const ATTENDANCE_GRID = (() => {
  const rng = (i) => {
    const r = Math.sin(i * 9301 + 49297) * 233280;
    return Math.abs(r - Math.floor(r));
  };
  const courses = ['PHIL 204','CS 301','HIST 110','MATH 220','ENG 215'];
  return courses.map((c, ci) => ({
    code: c,
    weeks: Array.from({length: 14}, (_, wi) => {
      const r = rng(ci*14 + wi + 1);
      if (wi >= 11) return null;
      if (r < 0.06) return 'a';
      if (r < 0.12) return 'l';
      return 'p';
    }),
  }));
})();
