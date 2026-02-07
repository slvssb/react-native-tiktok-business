import { ConfigPlugin } from "expo/config-plugins";
interface PluginConfigType {
    ios?: {
        appId: string;
        tiktokAppId: string;
        disableAppTrackingDialog?: boolean;
        disablePaymentTracking?: boolean;
    };
    android?: {
        appId: string;
        tiktokAppId: string;
        enableAutoIapTracking?: boolean;
    };
}
declare const withTiktokBusiness: ConfigPlugin<PluginConfigType>;
export default withTiktokBusiness;
