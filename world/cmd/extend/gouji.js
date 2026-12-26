/* 玄枢盘（v0.8）：武道构筑盘。gouji 查看 / gouji ke <武枢> 铭刻 / gouji put <位> <武枢> 入盘 / gouji off <位> 卸下 */
this.inherits(COMMAND);
this.command = "gouji";
this.allow_state = true;
this.allow_fight = false;
this.allow_busy = true;

function gj_resolve(word) {
    if (!word) return null;
    var HUBS = WORLD.GOUJI.HUBS;
    word = String(word).trim();
    if (HUBS[word]) return word;
    for (var k in HUBS) {
        if (HUBS[k].name === word || HUBS[k].name === word + "印") return k;
    }
    if (typeof SKILL !== "undefined" && SKILL.get) {
        for (var k2 in HUBS) {
            var sk = SKILL.get(k2);
            if (sk && sk.name === word) return k2;
        }
    }
    return null;
}

function gj_slot_no(word) {
    var w = String(word || "").trim();
    if (/^[123]$/.test(w)) return parseInt(w);
    var map = { "天": 1, "地": 2, "人": 3, "天枢": 1, "地枢": 2, "人枢": 3, "天枢位": 1, "地枢位": 2, "人枢位": 3 };
    return map[w] || 0;
}

this.enter = function (me, arg) {
    var G = WORLD.GOUJI;
    if (!G) return me.notify("玄枢盘尚未现世。");
    var parts = String(arg || "").trim().split(/\s+/).filter(function (x) { return !!x; });
    var sub = parts[0] || "";
    if (sub === "ke" || sub === "铭刻") return this.do_ke(me, parts[1]);
    if (sub === "put" || sub === "安" || sub === "置") return this.do_put(me, parts[1], parts[2]);
    if (sub === "off" || sub === "卸") return this.do_off(me, parts[1]);
    if (sub === "" || sub === "看" || sub === "board") return this.show(me);
    return me.notify("<wht>玄枢盘用法：</wht>gouji 查看 ｜ gouji ke <武枢> 以 1 悟道点铭刻枢印 ｜ gouji put <1|2|3> <武枢> 入盘 ｜ gouji off <1|2|3> 卸下。");
};

this.show = function (me) {
    var G = WORLD.GOUJI;
    var pt = me.query_temp("wudao_pt", 0);
    var lines = [];
    lines.push("<hig>—— 玄枢盘 ——</hig>");
    lines.push("未用的悟道点：<hig>" + pt + "</hig>　（铭刻一枚枢印耗 1 点，一经铭刻不可退）");
    // 枢印一览
    var seal_line = [];
    for (var k in G.HUBS) {
        var h = G.HUBS[k];
        var marked = me.query_temp("gj_mark_" + k, 0) > 0;
        seal_line.push((marked ? "<hig>" + h.name + "✓</hig>" : "<wht>" + h.name + "·未铭</wht>") + "(" + G.CLS_NAME[h.cls] + ")");
    }
    lines.push("十一枢印：" + seal_line.join(" "));
    // 三槽
    for (var i = 0; i < G.SLOTS.length; i++) {
        var sl = G.SLOTS[i];
        var hub = G.slotOf(me, sl.i);
        var need = (me.level || 0) >= sl.need;
        if (hub) {
            var seal = G.HUBS[hub];
            var native = G.isNative(me, hub);
            var baseStr = [];
            for (var pk in seal.base) baseStr.push((G.PROP_NAME[pk] || pk) + "+" + (seal.base[pk] * (native ? 2 : 1)) + "%" + (native ? "(本命×2)" : ""));
            lines.push("<hiy>" + sl.name + "</hiy>（" + sl.need + "级启）：<hic>" + seal.name + "</hic>·" + G.CLS_NAME[seal.cls] + "　" + baseStr.join("、"));
        } else {
            lines.push("<hiy>" + sl.name + "</hiy>（" + sl.need + "级启）：" + (need ? "<wht>空（gouji put " + sl.i + " <武枢> 入盘）</wht>" : "<dim>未启（" + (sl.need - (me.level || 0)) + " 级后开启）</dim>"));
        }
    }
    // 共鸣
    var syn = G.synergies(me);
    if (syn.length) {
        for (var s = 0; s < syn.length; s++) lines.push("<hiz>共鸣·" + syn[s].name + "</hiz>（" + syn[s].where + "）：" + syn[s].desc);
    } else {
        lines.push("<wht>共鸣：盘上尚无相邻同系或三才之势。</wht>");
    }
    // 合计
    var tot = G.totalProps(me);
    var totStr = [];
    for (var tk in tot) if (tot[tk]) totStr.push((G.PROP_NAME[tk] || tk) + " +" + tot[tk] + "%");
    lines.push("<hig>盘面加成合计：</hig>" + (totStr.length ? totStr.join("、") : "无"));
    lines.push("<wht>本命共鸣：某个武枢上正挂着已习得的武学（sk <武学> <武枢>）时，该枢印基础加成翻倍。</wht>");
    for (var j = 0; j < lines.length; j++) me.notify(lines[j]);
};

