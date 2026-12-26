/* 守碑翁 —— 万仞壁小怪：无字碑前守着一通空碑的老人；碑上无字，他却不许任何人伸手摸一摸。 */
this.inherits(MONSTER);
this.set({
    name: "守碑翁", gender: 1, score: 7,
    desc: "无字碑脚坐着个枯瘦的老者，身上披的旧毡衣早已被云气润得发软，领口处结着一层薄薄的白霜。他膝上横着一把旧剑，剑不出鞘，鞘身沾着石粉，他的手搁在鞘上，像搁了很远的路。有人走近碑前，他也不抬眼，只是喉咙里像滚了一口痰，慢吞吞道：「别碰。碑上没字，是因为凿的人没来得及留。你伸手一摸，那点没来得及，就散了。」说完，他才抬起眼来，目光很淡，却像能看进你心里去；你若不退，他就慢慢把剑连鞘一横，剑未出鞘，剑风已扫得碑前那几簇矮松矮下去半截。",
});
WORLD.XZ.monster(this, 5710, "normal");
this.skill_map(["force", 5710], ["sword", 5675], ["parry", 5675], ["taiwei_zuowang_jing", 5705, "force"], ["caiyun_tingyu_jian", 5700, "sword"], ["zhaodan_jianxin_jing", 5700, "parry"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_shoubei_hua", name: "碑意", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被那道无声的剑意压在碑前：命中与防御下降", prop: { mz_per: -10, fy_per: -8 } });
        target.send_room("<hiy>守碑翁剑未出鞘，剑鞘在$N胸前一横，碑前那几簇矮松齐齐往下一沉：「碑无言，剑也不必言。」$N只觉胸口一闷，像被人拿一整座碑轻轻压了一下。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/wanren_shi", min: 1, max: 2, odds: 2400 },
    { obj: "eq/wanren/huan", min: 1, max: 1, odds: 120 },
    { obj: "book/book#wanren_chuanyun_qiang", min: 1, max: 1, odds: 45 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);