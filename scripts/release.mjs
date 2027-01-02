#!/usr/bin/env node
// Cria uma release: versão nova + changelog + commit + tag + push.
// Todo commit na main é uma release (veja DOCS/RELEASES.md).
//
//   npm run release [-- <minor|patch|major|X.Y.Z>] [--trailer "Chave: valor"]... [--no-push] [--dry-run]
//
// Sem nível, sobe a minor (0.1.0 → 0.2.0): é o padrão para todo commit.
//
// O que faz, nesta ordem:
//  1. confere: branch main, em dia com o origin, tag ainda não existe;
//  2. pega os itens de "## Não lançado" em app/CHANGELOG.md (precisa ter pelo menos um);
//  3. roda os testes do jogo (se algum falhar, nada é alterado);
//  4. sobe a versão em app/package.json (e no lock);
//  5. move os itens para "## vX.Y.Z — AAAA-MM-DD" e deixa "Não lançado" vazio;
//     (o mesmo em DOCS/CHANGELOG_INTERNO.md, se houver itens: eles não vão para o jogo nem para as notas);
//  6. roda o build do jogo (se quebrar, nada é commitado);
//  7. commita TUDO que está no working tree como "release: vX.Y.Z", cria a tag anotada vX.Y.Z;
//  8. faz push da main e da tag juntos (--atomic). O push da tag dispara o deploy.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const APP = path.join(ROOT, 'app');
const CHANGELOG = path.join(APP, 'CHANGELOG.md');
const INTERNAL = path.join(ROOT, 'DOCS', 'CHANGELOG_INTERNO.md');
const PKG = path.join(APP, 'package.json');
const UNRELEASED = '## Não lançado';

const die = (msg) => { console.error('\n✖ ' + msg + '\n'); process.exit(1); };
const run = (cmd, args, opts = {}) => execFileSync(cmd, args, { cwd: ROOT, encoding: 'utf8', stdio: opts.inherit ? 'inherit' : 'pipe', ...opts });
const git = (...args) => run('git', args).trim();

// argumentos
const argv = process.argv.slice(2);
let bump = null; const trailers = []; let push = true; let dry = false;
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a === '--trailer') trailers.push(argv[++i]);
  else if (a === '--no-push') push = false;
  else if (a === '--dry-run') dry = true;
  else if (!bump) bump = a;
  else die('argumento desconhecido: ' + a);
}
if (!bump) bump = 'minor';

// 1. estado do git
const branch = git('rev-parse', '--abbrev-ref', 'HEAD');
if (branch !== 'main') die(`releases saem da main (você está em "${branch}").`);
if (push) {
  git('fetch', '--quiet', '--tags', 'origin', 'main');
  const behind = Number(git('rev-list', '--count', 'HEAD..origin/main'));
  if (behind > 0) die(`a main local está ${behind} commit(s) atrás do origin. Rode "git pull --rebase" antes.`);
}

// 2. changelog
const md = readFileSync(CHANGELOG, 'utf8');
const start = md.indexOf(UNRELEASED);
if (start < 0) die(`app/CHANGELOG.md precisa de uma seção "${UNRELEASED}".`);
const bodyStart = start + UNRELEASED.length;
const next = md.indexOf('\n## ', bodyStart);
const body = md.slice(bodyStart, next < 0 ? md.length : next);
const items = body.split('\n').filter((l) => /^\s*[-*] \S/.test(l)).map((l) => l.trim());
if (!items.length) die(`nenhum item em "${UNRELEASED}" no app/CHANGELOG.md. Descreva o que mudou antes de lançar.`);

// 3. versão
const pkg = JSON.parse(readFileSync(PKG, 'utf8'));
const [ma, mi, pa] = pkg.version.split('.').map(Number);
const version = { major: `${ma + 1}.0.0`, minor: `${ma}.${mi + 1}.0`, patch: `${ma}.${mi}.${pa + 1}` }[bump] || bump;
if (!/^\d+\.\d+\.\d+$/.test(version)) die('versão inválida: ' + version);
const tag = 'v' + version;
if (git('tag', '--list', tag)) die(`a tag ${tag} já existe.`);
const date = new Date().toLocaleDateString('sv-SE', { timeZone: 'America/Sao_Paulo' }); // AAAA-MM-DD

console.log(`\nRelease ${tag} (${pkg.version} → ${version}), ${date}`);
items.forEach((l) => console.log('  ' + l));
// itens internos: só mudam de seção no arquivo deles
const imd = existsSync(INTERNAL) ? readFileSync(INTERNAL, 'utf8') : '';
const iStart = imd.indexOf('\n' + UNRELEASED + '\n');
const iBody = iStart < 0 ? '' : imd.slice(iStart + UNRELEASED.length + 2).split('\n## ')[0];
const hasInternal = /^\s*[-*] \S/m.test(iBody);
if (hasInternal) console.log('\nInterno (não vai para o jogo nem para as notas):\n' + iBody.trim().replace(/^/gm, '  '));
if (dry) { console.log('\n(dry-run: nada foi alterado)\n'); process.exit(0); }

// 4. testes: antes de mexer em qualquer arquivo
try { run('npm', ['test'], { cwd: APP, inherit: true }); }
catch { die('os testes falharam. Nada foi alterado; arrume e rode de novo.'); }

// 5. arquivos
const newMd = md.slice(0, bodyStart) + '\n\n' + `## ${tag} — ${date}\n\n` + items.join('\n') + '\n' + (next < 0 ? '' : md.slice(next));
writeFileSync(CHANGELOG, newMd);
if (hasInternal) {
  const at = iStart + UNRELEASED.length + 2;
  writeFileSync(INTERNAL, imd.slice(0, at) + `\n## ${tag} — ${date}\n` + imd.slice(at));
}
run('npm', ['version', version, '--no-git-tag-version', '--allow-same-version'], { cwd: APP });

// 6. build
try { run('npm', ['run', 'build'], { cwd: APP, inherit: true }); }
catch { die('o build falhou. Arrume e rode de novo (CHANGELOG e package.json já foram alterados; confira com git diff).'); }

// 7. commit + tag
const msg = `release: ${tag}\n\n${items.join('\n')}\n`;
git('add', '-A');
run('git', ['commit', '-q', '-m', msg, ...trailers.flatMap((t) => ['--trailer', t])]);
run('git', ['tag', '-a', tag, '-m', msg]);
console.log(`\n✔ commit e tag ${tag} criados`);

// 8. push
if (push) {
  run('git', ['push', '--atomic', 'origin', 'main', tag], { inherit: true });
  console.log(`✔ enviado. O deploy roda em https://github.com/thallesgalv/pokemon-ultimate-team/actions\n`);
} else {
  console.log(`(sem push) Para publicar: git push --atomic origin main ${tag}\n`);
}
