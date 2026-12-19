/* 溺影兽 —— 弱水小怪：沉在水里的影子的影，没有皮肉，只有一张正在往下沉的嘴。 */
this.inherits(MONSTER);
this.set({
    name: "溺影兽", gender: 1, score: 8,
    desc: "一团在水里立起来的墨色，形貌依稀是某种兽的样子：长吻、宽肩、脊背上一排倒伏的鳍，浑身不时往下淌着更黑的影子。它没有眼睛，一张嘴却生得极大，张开来里面灰蒙蒙的，像是盛着一小片没有底的水。它不追人，只贴着水面缓缓游，游过的地方连浮沫都沉下去，变成一条漆黑的沟；你站在滩上，它会冷不丁从水里抬起那颗没有眼睛的头，朝你的方向缓缓张开嘴。"
});
WORLD.XZ.monster(this, 3710, "normal");
this.skill_map(["force", 3710], ["bite", 3660], ["dodge", 3660], ["tunxu_shijie_jue", 3700, "bite"], ["zoubi_linyuan_bu", 3690, "dodge"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_niying_yan", name: "溺息", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被那口水汽呛住，胸口发闷：普攻速度下降", prop: { gjsd_per: -12 } });
        target.send_room("<hiy>溺影兽一张嘴，一股混合着泥腥的铁黑水汽扑在$N脸上，呛得$N半晌透不过气。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/ruoshui_jing", min: 1, max: 2, odds: 2400 },
    { obj: "eq/ruoshui/yi", min: 1, max: 1, odds: 150 },
    { obj: "book/book#doubing_huitian_qiang", min: 1, max: 1, odds: 60 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
