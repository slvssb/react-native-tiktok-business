import { ConfigPlugin } from "expo/config-plugins";
/**
 * Appends `props.android.extraProguardRules` content into `android/app/proguard-rules.pro`
 * Source: https://github.com/expo/expo/blob/main/packages/expo-build-properties/src/android.ts
 */
export declare const withAndroidProguardRules: ConfigPlugin;
