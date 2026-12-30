// ACOMPAÑAMIENTO PEDAGÓGICO · Asistente "Escuchá tu texto" (solo en "Consejos para presentar y defender tu trabajo", TP de Inglés)
// El estudiante escribe una o varias oraciones de su biografía y el lector las pronuncia con la voz del personaje.
// Es para practicar la lectura en voz alta: antes de leer, controla el texto y, si encuentra algo para revisar, no lo lee
// y lo explica por escrito. Como lo usan menores, solo lee texto en inglés armado con las palabras de este trabajo:
//  - nada en castellano, ni direcciones, correos o números largos;
//  - ninguna mala palabra, insulto ni palabra fuera de lugar (también escritas con números, símbolos o letras repetidas);
//  - solo los nombres de la historia del personaje elegido (el suyo, el de su amigo o amiga y Joaquín) y lugares del aula;
//  - con un control de los errores de gramática que se trabajan en las clases.
// El control de gramática se arma con reglas: encuentra los errores más comunes de estos temas, no todos.
// No se envía nada a ningún servidor.
import { LEXICO } from './lector-lexico.js';
import { hablar, RITMO, RITMO_LENTO } from './voz.js';
import { esc } from './estado.js';

const PALABRAS = new Set(LEXICO.palabras);
const BLOQ = new Set(LEXICO.bloqueadas);
// raíces que no se leen aunque aparezcan dentro de otra palabra inventada (no se buscan en palabras conocidas)
const RAICES = ['fuck', 'shit', 'bitch', 'cunt', 'nigg', 'fagg', 'porn', 'puta', 'puto', 'mierda', 'pelotud', 'boludo', 'conchud', 'verga', 'pija', 'culia', 'garcha', 'pussy', 'dick', 'cock', 'whore', 'slut', 'idiot', 'stupid', 'kill', 'murder', 'drug'];
const AMIGOS = { lucy: ['Emma'], ben: ['Tyler'], mia: ['Zoe'], liam: ['Conor'] };
// personas que aparecen en el aula y no son de la historia del personaje elegido
const PERSONAS = ['lucy', 'ben', 'mia', 'liam', 'emma', 'tyler', 'zoe', 'conor', 'nora', 'lola', 'bell', 'biro', 'meyne', 'curie', 'grierson', 'fleming', 'morse', 'armstrong', 'neil', 'smith', 'rossi', 'green', 'brown'];
const LUGARES = new Set(['england', 'bristol', 'london', 'scotland', 'ireland', 'dublin', 'usa', 'america', 'united', 'states', 'chicago', 'australia', 'sydney', 'argentina', 'rosario', 'buenos', 'aires', 'santa', 'fe', 'spain', 'canada', 'hungary', 'poland', 'english', 'irish', 'scottish', 'british', 'american', 'australian', 'argentinian', 'argentine', 'spanish', 'tv', 'ok', 'mr', 'mrs', 'ms']);

