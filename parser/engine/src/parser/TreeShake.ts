import { Dependence, DependenceWhat, DependenceWhatMap } from '../index';
class TreeShake {}

function treeshakeImport(
  importFieldMap: Map<string, boolean>,
  dependencies: Array<Dependence>,
  dependenciesMap: Map<string, number>
): Array<Dependence> {
  if (!dependencies.length) return [];

  for (let len = dependencies.length - 1; len >= 0; len--) {
    const dep = dependencies[len];
    const what = dep.what;
    const whatMap = dep.whatMap;
    if (!what || !what.length) {
      removeImport(len);
      // todo... 更新map
      // dependenciesMap.delete(dep.moduleAbsolutePath);
      continue;
    }
    traverseWhat(what, whatMap);
    if (!what || !what.length) {
      removeImport(len);
      continue;
    }
  }

  function removeImport(index: number) {
    dependencies.splice(index, 1);
  }
  function traverseWhat(
    whats: Array<DependenceWhat>,
    whatMap: DependenceWhatMap
  ) {
    for (let len = whats.length - 1; len >= 0; len--) {
      const what = whats[len];
      const whatName = what.binding;
      if (!importFieldMap.has(whatName) || !importFieldMap.get(whatName)) {
        whats.splice(len, 1);
        whatMap.delete(whatName);
      }
    }
    return whats;
  }
  return dependencies;
}
export { treeshakeImport };

export default TreeShake;
