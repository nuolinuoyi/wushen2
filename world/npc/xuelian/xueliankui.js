/* 血莲傀 —— 幽泉血莲池小怪：莲茎缠成的人形。 */
this.inherits(MONSTER);
this.set({
    name: "血莲傀", gender: 1, score: 8,
    desc: "一个人的形状，身子却是用无数条暗红的莲茎缠成的，茎与茎的缝隙间露出一张干瘪的人脸，眉眼早已被莲根穿破，只剩一张半开的嘴，嘴里含着一枚血莲子。它挪动时，脚下的血水被拖出一道长长的痕。"
});
WORLD.XZ.monster(this, 760, "normal");
this.skill_map(["bite", 760], ["parry", 720], ["unarmed", 760], ["youquan_shihun_zhua", 760, "unarmed"]);
this.on_damage = function (from, sh) {
    if (this.hp > 0 && from && from.hp > 0 && Math.random() < 0.25) {
        WORLD.XZ.mark(from, "xueshi", "血蚀", 4, "血蚀：每层使气血上限恢复变慢");
        from.send_room("<hir>血莲傀的茎须抽在$N臂上，带走了一缕血丝。</hir>", this);
    }
};
this.set_drop(
    { obj: "res/xuelian_zi", min: 1, max: 1, odds: 2400 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 280 },
    { obj: "book/book#youquan_fuling_suo", min: 1, max: 1, odds: 160 }
);
