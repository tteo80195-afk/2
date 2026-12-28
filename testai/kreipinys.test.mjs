// Programėlė kalba su visais: jokio „tu ramus“, „esi tikras“, „skambink pats“. Trečias asmuo (kaimynas, dronas, bankas) – laisvai.
import test from 'node:test';
import assert from 'node:assert/strict';
import { visosPamokos as pamokos, situacijos, kortelesKrizei, issukiai, TESTAS, ATVEJAI } from '../turinys/index.js';
import { RANKOMS } from '../turinys/rankoms.js';
import { SVEIKINIMAI } from '../turinys/apie.js';

const tekstai = (x, kelias = '') => typeof x === 'string' ? [[kelias, x]] : x && typeof x === 'object' ? Object.entries(x).flatMap(([k, v]) => ['pies', 'ik', 'sritis', 'tipas', 'kas', 'irankis', 'id', 'i', 's', 'is'].includes(k) ? [] : tekstai(v, `${kelias}.${k}`)) : [];
const visi = [...pamokos, ...situacijos, ...kortelesKrizei, ...issukiai, ...ATVEJAI, ...RANKOMS].flatMap((x) => tekstai(x, x.id)).concat(tekstai(TESTAS, 'testas'), tekstai(SVEIKINIMAI, 'sveikinimai'));
const BUDV = 'tikras|saugus|sveikas|ramus|teisus|šlapias|pavargęs|pasiruošęs|nepatikrinęs|sulaikytas|nesulaikytas|liudytojas|įtariamasis|kaltinamasis|protingas|silpnas|stiprus|tuščias|užimtas|pasiklydęs|laisvas|kaltas|piktas|alkanas|sotus|blaivus|girtas|išsigandęs|įsitikinęs|priverstas|privalus|atsakingas|vienas|pats|gimęs|draugas|atvykęs|savanaudis|dėkingas|laimingas|pirmas|budrus|atsargus|kantrus';
const NELIMPA = [
  new RegExp(`(?<![\\p{L}])(?:esi|nesi|esu|nesu|buvai|buvau|būsi|būsiu|būtum|būčiau|jautiesi|jaučiuosi|tampi|likai|lieki|liksi|būk|tu –|aš) (?:tik |jau |tikrai |labai |toks |visai |dar )*(?:${BUDV})(?![\\p{L}])`, 'iu'),
  /(?<![\p{L}])\p{L}+damas(?:is)?(?![\p{L}])/u, // „skambindamas“ → „per skambutį“
  /(?<![\p{L}])(?:pats|pačiam|patį) (?:sau|tau|skambin|perskambin|neatleisk|nevežk|pabandy|prašei|neprašei|paprašei|išei|nori|vež|apmok|įdėj|skait)/iu,
  /(?<![\p{L}])(?:skambink|skambini|skambinu|perskambinsiu|paskambinai|paskambink|išeini|neatleisk|nevežk|apmoki|sugadinai|nusileidai|pabandyk|vežu|darai|darau|darai viską) (?:\*\*)?(?:pats|vienas)(?![\p{L}])/iu,
];
// Kalba apie kitą žmogų ar daiktą – perskaityta akimis.
const TRECIAS = ['pagalba-1.zingsniai.0.v.2.p', 'pagalba-4.klausimai.1.k', 'pinigai-5.klausimai.2.k', 'igudziai-5.zingsniai.5.v.4'];
test('kreipiamės neutraliai – ir kaip į merginą, ir kaip į vaikiną', () => {
  const bloga = visi.filter(([k, t]) => !TRECIAS.includes(k) && NELIMPA.some((r) => r.test(t))).map(([k, t]) => `${k}: ${NELIMPA.map((r) => t.match(r)?.[0]).filter(Boolean)}`);
  assert.deepEqual(bloga, []);
});
