/* 温如晦 —— 玄丘书院藏书阁，授身法。 */
this.inherits(NPC);
this.set({
    name: "温如晦", title: "玄丘书院讲席", gender: 1, age: 34, per: 26, score: 10,
    family: FAMILIES.XUANQIU, family_level: 1, level: 3,
    desc: "藏书阁门外的廊下倚着一个青布长衫的书生，手里一卷旧书，书页被翻得起了毛。他脸色偏白，像是长年不见日头，说话时声音很轻，脚步更轻——你明明看见他站在那儿，一转头，他已经到了廊子的另一头，衣角都没带起一阵风。"
});
this.set_objects(["eq/huci/xue", 1, 1]);
this.skill_map(
    ["dodge", 800], ["force", 700],
    ["qingluan_bu", 800, "dodge"], ["qingluan_chengfeng", 800, "dodge"], ["xuanqiu_qingluan_dun", 800, "dodge"],
    ["youying_bu", 800, "dodge"], ["jiuyou_wuying_shen", 800, "dodge"], ["wuxiang_youying", 800, "dodge"],
    ["qingming_tuna", 700, "force"]
);
this.on_master = function (me) {
    return true;
};
