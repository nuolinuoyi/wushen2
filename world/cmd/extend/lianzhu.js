/* 连珠（v1.0）：招式相衔的图鉴。
   用法：lianzhu 查看全表；lianzhu <序号|名> 看一条的缘起与效果。 */
this.inherits(COMMAND);
this.command = "lianzhu";
this.allow_state = true;
this.allow_busy = true;

this.enter = function (me, arg) {
    var L = WORLD.LIANZHU;
    if (!L) return me.notify("连珠尚未现世。");
    var word = String(arg || "").trim();
    if (!word) return this.show(me);
    var c = null;
    var n = parseInt(word);
    if (n > 0) c = L.COMBOS[n - 1];
    if (!c) c = L.byId[word];
    if (!c) {
        for (var i = 0; i < L.COMBOS.length; i++) {
            if (L.COMBOS[i].name === word) { c = L.COMBOS[i]; break; }
        }
    }
    if (!c) return me.notify("<wht>用法：</wht>lianzhu 查看全表 ｜ lianzhu <1–" + L.COMBOS.length + " 或名> 看一条。");
    return this.detail(me, c);
};

this.detail = function (me, c) {
    var L = WORLD.LIANZHU;
    var ok = !!me.query_temp("lz_ok_" + c.id, 0);
    me.notify("<hig>—— 连珠·" + c.no + "「" + c.name + "」" + (ok ? "（已串）" : "（未串）") + " ——</hig>");
    me.notify("<wht>起手续招：</wht>" + c.hubs);
    me.notify("<wht>窗口：</wht>" + (c.win / 1000) + " 秒内接上；同一条 " + (c.cd / 1000) + " 秒内不再生。");
    me.notify("<wht>缘起：</wht>" + c.why);
    me.notify("<wht>承接：</wht>" + c.eff);
    if (!ok) me.notify("<wht>还没串过这一条——先学这两门功夫，再把它们各自装备在不同的武枢上。</wht>");
};

this.show = function (me) {
    var L = WORLD.LIANZHU;
    var lines = [];
    lines.push("<hig>—— 连珠·招式相衔 ——</hig>");
    lines.push("珠子单看都不稀奇，串起来才是一挂。在窗口内先使起手式、再使续招，若这两式之间真有可接之处，便生出一记【承接】。十五秒内串起三珠，可引【连珠三叠】：绝招威能 +12%、攻击 +6%，持续 12 秒。");
    var lastTier = 0;
    var done = L.doneCount(me);
    for (var i = 0; i < L.COMBOS.length; i++) {
        var c = L.COMBOS[i];
        if (c.tier !== lastTier) {
            lastTier = c.tier;
            lines.push("");
            lines.push("<hiy>〔" + L.TIER[c.tier] + "〕</hiy>");
        }
        var ok = !!me.query_temp("lz_ok_" + c.id, 0);
        lines.push("[" + c.no + "] " + (ok ? "<hig>" + c.name + "</hig>" : "<wht>" + c.name + "</wht>")
            + "　" + c.hubs + "　<wht>" + c.gist + " · " + (c.win / 1000) + "秒</wht>");
    }
    lines.push("");
    lines.push("已串 " + done + "/" + L.COMBOS.length + "　连珠印：" + me.query_temp("lz_zhu", 0) + "/3");
    lines.push("<wht>里程碑：</wht>串成 5 / 10 / 15 / 22 式各有赏格，二十二式齐备得称号「连珠成串」。");
    lines.push("<wht>用法：</wht>lianzhu 查看 ｜ lianzhu <序号> 看一条的缘起与承接。跨武枢的两门功夫要各自装在对应武枢上（enable），战时不能换。");
    for (var j = 0; j < lines.length; j++) me.notify(lines[j]);
};
