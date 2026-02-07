"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const config_plugins_1 = require("expo/config-plugins");
const withAndroidProguardRules_1 = require("./withAndroidProguardRules");
const withTiktokBusiness = (config, { ios, android }) => {
    if (ios) {
        config = (0, config_plugins_1.withInfoPlist)(config, (config) => {
            config.modResults["TikTokBusinessAppId"] = ios.appId;
            config.modResults["TikTokBusinessTiktokAppId"] = ios.tiktokAppId;
            config.modResults["TikTokBusinessDisableAppTrackingDialog"] =
                ios.disableAppTrackingDialog;
            config.modResults["TikTokBusinessDisablePaymentTracking"] =
                ios.disablePaymentTracking;
            return config;
        });
    }
    if (android) {
        config = (0, config_plugins_1.withAndroidManifest)(config, (config) => {
            const mainApplication = config_plugins_1.AndroidConfig.Manifest.getMainApplicationOrThrow(config.modResults);
            config_plugins_1.AndroidConfig.Manifest.addMetaDataItemToMainApplication(mainApplication, "TikTokBusinessAppId", android.appId);
            config_plugins_1.AndroidConfig.Manifest.addMetaDataItemToMainApplication(mainApplication, "TikTokBusinessTiktokAppId", android.tiktokAppId);
            config_plugins_1.AndroidConfig.Manifest.addMetaDataItemToMainApplication(mainApplication, "TikTokBusinessEnableAutoIapTracking", android.enableAutoIapTracking ? "true" : "false");
            return config;
        });
    }
    config = (0, withAndroidProguardRules_1.withAndroidProguardRules)(config);
    return config;
};
exports.default = withTiktokBusiness;
