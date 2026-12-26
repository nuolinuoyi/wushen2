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

/* —— v0.8 问心三变：同一个问心节点换一种问法，心魔换一副脾气 ——
   ni 逆澜·疾：出手快、身子薄 ／ zhao 照影·反：披镜光反伤、守得厚 ／ shi 噬心·吞：血厚嗜血。*/
this.VARIANTS = {
    ni: {
        label: "逆澜", tag: "疾", hp: 0.8, gj: 0.12, ds: 0.02,
        buff: { id: "xz_wx_ni", name: "逆澜", prop: { gjsd_per: 30, gj_per: 10 }, desc: "逆澜：出手如骤雨打瓦，普攻速度 +30%、伤害 +10%" },
        line: "它一出手便快得像骤雨打瓦——同一式剑，这一回它抢在你念头之前就递到了。"
    },
    zhao: {
        label: "照影", tag: "反", hp: 1.2, gj: 0, ds: 0, reflect: 14,
        buff: { id: "xz_wx_zhao", name: "照影", prop: { fy_per: 20, zj_per: 10 }, desc: "照影：身披一层冷白镜光，防御 +20%、招架 +10%，并反震所受伤害的 14%" },
        line: "它身上蒙着一层冷白的镜光，像披了一整面的湖。你知道打它不划算，可刀已经出了鞘。"
    },
    shi: {
        label: "噬心", tag: "吞", hp: 1.3, gj: 0.05, ds: 0,
        buff: { id: "xz_wx_shi", name: "噬心", prop: { hp_per: 25, gj_per: 8 }, desc: "噬心：以你之血养它之身，气血 +25%、伤害 +8%，每次命中都从你身上夺血" },
        line: "它缺了半边身子，伤口处是空的；每挨一下，那片空处就像嘴一样张开来，朝你身上嗅。"
    }
};

this.init_trial = function (node, wave, variant) {
    this.trial_node = node;
    this.trial_wave = wave;
    var vd = (variant && this.VARIANTS[variant]) ? this.VARIANTS[variant] : null;
    this.trial_variant = vd ? variant : null;
    this.name = vd ? ("心魔·" + vd.label + "·" + (this.NAMES[wave] || "问").replace("心魔·", "")) : (this.NAMES[wave] || "心魔");
    this.desc = (this.DESCS[wave] || this.desc) + (vd ? " " + vd.line : "");
    this.score = 0;
    var lv = Math.round(node * (1 + (wave - 1) * 0.12));
    var hpMul = (1.9 + wave * 0.7) * (vd ? vd.hp : 1);
    var gjMul = 0.92 + wave * 0.05 + (vd ? vd.gj : 0);
    var dsMul = 1.0 + wave * 0.03 + (vd ? vd.ds : 0);
    WORLD.XZ.monster(this, lv, "normal", { hp_mul: hpMul, gj_mul: gjMul, ds_mul: dsMul });
    this.skills = {};
    this.skill_map(
        ["bite", lv], ["dodge", lv], ["parry", lv], ["force", lv],
        ["qingming_jianlan", lv, "bite"], ["liushuang_shisanjian", lv, "parry"],
        ["youying_bu", lv, "dodge"], ["taiwei_qingxin", lv, "force"]
    );
    this.recount();
    if (vd) {
        WORLD.XZ.buff(this, vd.buff.id, vd.buff.name, 999999, vd.buff.prop, vd.buff.desc);
        if (vd.reflect) this.set_temp("reflect", { pct: vd.reflect / 100 }, 999999);
    }
    this.hp = this.max_hp; this.mp = this.max_mp;
    this.send_room("<hir>雾气翻涌，$N自镜中踏出，衣袖与你一般无风自动。</hir>" + (vd ? "<hiy>这一回走出来的，是一道「" + vd.label + "」心魔。</hiy>" : ""));
};

/* 噬心变：每次普攻命中，夺走对手一分气血补给自己 */
this.on_attack_over = function (target, par, sh) {
    if (this.trial_variant !== "shi") return;
    if (!target || target.hp <= 0 || !(sh > 0)) return;
    var heal = Math.round(this.gj * 0.4);
    if (heal <= 0 || this.hp <= 0) return;
    this.add_hp(heal);
    target.send_room("<hir>$N胸腹间那片空处微微一缩，你才觉出自己伤口里有一线气血被它扯了过去。</hir>", this);
};

this.on_die = function (killer) {
    var node = this.trial_node || 100;
    var wave = this.trial_wave || 1;
    var env = this.environment;
    if (!killer || !killer.is_player || !env) return;
    var variant = this.trial_variant || null;
    if (wave < 3) {
        killer.send_room("<hiy>" + this.name + "的身形碎成一片雾，又在雾里重新聚拢成一个新的轮廓——还差 " + (3 - wave) + " 重问心。</hiy>");
        NPC.CREATE("npc/tupo/xinmo", env, function (o) {
            o.init_trial(node, wave + 1, variant);
            env.item_changed(o, true);
        });
        return;
    }
    if (variant) return this.wx_finish(killer, env, node, variant);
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

/* 问心三变通过：记 wx_ok_<节点>_<变>；首通给 悟道点+1、悟道石+2、玄晶 node*0.5 */
this.wx_finish = function (killer, env, node, variant) {
    var vd = this.VARIANTS[variant];
    var key = "wx_ok_" + node + "_" + variant;
    var first = !killer.query_temp(key, 0);
    killer.set_temp(key, 1);
    var back = ROOM.Get("qingwu/kouxuantai");
    if (back) killer.moveto(back, "$N收剑入鞘，自问心台上一步踏回叩玄台，衣角还沾着未散尽的雾。", "$N自云纹中浮出，眉宇间多了一道说不清的东西。");
    env.clear_by_area(env.parent, env.owner);
    if (!first) {
        killer.notify("<wht>「" + vd.label + "」这一问你早已参过，心魔散去，并未再留下什么。</wht>");
        return;
    }
    var xj = Math.round(node * 0.5);
    killer.add_temp("wudao_pt", 1);
    killer.add_obj("st/wudaoshi", 2);
    killer.add_obj("st/xuanjing", xj);
    killer.send_room("<hiw>雾散尽了。台下白玉上的影子慢慢蜷回你脚边——它换了个问法，你换了个答法，这一问，算是过去了。</hiw>");
    killer.notify("<hiy>【问心三变·" + vd.label + "·" + node + "级】通过！悟道点 +1，悟道石 +2，玄晶 +" + xj + "。</hiy>");
};
