/**
 * Ad Config
 * --------------------------------------------------
 * Central control for each ad type's behavior.
 *
 *   skip = true  -> skip ad, grant reward directly (or succeed)
 *   skip = false -> play ad normally
 *
 * Usage:
 *   AdConfig.RewardedVideo.skip = false   // restore rewarded video
 *   AdConfig.Interstitial.skip = true      // skip interstitial
 */

export interface AdTypeConfig {
    /** skip this ad */
    skip: boolean;
    /** reward multiplier when skipped (rewarded video only, 1 = single) */
    rewardMultiplier?: number;
}

export class AdConfig {

    /** Rewarded Video */
    public static readonly RewardedVideo: AdTypeConfig = {
        skip: true,
        rewardMultiplier: 1,
    };

    /** Interstitial */
    public static readonly Interstitial: AdTypeConfig = {
        skip: true,
    };

    /** Banner */
    public static readonly Banner: AdTypeConfig = {
        skip: true,
    };

    /** Portal */
    public static readonly Portal: AdTypeConfig = {
        skip: true,
    };

    /** Master switch: when false, all ads play normally (ignore per-type skip) */
    public static readonly MasterSkip: boolean = true;
}
