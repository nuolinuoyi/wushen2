/* 白阿九 —— 幽泉教教主，授噬诀与索法。 */
this.inherits(NPC);
this.set({
    name: "白阿九", title: "幽泉教教主", gender: 2, age: 30, per: 33, score: 10,
    family: FAMILIES.YOUQUAN, family_level: 0, level: 4,
    desc: "交椅上的女子侧着身子，一手支颐，一手指尖轻轻敲着黑貂皮的扶手。她穿着一身暗紫的窄袖长裙，裙摆上绣着密密的银线小蛇，烛火一照便像是活的。她的脸色苍白得近乎透明，嘴唇却红得惊心。铜钵里那只白蝎子爬到她指背上，她也不看，只淡淡抬眼：「来学噬人的本事？先想清楚——是你要吃人，还是这东西要借你的嘴吃人。」"
});
this.set_objects(["eq/xuelian/suo", 1, 1]);
this.skill_map(
    ["unarmed", 1000], ["whip", 1000], ["force", 800], ["parry", 800], ["dodge", 800],
    ["yinfeng_zhua", 1000, "unarmed"], ["youquan_shihun_zhua", 1000, "unarmed"], ["jiuyou_shihun_dian", 1000, "unarmed"],
    ["langbei_shifa", 1000, "unarmed"], ["huxiao_shihun", 1000, "unarmed"], ["taotie_tuntian_shi", 1000, "unarmed"],
    ["jiuyou_shitian", 1000, "unarmed"],
    ["fuling_suofa", 1000, "whip"], ["youquan_fuling_suo", 1000, "whip"], ["jiuyou_chanhun_suo", 1000, "whip"],
    ["qingming_tuna", 800, "force"]
);
this.on_master = function (me) {
    if ((me.level || 0) < 20) return me.notify_fail("白阿九懒懒地抬了抬眼皮：「幽泉不收废物。等你有了几分斤两，再来闻这渊底的味道。」");
    return true;
};
