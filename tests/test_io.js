// readers for v2.4 imports: delimited text, Excel .xlsx, DXF
const fs = require('fs'), path = require('path'), PL = require('../src/plus.js'), IMG = require('../src/imagery.js');
const D = path.resolve(process.argv[2] || path.join(__dirname, 'iodata')); let n = 0, bad = 0;
const ok = (c, m) => { n++; if (!c) { bad++; console.log('FAIL', m); } };
const near = (a, b, e = 1e-6) => Math.abs(a - b) <= e;
(async () => {
  const sv = PL.parseDelimited(fs.readFileSync(path.join(D, 'surveys_semicolon.csv'), 'utf8'));
  ok(sv.length === 4 && sv[0][0] === 'Hole', 'semicolon header'); ok(sv[2][2] === '301.5' && sv[2][3] === '-59.2', 'decimal comma ' + sv[2]); ok(sv[3][0] === 'DD-2', 'quoted cell');
  const iv = PL.parseDelimited(fs.readFileSync(path.join(D, 'intervals.txt'), 'utf8')); ok(iv.length === 7 && iv[2][3] === 'QZ' && iv[2][2] === '54.2', 'tab separated');
  const ws = PL.parseDelimited('a b  c\n1 2 3\n'); ok(ws.length === 2 && ws[1][2] === '3', 'whitespace separated');
  const q = PL.parseDelimited('n,v\n"x, y",1\n"say ""hi""",2\r\n'); ok(q[1][0] === 'x, y' && q[2][0] === 'say "hi"', 'quotes ' + JSON.stringify(q));
  ok(PL.num('1,5') === 1.5 && PL.num(' 2 ') === 2 && Number.isNaN(PL.num('')) && Number.isNaN(PL.num('abc')), 'num');
  const ar = new TextDecoder('windows-1256').decode(fs.readFileSync(path.join(D, 'arabic_1256.csv'))); const ra = PL.parseDelimited(ar); ok(ra[0][0] === 'البئر' && ra[1][1] === '525300', 'cp1256 ' + ra[0]);
  const x = await PL.readXLSX((b => b.buffer.slice(b.byteOffset, b.byteOffset + b.length))(fs.readFileSync(path.join(D, 'collars.xlsx'))), IMG.unzip);
  ok(x.length === 3 && x[0].name === 'Collars' && x[1].name === 'Assays', 'sheets ' + x.map(s => s.name));
  const c = x[0].rows; ok(c.length === 4 && c[0][0] === 'HoleID' && near(c[1][1], 525300.5) && near(c[1][2], 2997700.25) && c[1][5] === -60, 'collar values');
  ok(c[3][0] === 'DD-3 "x"' && c[3][4] === '' && c[3][5] === -90, 'blank cell kept in place ' + JSON.stringify(c[3]));
  ok(x[1].rows.length === 4 && x[1].rows[0][3] === 'eU ppm' && near(x[1].rows[2][3], 340.5), 'assay sheet'); ok(x[2].rows.length === 0, 'empty sheet');
  const F = PL.readDXF(fs.readFileSync(path.join(D, 'layers.dxf'), 'utf8')), by = l => F.filter(f => f.props.layer === l);
  ok(by('FAULT').length === 1 && by('FAULT')[0].type === 'Line' && near(by('FAULT')[0].coords[1][0], 525400), 'LINE');
  ok(by('CONTACT')[0].type === 'Line' && by('CONTACT')[0].coords.length === 3 && near(by('CONTACT')[0].coords[2][1], 2997760), 'LWPOLYLINE open');
  ok(by('LICENCE')[0].type === 'Polygon' && by('LICENCE')[0].coords[0].length === 5, 'LWPOLYLINE closed');
  ok(by('PTS')[0].type === 'Point' && near(by('PTS')[0].coords[0][0], 525277), 'POINT');
  ok(by('LBL')[0].props.text === 'T-3', 'TEXT'); ok(by('PIT')[0].type === 'Polygon' && near(Math.max(...by('PIT')[0].coords[0].map(p => p[0])), 525360, 1e-6), 'CIRCLE');
  ok(by('OLD').length === 1 && by('OLD')[0].coords.length === 3 && near(by('OLD')[0].coords[1][0], 525150), 'POLYLINE/VERTEX ' + JSON.stringify(by('OLD')));
  ok(PL.inPolygon && PL.inPolygon(525280, 2997620, by('LICENCE')[0].coords), 'DXF polygon usable for licence test');
  console.log(`test_io: ${n - bad}/${n} passed`); process.exit(bad ? 1 : 0);
})();
