/* 凌无涯 —— 太微观掌门，主殿传剑与玄息。 */
this.inherits(NPC);
this.set({
    name: "凌无涯", title: "太微观掌门", gender: 1, age: 48, per: 30, score: 10,
    family: FAMILIES.TAIWEI, family_level: 0, level: 4,
    desc: "太微殿前立着一个白袍人，衣袂垂地，身形清瘦得像一柄未出鞘的剑。他的鬓角已见霜色，脸色却极匀净，一双眼半阖着，眼皮底下像压着两潭深不见底的水。他腰间不佩剑，太微殿里也没有第二把剑——他说，剑在心里，剑鞘里那柄是用来镇约的，不是用来杀人的。"
});
this.set_objects(["eq/xinmo/jian", 1, 1]);
this.skill_map(
    ["sword", 1000], ["force", 1000], ["parry", 1000], ["dodge", 900],
    ["qingming_jianjue", 1000, "sword"], ["qingming_jianlan", 1000, "sword"],
    ["taiwei_qingming_jing", 1000, "sword"], ["qingming_wentian_jian", 1000, "sword"],
    ["liushuang_shisanjian", 1000, "sword"], ["liushuang_jianzhen", 1000, "sword"], ["shuangtian_jimie_jian", 1000, "sword"],
    ["qingming_tuna", 1000, "force"], ["taiwei_qingxin", 1000, "force"],
    ["taiwei_zuowang_jing", 1000, "force"], ["taiwei_wenxin_pian", 1000, "force"]
);
this.on_master = function (me) {
    if ((me.level || 0) < 20) return me.notify_fail("凌无涯道：「玉京峰的路远，你走得太急了。先在外头磨一磨心性，再来。」");
    return true;
};
