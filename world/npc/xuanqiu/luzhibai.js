/* 陆知白 —— 玄丘书院山长，授器诀与格御。 */
this.inherits(NPC);
this.set({
    name: "陆知白", title: "玄丘书院山长", gender: 1, age: 52, per: 28, score: 10,
    family: FAMILIES.XUANQIU, family_level: 0, level: 4,
    desc: "案后坐着一位青衫中年人，袖口沾着淡淡的墨迹，手里的铜尺被盘得发亮。他的眉眼温润，说话时总先笑一笑，笑完了才慢慢开口。书院的弟子说，山长能一眼看出一件器物上所有的裂纹，也能一眼看穿一个人话里所有的窟窿。壁上那幅玄都残图，他每天都要看一遍——看一遍，就少一分笑意。"
});
this.set_objects(["eq/xuandu/jian", 1, 1]);
this.skill_map(
    ["unarmed", 800], ["parry", 800], ["throwing", 800], ["force", 700], ["dodge", 700],
    ["xuanqiu_shouyi", 800, "parry"], ["wanjuan_shubi", 800, "parry"], ["xuanqiu_buer_yu", 800, "parry"],
    ["feiye_toulin", 800, "throwing"], ["xuanqiu_qijue", 800, "throwing"], ["wanhua_guiyuan_qi", 700, "force"],
    ["qingming_tuna", 700, "force"]
);
this.on_master = function (me) {
    if ((me.level || 0) < 20) return me.notify_fail("陆知白搁下铜尺，笑道：「书院的门不为庸才开。等你到了启灵三重，再来喝茶。」");
    return true;
};
