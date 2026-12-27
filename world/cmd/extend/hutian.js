/* 壶天（v1.3）：芥子洞府 · 灵田。
   用法：
     hutian                        看洞府（壤力 / 地块 / 今日地气 / 种市七味）
     hutian kai                    开垦下一块地（灵石 + 玄晶，须壤力铺路）
     hutian pei                    培土（壤力 +1：玄晶 + 累计收成）
     hutian mai <灵种> [数量]       种市买种（灵石）
     hutian zhong <地块> <灵种>     播种
     hutian shui <地块>             照料（要应时：第 k 回在生长期 k/(care+1) 之后）
     hutian shou <地块>             收获（熟后至过熟宽限之内）
     hutian qing <地块>             拔除（腾地，不返种子）
     hutian jia <地块> <接穗>       嫁接（v1.5）：把另一味芽片嵌进正在长的砧木，一株两味、主穗并收 */
this.inherits(COMMAND);
this.command = "hutian";
this.allow_state = true;
this.allow_busy = true;
this.allow_fight = false;

this.enter = function (me, arg) {
    var H = WORLD.HUTIAN;
    if (!H) { me.notify("壶天尚未现世。"); return; }
    var str = String(arg || "").trim();
    if (!str) return this.show(me);
    var parts = str.split(/\s+/);
    var op = parts[0];
    /* 注意：enter 不能返回 false——引擎会把 false 当「没这个指令」再吐一句「什么？」。
       所以各分支只调用、不把 H.* 的成败布尔值往外传。 */
    if (op === "kai" || op === "垦" || op === "开垦") { H.kai(me); return; }
    if (op === "pei" || op === "培" || op === "培土") { H.pei(me); return; }
    if (op === "mai" || op === "买" || op === "购") {
        if (!parts[1]) { me.notify("<hik>要买哪一味？例：hutian mai 忘忧草 3（种子按粒计价，可堆叠）。</hik>"); return; }
        H.buy(me, parts[1], parts[2]); return;
    }
    if (op === "zhong" || op === "种" || op === "播") {
        if (!parts[1] || !parts[2]) { me.notify("<hik>用法：hutian zhong <地块> <灵种>，例：hutian zhong 1 玉髓稻。</hik>"); return; }
        H.plant(me, parts[1], parts[2]); return;
    }
    if (op === "shui" || op === "浇" || op === "水" || op === "照料") {
        if (!parts[1]) { me.notify("<hik>照料哪一块？例：hutian shui 1。</hik>"); return; }
        H.care(me, parts[1]); return;
    }
    if (op === "shou" || op === "收" || op === "收成") {
        if (!parts[1]) { me.notify("<hik>收哪一块？例：hutian shou 1。</hik>"); return; }
        H.harvest(me, parts[1]); return;
    }
    if (op === "qing" || op === "清" || op === "拔" || op === "除") {
        if (!parts[1]) { me.notify("<hik>拔哪一块？例：hutian qing 1。</hik>"); return; }
        H.clear(me, parts[1]); return;
    }
    if (op === "jia" || op === "jie" || op === "接" || op === "嫁" || op === "嫁接") {
        if (!parts[1] || !parts[2]) { me.notify("<hik>用法：hutian jia <地块> <接穗>，例：hutian jia 1 石乳芝（把石乳芝的芽片接到第 1 块的砧木上，耗 1 粒石乳芝籽）。</hik>"); return; }
        H.jia(me, parts[1], parts[2]); return;
    }
    me.notify("<hik>壶天不识「" + op + "」。可用的子令：kai 开垦 · pei 培土 · mai 买种 · zhong 播种 · shui 照料 · shou 收获 · qing 拔除 · jia 嫁接。</hik>");
};

this.plotLine = function (me, H, i, now, soil) {
    var st = H.stateOf(me, i, now);
    if (!st) return "<wht>〔第 " + (i + 1) + " 块〕空</wht>";
    var seed = st.seed;
    var nm = st.g ? (seed.name + " ⊕ " + st.g.name) : seed.name;
    var caret = st.care ? "（照料 " + st.c + "/" + st.care + "）" : "（不必照料）";
    if (st.st === "grow") {
        var tip = "";
        if (st.care && st.c < st.care) {
            var dueAt = H.careAtG(seed, st.soil, st.g, st.c + 1);
            if (now - st.t >= dueAt) tip = "　<hig>──该照料了（hutian shui " + (i + 1) + "）</hig>";
            else tip = "　<wht>下回照料在播种后 " + H.fmtSpan(dueAt) + "</wht>";
        }
        var ghint = "";
        if (!st.g && now - st.t >= Math.round(H.growMs(seed, st.soil) * H.GRAFT_AT)) {
            ghint = "　<hiy>可嫁接（hutian jia " + (i + 1) + " <接穗>）</hiy>";
        }
        return "<wht>〔第 " + (i + 1) + " 块〕" + nm + " · 生长中 · 还差 " + H.fmtSpan(st.left) + "</wht>" + caret + tip + ghint;
    }
    if (st.st === "ripe") {
        return "<hig>〔第 " + (i + 1) + " 块〕" + nm + " · 已熟可收（已过 " + H.fmtSpan(st.over) + "，再过 " + H.fmtSpan(st.grace) + " 就老了）</hig>" + caret;
    }
    return "<hik>〔第 " + (i + 1) + " 块〕" + nm + " · 已枯（过熟 " + H.fmtSpan(st.over - seed.keep * 60000) + "）——hutian qing " + (i + 1) + " 拔了</hik>";
};

