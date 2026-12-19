/* 劫材鬼 —— 天元局小怪：专吃被提走的死子的饿鬼，一身的牙，吃不饱，也不肯饱。 */
this.inherits(MONSTER);
this.set({
    name: "劫材鬼", gender: 1, score: 8,
    desc: "一个瘦得只剩一副骨架的影子，弓着背贴着星线走，两只手又长又细，指尖在星光下泛着乌青。它一路走一路捡，捡起那些被提走之后滚落在格线上的星子残骸，看也不看便往嘴里送，嚼得咯吱作响。吃得越多，它身上那层影子便越黑、越实。有人挡在它前头，它便缓缓抬起头来，嘴里还含着半颗没咽下的星子，含混地问：「你身上……有没有吃剩下的？」"
});
WORLD.XZ.monster(this, 4100, "normal");
this.skill_map(["force", 4100], ["bite", 4065], ["unarmed", 4065], ["tunzi_shiyuan_jue", 4100, "bite"], ["bengyue_zhang", 4090, "unarmed"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_jiecai_shi", name: "夺食", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被那张饿嘴啃了一下，护身劲气散了一缕：防御、闪避下降", prop: { fy_per: -10, ds_per: -10 } });
        target.send_room("<hiy>劫材鬼凑上来就是一口，也没咬到什么，只把$N护身的那一层劲气啃去一缕，嚼了嚼，嫌不够香似的咂了咂嘴。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/xingzi_shi", min: 1, max: 2, odds: 2400 },
    { obj: "eq/tianyuan/huan", min: 1, max: 1, odds: 120 },
    { obj: "book/book#tunzi_shiyuan_jue", min: 1, max: 1, odds: 60 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
