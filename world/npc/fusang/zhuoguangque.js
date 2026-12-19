/* 啄光雀 —— 扶桑小怪：专以日光为食的雀儿，嘴是半透明的飞镖，出手便是一线亮光。 */
this.inherits(MONSTER);
this.set({
    name: "啄光雀", gender: 1, score: 8,
    desc: "一只翠羽小雀，不过巴掌大小，嘴却长得不合比例，细而透明，像是用一小截凝住的日光削出来的。它啄的不是虫子，是光：日头从枝叶间漏下一条，它便飞过去，一口啄断，那条光便像一缕丝线似的被它衔走了。被它啄过的地方，光会短暂地暗一下；而它衔在嘴里的那些光，在它振翅时会一片一片甩出来，薄薄亮亮，像一串飞出去的刀片。"
});
WORLD.XZ.monster(this, 3380, "normal");
this.skill_map(["force", 3380], ["throwing", 3340], ["dodge", 3340], ["zhezhu_xianyu_biao", 3370, "throwing"], ["zoubi_linyuan_bu", 3360, "dodge"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_zhuoguang_an", name: "遮光", duration: 4000, downside: true, no_diff: true, override: 2, desc: "眼前被啄走了一线光：命中、闪避下降", prop: { mz_per: -12, ds_per: -8 } });
        target.send_room("<hiy>啄光雀衔着一线亮光在$N眼前一晃，$N眼前骤然一暗，竟有半息什么也看不清。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/fusang_zhi", min: 1, max: 2, odds: 2400 },
    { obj: "eq/fusang/yi", min: 1, max: 1, odds: 150 },
    { obj: "book/book#caiyun_tingyu_jian", min: 1, max: 1, odds: 170 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
