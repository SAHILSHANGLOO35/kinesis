# Graph Report - kinesis  (2027-01-02)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 394 nodes · 504 edges · 19 communities (18 shown, 1 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 1 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7f5e4901`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ui/package.json
- eslint-config/package.json
- web/package.json
- compilerOptions
- types.ts
- backend/package.json
- package.json
- compilerOptions
- web/components.json
- ui/components.json
- tasks
- ui/tsconfig.json
- layout.tsx
- web/tsconfig.json
- editor-core/package.json
- scripts
- typescript-config/package.json
- tsconfig.json
- ui/postcss.config.mjs

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 20 edges
2. `compilerOptions` - 15 edges
3. `Project` - 11 edges
4. `EditorHistory` - 10 edges
5. `typescript` - 8 edges
6. `tasks` - 7 edges
7. `scripts` - 7 edges
8. `compilerOptions` - 7 edges
9. `scripts` - 7 edges
10. `exports` - 6 edges

## Surprising Connections (you probably didn't know these)
- `eslint@^10` --declares--> `eslint`  [EXTRACTED]
  packages/eslint-config/package.json → apps/web/package.json
- `typescript@^5` --declares--> `typescript`  [EXTRACTED]
  apps/backend/package.json → package.json
- `typescript@^5` --declares--> `typescript`  [EXTRACTED]
  apps/web/package.json → package.json
- `@workspace/eslint-config@workspace:^` --declares--> `@workspace/eslint-config`  [EXTRACTED]
  apps/web/package.json → package.json
- `@workspace/typescript-config@workspace:*` --declares--> `@workspace/typescript-config`  [EXTRACTED]
  apps/web/package.json → package.json

## Import Cycles
- None detected.

## Communities (19 total, 1 thin omitted)

### Community 0 - "ui/package.json"
Cohesion: 0.05
Nodes (45): Page(), lucide-react@^1.97.0, next-themes@^0.4.6, react-dom@19.3.1, lucide-react, next-themes, react-dom, dependencies (+37 more)

### Community 1 - "eslint-config/package.json"
Cohesion: 0.07
Nodes (34): config, require, nextJsConfig, devDependencies, @babel/core@^8.1.9, @babel/eslint-parser@^8.1.8, @babel/preset-typescript@^8.1.8, eslint@^10 (+26 more)

### Community 2 - "web/package.json"
Cohesion: 0.07
Nodes (39): nextConfig, dependencies, next@16.5.3, react@19.3.1, @workspace/ui@workspace:*, devDependencies, eslint@^10, @tailwindcss/postcss@^4 (+31 more)

### Community 3 - "compilerOptions"
Cohesion: 0.06
Nodes (32): compilerOptions, declaration, declarationMap, esModuleInterop, incremental, isolatedModules, lib, module (+24 more)

### Community 4 - "types.ts"
Cohesion: 0.14
Nodes (14): EditorCommand, executeCommand(), EditorHistory, AssetType, Clip, ClipProperties, MediaAsset, Project (+6 more)

### Community 5 - "backend/package.json"
Cohesion: 0.10
Nodes (24): app, dependencies, cors@^2.8.6, dotenv@^18.0.10, express@^5.3.0, devDependencies, @types/bun@^1.5.0, @types/cors@^2.8.19 (+16 more)

### Community 6 - "package.json"
Cohesion: 0.09
Nodes (23): devDependencies, prettier@^3.10.3, prettier-plugin-tailwindcss@^0.8.1, turbo@^2.11.17, typescript@^5, @workspace/typescript-config@workspace:*, engines, node (+15 more)

### Community 7 - "compilerOptions"
Cohesion: 0.10
Nodes (20): compilerOptions, allowImportingTsExtensions, allowJs, jsx, lib, module, moduleDetection, moduleResolution (+12 more)

### Community 8 - "web/components.json"
Cohesion: 0.10
Nodes (19): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+11 more)

### Community 9 - "ui/components.json"
Cohesion: 0.10
Nodes (19): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+11 more)

### Community 10 - "tasks"
Cohesion: 0.11
Nodes (17): dependsOn, inputs, outputs, cache, persistent, dependsOn, dependsOn, $schema (+9 more)

### Community 11 - "ui/tsconfig.json"
Cohesion: 0.14
Nodes (12): compilerOptions, paths, exclude, extends, include, @workspace/typescript-config/react-library.json, compilerOptions, outDir (+4 more)

### Community 12 - "layout.tsx"
Cohesion: 0.21
Nodes (7): fontMono, geist, RootLayout(), isTypingTarget(), ThemeHotkey(), onKeyDown(), ThemeProvider()

### Community 13 - "web/tsconfig.json"
Cohesion: 0.22
Nodes (8): compilerOptions, paths, plugins, exclude, extends, include, @workspace/ui/*, @workspace/typescript-config/nextjs.json

### Community 14 - "editor-core/package.json"
Cohesion: 0.25
Nodes (7): exports, name, private, scripts, test, type, version

### Community 15 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, format, lint, start, typecheck

### Community 16 - "typescript-config/package.json"
Cohesion: 0.29
Nodes (6): license, name, private, publishConfig, access, version

### Community 17 - "tsconfig.json"
Cohesion: 0.33
Nodes (5): @workspace/typescript-config/base.json, compilerOptions, allowImportingTsExtensions, noEmit, extends

## Knowledge Gaps
- **2 isolated node(s):** `@workspace/typescript-config/nextjs.json`, `@workspace/typescript-config/base.json`
  These have ≤1 connection - possible missing edges. (Counts symbols only; 197 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `eslint` connect `web/package.json` to `ui/package.json`, `eslint-config/package.json`?**
  _High betweenness centrality (0.094) - this node is a cross-community bridge._
- **What connects `@workspace/typescript-config/nextjs.json`, `@workspace/typescript-config/base.json` to the rest of the system?**
  _2 weakly-connected nodes found - possible missing edges._
- **Should `ui/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05357142857142857 - nodes in this community are weakly interconnected._
- **Why does `typescript` connect `web/package.json` to `ui/package.json`, `backend/package.json`, `package.json`?**
  _High betweenness centrality (0.080) - this node is a cross-community bridge._
- **Should `eslint-config/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.07399577167019028 - nodes in this community are weakly interconnected._
- **Why does `next` connect `web/package.json` to `layout.tsx`?**
  _High betweenness centrality (0.031) - this node is a cross-community bridge._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.07073170731707316 - nodes in this community are weakly interconnected._