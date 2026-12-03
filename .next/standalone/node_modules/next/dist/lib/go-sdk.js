"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    ensureGoSdk: null,
    ensureGoSdkQueued: null,
    goSdkOptions: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    ensureGoSdk: function() {
        return ensureGoSdk;
    },
    ensureGoSdkQueued: function() {
        return ensureGoSdkQueued;
    },
    goSdkOptions: function() {
        return goSdkOptions;
    }
});
const _child_process = require("child_process");
const _fs = require("fs");
const _path = /*#__PURE__*/ _interop_require_default(require("path"));
const _util = require("util");
const _log = /*#__PURE__*/ _interop_require_wildcard(require("../build/output/log"));
function _interop_require_default(obj) {
    return obj && obj.__esModule ? obj : {
        default: obj
    };
}
function _getRequireWildcardCache(nodeInterop) {
    if (typeof WeakMap !== "function") return null;
    var cacheBabelInterop = new WeakMap();
    var cacheNodeInterop = new WeakMap();
    return (_getRequireWildcardCache = function(nodeInterop) {
        return nodeInterop ? cacheNodeInterop : cacheBabelInterop;
    })(nodeInterop);
}
function _interop_require_wildcard(obj, nodeInterop) {
    if (!nodeInterop && obj && obj.__esModule) {
        return obj;
    }
    if (obj === null || typeof obj !== "object" && typeof obj !== "function") {
        return {
            default: obj
        };
    }
    var cache = _getRequireWildcardCache(nodeInterop);
    if (cache && cache.has(obj)) {
        return cache.get(obj);
    }
    var newObj = {
        __proto__: null
    };
    var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for(var key in obj){
        if (key !== "default" && Object.prototype.hasOwnProperty.call(obj, key)) {
            var desc = hasPropertyDescriptor ? Object.getOwnPropertyDescriptor(obj, key) : null;
            if (desc && (desc.get || desc.set)) {
                Object.defineProperty(newObj, key, desc);
            } else {
                newObj[key] = obj[key];
            }
        }
    }
    newObj.default = obj;
    if (cache) {
        cache.set(obj, newObj);
    }
    return newObj;
}
const execFileAsync = (0, _util.promisify)(_child_process.execFile);
// The Go SDK ships in the installed `next` package. A directory replacement maps
// its module path there, so builds, editors and linters resolve the SDK version
// that matches the running Next.js without downloading anything.
const GO_SDK_MODULE = 'next/go';
// Go accepts any version for a module replaced by a directory. Use the same one
// everywhere, so apps and libraries that import the SDK agree.
const GO_SDK_VERSION = 'v0.0.0';
function defaultSdkDirectory() {
    return _path.default.join(_path.default.dirname(require.resolve('next/package.json')), 'go');
}
async function go(cwd, args) {
    // Like the compiler, inherit only OS/toolchain locations and explicit cache
    // settings. GOPRIVATE and GONOPROXY can bypass GOPROXY=off; GO111MODULE,
    // GOFLAGS, cross-compilation flags, and the user's go env file can also
    // change discovery independently of the compilation that follows it.
    const env = {
        NODE_ENV: process.env.NODE_ENV,
        GOENV: 'off',
        GO111MODULE: 'on',
        GOWORK: 'off',
        GOFLAGS: '',
        GOPROXY: 'off',
        GOSUMDB: 'off',
        GOVCS: '*:off',
        GOTOOLCHAIN: 'local',
        GOTELEMETRY: 'off',
        CGO_ENABLED: '0'
    };
    for (const name of [
        'PATH',
        'HOME',
        'XDG_CACHE_HOME',
        'USERPROFILE',
        'LOCALAPPDATA',
        'APPDATA',
        'SystemRoot',
        'TEMP',
        'TMP',
        'TMPDIR',
        'GOROOT',
        'GOCACHE',
        'GOMODCACHE',
        'GOPATH'
    ]){
        if (process.env[name] !== undefined) env[name] = process.env[name];
    }
    const { stdout } = await execFileAsync(process.env.TURBOPACK_GO || 'go', args, {
        cwd,
        maxBuffer: 64 * 1024 * 1024,
        env
    });
    return stdout;
}
function isInside(parent, child) {
    const relative = _path.default.relative(parent, child);
    return relative === '' || relative !== '..' && !relative.startsWith('..' + _path.default.sep) && !_path.default.isAbsolute(relative);
}
/** The nearest go.mod directory from `dir` up to `rootDir`, like Turbopack. */ function ancestorModule(dir, rootDir) {
    let current = dir;
    while(true){
        if ((0, _fs.existsSync)(_path.default.join(current, 'go.mod'))) return current;
        if (current === rootDir || !isInside(rootDir, current)) return undefined;
        const parent = _path.default.dirname(current);
        if (parent === current) return undefined;
        current = parent;
    }
}
/**
 * Find project packages and modules, including actual Go entries in route
 * directories that Go's wildcard patterns ignore. Unused testdata/vendor
 * fixtures must not cause their modules to be edited.
 */ async function scanProject(dir, distDir) {
    const packages = [];
    const modules = [];
    const handlers = new Set();
    const srcDir = _path.default.join(dir, 'src');
    const rootAppDir = _path.default.join(dir, 'app');
    const appDir = (0, _fs.existsSync)(rootAppDir) ? rootAppDir : _path.default.join(srcDir, 'app');
    const pending = [
        {
            directory: dir,
            ignoredByGo: false
        }
    ];
    while(pending.length){
        const { directory: current, ignoredByGo } = pending.pop();
        let entries;
        try {
            entries = await _fs.promises.readdir(current, {
                withFileTypes: true
            });
        } catch  {
            continue;
        }
        const isModuleRoot = entries.some((entry)=>entry.isFile() && entry.name === 'go.mod');
        const isHandler = entries.some((entry)=>entry.isFile() && (entry.name === 'route.go' && isInside(appDir, current) || entry.name === 'proxy.go' && (current === dir || current === srcDir)));
        let hasGo = false;
        for (const entry of entries){
            const { name } = entry;
            if (entry.isFile()) {
                if (name === 'go.mod' && current !== dir) modules.push(current);
                if (name.endsWith('.go')) hasGo = true;
            } else if (entry.isDirectory() && !name.startsWith('.') && !name.startsWith('_') && name !== 'node_modules') {
                const child = _path.default.join(current, name);
                const childIgnored = ignoredByGo || name === 'testdata' || name === 'vendor' && isModuleRoot || _path.default.basename(current) === 'vendor';
                if (child === distDir || childIgnored && !isInside(appDir, child)) {
                    continue;
                }
                pending.push({
                    directory: child,
                    ignoredByGo: childIgnored
                });
            }
        }
        if (hasGo && (!ignoredByGo || isHandler)) packages.push(current);
        if (isHandler) handlers.add(current);
    }
    return {
        packages,
        modules,
        handlers
    };
}
// Quickly route directories such as `[id]` and `(group)` to named-file listing.
// Go also rejects some names using only these characters; let go list report
// those below rather than duplicating its import-path validation rules.
const IMPORT_PATH = /^[A-Za-z0-9._~/+-]*$/;
const LIST = [
    'list',
    '-e',
    '-mod=readonly',
    '-deps',
    '-f',
    // A package with no directory failed to load. Prefix its matching command
    // patterns with ! so the caller can retry those directories by filename.
    '{{.ImportPath}}{{if not .Dir}}{{range .Match}}\n!{{.}}{{end}}{{end}}'
];
/** Whether any of the packages, their tests, or their dependencies import the SDK. */ async function importsSdk(moduleDir, packages, handlers) {
    const patterns = [];
    const byFiles = new Set();
    for (const pkg of packages){
        const relative = _path.default.relative(moduleDir, pkg).split(_path.default.sep).join('/');
        if (IMPORT_PATH.test(relative)) {
            patterns.push(relative ? `./${relative}` : '.');
        } else {
            byFiles.add(pkg);
        }
        // Turbopack compiles a handler's regular non-test files by name, ignoring
        // build tags and platform suffixes. Inspect that same selection even when
        // package-mode listing succeeds but omits one of those source files.
        if (handlers.has(pkg)) byFiles.add(pkg);
    }
    // -e reports packages that fail to load, including the SDK while its
    // requirement is still missing, instead of failing the whole listing.
    const outputs = [];
    if (patterns.length) {
        const output = await go(moduleDir, [
            ...LIST,
            '-test',
            ...patterns
        ]);
        outputs.push(output);
        for (const line of output.split('\n')){
            if (!line.startsWith('!')) continue;
            // Only retry a directory we scanned, never a dependency's reported path.
            const pkg = _path.default.resolve(moduleDir, line.slice(1));
            if (packages.includes(pkg)) byFiles.add(pkg);
        }
    }
    // A directory that is not a valid import path cannot be named as a package,
    // so list its files instead, like Turbopack compiles it.
    for (const pkg of byFiles){
        const files = (await _fs.promises.readdir(pkg, {
            withFileTypes: true
        })).filter((entry)=>entry.isFile() && entry.name.endsWith('.go') && !entry.name.endsWith('_test.go')).map((entry)=>entry.name);
        if (files.length) outputs.push(await go(pkg, [
            ...LIST,
            ...files
        ]));
    }
    return outputs.some((output)=>output.split('\n').some((line)=>{
            // Test variants are listed as "path [pkg.test]".
            const importPath = line.split(' ')[0];
            return importPath === GO_SDK_MODULE || importPath.startsWith(`${GO_SDK_MODULE}/`);
        }));
}
/** Go requires a ./ or ../ prefix for directory replacements. */ function replacementPath(moduleDir, sdkDir) {
    const relative = _path.default.relative(moduleDir, sdkDir).split(_path.default.sep).join('/');
    return relative === '..' || relative.startsWith('../') ? relative : `./${relative}`;
}
async function ensureModule(moduleDir, packages, sdkDir, handlers) {
    var _goMod_Replace, _goMod_Require;
    const goMod = JSON.parse(await go(moduleDir, [
        'mod',
        'edit',
        '-json'
    ]));
    const replacement = (_goMod_Replace = goMod.Replace) == null ? void 0 : _goMod_Replace.find(({ Old })=>Old.Path === GO_SDK_MODULE && !Old.Version);
    const versioned = (goMod.Replace ?? []).filter(({ Old })=>Old.Path === GO_SDK_MODULE && Old.Version);
    // A path-wide directory replacement applies to every required version, so
    // libraries that import the SDK resolve to the same installed copy.
    // Version-specific replacements would take precedence over it.
    const mapped = replacement !== undefined && !replacement.New.Version && _path.default.resolve(moduleDir, replacement.New.Path) === sdkDir && versioned.length === 0;
    const required = (_goMod_Require = goMod.Require) == null ? void 0 : _goMod_Require.some(({ Path })=>Path === GO_SDK_MODULE);
    // Only add the requirement when the SDK is imported. `go mod tidy` removes an
    // unused one, and adding it back on every start would fight it.
    const require1 = !required && await importsSdk(moduleDir, packages, handlers);
    // Go ignores a replacement for a module that is not required, so leave the
    // go.mod of a module that does not use the SDK, such as a Go service that
    // lives in the project directory, untouched.
    if (!required && !require1) return;
    if (mapped && !require1) return;
    const target = replacementPath(moduleDir, sdkDir);
    const args = [
        'mod',
        'edit'
    ];
    if (require1) args.push(`-require=${GO_SDK_MODULE}@${GO_SDK_VERSION}`);
    if (!mapped) {
        for (const { Old } of versioned){
            args.push(`-dropreplace=${GO_SDK_MODULE}@${Old.Version}`);
        }
        args.push(`-replace=${GO_SDK_MODULE}=${target}`);
    }
    await go(moduleDir, args);
    const changes = [
        require1 && `added "require ${GO_SDK_MODULE} ${GO_SDK_VERSION}"`,
        !mapped && `mapped ${GO_SDK_MODULE} to ${target}`
    ].filter(Boolean);
    _log.info(`Updated ${_path.default.join(moduleDir, 'go.mod')} (${changes.join(', ')}) so Go tools resolve the Next.js Go SDK from the installed next package.`);
}
// Matches an import spec for the SDK, alone or in an import block, with or
// without a package name: `"next/go"`, `next "next/go"`, `import "next/go"`.
const SDK_IMPORT = /^\s*(?:import\s+)?(?:[\w.]+\s+)?"next\/go(?:\/[^"]*)?"\s*$/m;
/** The Go files in `pkg` that import the SDK, by a source scan. */ async function filesImportingSdk(pkg) {
    const files = [];
    for (const name of (await _fs.promises.readdir(pkg))){
        if (!name.endsWith('.go') || name.startsWith('.') || name.startsWith('_')) {
            continue;
        }
        try {
            if (SDK_IMPORT.test(await _fs.promises.readFile(_path.default.join(pkg, name), 'utf8'))) {
                files.push(_path.default.join(pkg, name));
            }
        } catch  {}
    }
    return files;
}
// Packages already warned about, so the dev server, which runs this on every
// Go change, warns once per package.
const warnedWithoutModule = new Set();
/**
 * Go only resolves `next/go` through a `go.mod` replacement, so a package that
 * imports it outside any module fails to compile with "package next/go is not
 * in std". Explain why instead.
 */ async function warnImportsWithoutModule(packages, dir) {
    for (const pkg of packages){
        if (warnedWithoutModule.has(pkg)) continue;
        const files = await filesImportingSdk(pkg);
        if (files.length === 0) continue;
        warnedWithoutModule.add(pkg);
        const names = files.map((file)=>_path.default.relative(dir, file)).join(', ');
        _log.warn(`${names} imports ${GO_SDK_MODULE}, but is not in a Go module, so Go cannot resolve it. Create a go.mod in the project (for example with "go mod init example.com/app"), then run next dev or next build again to map ${GO_SDK_MODULE} in it.`);
    }
}
async function ensureGoSdk(options) {
    try {
        // Turbopack rejects Go sources reached through symlinks, such as pnpm's
        // node_modules/next, so work with real paths throughout.
        const dir = (0, _fs.realpathSync)(options.dir);
        const rootDir = (0, _fs.realpathSync)(options.rootDir);
        const distDir = options.distDir && (0, _fs.existsSync)(options.distDir) ? (0, _fs.realpathSync)(options.distDir) : options.distDir;
        const sdkDir = (0, _fs.realpathSync)(options.sdkDir ?? defaultSdkDirectory());
        const { packages, modules: nested, handlers } = await scanProject(dir, distDir);
        const ancestor = ancestorModule(dir, rootDir);
        const modules = [
            ...nested,
            ...ancestor ? [
                ancestor
            ] : []
        ];
        // Assign each package to its nearest module, as Go does.
        const packagesByModule = new Map();
        const withoutModule = [];
        for (const pkg of packages){
            const owner = modules.filter((moduleDir)=>isInside(moduleDir, pkg)).sort((a, b)=>b.length - a.length)[0];
            if (!owner) {
                withoutModule.push(pkg);
                continue;
            }
            packagesByModule.set(owner, [
                ...packagesByModule.get(owner) ?? [],
                pkg
            ]);
        }
        if (withoutModule.length) await warnImportsWithoutModule(withoutModule, dir);
        if (packagesByModule.size === 0) return;
        if (!isInside(rootDir, sdkDir)) {
            // Turbopack only compiles directory replacements inside its root.
            _log.warn(`The installed next package (${sdkDir}) is outside the project root (${rootDir}), so ${GO_SDK_MODULE} cannot be mapped in go.mod. Set turbopack.root to a directory that contains it.`);
            return;
        }
        for (const [moduleDir, modulePackages] of packagesByModule){
            try {
                await ensureModule(moduleDir, modulePackages, sdkDir, handlers);
            } catch (error) {
                _log.warn(`Could not map ${GO_SDK_MODULE} to the installed Next.js in ${_path.default.join(moduleDir, 'go.mod')}: ${error instanceof Error ? error.message : String(error)}`);
            }
        }
    } catch (error) {
        _log.warn(`Could not map ${GO_SDK_MODULE} to the installed Next.js: ${error instanceof Error ? error.message : String(error)}`);
    }
}
let queue = Promise.resolve();
let pending;
function ensureGoSdkQueued(options) {
    // Calls made while a run is waiting to start share it: it reads the files
    // when it starts, so it covers every change made before then. The dev server
    // calls this for each recompiled Go endpoint, often several at once.
    if (pending) return pending;
    const run = queue.then(()=>{
        pending = undefined;
        return ensureGoSdk(options);
    });
    pending = run;
    queue = run;
    return run;
}
function goSdkOptions(dir, distDir, nextConfig) {
    var _nextConfig_turbopack;
    return {
        dir,
        rootDir: ((_nextConfig_turbopack = nextConfig.turbopack) == null ? void 0 : _nextConfig_turbopack.root) || nextConfig.outputFileTracingRoot || dir,
        distDir
    };
}

//# sourceMappingURL=go-sdk.js.map