const V = LEXICO.verbos;
const BASE = new Set(Object.keys(V));
const DE_S = {}, DE_PASADO = {}, DE_PART = {}, DE_ING = {};
for (const [b, f] of Object.entries(V)) { DE_S[f.s] = b; DE_PASADO[f.past] = b; DE_PART[f.pp] = b; DE_ING[f.ing] = b; }
// verbos que casi nunca son sustantivos: sirven para las reglas que miran la palabra que sigue
// después de have o has (I have went → gone)
const SEGUROS_PERF = new Set('go see eat write take give speak ride drive begin sing drink break choose fly forget fall know grow throw make send buy find lose meet leave win teach tell think bring build catch feel hear keep sell sleep spend stand understand wake wear invent discover visit'.split(' '));
// después de was, is, am o are (she was play → playing)
const SEGUROS_ING = new Set('play watch walk cook study listen talk wait skate travel go eat sleep swim run sing write ride drive make take speak chat visit practise'.split(' '));
const IGUALES = new Set(Object.keys(V).filter(b => V[b].past === b));   // cut, put, read…: el pasado es igual a la base
const ADV = new Set('always usually often sometimes never rarely also really still just even normally hardly ever already not'.split(' '));
const AUX = new Set(["did", "didn't", "does", "doesn't", "do", "don't", "can", "can't", "cannot", "could", "couldn't", "will", "won't", "would", "wouldn't", "should", "shouldn't", "must", "may", "might", "let's"]);
const POSES = new Set(['my', 'his', 'her', 'our', 'their', 'your']);
const NOMBRE3 = new Set('mum mom dad mother father brother sister friend teacher coach cousin grandma grandpa grandmother grandfather family team town city school uncle aunt dog cat band'.split(' '));
const NOMBREPL = new Set('friends parents brothers sisters cousins grandparents teachers classmates people'.split(' '));
const COMP = new Set('bigger smaller taller older younger happier nicer larger faster easier busier quieter noisier colder hotter longer shorter better worse cheaper funnier prettier warmer cooler closer'.split(' '));
const SUP = new Set('biggest smallest tallest oldest youngest happiest nicest largest fastest easiest busiest quietest noisiest coldest hottest longest shortest best worst cheapest funniest prettiest warmest coolest closest'.split(' '));
const CORTOS = { big: 'bigger', small: 'smaller', tall: 'taller', old: 'older', young: 'younger', nice: 'nicer', fast: 'faster', cold: 'colder', hot: 'hotter', long: 'longer', short: 'shorter', cheap: 'cheaper', good: 'better', bad: 'worse', happy: 'happier', busy: 'busier', easy: 'easier', funny: 'funnier' };
const MAX = 600;

const sinAcentos = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '');
// para encontrar malas palabras disfrazadas: f4ck, sh1t, fuuuck, f.u.c.k
const normalMala = w => sinAcentos(w.toLowerCase()).replace(/[0@4]/g, m => ({ 0: 'o', '@': 'a', 4: 'a' }[m])).replace(/[1!|]/g, 'i').replace(/3/g, 'e').replace(/[5$]/g, 's').replace(/7/g, 't').replace(/[^a-z]/g, '').replace(/(.)\1+/g, '$1');

