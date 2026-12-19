/* 问心影 —— 叩玄台「问心试炼」的三重镜像，由 tupo 指令动态塑造。
   不是寻常墟兽：三波依次为 执妄 / 惑心 / 本我，分别取玩家等级的 1.0、1.12、1.28 倍筑基。 */
this.inherits(MONSTER);
this.set({
    name: "问心影", gender: 0, score: 0,
    desc: "雾里走出的人形，眉眼五官皆与你无异，唯独一双眸子像是别人的——那目光打量你，像在打量一件旧衣。"
});
WORLD.XZ.monster(this, 100, "boss");

this.NAMES = ["", "心魔·执妄", "心魔·惑心", "心魔·本我"];
this.DESCS = ["",
    "第一个从雾中走出的“你”，手里那柄兵刃的握法与你分毫不差。它盯着你，先开的口：「你这一路上丢下的东西，还认得么？」",
    "第二个“你”笑得很和气，眉眼间却有几分你从未示人的刻薄。它指了指你的心口：「你修的每一分道行，心里都先给自己算过一笔账，对不对？」",
    "第三个“你”什么都没说。它只是站在那里，站在你每一夜睡不着时望向的那个位置。它的呼吸与你同时起落，像一面终于不再躲闪的镜子。"
];

this.init_trial = function (node, wave) {
    this.trial_node = node;
    this.trial_wave = wave;
    this.name = this.NAMES[wave] || "心魔";
    this.desc = this.DESCS[wave] || this.desc;
    this.score = 0;
    var lv = Math.round(node * (1 + (wave - 1) * 0.12));
    var hpMul = 1.9 + wave * 0.7;
    var gjMul = 0.92 + wave * 0.05;
    WORLD.XZ.monster(this, lv, "normal", { hp_mul: hpMul, gj_mul: gjMul, ds_mul: 1.0 + wave * 0.03 });
    this.skills = {};
    this.skill_map(
        ["bite", lv], ["dodge", lv], ["parry", lv], ["force", lv],
        ["qingming_jianlan", lv, "bite"], ["liushuang_shisanjian", lv, "parry"],
        ["youying_bu", lv, "dodge"], ["taiwei_qingxin", lv, "force"]
    );
    this.recount();
    this.hp = this.max_hp; this.mp = this.max_mp;
    this.send_room("<hir>雾气翻涌，$N自镜中踏出，衣袖与你一般无风自动。</hir>");
};

this.on_die = function (killer) {
    var node = this.trial_node || 100;
    var wave = this.trial_wave || 1;
    var env = this.environment;
    if (!killer || !killer.is_player || !env) return;
    if (wave < 3) {
        killer.send_room("<hiy>" + this.name + "的身形碎成一片雾，又在雾里重新聚拢成一个新的轮廓——还差 " + (3 - wave) + " 重问心。</hiy>");
        NPC.CREATE("npc/tupo/xinmo", env, function (o) {
            o.init_trial(node, wave + 1);
            env.item_changed(o, true);
        });
        return;
    }
    /* 三重心魔俱散：试炼通过 */
    var BAL = WORLD.BAL;
    killer.set_temp("tupo_ok_" + node, 1);
    killer.add_temp("wudao_pt", 1);
    var xj = Math.round(node * 0.6);
    killer.add_obj("st/xuanjing", xj);
    killer.add_obj("st/wudaoshi", 1);
    killer.send_room("<hiw>最后一缕雾散尽，白玉台上只剩下你自己的影子，规规矩矩地伏在脚边。" +
        "你听见石纹里传来一声极轻的、像是叹气的声音——心魔已伏，道心又亮了一分。</hiw>");
    killer.notify("<hiy>【问心试炼·" + node + "级】通过！悟道点 +1，玄晶 +" + xj + "，悟道石 +1。</hiy>");
    /* 送还叩玄台，散掉镜中秘境 */
    var back = ROOM.Get("qingwu/kouxuantai");
    if (back) killer.moveto(back, "$N收剑入鞘，自问心台上一步踏回叩玄台。", "$N自云纹中浮出，神色比方才沉静了几分。");
    env.clear_copy(killer);
};
