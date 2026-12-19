/* 守钟奴 —— 碧水沉钟小怪：以钟铜铸身的老仆。 */
this.inherits(MONSTER);
this.set({
    name: "守钟奴", gender: 1, score: 7,
    desc: "一具暗青色的铜人，铸的是一位驼背老仆的模样，手里还攥着半截撞钟的木杵。它身上没有锈，却布满了一圈圈水纹似的铜绿，像被湖水泡了几百年。它走路极慢，每一下都重重地顿在地上，发出「咚」的一声闷响；那声音不散，一直闷在你胸口里。"
});
WORLD.XZ.monster(this, 1350, "normal");
this.skill_map(["force", 1350], ["parry", 1320], ["club", 1320], ["zhenyue_fumogun", 1340, "club"], ["dinghai_hunyuan_gun", 1350, "club"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.25) {
        target.add_status({ id: "xz_zhongnu", name: "闷钟", duration: 2500, is_busy: true, downside: true, no_diff: true, override: 2, start_msg: "$n被那声闷响震得胸口一滞，半晌提不上气来。" });
    }
};
this.set_drop(
    { obj: "res/chenzhong_tong", min: 1, max: 2, odds: 2600 },
    { obj: "eq/bishui/xue", min: 1, max: 1, odds: 130 },
    { obj: "book/book#suoyue_qiankun_suo", min: 1, max: 1, odds: 150 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
