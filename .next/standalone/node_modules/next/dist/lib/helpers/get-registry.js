"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "getRegistry", {
    enumerable: true,
    get: function() {
        return getRegistry;
    }
});
const _child_process = require("child_process");
const _os = require("os");
const _util = require("util");
const _getpkgmanager = require("./get-pkg-manager");
const _utils = require("../../server/lib/utils");
const execFileAsync = (0, _util.promisify)(_child_process.execFile);
async function getRegistry(baseDir = process.cwd()) {
    // Package managers export their resolved registry to the scripts they run
    // (e.g. `pnpm dev`, or `npm run dev` with a non-default registry). Prefer it
    // over spawning the package manager, which costs hundreds of milliseconds of
    // CPU. In `next dev` the spawn starts when the first browser connects, so it
    // competes with the first route compiles.
    const envRegistry = process.env.npm_config_registry;
    if (envRegistry == null ? void 0 : envRegistry.startsWith('http')) {
        return envRegistry.endsWith('/') ? envRegistry : `${envRegistry}/`;
    }
    const pkgManager = (0, _getpkgmanager.getPkgManager)(baseDir);
    // Since `npm config` command fails in npm workspace to prevent workspace config conflicts,
    // add `--no-workspaces` flag to run under the context of the root project only.
    // Safe for non-workspace projects as it's equivalent to default `--workspaces=false`.
    // x-ref: https://github.com/vercel/next.js/issues/47121#issuecomment-1499044345
    // x-ref: https://github.com/npm/statusboard/issues/371#issue-920669998
    const args = [
        'config',
        'get',
        'registry'
    ];
    if (pkgManager === 'npm') {
        args.push('--no-workspaces');
    }
    let registry = `https://registry.npmjs.org/`;
    try {
        const pending = execFileAsync(pkgManager, args, {
            env: {
                ...process.env,
                NODE_OPTIONS: (0, _utils.getFormattedNodeOptionsWithoutInspect)()
            }
        });
        // The registry lookup is never latency-critical, so run it at the lowest
        // OS priority. It then only uses CPU that compiles and requests leave idle.
        try {
            if (pending.child.pid !== undefined) {
                (0, _os.setPriority)(pending.child.pid, _os.constants.priority.PRIORITY_LOW);
            }
        } catch  {
        // Lowering priority is best-effort.
        }
        const { stdout } = await pending;
        const output = stdout.toString().trim();
        if (output.startsWith('http')) {
            registry = output.endsWith('/') ? output : `${output}/`;
        }
    } catch (err) {
        throw new Error(`Failed to get registry from "${pkgManager}".`, {
            cause: err
        });
    }
    return registry;
}

//# sourceMappingURL=get-registry.js.map