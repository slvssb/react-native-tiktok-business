"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.withAndroidProguardRules = void 0;
const config_plugins_1 = require("expo/config-plugins");
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
const utils_1 = require("./utils");
/**
 * Appends `props.android.extraProguardRules` content into `android/app/proguard-rules.pro`
 * Source: https://github.com/expo/expo/blob/main/packages/expo-build-properties/src/android.ts
 */
const withAndroidProguardRules = (config) => {
    return (0, config_plugins_1.withDangerousMod)(config, [
        "android",
        async (config) => {
            const extraProguardRules = `
      -keep class com.tiktok.** { *; }
      -keep class com.android.billingclient.api.** { *; }
      `;
            const proguardRulesFile = path_1.default.join(config.modRequest.platformProjectRoot, "app", "proguard-rules.pro");
            const contents = await fs_1.default.promises.readFile(proguardRulesFile, "utf8");
            const newContents = updateAndroidProguardRules(contents, extraProguardRules, "append");
            if (contents !== newContents) {
                await fs_1.default.promises.writeFile(proguardRulesFile, newContents);
            }
            return config;
        },
    ]);
};
exports.withAndroidProguardRules = withAndroidProguardRules;
/**
 * Update `newProguardRules` to original `proguard-rules.pro` contents if needed
 *
 * @param contents the original `proguard-rules.pro` contents
 * @param newProguardRules new proguard rules to add. If the value is null, the returned value will be original `contents`.
 * @returns return updated contents
 */
function updateAndroidProguardRules(contents, newProguardRules, updateMode) {
    if (newProguardRules == null) {
        return contents;
    }
    const options = { tag: "expo-build-properties", commentPrefix: "#" };
    let newContents = contents;
    if (updateMode === "overwrite") {
        newContents = (0, utils_1.purgeContents)(contents, options);
    }
    if (newProguardRules !== "") {
        newContents = (0, utils_1.appendContents)(newContents, newProguardRules, options);
    }
    return newContents;
}