this.do_ke = function (me, word) {
    var hub = gj_resolve(word);
    if (!hub) return me.notify("请指定要铭刻的武枢（如：gouji ke sword，或 gouji ke 剑诀）。");
    if (me.query_temp("gj_mark_" + hub, 0) > 0) return me.notify("「" + WORLD.GOUJI.HUBS[hub].name + "」早已铭刻在盘上。");
    if ((me.query_temp("wudao_pt", 0) || 0) < 1) return me.notify("<hiy>悟道点不足</hiy>：铭刻一枚枢印需 1 点悟道点。");
    me.add_temp("wudao_pt", -1);
    me.set_temp("gj_mark_" + hub, 1);
    me.notify("<hig>你以一点悟道，在玄枢盘上刻下「" + WORLD.GOUJI.HUBS[hub].name + "」。</hig>" + WORLD.GOUJI.HUBS[hub].desc + "　（余 " + me.query_temp("wudao_pt", 0) + " 点）");
};

this.do_put = function (me, slotWord, hubWord) {
    var G = WORLD.GOUJI;
    var idx = gj_slot_no(slotWord);
    var hub = gj_resolve(hubWord);
    if (!idx) return me.notify("用法：gouji put <1|2|3> <武枢>（1=天枢位 2=地枢位 3=人枢位）。");
    if (!hub) return me.notify("未识得这个武枢，可先 gouji 查看十一枢印之名。");
    var sl = G.SLOTS[idx - 1];
    if ((me.level || 0) < sl.need) return me.notify("<hiy>" + sl.name + "尚未开启</hiy>：须道行达到 " + sl.need + " 级。");
    if (me.query_temp("gj_mark_" + hub, 0) <= 0) return me.notify("「" + G.HUBS[hub].name + "」尚未铭刻，先以 gouji ke 铭刻。");
    for (var i = 1; i <= 3; i++) {
        if (i !== idx && G.slotOf(me, i) === hub) return me.notify("「" + G.HUBS[hub].name + "」已在" + G.SLOTS[i - 1].name + "上，若要挪位请先卸下。");
    }
    var old = G.slotOf(me, idx);
    me.set_temp(G.KEY_SLOT(idx), hub);
    me.recount();
    var msg = "<hig>你将「" + G.HUBS[hub].name + "」安入" + sl.name + "。</hig>" + (old && old !== hub ? "（" + G.HUBS[old].name + "被换下）" : "");
    if (G.isNative(me, hub)) msg += "　本命相契，印力倍增！";
    me.notify(msg);
    var syn = G.synergies(me);
    if (syn.length) me.notify("<hiz>盘上响起共鸣：</hiz>" + syn.map(function (s) { return s.name + "（" + s.desc + "）"; }).join("；"));
};

this.do_off = function (me, slotWord) {
    var G = WORLD.GOUJI;
    var idx = gj_slot_no(slotWord);
    if (!idx) return me.notify("用法：gouji off <1|2|3>。");
    var old = G.slotOf(me, idx);
    if (!old) return me.notify(G.SLOTS[idx - 1].name + "上本无一印。");
    me.remove_temp(G.KEY_SLOT(idx));
    me.recount();
    me.notify("<wht>你从" + G.SLOTS[idx - 1].name + "上卸下了「" + G.HUBS[old].name + "」，枢印仍留在盘上，随时可再入位。</wht>");
};