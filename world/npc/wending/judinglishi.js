/* 举鼎力士 —— 问鼎台小怪：九鼎阶折台上练举鼎的力士；真鼎举不动，他便举着一尊空心小铜鼎从阶底一路举上来。 */
this.inherits(MONSTER);
this.set({
    name: "举鼎力士", gender: 1, score: 7,
    desc: "阶上折台处站着一个铁塔般的汉子，光着膀子，肩头与脊背的筋肉被晒成古铜色，汗珠顺着脊沟往下滚，落进石阶缝里。他双手稳稳托着一尊及腰的空心小铜鼎，鼎举过顶，纹丝不动，腿却站得极开，脚趾在石面上都抠出了印子。他听见脚步声，也不放手，只偏过头来看了你一眼：「这鼎是空的。真正的鼎，在台上。我举了它的空壳二十年，还没敢去碰真的那一个。」他缓缓把小鼎放低到胸前，两手一翻，托着鼎底朝你横扫过来，那分量带起一股闷风。",
});
WORLD.XZ.monster(this, 5890, "normal");
this.skill_map(["force", 5890], ["club", 5855], ["dodge", 5855], ["tongze_jue", 5885, "force"], ["wanren_kaishan_gun", 5885, "club"], ["wangji_oubu", 5875, "dodge"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_juding_zhen", name: "震足", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被铜鼎扫来的闷风震得下盘发虚：闪避下降", prop: { ds_per: -14 } });
        target.send_room("<hiy>举鼎力士铜鼎一横，鼎风扫过$N下盘，$N脚下一晃，石面仿佛也跟着一沉：「下盘虚了，鼎都托不稳。」</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/wending_tong", min: 1, max: 2, odds: 2400 },
    { obj: "eq/wending/xue", min: 1, max: 1, odds: 150 },
    { obj: "book/book#zhending_jian_jing", min: 1, max: 1, odds: 45 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);