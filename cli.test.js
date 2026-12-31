import { execSync } from 'child_process';
import inquirer from 'inquirer';
import { beforeEach, expect, it, vi } from 'vitest';

vi.mock('child_process', () => ({ execSync: vi.fn() }));
vi.mock('inquirer', () => ({ default: { prompt: vi.fn() } }));

beforeEach(() => {
  vi.resetModules();
  vi.resetAllMocks();
});

it('runs the C# suite without asking for JavaScript imports', async () => {
  inquirer.prompt.mockResolvedValueOnce({ language: 'C#' });

  await import('./cli.js');

  expect(inquirer.prompt).toHaveBeenCalledOnce();
  expect(execSync).toHaveBeenCalledExactlyOnceWith('npm run test:csharp', { stdio: 'inherit' });
});

it('resolves relative imports and preserves package names and defaults', async () => {
  inquirer.prompt
    .mockResolvedValueOnce({ language: 'Javascript' })
    .mockResolvedValueOnce({ include: true })
    .mockResolvedValueOnce({ path: ' ./custom.js ' })
    .mockResolvedValueOnce({ include: true })
    .mockResolvedValueOnce({ path: '@example/parser' })
    .mockResolvedValueOnce({ include: false });

  await import('./cli.js');

  expect(execSync).toHaveBeenCalledExactlyOnceWith('npm test', {
    stdio: 'inherit',
    env: {
      ...process.env,
      MODELMANAGER_PATH: new URL('./semantic/features/support/Javascript/custom.js', import.meta.url).href,
      PARSER_PATH: '@example/parser'
    }
  });
});
