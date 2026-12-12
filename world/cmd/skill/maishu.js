// 书估：用潜能换武录残页。设计见文档 4.6 的第四层「兜底层」。
// 用法：
//   maishu 剑        —— 看看剑枢这一摊有什么
//   maishu duan_liu  —— 买下断流十三剑
this.inherits(COMMAND);
this.command = "maishu";
this.regex = /^([^\s]*)$/;
this.allow_state = true;
this.allow_fight = false;

// 枢名 -> 枢 id，玩家嘴上说的是中文
const SHU = {
    "剑": "sword", "刀": "blade", "枪": "staff", "棍": "club", "鞭": "whip",
    "拳": "unarmed", "暗器": "throwing", "身法": "dodge", "招架": "parry",
    "内息": "force", "噬咬": "bite"
};
// 潜能价：阶越高越贵，二阶以后开始要真东西
function price(grade) {
    var g = grade + 1;
    return 2000 * g * g;
}

this.enter = function (me, arg) {
    var npc = null;
    if (me.environment && me.environment.items) {
        for (var i = 0; i < me.environment.items.length; i++) {
            var it = me.environment.items[i];
            if (it.path === "city/shugu") { npc = it; break; }
        }
    }
    if (!npc) return me.notify("这里没有书估。砂城的破局里坐着一个。");

    arg = (arg || "").trim();
    if (!arg) {
        var names = [];
        for (var k in SHU) names.push(k);
        return me.notify("<hiy>书估头也不抬：「看哪一摊？" + names.join("、") + "。」</hiy>\n"
            + "<wht>说 maishu 剑 这样，看那一摊的书单；说 maishu 断流十三剑 就直接买。</wht>");
    }

    // 先当中文枢名
    if (SHU[arg]) {
        var base = SHU[arg];
        var list = [];
        for (var id in WORLD.SKILLS) {
            var sk = WORLD.SKILLS[id];
            if (!sk || sk.type !== SKILL_TYPES.SKILL) continue;
            if (!sk.can_enables || sk.can_enables.indexOf(base) < 0) continue;
            list.push(sk);
        }
        if (!list.length) return me.notify("这一摊是空的。");
        list.sort(function (a, b) { return a.grade - b.grade; });
        var out = ["<hiy>书估把" + arg + "那一摊推过来：</hiy>"];
        var cur = -1;
        for (var j = 0; j < list.length; j++) {
            var s2 = list[j];
            if (s2.grade !== cur) {
                cur = s2.grade;
                out.push("\n<wht>第 " + (cur + 1) + " 档</wht>");
            }
            // 只报能买的价钱，买不起的照样列，让玩家知道差多少
            out.push("  " + s2.color_name + " " + price(s2.grade) + " 潜能");
        }
        return me.notify(out.join(""));
    }

    // 再当书 id 或书名
    var target = null;
    for (var sid in WORLD.SKILLS) {
        var s3 = WORLD.SKILLS[sid];
        if (!s3 || s3.type !== SKILL_TYPES.SKILL) continue;
        if (sid === arg || s3.name === arg) { target = s3; break; }
    }
    if (!target) return me.notify("书估摇头：「没这号字。」");
    if (me.skills && me.skills[target.id]) return me.notify("这本你已经会了。");
    var cost = price(target.grade);
    if ((me.pot || 0) < cost) {
        return me.notify("<wht>书估把册子往回一收：要 " + cost + " 潜能，你差 "
            + (cost - (me.pot || 0)) + "。潜能在历练里攒。</wht>");
    }
    var book = OBJ.CREATE("book/book#" + target.id, 1);
    if (!book) return me.notify("这本还没抄出来。");
    me.pot -= cost;
    me.add_obj(book);
    me.set_temp("maishu_n", me.query_temp("maishu_n", 0) + 1);
    me.send_room("$N从书估那里换了一页" + book.color_name + "。", npc);
    return me.notify("<hig>你用 " + cost + " 潜能换到 " + book.color_name + "。</hig>");
};
