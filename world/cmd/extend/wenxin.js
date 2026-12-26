/* 问心三变（v0.8）：已通过的问心节点可换一种问法再问一次。
   用法：wenxin 查看；wenxin <逆澜|照影|噬心> [节点等级]（可简写 ni/zhao/shi）。 */
this.inherits(COMMAND);
this.command = "wenxin";
this.allow_state = true;
this.allow_fight = false;

var WX_KEYS = {
    ni: "ni", "逆澜": "ni", "逆": "ni", "疾": "ni",
    zhao: "zhao", "照影": "zhao", "照": "zhao", "反": "zhao",
    shi: "shi", "噬心": "shi", "噬": "shi", "吞": "shi"
};

function wx_variant_desc() {
    return [
        ["ni", "逆澜·疾", "心魔出手如骤雨：气血薄三分，攻速与伤害俱增。"],
        ["zhao", "照影·反", "心魔身披镜光：防御更厚，所受伤害反震回你身上。"],
        ["shi", "噬心·吞", "心魔嗜血：气血更厚，每次命中都从你身上夺血自补。"]
    ];
}

this.enter = function (me, arg) {
    var BAL = WORLD.BAL;
    var parts = String(arg || "").trim().split(/\s+/).filter(function (x) { return !!x; });
    // 找已通过的最高问心节点
    var top = 0;
    for (var i = 0; i < BAL.tupoNodes.length; i++) {
        var n = BAL.tupoNodes[i];
        if (me.query_temp("tupo_ok_" + n, 0)) top = n;
    }
    if (!parts.length || parts[0] === "看" || parts[0] === "list") return this.show(me, top);
    var variant = WX_KEYS[parts[0]];
    if (!variant) return me.notify("<wht>用法：</wht>wenxin 查看 ｜ wenxin <逆澜|照影|噬心> [节点等级]。三变为：逆澜、照影、噬心。");
    var node = parts[1] ? parseInt(parts[1]) : top;
    if (!node || BAL.tupoNodes.indexOf(node) < 0) return me.notify("问心节点须为 " + BAL.tupoNodes.join("、") + " 之一。");
    if (!me.query_temp("tupo_ok_" + node, 0)) return me.notify("你尚未通过 " + node + " 级的问心试炼，那一问还未答完，谈不上换问法。");
    if (me.query_temp("wx_ok_" + node + "_" + variant, 0)) {
        var vn = { ni: "逆澜", zhao: "照影", shi: "噬心" }[variant];
        return me.notify("「" + vn + "」这一问在 " + node + " 级你已经参过了，心魔不再换这一副脾气。");
    }
    if (!me.environment) return;
    if (me.environment.path !== "qingwu/kouxuantai") return me.notify("问心三变须回到青芜镇的叩玄台开启。石纹在这里，别处没有。");
    if (me.hp < me.max_hp * 0.5) return me.notify("你气息虚浮，伤痕还没养回去。这副模样去问心，问不出答案——先回去把血养足。");
    var base = ROOM.Get("tupo/tai");
    if (!base) return me.notify("问心台此刻被云雾锁住，请稍后再试。");
    var owner = me.query_teamid() + "wx";
    var old = base.query_copy(owner);
    if (old) old.clear_by_area(old.parent, owner);
    var room = base.create_copy(owner, 0);
    if (!room) return me.notify("问心台此刻被云雾锁住，请稍后再试。");
    me.set_temp("wx_node", node);
    me.set_temp("wx_variant", variant);
    var label = { ni: "逆澜", zhao: "照影", shi: "噬心" }[variant];
    me.notify("<hiw>你重新踏上叩玄台。石纹亮起的方式与上回不同——雾里那道影子还没成形，先有声音传了出来。</hiw>");
    me.notify("<hir>【问心三变·" + label + "·" + node + "级】这一问换了个问法。连过三重心魔，方算参透此变。</hir>");
    me.moveto(room, "$N重踏石纹，身影没入叩玄台的雾气。", "$N踏过云纹，落在问心台上。");
    NPC.CREATE("npc/tupo/xinmo", room, function (o) {
        o.init_trial(node, 1, variant);
        room.item_changed(o, true);
    });
};

this.show = function (me, top) {
    var lines = [];
    lines.push("<hig>—— 问心三变 ——</hig>");
    lines.push("问心过了，心魔不散。它换一个问法再来问你一次。");
    var arr = wx_variant_desc();
    for (var i = 0; i < arr.length; i++) {
        lines.push("<hiy>" + arr[i][1] + "</hiy>：" + arr[i][2] + "　用法：wenxin " + arr[i][0] + " [节点等级]");
    }
    if (!top) {
        lines.push("<wht>你尚未通过任何问心节点，先到叩玄台 tupo 问过第一重再说。</wht>");
    } else {
        var done = 0, tot = 0;
        var detail = [];
        for (var j = 0; j < WORLD.BAL.tupoNodes.length; j++) {
            var n = WORLD.BAL.tupoNodes[j];
            if (!me.query_temp("tupo_ok_" + n, 0)) continue;
            var marks = [];
            for (var k = 0; k < arr.length; k++) {
                tot++;
                var ok = !!me.query_temp("wx_ok_" + n + "_" + arr[k][0], 0);
                if (ok) done++;
                marks.push((ok ? "<hig>✓</hig>" : "<wht>·</wht>"));
            }
            detail.push(n + ":" + marks.join(""));
        }
        lines.push("已通过的最高问心：<hig>" + top + "</hig> 级　（省略节点等级时默认以此节点开问）");
        lines.push("参透进度：" + done + " / " + tot + "　" + detail.join(" "));
        lines.push("<wht>每参透一个节点的一变，首通得 悟道点 +1、悟道石 +2、玄晶若干。</wht>");
    }
    for (var t = 0; t < lines.length; t++) me.notify(lines[t]);
};