/* 拈花鬼 —— 忘言小怪：指尖总拈着一朵花的鬼，花是刚从人心里摘出来的那点念头。 */
this.inherits(MONSTER);
this.set({
    name: "拈花鬼", gender: 2, score: 8,
    desc: "一个素衣的鬼影，眉眼很淡，嘴角像是随时要笑，又始终没有笑出来。她右手拇指与食指轻轻一捻，指尖便拈着一朵不知从哪来的花，花瓣一层一层，开得极慢，也谢得极慢。她拈着花游走于读经人之间，看见谁眉梢微动，便把花朝他递过去，凑得极近；人若忍不住伸手去接，那花便「噗」地散了，散成一缕极淡的香，钻进人心里，让人一时忘了自己原本想说什么。"
});
WORLD.XZ.monster(this, 4750, "normal");
this.skill_map(["force", 4750], ["unarmed", 4715], ["dodge", 4715], ["nianhua_yixiao_zhang", 4750, "unarmed"], ["zoubi_linyuan_bu", 4740, "dodge"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_nianhua_shi", name: "失神", duration: 4000, downside: true, no_diff: true, override: 2, desc: "指尖被那朵花一晃，心神一散：闪避下降", prop: { ds_per: -14 } });
        target.send_room("<hiy>拈花鬼把那朵花往$N眼前一晃，花瓣到半途便散了，一缕香钻进$N鼻端，$N脚下一慢，竟险些忘了往哪边躲。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/wuzi_shi", min: 1, max: 2, odds: 2400 },
    { obj: "eq/wangyan/huan", min: 1, max: 1, odds: 120 },
    { obj: "book/book#nianhua_yixiao_zhang", min: 1, max: 1, odds: 60 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
