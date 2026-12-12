this.inherits(NPC);
this.set({
    name: "渡口记名",
    title: "空渡记名",
    desc: "渡口记名把手里的木牌翻过来给你看，牌背面全是划痕：「空手夺刃，教的是别人的刀怎么变成你的。别急着试。」",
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
this.men_id = "men_kong";
this.men_name = "空渡";
this.men_base = "unarmed";
this.men_skill = "mi_duo_ren";
this.men_miname = "空手夺刃";
this.men_motto = "没兵器的时候也得活下去。空渡的人，先学这个。";
this.on_master = function (me) {
    return me.notify_fail("渡口记名把手一摆：教你的是门里的东西，不是我的。");
};
