import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

// Check the delivered HTML: archive content must survive without a database or JS.
const html = fs.readFileSync(new URL('../ediciones/2026/index.html', import.meta.url), 'utf8');
const between = (start, end) => html.slice(html.indexOf(start), html.indexOf(end));
const agenda = between('id="e26-agenda"', 'id="e26-testimonios"');
const team = between('id="e26-equipo"', 'id="e26-english"');

test('2026 delivers both full days and after-hours with original times', () => {
 assert.equal((agenda.match(/<time>/g) || []).length, 19);
 for (const value of ['Viernes 10 de abril', 'Sábado 11 de abril', 'After Hours', '12:05 PM', '5:45 PM', '10:30 PM', 'Bunbury Miami', 'La Victoria']) assert.ok(agenda.includes(value), value);
});

test('2026 delivers all seven organizing areas and 32 public profiles', () => {
 assert.equal((team.match(/class="e26-team-card"/g) || []).length, 32);
 for (const name of ['Agustina Cianciarullo', 'Justina Bruera', 'María Hure', 'Dana Spinadel', 'Santiago Alsua', 'Juan Ignacio Murua, CFA', 'Kalena Bojko', 'Valentina Pawlow']) assert.ok(team.includes(name), name);
 assert.equal((team.match(/class="e26-team-lead"/g) || []).length, 6);
 assert.equal((team.match(/<details>/g) || []).length, 32);
 assert.ok(!team.includes('participant_id'));
});

test('2026 preserves testimonials, sponsors/supporters and existing photos', () => {
 const quotes = between('id="e26-testimonios"', 'id="e26-auspiciantes"');
 assert.equal((quotes.match(/<blockquote>/g) || []).length, 11);
 const sponsors = between('id="e26-auspiciantes"', 'id="e26-equipo"');
 assert.equal((sponsors.match(/<li>/g) || []).length, 27);
 for (const name of ['Diamond', 'Platinum', 'Gold', 'Bronze', 'Apoyan', 'FIU Adam Smith Center for Economic Freedom']) assert.ok(sponsors.includes(name), name);
 for (const photo of ['grupo-fiu.webp', 'tote-bags.webp', 'equipo-bandera.webp', 'panel-deportes.webp', 'networking.webp', '2026-galeria-comunidad', '2026-galeria-encuentro', '2026-galeria-conversaciones']) assert.ok(html.includes(photo), photo);
});

test('2026 English archive remains readable through native disclosure', () => {
 const english = between('id="e26-english"', '<section class="e26-next">');
 assert.ok(english.includes('lang="en"'));
 assert.ok(english.includes('Read the 2026 archive in English'));
 assert.equal((english.match(/<time>/g) || []).length, 19);
 assert.equal((english.match(/<blockquote>/g) || []).length, 11);
 assert.equal((english.match(/class="e26-team-card"/g) || []).length, 32);
});

test('2026 no longer sends readers to the old conference for its content', () => {
 assert.ok(!/href="https:\/\/(?:conferencia2026|2026)\.mastersargentina\.org/.test(html));
 assert.ok(!html.includes('/api/team'));
 assert.ok(html.includes('https://rcreativeproductions.pixieset.com/masterargentinafloridastudents/'));
});


test('editions index starts with Miami 2026 and links to its dedicated page', () => {
 const index = fs.readFileSync(new URL('../ediciones/index.html', import.meta.url), 'utf8');
 assert.ok(index.includes('id="history-2026"'));
 assert.ok(index.indexOf('id="history-2026"') < index.indexOf('id="history-2025"'));
 assert.ok(index.match(/<a[^>]*data-history-year="2026"[^>]*>/)?.[0].includes('href="../ediciones/2026/"'));
 assert.ok(index.includes('href="../ediciones/2026/">Ver la edición 2026'));
 assert.equal((index.match(/id="history-2026"/g) || []).length, 1);
 const edition = index.slice(index.indexOf('id="history-2026"'), index.indexOf('id="history-2025"'));
 assert.deepEqual([...edition.matchAll(/class="history-group-title">([^<]+)/g)].map(m=>m[1]), ['Speakers','Sedes','Agenda','Sponsors y apoyos']);
 assert.equal((edition.match(/class="history-person"/g) || []).length, 23);
 assert.equal((edition.match(/<time>/g) || []).length, 19);
 assert.ok(edition.includes('Wolfe University Center'));
 assert.ok(edition.includes('FIU Adam Smith Center for Economic Freedom'));

});
