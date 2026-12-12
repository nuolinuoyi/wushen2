this.inherits(NPC);
this.set({
    name: "马录头",
    title: "落雁马录头",
    desc: "马录头把刀在袖子上蹭了两下，笑得随意：「不见血，不是不杀。是快到别人看不见血。学不学？」",
    gender: 1,
    age: 40,
    per: 20,
    score: 6,
    family: FAMILIES.NONE,
    level: 0,
    max_mp: 300,
    max_hp: 1200,
    prop: { fy: 60 }
});
// 赐录用的字段，qiulu 指令按这几个读
this.men_id = "men_luo";
this.men_name = "落雁";
this.men_base = "blade";
this.men_skill = "mi_bu_jian_xue";
this.men_miname = "不见血";
this.men_motto = "快、轻、不讲规矩。规矩是给走得慢的人留的。";
this.on_master = function (me) {
    return me.notify_fail("马录头把手一摆：教你的是门里的东西，不是我的。");
};
