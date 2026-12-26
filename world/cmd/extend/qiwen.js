/* 器纹（v1.1）：图鉴、铭刻与洗去。
   用法：
     qiwen                                看全谱（四类十八道，已得打 ✓）
     qiwen <序号|id|纹名>                  看一道的来历与效果
     qiwen ming <装备> <纹样>              把一片纹样铭上身上的装备（耗玄晶 600）
     qiwen xia <装备>                      把装备上的旧纹磨平（耗玄晶 300） */
this.inherits(COMMAND);
this.command = "qiwen";
this.allow_state = true;
this.allow_busy = true;
this.allow_fight = false;

this.enter = function (me, arg) {
    var Q = WORLD.QIWEN;
    if (!Q) return me.notify("器纹尚未现世。");
    var str = String(arg || "").trim();
    if (!str) return this.show(me);
    var parts = str.split(/\s+/);
    var op = parts[0];
    if (op === "ming" || op === "铭" || op === "刻") return this.ming(me, parts.slice(1));
    if (op === "xia" || op === "洗" || op === "磨") return this.xia(me, parts.slice(1));
    return this.detail(me, str);
};

/* 找一件「在身上」的装备：已穿戴的优先，其次背包；先认 id / 全名，再认包含 */
this.findEquip = function (me, key) {
    var list = [];
    var i;
    if (me.equipment) for (i = 0; i < me.equipment.length; i++) if (me.equipment[i]) list.push(me.equipment[i]);
    if (me.items) for (i = 0; i < me.items.length; i++) if (me.items[i] && me.items[i].is_equipment) list.push(me.items[i]);
    for (i = 0; i < list.length; i++) if (list[i].id === key || list[i].name === key) return list[i];
    for (i = 0; i < list.length; i++) if (list[i].name && list[i].name.indexOf(key) >= 0) return list[i];
    return null;
};

/* 找一片还在背包里的纹样：认 id、纹名、「空阙」或「空阙纹」 */
this.findWenItem = function (me, key) {
    var Q = WORLD.QIWEN;
    var i;
    if (!me.items) return null;
    for (i = 0; i < me.items.length; i++) {
        var it = me.items[i];
        if (!it || !it.qiwen || !Q.BY_ID[it.qiwen]) continue;
        var c = Q.BY_ID[it.qiwen];
        if (it.qiwen === key || it.name === key || c.name === key || c.name + "纹" === key) return it;
    }
    return null;
};

this.findWen = function (key) {
    var Q = WORLD.QIWEN;
    var k = String(key || "").trim();
    if (!k) return null;
    if (Q.BY_ID[k]) return Q.BY_ID[k];
    for (var i = 0; i < Q.LIST.length; i++) {
        var c = Q.LIST[i];
        if (c.name === k || c.name + "纹" === k) return c;
    }
    return null;
};

this.ming = function (me, args) {
    var Q = WORLD.QIWEN;
    if (!args.length) {
        me.notify("<wht>用法：</wht>qiwen ming <装备> <纹样>　例：qiwen ming 白露薄刀 空阙纹");
        me.notify("装备须在身上（穿戴中或背包里）；纹样 1 片，另耗玄晶 " + Q.PRICE + "。");
        return;
    }
    var equipKey = null, wenKey = null;
    if (args.length === 1) {
        // 只给了纹样：挑身上第一件还空着纹位的装备
        wenKey = args[0];
        var eqs = [];
        if (me.equipment) for (var i = 0; i < me.equipment.length; i++) if (me.equipment[i]) eqs.push(me.equipment[i]);
        for (var j = 0; j < eqs.length; j++) {
            if (!Q.wensOn(eqs[j])) { equipKey = eqs[j].name; break; }
        }
        if (!equipKey) return me.notify("<hik>身上没有空着纹位的装备——先 qiwen xia 洗一件，或指明装备名。</hik>");
    } else {
        // 两个词：认得出哪一个是纹样、哪一个是装备就行，顺序不限
        var a = args[0], b = args[1];
        if (this.findWen(a) && !this.findWen(b)) { wenKey = a; equipKey = b; }
        else if (this.findWen(b) && !this.findWen(a)) { wenKey = b; equipKey = a; }
        else { wenKey = b; equipKey = a; }
    }
    var c = this.findWen(wenKey);
    if (!c) return me.notify("<hik>没听说世上有「" + wenKey + "」这样一道纹。qiwen 可看全谱。</hik>");
    var equip = this.findEquip(me, equipKey);
    if (!equip) return me.notify("<hik>你身上找不到「" + equipKey + "」这件装备（qiwen ming 只认穿在身上或放在包里的装备）。</hik>");
    var had = Q.wensOn(equip);
    if (had === c.id) return me.notify("<hik>" + equip.name + "上已经承着「" + c.name + "」纹了。</hik>");
    if (had) return me.notify("<hik>" + equip.name + "的纹位已被「" + Q.BY_ID[had].name + "」占着——先 qiwen xia " + equip.name + " 磨平旧纹。</hik>");
    var piece = this.findWenItem(me, c.id);
    if (!piece) return me.notify("<hik>你包里没有「" + c.name + "纹」的纹样（得自 " + c.boss + " · " + c.fb + "）。</hik>");
    var coin = me.find_obj_bypath("st/xuanjing");
    var have = (coin && coin.count) || 0;
    if (have < Q.PRICE) return me.notify("<hik>玄晶不足：引纹入器要拿玄晶压一压（需 " + Q.PRICE + "，现有 " + have + "）。</hik>");

    me.remove_obj(piece, 1);
    me.remove_obj(coin, Q.PRICE);
    if (!equip.temp) equip.temp = {};
    equip.temp.qiwen = c.id;
    equip.json = null;
    if (!me.query_temp("qw_got_" + c.id, 0)) me.set_temp("qw_got_" + c.id, 1);

    me.notify("<hig>你把「" + c.name + "纹」按进" + equip.name + "的器身——纹路一亮，随即沉了进去。</hig>");
    me.notify("<wht>" + c.name + "纹：</wht>" + c.eff);
    me.notify("<wht>耗玄晶 " + Q.PRICE + "；器纹读的是当前穿在身上的装备，脱下来就哑，穿上去就应。已得 " + Q.gotCount(me) + "/" + Q.LIST.length + "。</wht>");
    Q.milestone(me);
    if (me.send_room) me.send_room("<hiy>$N低头在" + equip.name + "上描了描，器身微微一沉，像应了一声。</hiy>");
    return true;
};

