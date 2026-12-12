// Usage: npm run import -- questions.csv [--overwrite]
// Turns a CSV (export from Excel / Google Sheets) into question files.
import fs from 'node:fs';
import path from 'node:path';

const [file, ...flags] = process.argv.slice(2);
if (!file) { console.log('Usage: npm run import -- questions.csv [--overwrite]'); process.exit(1); }
const overwrite = flags.includes('--overwrite');
const outDir = path.resolve('src/content/questions');

function parseCSV(text) {
  text = text.replace(/^\uFEFF/, '');
  const rows = []; let row = [], cell = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') q = false;
      else cell += c;
    } else if (c === '"') q = true;
    else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(cell); cell = ''; rows.push(row); row = [];
    } else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows.filter((r) => r.some((x) => x.trim() !== ''));
}

const rows = parseCSV(fs.readFileSync(file, 'utf8'));
const head = rows.shift().map((h) => h.trim().toLowerCase());
const need = ['subject','chapter','year','question','option_a','option_b','option_c','option_d','answer','concept','solution','mistake'];
const missing = need.filter((n) => !head.includes(n));
if (missing.length) { console.error('Missing columns: ' + missing.join(', ')); process.exit(1); }

const subjects = ['Physics', 'Chemistry', 'Biology'];
const slugify = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
let made = 0, skipped = 0, bad = 0;

rows.forEach((r, i) => {
  const d = Object.fromEntries(head.map((h, k) => [h, (r[k] ?? '').trim()]));
  const line = i + 2;
  const subject = subjects.find((s) => s.toLowerCase() === d.subject.toLowerCase());
  const answer = 'ABCD'.indexOf(d.answer.toUpperCase());
  const year = Number(d.year);
  const problems = [];
  if (!subject) problems.push('subject must be Physics, Chemistry or Biology');
  if (answer < 0 || d.answer.length !== 1) problems.push('answer must be A, B, C or D');
  if (!year) problems.push('year must be a number');
  for (const k of ['chapter','question','option_a','option_b','option_c','option_d','concept','solution','mistake'])
    if (!d[k]) problems.push(k + ' is empty');
  if (problems.length) { console.error(`Row ${line}: ${problems.join('; ')}`); bad++; return; }

  const slug = d.slug || `${year}-${subject.toLowerCase()}-${slugify(d.question).split('-').slice(0, 6).join('-')}`;
  const target = path.join(outDir, slug + '.md');
  if (fs.existsSync(target) && !overwrite) { console.log(`Row ${line}: ${slug}.md exists, skipped (use --overwrite)`); skipped++; return; }

  const fm = {
    subject, chapter: d.chapter, year, question: d.question,
    options: [d.option_a, d.option_b, d.option_c, d.option_d], answer,
    concept: d.concept, mistake: d.mistake,
  };
  if (d.question_diagram) fm.questionDiagram = d.question_diagram;
  if (d.solution_diagram) fm.solutionDiagram = d.solution_diagram;
  if (d.diagram_alt) fm.diagramAlt = d.diagram_alt;
  const yaml = Object.entries(fm).map(([k, v]) => `${k}: ${JSON.stringify(v)}`).join('\n');
  fs.writeFileSync(target, `---\n${yaml}\n---\n${d.solution}\n`);
  made++;
});
console.log(`Done. Created ${made}, skipped ${skipped}, with errors ${bad}.`);