this.show = function (me) {
    var H = WORLD.HUTIAN;
    if (!H) return me.notify("壶天尚未现世。");
    var lines = [];
    lines.push("<hig>—— 壶天 · 芥子洞府 ——</hig>");
    if (!H.opened(me)) {
        lines.push("<wht>" + H.INTRO + "</wht>");
        lines.push("<hik>壶天未启：须道行满 " + H.MIN_LEVEL + " 级，那半只葫芦才肯认主。（你如今 " + (me.level || 0) + " 级）</hik>");
        for (var k = 0; k < lines.length; k++) me.notify(lines[k]);
        return;
    }
    var soil = H.soil(me), plots = H.plots(me), harv = H.harv(me), now = Date.now();
    var tid = H.todayId();
    lines.push("<wht>壤力：" + H.SOIL_NAMES[soil] + "（" + soil + " 阶，熟时 −" + (H.SOIL_TIME * soil) + "%）　地：" + plots + "/" + H.MAX_PLOT + " 块　累计收成：" + harv + " 次</wht>");
    lines.push("<hiy>今日地气：" + H.byId(tid).name + "（今日收它，另得玄晶 ×" + H.DIQI + "）</hiy>");
    lines.push("");
    for (var i = 0; i < plots; i++) lines.push(this.plotLine(me, H, i, now, soil));
    lines.push("");
    lines.push("<hiy>种市 · 七味灵植</hiy>");
    for (var s = 0; s < H.SEEDS.length; s++) {
        var sd = H.SEEDS[s];
        var own = H.cnt(me, "seed/" + sd.id);
        var gm = H.growMins(sd, soil);
        lines.push(" " + (s + 1) + ". <wht>" + sd.name + " " + sd.grade + "</wht>　熟时 " + sd.mins + " 分" + (gm !== sd.mins ? "（此地 " + gm + " 分）" : "")
            + "　须" + H.SOIL_NAMES[sd.soil] + "　种价 " + sd.price + " 灵石　照料 " + sd.care + " 回　身上 " + own
            + (sd.id === tid ? "　<hiy>地气</hiy>" : ""));
        lines.push("    <hik>" + sd.brief + "</hik>　→ " + sd.yieldText);
    }
    lines.push("");
    /* 开垦 */
    if (plots >= H.MAX_PLOT) lines.push("<wht>开垦：六块地已满。</wht>");
    else {
        var pc = H.PLOT_COST[plots - 1];
        lines.push("<wht>开垦：下块（第 " + (plots + 1) + " 块）要 " + pc.money + " 灵石" + (pc.xj ? " ＋ 玄晶 " + pc.xj : "") + (pc.soil ? "，须壤力 ≥ " + pc.soil + "（" + H.SOIL_NAMES[pc.soil] + "）" : "") + "</wht>");
    }
    /* 培土 */
    if (soil >= H.SOIL_NAMES.length - 1) lines.push("<wht>培土：已是仙壤，无以复加。</wht>");
    else lines.push("<wht>培土：下一阶「" + H.SOIL_NAMES[soil + 1] + "」要 玄晶 " + H.SOIL_COST[soil] + " ＋ 累计收成 " + H.SOIL_HARV[soil] + " 次（现 " + harv + " 次）</wht>");
    lines.push("<wht>嫁接：</wht>hutian jia <地块> <接穗>　砧木须在生长中、熟时过了四分之一（砧木抽节），耗 1 粒接穗籽（须壤力足、不能与砧木同一味），一株只接一穗。");
    lines.push("<wht>　　　</wht>接活之后：熟时 = 砧木熟时 ＋ 接穗熟时的一半；照料 = 砧木回 ＋ 接穗回（两套工夫各做各的）；收成时两味并收（各按自己那一份照料算）。");
    lines.push("<wht>双全：</wht>嫁接株的砧木、接穗两套照料都做足 → 另得玄晶 ×" + H.TWIN_XJ + "。　<wht>田录：</wht>嫁接收成 " + H.graftCnt(me) + " 次 · 双全 " + H.twinCnt(me) + " 次");
    lines.push("<wht>用法：</wht>hutian kai 开垦｜pei 培土｜mai <灵种> [数量]｜zhong <地块> <灵种>｜shui <地块> 照料｜shou <地块> 收获｜qing <地块> 拔除｜jia <地块> <接穗> 嫁接");
    lines.push("<hik>壶天里的时辰按真实时刻走：退出去再回来，该熟的自熟，该老的也自老。熟透忘了收，过熟宽限一过就枯了。</hik>");
    for (var q = 0; q < lines.length; q++) me.notify(lines[q]);
};