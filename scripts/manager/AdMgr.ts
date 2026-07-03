import { InputBlock } from "../misc/InputBlock";
import { HTML5, PREVIEW } from "cc/env";
import { EventMgr } from "./EventMgr";
import { Debug } from "../util/Debug";
import { H5Ad } from "../sdk/h5/H5Ad";
import { AdConfig } from "../config/AdConfig";

const Tag: string = 'AdMgr'
const Inter_Ad_Cooling_Time: number = 30000

export class AdMgr {

    private static ad: any = null
    private static lastInterAdShowTime: number = 0

    /** Check if an ad type should be skipped */
    private static shouldSkip(cfg: { skip: boolean }): boolean {
        return AdConfig.MasterSkip && cfg.skip
    }

    public static init() {
        if (HTML5) this.ad = H5Ad
        this.ad?.init()
    }

    public static showBanner(): void {
        if (this.shouldSkip(AdConfig.Banner)) {
            Debug.Log(Tag, '[SKIP] Banner ad skipped by config')
            return
        }
        if (PREVIEW) {
            Debug.Log(Tag, 'Preview mode: show banner')
            return
        }
        this.ad?.showBanner()
    }

    public static hideBanner(): void {
        if (this.shouldSkip(AdConfig.Banner)) {
            return
        }
        if (PREVIEW) {
            Debug.Log(Tag, 'Preview mode: hide banner')
            return
        }
        this.ad?.hideBanner()
    }

    public static showRewardedVideo(onSuccess: Function, onFail?: Function, onError?: Function): void {
        if (this.shouldSkip(AdConfig.RewardedVideo)) {
            const multiplier = AdConfig.RewardedVideo.rewardMultiplier ?? 1
            Debug.Log(Tag, `[SKIP] Rewarded video skipped, granting reward (x${multiplier})`)
            onSuccess && onSuccess(multiplier)
            return
        }
        if (PREVIEW) {
            Debug.Log(Tag, 'Preview mode: simulate rewarded video complete')
            onSuccess && onSuccess(1)
            return
        }
        InputBlock.setActive(2)
        if (!onFail) onFail = () => { EventMgr.emit('OpenUI', 'UIToast', { data: 'rewarded video not completed' }) }
        if (!onError) onError = () => { EventMgr.emit('OpenUI', 'UIToast', { data: 'no suitable ad available' }) }
        this.ad?.showRewardedVideo(onSuccess, onFail, onError)
    }

    public static showInterstitialAd(onSuccess?: Function, onFail?: Function, onError?: Function): void {
        if (this.shouldSkip(AdConfig.Interstitial)) {
            Debug.Log(Tag, '[SKIP] Interstitial ad skipped by config')
            onSuccess && onSuccess()
            return
        }
        if (PREVIEW) {
            Debug.Log(Tag, 'Preview mode: show interstitial')
            this.lastInterAdShowTime = Date.now()
            onSuccess && onSuccess()
            return
        }
        if (Date.now() - this.lastInterAdShowTime < Inter_Ad_Cooling_Time) {
            Debug.Log(Tag, 'Interstitial cooling down')
            return
        }
        this.lastInterAdShowTime = Date.now()
        InputBlock.setActive(2)
        if (!onFail) onFail = () => { EventMgr.emit('OpenUI', 'UIToast', { data: 'rewarded video not completed' }) }
        if (!onError) onError = () => { EventMgr.emit('OpenUI', 'UIToast', { data: 'no suitable ad available' }) }
        this.ad?.showInterstitialAd(onSuccess, onFail, onError)
    }

    public static showPortalAd(): void {
        if (this.shouldSkip(AdConfig.Portal)) {
            Debug.Log(Tag, '[SKIP] Portal ad skipped by config')
            return
        }
        if (PREVIEW) {
            Debug.Log(Tag, 'Preview mode: show portal')
            return
        }
        InputBlock.setActive(2)
        this.ad?.showPortalAd()
    }

}
