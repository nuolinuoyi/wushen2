/* 赫连烈 —— 赤梧山山主，授刀法与棍法。 */
this.inherits(NPC);
this.set({
    name: "赫连烈", title: "赤梧山山主", gender: 1, age: 45, per: 22, score: 10,
    family: FAMILIES.CHIWU, family_level: 0, level: 4,
    desc: "巨鼎前那张粗铁椅上坐着个赤膊大汉，一身古铜色的腱子肉上满是旧疤，最深的一道从左肩斜劈到腰侧。他的右手搭在膝头，手背青筋虬结，指节粗得像核桃。他不说话时，殿里的火都像矮了三分；他一开口，声音就像从炉膛里滚出来的：「想学刀？先让我看看你的骨头够不够硬。」"
});
this.set_objects(["eq/shiliandong/dao", 1, 1]);
this.skill_map(
    ["blade", 1000], ["club", 1000], ["force", 800], ["parry", 800], ["dodge", 700],
    ["duanyue_daofa", 1000, "blade"], ["duanyue_liedao", 1000, "blade"], ["chiwu_duanyue_zhenjie", 1000, "blade"],
    ["canyue_kuaidao", 1000, "blade"], ["canyue_shixin_dao", 1000, "blade"], ["xueyue_wuhen", 1000, "blade"],
    ["zhenshan_gunfa", 1000, "club"], ["zhenyue_fumogun", 1000, "club"], ["qingtian_zhenyue_gun", 1000, "club"],
    ["chiwu_liantijue", 800, "force"], ["chiwu_fenxuejing", 800, "force"], ["chiwu_bumieshen", 800, "force"]
);
this.on_master = function (me) {
    if ((me.level || 0) < 20) return me.notify_fail("赫连烈哼了一声：「乳臭未干，回去把桩站满了三个月再来。」");
    return true;
};
