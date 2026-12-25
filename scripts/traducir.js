// Pone en inglés los textos que cambian cada día: el plan de entrenamiento y las notas del material.
//
//   node scripts/traducir.js --salida DIR
//
// traducciones.json es el diccionario: { "texto en español": "texto en inglés" }.
// Añade textoEn a entrenamiento.json y notaEn a material.json, y escribe los textos que FALTAN.
// Un texto sin traducir no se pierde: la web lo muestra en español.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { argv, exit } from 'node:process';

const dir = argv[argv.indexOf('--salida') + 1];
const read = (name) => JSON.parse(readFileSync(join(dir, name), 'utf8'));
const dictionary = existsSync(join(dir, 'traducciones.json')) ? read('traducciones.json') : {};

// Los mismos números en los dos idiomas, sin contar el separador decimal
const numbers = (text) => (text.match(/\d+(?:[.,]\d+)?/g) ?? []).map((n) => n.replace(',', '.')).sort().join(' ');
const wrong = Object.entries(dictionary).filter(([es, en]) => typeof en !== 'string' || !en.trim() || numbers(es) !== numbers(en));
if (wrong.length) {
  wrong.forEach(([es, en]) => console.error(`ERROR: no coinciden los números: "${es}" -> "${en}"`));
  exit(1);
}

const missing = new Set();
const translate = (item, from, to) => {
  delete item[to];
  const text = item[from];
  if (!text) return;
  if (dictionary[text]) item[to] = dictionary[text];
  else missing.add(text);
};

const training = read('entrenamiento.json');
training.semanas.forEach((week) => week.dias.forEach((day) => translate(day, 'texto', 'textoEn')));
writeFileSync(join(dir, 'entrenamiento.json'), `${JSON.stringify(training, null, 1)}\n`);

const gear = read('material.json');
gear.items.forEach((item) => translate(item, 'nota', 'notaEn'));
writeFileSync(join(dir, 'material.json'), `{"at":"${gear.at}","items":[\n${gear.items.map((item) => JSON.stringify(item)).join(',\n')}\n],"carreras":${JSON.stringify(gear.carreras)}}\n`);

if (missing.size) console.log(`FALTAN ${missing.size} traducciones en traducciones.json:\n${JSON.stringify([...missing], null, 1)}`);
else console.log('Todo traducido');
