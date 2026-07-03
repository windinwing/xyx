import { Widget, _decorator, Node, PageView, tween, v3, UITransform, Label, Color } from 'cc';
import { UIBase } from '../scriptBase/UIBase';
import { UI } from '../enum/UI';
import { GameMgr } from '../manager/GameMgr';
import { CoinItem } from '../uiItem/CoinItem';
import { CoinMgr } from '../manager/CoinMgr';
import { AudioMgr } from '../manager/AudioMgr';
const { ccclass, property, requireComponent } = _decorator;

@ccclass('UI/UIMain')
@requireComponent(Widget)
export class UIMain extends UIBase {

    private pageView: PageView = null
    private coinItem: CoinItem = null
    private hand: Node = null

    protected onLoad(): void {
        this.pageView = this.findComp('PageView', PageView)
        this.coinItem = this.findComp('CoinItem', CoinItem)
        this.hand = this.findNode('Tip/Hand')
        this._addVersionLabel()
    }

    /** 在右下角添加版本号 ver:3.3 */
    private _addVersionLabel(): void {
        const labelNode = new Node('VersionLabel')
        const label = labelNode.addComponent(Label)
        label.string = 'ver:3.3'
        label.fontSize = 20
        label.color = new Color(255, 255, 255, 180)

        const widget = labelNode.addComponent(Widget)
        widget.isAlignBottom = true
        widget.isAlignRight = true
        widget.bottom = 10
        widget.right = 10

        this.node.addChild(labelNode)
    }

    protected start(): void {
        tween(this.hand).to(1, { position: v3(200, 0, 0) }).to(1, { position: v3(-200, 0, 0) }).union().repeatForever().start()

        // 矮屏适配：将底部按钮和提示相对底部固定，防止重叠
        this._fixBottomLayout()
    }

    private _fixBottomLayout(): void {
        const mainBottom = this.node.getChildByPath('MainBottom')
        if (!mainBottom) return

        const btnPlay = mainBottom.getChildByPath('btn_play')
        const hintSlide = mainBottom.getChildByPath('hint_slide')
        if (!btnPlay || !hintSlide) return

        const parentH = mainBottom.getComponent(UITransform).contentSize.height

        // btn_play 保持在底部 30px（按钮高120，中心偏移60）
        btnPlay.setPosition(btnPlay.position.x, -(parentH / 2) + 30 + 60)

        // hint_slide 在按钮上方 20px（提示高40，中心偏移20）
        hintSlide.setPosition(hintSlide.position.x, -(parentH / 2) + 170 + 20)
    }

    public onOpen(data?: any): void {
        this.pageView.scrollToPage(GameMgr.mode, 0)
        this.coinItem.init(CoinMgr.CurCoin)
        AudioMgr.playBgm('主界面音乐')
    }

    public onClose(data?: any): void {
    }

    protected onBtnSettingClick(): void {
        this.open(UI.Setting)
    }

    protected onBtnLuckySpinClick(): void {
        this.open(UI.LuckySpin)
    }

    protected onBtnPassRewardClick(): void {
        this.open(UI.PassReward)
    }

}
