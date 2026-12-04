import { setWorldConstructor, IWorldOptions } from '@cucumber/cucumber';
import { loadDependencies } from '../../../../common/dynamicLoader.ts';

export class CustomWorld {
  public modelManager: any;
  public error: Error | null;

  constructor(options: IWorldOptions) {
    this.error = null;
  }

  async initialize(options?: Record<string, unknown>) {
    const deps = await loadDependencies();
    const ModelManager = deps.ModelManager;
    this.modelManager = options ? new ModelManager(options) : new ModelManager();
  }
}

setWorldConstructor(CustomWorld);
