/* 苏挽星 —— 太微观演武场教习，授剑诀。 */
this.inherits(NPC);
this.set({
    name: "苏挽星", title: "太微观执剑执事", gender: 2, age: 26, per: 32, score: 10,
    family: FAMILIES.TAIWEI, family_level: 1, level: 3,
    desc: "白玉坪上站着一个穿浅青剑服的女子，衣袖挽到肘上，露出一截结实的小臂。她手里那柄剑没有鞘，剑身薄如蝉翼，日光一照竟像是透明的。她练剑时从不喊口令，只是自己一遍一遍地走剑势，满坪弟子便跟着她一遍一遍地学。偶尔有人在旁边看入了神，她会头也不回地说一句：「剑是看会的，不是看呆的。」"
});
this.set_objects(["eq/xuelian/suo", 1, 1]);
this.skill_map(
    ["sword", 800], ["force", 700], ["parry", 700], ["dodge", 700],
    ["qingming_jianjue", 800, "sword"], ["qingming_jianlan", 800, "sword"],
    ["liushuang_shisanjian", 800, "sword"], ["liushuang_jianzhen", 800, "sword"], ["shuangtian_jimie_jian", 800, "sword"],
    ["qingming_tuna", 700, "force"], ["taiwei_qingxin", 700, "force"]
);
this.on_master = function (me) {
    return true;
};
