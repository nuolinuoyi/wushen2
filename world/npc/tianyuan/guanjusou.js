/* 观局老叟 —— 天元局小怪：在棋枰边上看了不知多少年的老人家，从不落子，却每一手都替人着急。 */
this.inherits(MONSTER);
this.set({
    name: "观局老叟", gender: 1, score: 7,
    desc: "一个披着旧布袍的老者，袖着手坐在中腹的风里，头发白得像落了霜。他身边没有座位也没有茶，就那么悬空坐着，眼神一直落在极远处的某一点上。你走近了，他头也不回，先叹了口气：「这一手不该这么走……那一手也不该。」叹气归叹气，等你从身旁过，他却把袖子里半截竹杖抽出来，轻轻一横，替你「把这一手改一改」。"
});
WORLD.XZ.monster(this, 4130, "normal");
this.skill_map(["force", 4130], ["parry", 4095], ["staff", 4095], ["kouguan_shouye_jue", 4120, "parry"], ["duanbo_dinglang_qiang", 4120, "staff"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_guanju_tan", name: "改手", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被他那一杖点乱了节奏：普攻速度下降", prop: { gjsd_per: -12 } });
        target.send_room("<hiy>观局老叟把竹杖往$N手腕上一点：「这一手不该这么走。」$N只觉手上一滞，出招的节奏全被他那一点打乱了。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/xingzi_shi", min: 1, max: 2, odds: 2400 },
    { obj: "eq/tianyuan/yi", min: 1, max: 1, odds: 150 },
    { obj: "book/book#yizi_luotian", min: 1, max: 1, odds: 60 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
