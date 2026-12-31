const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const ts=require('typescript');
const loaded={exports:{}};
new Function('exports',ts.transpileModule(fs.readFileSync('src/lib/career.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText)(loaded.exports);
const {careerSummary,completedMonths,fallbackEmployment}=loaded.exports;
test('career counts completed months and excludes employment gap',()=>{
  assert.equal(completedMonths('2024-12-26','2026-12-25'),23);
  assert.equal(completedMonths('2024-12-26','2026-12-26'),24);
  assert.deepEqual(careerSummary(fallbackEmployment,'2026-12-31'),{total:'3년 2개월',current:'KB국민은행 · 2년'});
});
