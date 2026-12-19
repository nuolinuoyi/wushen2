/* 边角魇 —— 天元局小怪：专在棋枰边角打转的旧劫，钻进人的眼角，让人越看越觉得那里还差一气。 */
this.inherits(MONSTER);
this.set({
    name: "边角魇", gender: 1, score: 7,
    desc: "一团在星线边角上不断翻滚的灰影，说它是人，手脚都太短；说它是雾，又总在明灭间露出一截枯瘦的指爪。它不追人，只绕着棋枰的四个角打转，转一圈，边角上的星子便暗一分；转急了，便贴着人的脸凑过来，凑得极近，一颗星子似的眼睛在暗里一闪一闪，像在替你数气：「还差一气……就差一气了……」"
});
WORLD.XZ.monster(this, 4070, "normal");
this.skill_map(["force", 4070], ["parry", 4035], ["club", 4035], ["kouguan_shouye_jue", 4060, "parry"], ["bengshi_liebei_gun", 4060, "club"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_bianjiao_jie", name: "残劫", duration: 4000, downside: true, no_diff: true, override: 2, desc: "心里被那点残劫占着：防御下降", prop: { fy_per: -12 } });
        target.send_room("<hiy>边角魇钻到$N眼角边上，一颗星子似的眼睛一闪，$N只觉身侧空落落的一处像是总等着什么，护势不自觉地松了。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/xingzi_shi", min: 1, max: 2, odds: 2400 },
    { obj: "eq/tianyuan/xue", min: 1, max: 1, odds: 150 },
    { obj: "book/book#tunzi_shiyuan_jue", min: 1, max: 1, odds: 60 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
