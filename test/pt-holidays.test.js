import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/pt-holidays.js';

test('pt-holidays', () => {
  assert.equal(run(['2026']), '2026-01-01 Ano Novo\n2026-04-03 Sexta-feira Santa\n2026-04-05 Páscoa\n2026-04-25 Dia da Liberdade\n2026-05-01 Dia do Trabalhador\n2026-06-04 Corpo de Deus\n2026-06-10 Dia de Portugal\n2026-08-15 Assunção\n2026-10-05 Implantação da República\n2026-11-01 Todos os Santos\n2026-12-01 Restauração da Independência\n2026-12-08 Imaculada Conceição\n2026-12-25 Natal');
});

test('pt-holidays rejects bad input', () => {
  assert.throws(() => run(['abc']));
});
