import * as dotenv from 'dotenv';
dotenv.config();

// Shared by the semantic and instance suites. PARSER_PATH, MODELFILE_PATH and
// MODELMANAGER_PATH can point at a local Concerto build; otherwise the npm
// packages are used. The paths are passed to import(), so a relative path
// resolves from this file's directory (common/), not the working directory.
const parserPath = () => process.env.PARSER_PATH || '@accordproject/concerto-cto';
const modelFilePath = () => process.env.MODELFILE_PATH || '@accordproject/concerto-core';
const modelManagerPath = () => process.env.MODELMANAGER_PATH || '@accordproject/concerto-core';

export async function loadDependencies() {
  try {
    const parserModule = await import(parserPath());
    const modelFileModule = await import(modelFilePath());
    const modelManagerModule = await import(modelManagerPath());

    if (!parserModule.Parser || !modelFileModule.ModelFile || !modelManagerModule.ModelManager) {
      throw new Error('Failed to load Parser, ModelFile, or ModelManager. Check paths or exports.');
    }

    return {
      Parser: parserModule.Parser,
      ModelFile: modelFileModule.ModelFile,
      ModelManager: modelManagerModule.ModelManager
    };
  } catch (err) {
    console.error('Failed to dynamically load dependencies:', err);
    process.exit(1);
  }
}

/**
 * The instance suite validates JSON instances, which needs ModelLoader, Factory
 * and Serializer from concerto-core. They come from MODELFILE_PATH, the same
 * package the semantic suite takes ModelFile from, so both suites test one build.
 */
export async function loadInstanceDependencies() {
  try {
    const coreModule = await import(modelFilePath());

    if (!coreModule.ModelLoader || !coreModule.Factory || !coreModule.Serializer) {
      throw new Error('Failed to load ModelLoader, Factory, or Serializer. Check MODELFILE_PATH or exports.');
    }

    return {
      ModelLoader: coreModule.ModelLoader,
      Factory: coreModule.Factory,
      Serializer: coreModule.Serializer
    };
  } catch (err) {
    console.error('Failed to dynamically load dependencies:', err);
    process.exit(1);
  }
}