this.xia = function (me, args) {
    var Q = WORLD.QIWEN;
    if (!args.length) return me.notify("<wht>用法：</wht>qiwen xia <装备>　（耗玄晶 " + Q.WIPE + "，磨平纹位；纹样不返）");
    var key = args.join(" ");
    var equip = this.findEquip(me, key);
    if (!equip) return me.notify("<hik>你身上找不到「" + key + "」这件装备。</hik>");
    var had = Q.wensOn(equip);
    if (!had) return me.notify("<hik>" + equip.name + "上本就没有纹。</hik>");
    var coin = me.find_obj_bypath("st/xuanjing");
    var have = (coin && coin.count) || 0;
    if (have < Q.WIPE) return me.notify("<hik>玄晶不足：磨平一道旧纹需 " + Q.WIPE + "，现有 " + have + "。</hik>");
    me.remove_obj(coin, Q.WIPE);
    if (equip.temp) { equip.temp.qiwen = null; delete equip.temp.qiwen; }
    equip.json = null;
    me.notify("<wht>玄晶磨过" + equip.name + "的器身，「" + Q.BY_ID[had].name + "」纹淡了下去，纹位空出来了。</wht>");
    if (me.send_room) me.send_room("<wht>$N拿玄晶在" + equip.name + "上细细磨过，什么痕迹也没留下。</wht>");
    return true;
};

this.detail = function (me, key) {
    var Q = WORLD.QIWEN;
    var c = this.findWen(key);
    if (!c) {
        var n = parseInt(key);
        if (n > 0) c = Q.LIST[n - 1];
    }
    if (!c) return me.notify("<wht>用法：</wht>qiwen 看全谱 ｜ qiwen <1–" + Q.LIST.length + " / id / 纹名> 看一道 ｜ qiwen ming <装备> <纹样> ｜ qiwen xia <装备>");
    var ok = !!me.query_temp("qw_got_" + c.id, 0);
    me.notify("<hig>—— 器纹·「" + c.name + "」　〔" + Q.CLS[c.cls] + "〕" + (ok ? "（已得）" : "（未得）") + " ——</hig>");
    me.notify("<wht>纹样：</wht>" + c.name + "纹　<wht>来源：</wht>" + c.boss + "（" + c.fb + "，" + c.band + " 级）");
    me.notify("<wht>缘起：</wht>" + c.why);
    me.notify("<wht>应声：</wht>" + c.eff);
    if (!ok) me.notify("<wht>尚未得手——去 " + c.fb + " 走一趟，那位首领会掉它的纹样。纹样可交易、可堆叠，一片只够铭一件。</wht>");
};

this.show = function (me) {
    var Q = WORLD.QIWEN;
    var i, j;
    var lines = [];
    lines.push("<hig>—— 器纹·器物之纹 ——</hig>");
    lines.push("器物记得打过它的人。一道纹只在某个时机应一声，应的是普通攻击（平砍），不吃绝招、不吃连珠——玄枢盘立身，连珠串招，器纹利刃。");
    var idx = 0;
    for (j = 0; j < Q.CLS_ORDER.length; j++) {
        var cls = Q.CLS_ORDER[j];
        lines.push("");
        lines.push("<hiy>〔" + Q.CLS[cls] + "〕</hiy>");
        for (i = 0; i < Q.LIST.length; i++) {
            var c = Q.LIST[i];
            if (c.cls !== cls) continue;
            idx++;
            var ok = !!me.query_temp("qw_got_" + c.id, 0);
            lines.push((ok ? "<hig>✓</hig>" : "　") + " [" + idx + "] " + (ok ? "<hig>" + c.name + "</hig>" : "<wht>" + c.name + "</wht>")
                + "　<wht>" + c.boss + " · " + c.band + " 级</wht>");
        }
    }
    lines.push("");
    lines.push("已得 " + Q.gotCount(me) + "/" + Q.LIST.length + "　当前身上承着的纹：" + (Q.wens(me).length ? Q.wens(me).map(function (id) { return Q.BY_ID[id].name; }).join("、") : "无"));
    lines.push("<wht>铭刻：</wht>qiwen ming <装备> <纹样>（纹样 1 片 + 玄晶 " + Q.PRICE + "）　<wht>洗去：</wht>qiwen xia <装备>（玄晶 " + Q.WIPE + "）");
    lines.push("<wht>纹位：</wht>一件装备一个纹位，四件套可同时承四道纹；纹只认你正穿在身上的那几件。");
    lines.push("<wht>里程碑：</wht>已得 6 / 12 / 18 道各有赏格，十八道齐备得称号「器成纹满」。");
    lines.push("<wht>图鉴：</wht>qiwen <序号|纹名> 看一道的来历与效果。");
    for (var k = 0; k < lines.length; k++) me.notify(lines[k]);
};