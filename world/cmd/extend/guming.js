/* 骨铭（v1.4）：装备词条——铭槽 / 洗骨 / 定铭 / 铭意共鸣。
   用法：
     guming                               看骨铭全谱（三脉二十三铭 / 槽位 / 价目 / 共鸣）
     guming <装备>                        看一件装备的铭槽与当前词条
     guming xi <装备> [锁槽…]              洗骨：重刻未锁的槽（耗玄晶，锁 n 槽 ×(1+n)）
     guming ding <装备> <槽号> <词条>       定铭：把指定槽刻成指定词条（耗玄晶 ×5） */
this.inherits(COMMAND);
this.command = "guming";
this.allow_state = true;
this.allow_busy = true;
this.allow_fight = false;

this.enter = function (me, arg) {
    var G = WORLD.GUMING;
    if (!G) { me.notify("骨铭尚未现世。"); return; }
    var str = String(arg || "").trim();
    if (!str) return this.show(me);
    var parts = str.split(/\s+/);
    var op = parts[0];
    /* 注意：enter 不把布尔值往外传（引擎把 false 当作「没这个指令」会再吐一句「什么？」） */
    if (op === "xi" || op === "洗" || op === "洗骨") {
        if (!parts[1]) { me.notify("<hik>要洗哪件装备？例：guming xi 白露薄刀（全洗），或 guming xi 白露薄刀 1（锁住第一槽）。</hik>"); return; }
        var obj = this.findEquip(me, parts[1]);
        if (!obj) { me.notify("<hik>洗骨找不着「" + parts[1] + "」——先把那件装备穿上或放进背包。</hik>"); return; }
        G.xi(me, obj, parts.slice(2));
        return;
    }
    if (op === "ding" || op === "定" || op === "定铭") {
        if (!parts[1]) { me.notify("<hik>要定哪件装备？例：guming ding 白露薄刀 2 破锋。</hik>"); return; }
        var o2 = this.findEquip(me, parts[1]);
        if (!o2) { me.notify("<hik>定铭无从下手：行囊与身上都寻不见「" + parts[1] + "」。</hik>"); return; }
        if (!parts[2] || !parts[3]) { me.notify("<hik>用法：guming ding <装备> <槽号> <词条>，例：guming ding 白露薄刀 2 破锋。</hik>"); return; }
        G.ding(me, o2, parts[2], parts.slice(3).join(" "));
        return;
    }
    var o3 = this.findEquip(me, str);
    if (!o3) {
        me.notify("<hik>骨铭只认子令 xi（洗骨）/ ding（定铭），或一件装备的名字；「" + str + "」都不是。</hik>");
        return;
    }
    this.detail(me, o3);
};

/* 找一件「身上」的装备：已穿戴的优先，其次背包；先认 id / 全名，再认包含 */
this.findEquip = function (me, key) {
    var list = [];
    var i;
    if (me.equipment) for (i = 0; i < me.equipment.length; i++) if (me.equipment[i]) list.push(me.equipment[i]);
    if (me.items) for (i = 0; i < me.items.length; i++) if (me.items[i] && me.items[i].is_equipment) list.push(me.items[i]);
    for (i = 0; i < list.length; i++) if (list[i].id === key || list[i].name === key) return list[i];
    for (i = 0; i < list.length; i++) if (list[i].name && list[i].name.indexOf(key) >= 0) return list[i];
    return null;
};

