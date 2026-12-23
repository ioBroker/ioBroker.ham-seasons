'use strict';

const startHam = require('iobroker.ham');
const { common } = require('./io-package.json');

const adapter = startHam({ name: common.name, exitAfter: 10000 });

// Instances created before version 2.0.0 have the platform name of homebridge-seasons 1
adapter.prependListener('ready', () => {
    for (const platform of adapter.config.wrapperConfig?.platforms ?? []) {
        if (platform.platform === 'Seasons') {
            platform.platform = 'Homebridge Seasons';
        }
    }
});
