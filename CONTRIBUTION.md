# Concerto Conformance Contribution Guide

The suite checks that Concerto implementations agree on which models and data
instances are valid. Cucumber runs the same scenarios across runtimes by mapping
each Given, When and Then step to code in the selected runner.

## Running the JavaScript tests

From the repository root, with Node.js and npm installed, run:

```sh
npm install
npm test
```

To run one suite at a time:

| Command | What it checks | Scenarios |
| --- | --- | --- |
| `npm run test:semantic` | Whether model declarations, imports and references are valid | [Semantic features](semantic/features) |
| `npm run test:instances` | Whether JSON data conforms to a model | [Instance features](validate/features) |

### Trace a rule from source to assertion

Run the import rule in [imports.feature](semantic/features/imports.feature):

```sh
npm run test:semantic -- --tags @rule:MODEL_FILE_001
```

The scenario for an undeclared type loads a registered namespace and a model
that imports `MissingCategory`. The [JavaScript steps](semantic/features/support/Javascript/steps.ts)
load the JSON syntax trees stored alongside the [source models](semantic/specifications/imports/models/MODEL_FILE_001).
The scenario passes when validation raises `IllegalModelException` and names the missing type.

After editing a semantic `.cto` fixture, regenerate its JSON syntax tree as shown below.

## 1. To add new semantic rules:    
a. Add the model file (.cto) within the specification folder under the suitable specification type.     
b. Add the scenario in the {specification_type}.feature file using the steps statement mentioned in the steps file.    
c. Run the script `npm run convert-ast file_path`    
d. If the cto file is syntactically valid a .json file will be created after running the above script just in the same directory as the corresponding .cto file.    
e. If the cto file is syntactically invalid then no .json file will be created and the steps file will consider it as an invalid model.

## 2. To modify the semantic rules:    
a. To change the scenario you must change the scenario according to the statements in the steps file.    
b. If creating a new step then ensure it's working correctly!   

#### We'd love for you to contribute to our source code and to make Concerto Conformance Test Suite more robust and accurate!