/* 沉影人 —— 弱水小怪：站在黑水里的人，只露出半截身子，低头看着岸边，像在等一个自己。 */
this.inherits(MONSTER);
this.set({
    name: "沉影人", gender: 1, score: 6,
    desc: "一个站在黑水里的汉子，水淹到腰，湿透的短衫贴在身上，脸却干得异样，没有一滴水。他弯着腰，双手探进水里，像是正从水里拣什么东西，每拣起一件，就举到眼前看一看，轻轻放下，再拣下一件；你看不清他拣的是什么，只看得出他每次举起来时，嘴角会一点点往下垮。有人走近，他缓缓直起腰，抬眼望过来，眼神干净得像一个从没被人叫过名字的人。"
});
WORLD.XZ.monster(this, 3650, "normal");
this.skill_map(["force", 3650], ["blade", 3610], ["dodge", 3610], ["zhaoye_fenguang_dao", 3640, "blade"], ["zoubi_linyuan_bu", 3630, "dodge"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_chenyingren_mo", name: "没影", duration: 4000, downside: true, no_diff: true, override: 2, desc: "影子被水浸湿了半截：闪避下降", prop: { ds_per: -12 } });
        target.send_room("<hiy>沉影人从水里抽出一片湿冷的刀光，贴着$N脚踝掠过，$N只觉自己的影子被削去了一角。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/ruoshui_jing", min: 1, max: 2, odds: 2400 },
    { obj: "eq/ruoshui/yi", min: 1, max: 1, odds: 120 },
    { obj: "book/book#doubing_huitian_qiang", min: 1, max: 1, odds: 60 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
