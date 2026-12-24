'use strict';

const assert = require('node:assert');
const path = require('node:path');
const { setTimeout: delay } = require('node:timers/promises');
const { tests } = require('@iobroker/testing');
const { native } = require('../io-package.json');

const ID = 'system.adapter.ham-seasons.0';
const SEASONS = ['Winter', 'Spring', 'Summer', 'Fall'];
/** HomeKit values of the contact sensors, "not detected" is the current season */
const CONTACT_DETECTED = 0;
const CONTACT_NOT_DETECTED = 1;
/** the adapter ends itself after `exitAfter` */
const ALLOWED_EXIT_CODES = [0, 11];

async function getActiveSeasons(harness) {
    const active = [];
    for (const season of SEASONS) {
        const id = `ham-seasons.0.${season}.${season}.Contact-Sensor-State`;
        let state;
        for (let i = 0; i < 40 && !state; i++) {
            state = await harness.states.getStateAsync(id);
            state || (await delay(250));
        }
        assert.ok(state, `${id} does not exist`);
        if (state.val === CONTACT_NOT_DETECTED) {
            active.push(season);
        } else {
            assert.strictEqual(state.val, CONTACT_DETECTED, id);
        }
    }
    return active;
}

tests.integration(path.join(__dirname, '..'), {
    allowedExitCodes: ALLOWED_EXIT_CODES,
    defineAdditionalTests({ suite }) {
        const currentSeason = SEASONS[Math.floor(((new Date().getMonth() + 1) % 12) / 3)];

        suite('Default settings', getHarness => {
            it('Creates a sensor for each season and ends', async function () {
                this.timeout(90000);
                const harness = getHarness();
                await harness.startAdapterAndWait();
                assert.deepStrictEqual(await getActiveSeasons(harness), [currentSeason]);
                for (let i = 0; i < 60 && !harness.didAdapterStop(); i++) {
                    await delay(500);
                }
                assert.ok(harness.didAdapterStop(), 'The adapter must end after `exitAfter`');
                assert.ok(ALLOWED_EXIT_CODES.includes(harness.adapterExit), `Exit code ${harness.adapterExit}`);
            });
        });

        suite('Settings of version 1', getHarness => {
            it('Creates a sensor for each season', async function () {
                this.timeout(90000);
                const harness = getHarness();
                await harness.changeAdapterConfig('ham-seasons', {
                    native: {
                        ...native,
                        wrapperConfig: {
                            accessories: [],
                            platforms: [
                                {
                                    platform: 'Seasons',
                                    name: 'Seasons',
                                    calendar: 'meteorologic',
                                    hemisphere: 'north',
                                    display: 'both',
                                },
                            ],
                        },
                    },
                });
                assert.strictEqual(
                    (await harness.objects.getObjectAsync(ID)).native.wrapperConfig.platforms[0].platform,
                    'Seasons',
                );
                await harness.startAdapterAndWait();
                assert.deepStrictEqual(await getActiveSeasons(harness), [currentSeason]);
            });
        });
    },
});