/* ---------- control del texto ---------- */
export function revisarTexto(texto, pj) {
  const nombre = pj.nombre;
  const permitidos = new Set([nombre, ...(AMIGOS[pj.id] || []), 'Joaquín', 'Joaquin'].map(x => sinAcentos(x.toLowerCase())));
  const t = String(texto || '').replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, ' ').trim();
  if (!t) return { ok: false, avisos: ['Escribí una oración de tu biografía en inglés y tocá "Escuchar".'] };
  if (t.length > MAX) return { ok: false, avisos: [`Escribí hasta ${MAX} letras por vez: copiá un párrafo y después el siguiente.`] };
  // malas palabras, también disfrazadas o con letras separadas (f u c k)
  const crudas = t.split(/\s+/);
  const unidas = crudas.map(w => w.replace(/[^\p{L}\p{N}@$!|]/gu, '')).filter(Boolean);
  const juntas = []; let tramo = '';
  for (const w of unidas) { if (w.length === 1) tramo += w; else { if (tramo.length > 2) juntas.push(tramo); tramo = ''; } }
  if (tramo.length > 2) juntas.push(tramo);
  for (const w of [...unidas, ...juntas]) {
    const n = normalMala(w);
    if (!n) continue;
    if (BLOQ.has(n) || BLOQ.has(sinAcentos(w.toLowerCase())) || (!PALABRAS.has(w.toLowerCase()) && RAICES.some(r => n.includes(r))))
      return { ok: false, avisos: [`Ese texto no se puede leer: tiene palabras que no van en un trabajo práctico. Escribí solo oraciones de la biografía de ${nombre}.`] };
  }
  if (/https?:|www\.|@|\.(com|net|org|ar)\b/i.test(t)) return { ok: false, avisos: ['Acá no van direcciones de internet ni correos: escribí solo oraciones de tu biografía.'] };
  if (/\d{5,}|\d[\d\s-]{6,}\d/.test(t)) return { ok: false, avisos: ['Acá no van números largos (como teléfonos o documentos): escribí solo oraciones de tu biografía.'] };
  const sinJoaquin = t.replace(/Joaquín/g, 'Joaquin');
  if (/[áéíóúüñ¿¡]/i.test(sinJoaquin)) return { ok: false, avisos: ['Encontré letras del castellano (acentos, ñ, ¿ o ¡). Escribí tu texto solo en inglés.'] };
  if (/[^A-Za-z0-9\s.,;:!?'"()\-]/.test(sinJoaquin)) return { ok: false, avisos: ['Usá solo letras y signos de puntuación (sin símbolos ni emojis).'] };

  // palabras: todas tienen que ser de este trabajo, y los nombres, los de la historia de este personaje
  const avisos = [], desconocidas = [], ajenos = [];
  const oraciones = sinJoaquin.split(/(?<=[.!?])\s+/).filter(o => /[A-Za-z]/.test(o));
  const tokensDe = o => [...o.matchAll(/[A-Za-z]+(?:'[A-Za-z]+)?|\d+(?::\d{2})?/g)].map(m => m[0]);
  for (const o of oraciones) {
    tokensDe(o).forEach((w, i) => {
      if (/^\d/.test(w)) return;
      const l = w.toLowerCase();
      const raiz = l.replace(/'s$/, '');
      if (permitidos.has(raiz)) return;
      if (PERSONAS.includes(raiz)) { ajenos.push(w.replace(/'s$/i, '')); return; }
      if (LUGARES.has(raiz) || PALABRAS.has(l) || PALABRAS.has(raiz)) return;
      if (/^[A-Z]/.test(w) && i > 0) ajenos.push(w.replace(/'s$/i, ''));
      else desconocidas.push(w);
    });
  }
  if (ajenos.length) return { ok: false, avisos: [`En tu biografía, las personas son ${nombre} y las de su historia en las clases. No encontré "${[...new Set(ajenos)].slice(0, 3).join('", "')}": usá solo esos nombres.`] };
  if (desconocidas.length) {
    const u = [...new Set(desconocidas)].slice(0, 4);
    return { ok: false, avisos: [`No reconozco ${u.length === 1 ? 'esta palabra' : 'estas palabras'}: "${u.join('", "')}". Revisá cómo se ${u.length === 1 ? 'escribe' : 'escriben'} y que esté${u.length === 1 ? '' : 'n'} en inglés. Si está${u.length === 1 ? '' : 'n'} bien escrita${u.length === 1 ? '' : 's'}, puede ser que no esté${u.length === 1 ? '' : 'n'} entre las palabras de este trabajo: consultalo con tu docente.`] };
  }

  // gramática: los errores más comunes de los temas de las clases
  for (const o of oraciones) {
    const tk = tokensDe(o).map(w => w.toLowerCase());
    const orig = tokensDe(o);
    if (orig.includes('i')) { avisos.push('"I" (yo) va siempre con mayúscula.'); }
    avisos.push(...gramatica(tk, orig, permitidos));
    if (avisos.length >= 3) break;
  }
  if (avisos.length) return { ok: false, avisos: [...new Set(avisos)].slice(0, 3) };
  return { ok: true, texto: t };
}

function gramatica(tk, orig, permitidos) {
  const out = [];
  const frag = (i, j) => '"' + orig.slice(i, j + 1).join(' ') + '"';
  const pasadoMarcado = tk.includes('yesterday') || tk.includes('ago') || tk.some((w, i) => w === 'last' && /^(week|weekend|month|year|summer|winter|spring|autumn|night|monday|tuesday|wednesday|thursday|friday|saturday|sunday|december|january|february|march|april|may|june|july|august|september|october|november|time)$/.test(tk[i + 1] || '')) || tk.some((w, i) => w === 'in' && /^(19|20)\d\d$/.test(tk[i + 1] || ''));
  const condicional = tk.includes('if');
  // sujeto en la posición i: devuelve [tipo, largo] (tipo 3 = he/she/it; tipo p = I/you/we/they; tipo i = I)
  const sujeto = i => {
    const w = tk[i];
    if (w === 'i') return ['i', 1];
    if (['he', 'she', 'it'].includes(w) || permitidos.has(w) || ['everybody', 'everyone', 'nobody', 'somebody', 'someone'].includes(w)) return ['3', 1];
    if (['you', 'we', 'they'].includes(w)) return ['p', 1];
    if (POSES.has(w) && NOMBRE3.has(tk[i + 1])) return ['3', 2];
    if (POSES.has(w) && NOMBREPL.has(tk[i + 1])) return ['p', 2];
    if (w === 'people') return ['p', 1];
    return null;
  };
  const saltarAdv = j => { while (ADV.has(tk[j]) && tk[j] !== 'not') j++; return j; };
  for (let i = 0; i < tk.length && out.length < 2; i++) {
    const w = tk[i];
    const s = sujeto(i);
    // 1) concordancia del sujeto con el verbo
    const previa = tk[i - 1];
    const esObjeto = previa && (BASE.has(previa) || DE_S[previa] || DE_PASADO[previa] || DE_ING[previa] || previa === 'to');   // I watched Lucy play, let it go
    if (s && !esObjeto && !AUX.has(previa) && !['have', 'has', 'was', 'were', 'is', 'are', 'am'].includes(previa)) {
      const [tipo, largo] = s; const j = saltarAdv(i + largo); const v = tk[j];
      if (v !== undefined) {
        if (tipo === '3') {
          if (v === 'have') out.push(`Con ${frag(i, i + largo - 1)} va has: ${frag(i, j)} → has.`);
          else if (v === "don't") out.push(`Con ${frag(i, i + largo - 1)} va doesn't, no don't.`);
          else if (v === "haven't") out.push(`Con ${frag(i, i + largo - 1)} va hasn't, no haven't.`);
          else if (v === 'are' || v === 'am') out.push(`Con ${frag(i, i + largo - 1)} va is (o was en pasado): ${frag(i, j)}.`);
          else if (v === 'were' && !condicional) out.push(`Con ${frag(i, i + largo - 1)} va was: ${frag(i, j)}.`);
          else if (BASE.has(v) && !IGUALES.has(v) && v !== 'be' && !(v === 'do' && tk[j + 1] === 'not')) {
            out.push(pasadoMarcado ? `Este hecho ya pasó: revisá el verbo de ${frag(i, j)} y pasalo a pasado simple.` : `Con ${frag(i, i + largo - 1)}, en presente, el verbo lleva -s: ${frag(i, j)} → ${V[v].s}.`);
          }
        } else {
          if (DE_S[v] && v !== 'is' && v !== 'was') {
            if (v === 'has') out.push(`Con ${frag(i, i + largo - 1)} va have, no has.`);
            else if (v === 'does' || v === "doesn't") out.push(`Con ${frag(i, i + largo - 1)} va ${v === 'does' ? 'do' : "don't"}, no ${v}.`);
            else if (DE_S[v] !== v) out.push(`Con ${frag(i, i + largo - 1)} el verbo no lleva -s: ${frag(i, j)} → ${DE_S[v]}.`);
          }
          if (v === "doesn't" || v === "hasn't") out.push(`Con ${frag(i, i + largo - 1)} va ${v === "doesn't" ? "don't" : "haven't"}.`);
          if (tipo === 'i' && (v === 'is' || v === 'are')) out.push(`Con I va am (o was en pasado): ${frag(i, j)}.`);
          if (tipo === 'i' && v === 'were' && !condicional) out.push(`Con I va was: ${frag(i, j)}.`);
          if (tipo === 'p' && (v === 'is' || v === 'am')) out.push(`Con ${frag(i, i + largo - 1)} va are (o were en pasado): ${frag(i, j)}.`);
          if (tipo === 'p' && v === 'was') out.push(`Con ${frag(i, i + largo - 1)} va were: ${frag(i, j)}.`);
        }
      }
    }
    // 2) después de did, does, can, will… va el verbo base (también en las preguntas: did she go?)
    if (AUX.has(w) && w !== "let's") {
      let j = i + 1; const s2 = sujeto(j); if (s2) j += s2[1]; j = saltarAdv(j); if (tk[j] === 'not') j++;
      const v = tk[j];
      if (v === 'used' && tk[j + 1] === 'to' && ['did', "didn't"].includes(w)) out.push(`Con did o didn't se escribe use to, sin la d: ${frag(i, j + 1)} → use to.`);
      else if (v && ((DE_PASADO[v] && DE_PASADO[v] !== v && !BASE.has(v)) || (DE_S[v] && DE_S[v] !== v && !['is', 'has', 'does'].includes(v)) || DE_ING[v])) {
        const b = DE_PASADO[v] || DE_S[v] || DE_ING[v];
        if (b) out.push(`Después de ${w} va el verbo base: ${frag(i, j)} → ${b}.`);
      }
    }
    // 3) used to + verbo base
    if (w === 'used' && tk[i + 1] === 'to') {
      const v = tk[i + 2];
      if (v && (DE_PASADO[v] && !BASE.has(v) || DE_ING[v])) out.push(`Después de used to va el verbo base: ${frag(i, i + 2)} → used to ${DE_PASADO[v] || DE_ING[v]}.`);
    }
    if (w === 'use' && tk[i + 1] === 'to' && !tk.slice(Math.max(0, i - 4), i).some(x => ['did', "didn't"].includes(x)) && tk[i - 1] !== 'to') {
      out.push(`Para costumbres del pasado se escribe used to (con d): ${frag(i, i + 1)} → used to. Solo va use to después de did o didn't.`);
    }
    // 4) presente perfecto: have o has + participio
    if (['have', 'has', "haven't", "hasn't", "i've", "you've", "we've", "they've"].includes(w)) {
      let j = i + 1; const s2 = sujeto(j); if (s2 && ['have', 'has'].includes(w)) j += s2[1]; j = saltarAdv(j); if (tk[j] === 'not') j++;
      const v = tk[j];
      if (v && DE_PASADO[v] && V[DE_PASADO[v]].pp !== v && !DE_PART[v]) out.push(`Con have o has va el participio: ${frag(i, j)} → ${V[DE_PASADO[v]].pp}.`);
      else if (v && SEGUROS_PERF.has(v) && V[v].pp !== v && tk[j - 1] !== 'to') out.push(`Con have o has va el participio: ${frag(i, j)} → ${V[v].pp}.`);
      else if (v && DE_PART[v] && pasadoMarcado) out.push('Si decís cuándo pasó (yesterday, last…, ago), va el pasado simple, no have o has.');
    }
    // 5) pasado continuo y presente continuo: was / is + -ing
    if (['was', 'were', 'am', 'is', 'are', "i'm", "you're", "we're", "they're", "he's", "she's"].includes(w)) {
      const j = saltarAdv(i + 1); const v = tk[j];
      if (v && SEGUROS_ING.has(v) && !(['is', 'are'].includes(w) && tk[i - 1] === 'there')) {
        const pas = ['was', 'were'].includes(w);
        out.push(`${pas ? 'Para lo que estaba pasando' : 'Para lo que está pasando o un plan'} va el verbo con -ing: ${frag(i, j)} → ${orig[i]} ${V[v].ing}.`);
      }
    }
    // 6) comparativos y superlativos
    if (w === 'more' && (COMP.has(tk[i + 1]) || CORTOS[tk[i + 1]])) {
      const a = tk[i + 1];
      out.push(COMP.has(a) ? `Con more no se agrega -er: ${frag(i, i + 1)} → ${a}.` : `${a} es corto: no va con more. ${frag(i, i + 1)} → ${CORTOS[a]}.`);
    }
    if (w === 'most' && SUP.has(tk[i + 1])) out.push(`Con most no se agrega -est: ${frag(i, i + 1)} → ${tk[i + 1]}.`);
    if (COMP.has(w) && tk[i + 1] === 'that') out.push(`Después del comparativo va than, no that: ${frag(i, i + 1)} → ${w} than.`);
    // 7) a / an
    if (w === 'a' && /^[aeio]/.test(tk[i + 1] || '') && !/^(one|once|euro)/.test(tk[i + 1])) out.push(`Antes de una palabra que empieza con vocal va an: ${frag(i, i + 1)} → an ${orig[i + 1]}.`);
    if (w === 'an' && /^[bcdfgjklmnpqrstvwxyz]/.test(tk[i + 1] || '')) out.push(`Antes de una palabra que empieza con consonante va a: ${frag(i, i + 1)} → a ${orig[i + 1]}.`);
  }
  return out;
}

/* ---------- panel ---------- */
export function quitarLector() {
  if (!document.querySelector('.lector-boton')) return;
  window.speechSynthesis?.cancel();
  document.querySelector('.lector-boton')?.remove(); document.getElementById('lector-panel')?.remove();
}
export function montarLector(pj) {
  if (!pj || document.querySelector('.lector-boton')) return;
  const boton = document.createElement('button');
  boton.type = 'button'; boton.className = 'asist-boton lector-boton no-print';
  boton.setAttribute('aria-expanded', 'false'); boton.setAttribute('aria-controls', 'lector-panel');
  boton.innerHTML = '<span aria-hidden="true">🔊</span> Asistente';
  const panel = document.createElement('section');
  panel.className = 'asist-panel lector-panel no-print'; panel.id = 'lector-panel'; panel.hidden = true;
  panel.setAttribute('aria-label', 'Asistente: escuchá tu texto');
  panel.innerHTML = `<div class="asist-cab"><div><b>🔊 Asistente</b><small>Escuchá tu texto</small></div><button class="asist-x" type="button" aria-label="Cerrar">×</button></div>
    <div class="asist-log lector-cuerpo">
      <p class="ayuda" style="margin:0">Escribí oraciones de tu biografía en inglés y ${esc(pj.nombre)} te las lee. Sirve para practicar cómo se pronuncia tu biografía. Antes de leer, revisa tu texto: si encuentra algo para corregir, te lo dice y no lo lee. Usá solo los nombres de la historia de ${esc(pj.nombre)}.</p>
      <label class="lector-et" for="lector-txt">Tu texto en inglés</label>
      <textarea id="lector-txt" maxlength="${MAX}" rows="6" lang="en" spellcheck="false" autocomplete="off" placeholder="${esc(pj.nombre)} is sixteen and…"></textarea>
      <div class="lector-cuenta ayuda" aria-live="polite">0 de ${MAX}</div>
      <div class="acciones lector-acc"><button class="btn chico" type="button" data-r="normal">▶️ Escuchar</button><button class="btn chico sec" type="button" data-r="lento">🐢 Más lento</button><button class="btn chico sec" type="button" data-r="parar">⏹ Parar</button></div>
      <div class="lector-fb" aria-live="polite"></div>
      <p class="ayuda" style="margin:0">El control encuentra los errores más comunes de los temas de las clases, pero no todos: revisá también tu texto con lo que aprendiste. Nada de lo que escribas acá se guarda ni se envía.</p>
    </div>`;
  document.body.append(boton, panel);
  const txt = panel.querySelector('textarea'), fb = panel.querySelector('.lector-fb'), cuenta = panel.querySelector('.lector-cuenta');
  const abrir = () => { panel.hidden = false; boton.setAttribute('aria-expanded', 'true'); setTimeout(() => txt.focus(), 30); };
  const cerrar = () => { panel.hidden = true; boton.setAttribute('aria-expanded', 'false'); window.speechSynthesis?.cancel(); boton.focus(); };
  boton.onclick = () => (panel.hidden ? abrir() : cerrar());
  panel.querySelector('.asist-x').onclick = cerrar;
  panel.addEventListener('keydown', ev => { if (ev.key === 'Escape') cerrar(); });
  txt.addEventListener('input', () => { cuenta.textContent = `${txt.value.length} de ${MAX}`; fb.innerHTML = ''; });
  panel.querySelectorAll('[data-r]').forEach(b => b.onclick = () => {
    if (b.dataset.r === 'parar') { window.speechSynthesis?.cancel(); fb.innerHTML = ''; return; }
    const r = revisarTexto(txt.value, pj);
    if (!r.ok) { window.speechSynthesis?.cancel(); fb.innerHTML = `<div class="fb mal"><b>Antes de escucharlo, revisá esto:</b><ul>${r.avisos.map(a => `<li>${esc(a)}</li>`).join('')}</ul></div>`; return; }
    fb.innerHTML = '<div class="fb ok"><b>🔊 Escuchá y repetilo en voz alta.</b></div>';
    hablar(r.texto, { persona: pj.id, ritmo: b.dataset.r === 'lento' ? RITMO_LENTO : RITMO });
  });
}
