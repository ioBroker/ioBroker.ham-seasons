![Logo](admin/ham-seasons.png)
# ioBroker Seasons adapter based on homebridge-seasons
![Number of Installations](http://iobroker.live/badges/ham-seasons-installed.svg)
![Number of Installations](http://iobroker.live/badges/ham-seasons-stable.svg)
[![NPM version](http://img.shields.io/npm/v/iobroker.ham-seasons.svg)](https://www.npmjs.com/package/iobroker.ham-seasons)

![Test and Release](https://github.com/ioBroker/iobroker.ham-seasons/workflows/Test%20and%20Release/badge.svg)
[![Translation status](https://weblate.iobroker.net/widgets/adapters/-/ham-seasons/svg-badge.svg)](https://weblate.iobroker.net/engage/adapters/?utm_source=widget)
[![Downloads](https://img.shields.io/npm/dm/iobroker.ham-seasons.svg)](https://www.npmjs.com/package/iobroker.ham-seasons)


=================

This adapter is based on homebridge-seasons plugin.

There is one contact sensor for each season. The value of `Contact-Sensor-State` is 1 for the current season and 0 for the others.

Read more about it here https://www.npmjs.com/package/homebridge-seasons

## Disclaim
Of course we did not write the whole adapter only to detect the season of the year.
You can do that with just a couple of JS lines:
```
function calc() {
    const season = Math.floor(((new Date().getMonth() + 1) % 12) / 3);
    const names = ['winter', 'spring', 'summer', 'autumn'];
    setState('season', names[season], true);
}
createState('season', () => {
    on('0 0 * * *', calc);
    calc();
});
```

This adapter is prove of concept for homebridge wrapper.

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->

## Changelog
### **WORK IN PROGRESS**
- (@Apollon77) Revised the texts of the settings dialog, and replaced the translations in all languages with reviewed translations

### 2.0.0 (2026-12-24)
- (@Apollon77) BREAKING: Node.js 22 (>= 22.20), 24 or 26 is required, also js-controller >= 6.0.11 and Admin >= 7.6.17
- (@Apollon77) BREAKING: Homebridge 2 (adapter ham 6) and homebridge-seasons 2 are used. There is one contact sensor for each season instead of the states with the number and the name of the season. The old states are not updated anymore and can be deleted.
- (@Apollon77) The astronomic calendar can be selected in the settings. If you had set `calendar` to `astronomic` manually in the instance object, please select it again.
- (@Apollon77) The settings dialog uses JsonConfig
- (@Apollon77) Added the Ukrainian translation

### 1.2.2 (2022-09-15)
* (Apollon77) update to latest ham version

### 1.2.1 (2022-09-12)
* (Apollon77) homebridge version and dependencies updated

### 1.2.0 (2022-06-28)
* (Apollon77) homebridge version and dependencies updated

### 1.1.2 (2021-05-08)
* (Apollon77) Optimize for js-controller 3.3

### 1.1.1 (2021-03-24)
* (Apollon77) js-controller 2.0 now needed as minimum
* (Apollon77) homebridge version and dependencies updated

### 1.1.0 (2020-08-08)
* (Apollon77) BREAKING: Nodejs 10.17.0+ needed as minimum version
* (Apollon77) homebridge version and dependencies updated

### 1.0.1 (2019.07.05)
* (Apollon77) homebridge version updated

### 1.0.0
* (Apollon77) Optimizations

### 0.2.0 (2018.06.21)
* (Apollon77) Optimizations

### 0.1.0 (2018.06.19)
* (bluefox) initial commit

## License
The MIT License (MIT)

Copyright (c) 2018-2026 bluefox <dogafox@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