this.show = function (me) {
    var G = WORLD.GUMING;
    var lines = [];
    var i, j;
    lines.push("<hiy>—— 骨铭 · 器物骨上的一句 ——</hiy>");
    lines.push("<wht>铸器的人收锤之前，常在器身看不见的地方留一句话。它不显于外，却跟着器物一辈子——绿品凡器骨头太软，承不住；蓝品起，一件器物便有了自己的骨铭。</wht>");
    lines.push("<wht>铭槽：</wht>蓝 1 · 金 1 · 紫 2 · 橙 2 · 红 3；<hiy>精炼 ≥ " + G.REFINE_LV + " 再 +1 槽</hiy>（至多 " + G.MAX_SLOT + " 槽）。洗骨 / 定铭只认当下槽数，精炼退回时多出的槽暂不生效。");
    lines.push("<wht>洗骨：</wht>guming xi <装备> [锁槽…]　重刻未锁的槽，耗玄晶 " + G.BASE[2] + "（蓝）/ " + G.BASE[3] + "（金）/ " + G.BASE[4] + "（紫）/ " + G.BASE[5] + "（橙）/ " + G.BASE[6] + "（红）；锁 n 槽 ×(1+n)，至多锁 " + G.LOCK_MAX + " 槽。同一件上词条不重。");
    lines.push("<wht>定铭：</wht>guming ding <装备> <槽号> <词条>　直接把一槽刻成指定词条，耗玄晶 = 洗骨底价 × " + G.DING_MUL + "（蓝 " + (G.BASE[2] * G.DING_MUL) + " / 金 " + (G.BASE[3] * G.DING_MUL) + " / 紫 " + (G.BASE[4] * G.DING_MUL) + " / 橙 " + (G.BASE[5] * G.DING_MUL) + " / 红 " + (G.BASE[6] * G.DING_MUL) + "）。");
    lines.push("<wht>共鸣：</wht>一件之上同脉 2 / 3 / 4 条 → 该脉每条 ×" + G.MUL[2] + " / ×" + G.MUL[3] + " / ×" + G.MUL[4] + "（四舍五入到整数百分比）。");
    for (j = 0; j < G.CLS_ORDER.length; j++) {
        var cls = G.CLS_ORDER[j];
        lines.push("");
        lines.push("<hiy>〔" + G.CLS[cls] + "〕</hiy>");
        for (i = 0; i < G.AFFIX.length; i++) {
            var a = G.AFFIX[i];
            if (a.cls !== cls) continue;
            lines.push("　<wht>" + a.name + "</wht>（" + a.id + "）　" + G.KEY_NAME[a.key] + (G.KEY_MINUS[a.key] ? " −" : " +") + a.vals.join("/") + "%（蓝→红）");
        }
    }
    lines.push("");
    lines.push("<wht>手边的铭一眼（已穿戴）：</wht>");
    var any = false;
    if (me.equipment) {
        for (i = 0; i < me.equipment.length; i++) {
            var eq = me.equipment[i];
            if (!eq || !eq.is_equipment) continue;
            var sl = G.slots(eq);
            if (!sl) continue;
            any = true;
            var arr = G.list(eq);
            var names = [];
            for (var k = 0; k < arr.length; k++) names.push(arr[k] ? arr[k].name : "未刻");
            var rs = G.resLines(eq);
            lines.push("　" + eq.name + "　" + sl + " 槽：" + names.join(" · ") + (rs.length ? "　<hiy>" + rs.join(" ") + "</hiy>" : ""));
        }
    }
    if (!any) lines.push("<wht>　身无承铭之器（蓝品及以上装备才承骨铭）。</wht>");
    lines.push("<wht>看法：</wht>guming <装备> 看一件的铭槽与铭辞；guming xi <装备> [锁槽…] 洗骨；guming ding <装备> <槽号> <词条> 定铭。");
    for (i = 0; i < lines.length; i++) me.notify(lines[i]);
};

this.detail = function (me, obj) {
    var G = WORLD.GUMING;
    var lines = [];
    var i;
    lines.push("<hiy>—— 骨铭 · " + obj.name + " ——</hiy>");
    var slots = G.slots(obj);
    if (!slots) {
        lines.push("<hik>这件器物不承骨铭（绿品凡器无铭槽；或此器封印了精炼 / 骨铭）。</hik>");
        for (i = 0; i < lines.length; i++) me.notify(lines[i]);
        return;
    }
    var arr = G.list(obj);
    var filled = 0;
    for (i = 0; i < arr.length; i++) if (arr[i]) filled++;
    lines.push("<wht>品阶：" + ["", "绿", "蓝", "金", "紫", "橙", "红"][obj.grade] + "品　精炼：" + (obj.level || 0) + " 级　铭槽：" + filled + "/" + slots + "</wht>");
    for (i = 0; i < slots; i++) {
        lines.push(G.line(obj, i));
        if (arr[i]) lines.push("<hik>　　“" + arr[i].line + "”</hik>");
    }
    var rs = G.resLines(obj);
    if (rs.length) for (i = 0; i < rs.length; i++) lines.push("<hiy>" + rs[i] + "</hiy>");
    else if (slots >= 2) lines.push("<wht>共鸣：眼下未成（同脉 2 条 ×" + G.MUL[2] + " · 3 条 ×" + G.MUL[3] + " · 4 条 ×" + G.MUL[4] + "）</wht>");
    var price = "洗骨 " + G.BASE[obj.grade] + " 玄晶（锁 1 槽 " + G.cost(obj, 1) + " · 锁 2 槽 " + G.cost(obj, 2) + " · 锁 3 槽 " + G.cost(obj, 3) + "）　定铭 " + G.dingCost(obj) + " 玄晶";
    lines.push("<wht>" + price + "</wht>");
    lines.push("<wht>用法：</wht>guming xi " + obj.name + " ｜ guming xi " + obj.name + " 1（锁第一槽）｜ guming ding " + obj.name + " 2 破锋");
    for (i = 0; i < lines.length; i++) me.notify(lines[i]);
};