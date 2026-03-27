const geckodriver = require('geckodriver');
const edgedriver = require('edgedriver');

let geckodriverProcess;
let edgedriverProcess;

exports.config = {
    runner: 'local',

    specs: ['./test/specs/**/*.spec.js'],

    maxInstances: 2,

    capabilities: [
        {
            browserName: 'firefox',
            hostname: '127.0.0.1',
            port: 4444,
            path: '/',
        },
        {
            browserName: 'MicrosoftEdge',
            hostname: 'localhost',
            port: 4445,
            path: '/',
        }
    ],

    logLevel: 'warn',
    baseUrl: 'https://www.saucedemo.com',
    waitforTimeout: 10000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,

    framework: 'mocha',
    reporters: ['spec'],

    mochaOpts: {
        ui: 'bdd',
        timeout: 60000
    },

    onPrepare: async function () {
        geckodriverProcess = await geckodriver.start({ port: 4444 });
        edgedriverProcess = await edgedriver.start({ port: 4445 });
        await new Promise((resolve) => setTimeout(resolve, 2000));
    },

    onComplete: function () {
        if (geckodriverProcess) geckodriverProcess.kill();
        if (edgedriverProcess) edgedriverProcess.kill();
    }
};
