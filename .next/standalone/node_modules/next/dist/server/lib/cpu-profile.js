"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "saveCpuProfile", {
    enumerable: true,
    get: function() {
        return saveCpuProfile;
    }
});
const privateCpuProfileName = process.env.__NEXT_PRIVATE_CPU_PROFILE;
const isCpuProfileEnabled = process.env.NEXT_CPU_PROF || privateCpuProfileName;
const cpuProfileDir = process.env.NEXT_CPU_PROF_DIR;
let session = null;
let profileSaved = false;
if (isCpuProfileEnabled) {
    const { Session } = require('inspector');
    session = new Session();
    session.connect();
    session.post('Profiler.enable');
    session.post('Profiler.start');
    process.on('exit', ()=>{
        saveCpuProfile();
    });
    // Next.js workers (see `lib/worker/`) normally call process.exit() after the
    // pool sends END, which emits 'exit'. A worker that is stopped by a signal
    // instead (e.g. Ctrl+C reaching the whole process group) terminates without
    // emitting 'exit'. Save the profile first, then re-raise the signal so the
    // worker still dies by it and the parent observes the same exit as without
    // profiling.
    if (process.env.IS_NEXT_WORKER) {
        const onSignal = (signal)=>{
            process.removeListener('SIGINT', onSignal);
            process.removeListener('SIGTERM', onSignal);
            saveCpuProfile();
            process.kill(process.pid, signal);
        };
        process.on('SIGINT', onSignal);
        process.on('SIGTERM', onSignal);
    }
}
function saveCpuProfile() {
    if (!session || profileSaved || !isCpuProfileEnabled) {
        return;
    }
    profileSaved = true;
    const fs = require('fs');
    const path = require('path');
    session.post('Profiler.stop', (error, param)=>{
        if (error) {
            console.error('Cannot generate CPU profiling:', error);
            return;
        }
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
        const baseName = privateCpuProfileName || 'cpu-profile';
        // Include the pid so concurrent processes (e.g. build workers) that save
        // within the same second don't overwrite each other's profiles.
        const filename = `${baseName}-${timestamp}-${process.pid}.cpuprofile`;
        let outputPath;
        if (cpuProfileDir) {
            // The CLI created `cpuProfileDir` (with its `.gitignore`) before setting
            // NEXT_CPU_PROF_DIR, so it already exists in these build workers.
            outputPath = path.join(cpuProfileDir, filename);
        } else {
            outputPath = `./${filename}`;
        }
        fs.writeFileSync(outputPath, JSON.stringify(param.profile));
        const { green } = require('../../lib/picocolors');
        console.log(`\n${green('CPU profile saved:')} ${outputPath}`);
        console.log('Open in Chrome DevTools → Performance tab → Load profile');
    });
}

//# sourceMappingURL=cpu-profile.js.map