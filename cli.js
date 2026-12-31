import inquirer from 'inquirer';
import { execSync } from 'child_process';

const supportDir = new URL('./semantic/features/support/Javascript/', import.meta.url);
const defaults = {
  ModelManager: '@accordproject/concerto-core',
  Parser: '@accordproject/concerto-cto',
  ModelFile: '@accordproject/concerto-core'
};

async function run() {
  const { language } = await inquirer.prompt({
    type: 'list',
    name: 'language',
    message: 'Choose language:',
    choices: ['Javascript', 'C#']
  });

  if (language === 'C#') {
    execSync('npm run test:csharp', { stdio: 'inherit' });
    return;
  }

  const env = { ...process.env };
  for (const comp of Object.keys(defaults)) {
    const { include } = await inquirer.prompt({
      type: 'confirm',
      name: 'include',
      message: `Do you want to test your own ${comp}?`
    });

    if (!include) continue;

    const { path } = await inquirer.prompt({
      type: 'input',
      name: 'path',
      message: `Enter import path for ${comp} (default: ${defaults[comp]}):`
    });

    const specifier = path.trim();
    if (!specifier) continue;

    // Preserve the import base of the original steps and world modules.
    env[`${comp.toUpperCase()}_PATH`] = specifier.startsWith('.')
      ? new URL(specifier, supportDir).href
      : specifier;
  }

  execSync('npm test', { stdio: 'inherit', env });
}

run();
