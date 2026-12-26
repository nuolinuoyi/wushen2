/* 镜中客 —— 太虚阙小怪：悬镜廊里从镜中走出来的人，衣裳、眉眼、招式都跟你一模一样，只是比你慢半拍。 */
this.inherits(MONSTER);
this.set({
    name: "镜中客", gender: 1, score: 8,
    desc: "悬镜廊的一面方镜轻轻一转，镜面里走出一个人来。他穿着和你一样的衣裳，拿一样的兵刃，连眉眼的轮廓都学得极像，只是整个人蒙着一层淡淡的银光，动起来比你慢半拍：你抬手，他隔半息才抬；你迈步，他隔半息才迈。他不说话，只是望着你，眼里映着整条长廊的镜光。你以为什么也没发生，可当你的手真正抬起来时，他的手已经先到了；那一招你看着眼熟，分明就是你自己最常使的那一手，只是不知为何，落在身上时，比你自己使出来要重得多。",
});
WORLD.XZ.monster(this, 6960, "normal");
this.skill_map(["force", 6960], ["sword", 6935], ["unarmed", 6935], ["dodge", 6930], ["kongsang_yinsi_jing", 6955, "force"], ["kongsang_jian", 6950, "sword"], ["kongzhi_zhang", 6945, "unarmed"], ["huijin_bu", 6940, "dodge"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0) {
        this.jing_n = (this.jing_n || 0) + 1;
        if (this.jing_n % 4 === 0) {
            target.send_room("<hir>镜中客忽然抬起手来，照着你方才的招式原样还了回来，招式到你面前时竟亮了一倍，像被镜子照得重了一层——「照影」！</hir>", this);
            target.damage2(Math.round(this.gj * 1.28), this);
            WORLD.COMBAT.killCheck(this, target);
            if (target.hp > 0) target.add_status({ id: "xz_jingwang", name: "照影", duration: 4500, downside: true, no_diff: true, override: 2, desc: "被自己的招式照了一照，心神发虚：命中、闪避下降", prop: { mz_per: -12, ds_per: -11 } });
        }
    }
};
this.set_drop(
    { obj: "res/taixu_jing", min: 1, max: 2, odds: 2400 },
    { obj: "eq/taixu/xue", min: 1, max: 1, odds: 140 },
    { obj: "book/book#taixu_yijian_jing", min: 1, max: 1, odds: 45 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 300 }
);
