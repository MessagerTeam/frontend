const { withAndroidManifest } = require('expo/config-plugins');

const withAndroidCleartextTraffic = (config) =>
    withAndroidManifest(config, (config) => {
        const application = config.modResults.manifest.application?.[0];

        if (!application) {
            throw new Error('AndroidManifest.xml is missing the application element');
        }

        application.$ = application.$ || {};
        application.$['android:usesCleartextTraffic'] = 'true';

        return config;
    });

module.exports = withAndroidCleartextTraffic;