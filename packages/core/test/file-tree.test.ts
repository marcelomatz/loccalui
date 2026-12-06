import { test } from "node:test"
import assert from "node:assert/strict"
import { createFileTree, fileKind, findFileNode, type FileNode } from "../src/index.ts"

const nodes: FileNode[] = [
  { path: "src", name: "src", isDir: true, children: [{ path: "src/a.ts", name: "a.ts", isDir: false, gitStatus: "modified" }] },
  { path: "lazy", name: "lazy", isDir: true },
  { path: "README.md", name: "README.md", isDir: false },
]
test("file-tree: tipos por extensao e nome", () => {
  assert.equal(fileKind("a.ts"), "code")
  assert.equal(fileKind("package-lock.json"), "lock")
  assert.equal(fileKind("Dockerfile"), "config")
  assert.equal(fileKind("x", true), "folder")
  assert.equal(fileKind("semextensao"), "file")
})
test("file-tree: seleciona no, abre pasta e dispara carga so de pasta sem children", () => {
  const log: string[] = []
  const ft = createFileTree({ nodes }, { onSelect: (n) => log.push("sel:" + n.path), onExpand: (n) => log.push("load:" + n.path), onExpandedChange: (e) => log.push("exp:" + e.join("|")) })
  ft.tree.send({ type: "SELECT", id: "src/a.ts" })
  ft.tree.send({ type: "TOGGLE", id: "src" })
  ft.tree.send({ type: "TOGGLE", id: "lazy" })
  assert.deepEqual(log, ["sel:src/a.ts", "exp:src", "exp:src|lazy", "load:lazy"])
  assert.equal(findFileNode(nodes, "src/a.ts")!.gitStatus, "modified")
  ft.syncExpanded(["lazy"])
  assert.deepEqual(ft.tree.state.expanded, ["lazy"])
})
