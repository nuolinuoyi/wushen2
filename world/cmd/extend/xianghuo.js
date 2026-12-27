/* 香火（v1.2）：师门供奉与「法旨」。
   用法：
     xianghuo                      看自己师门的香火簿
     xianghuo bai                  朝拜（每日一次，香火 +8）
     xianghuo gong <物名> [数量]    供入本门认的贡物（每件 +5 / 12 / 20，每日计入至多 60）
     xianghuo zhi                  宣本门法旨（只能战中宣，每日三次，阶位越高越重） */
this.inherits(COMMAND);
this.command = "xianghuo";
this.allow_state = true;
this.allow_busy = true;
this.allow_fight = true;

this.enter = function (me, arg) {
    var XH = WORLD.XIANGHUO;
    if (!XH) return me.notify("香火簿尚未立起。");
    var str = String(arg || "").trim();
    if (!str) return this.show(me);
    var parts = str.split(/\s+/);
    var op = parts[0];
    if (op === "bai" || op === "拜" || op === "朝" || op === "上香") {
        if (this.inFight(me)) return;
        return XH.bai(me);
    }
    if (op === "gong" || op === "供" || op === "贡" || op === "献") {
        if (this.inFight(me)) return;
        var rest = parts.slice(1);
        var num = 1;
        if (rest.length > 1) {
            var last = parseInt(rest[rest.length - 1]);
            if (last > 0 && String(last) === rest[rest.length - 1]) { num = last; rest = rest.slice(0, rest.length - 1); }
        }
        return XH.gong(me, rest.join(" "), num);
    }
    if (op === "zhi" || op === "旨" || op === "法旨") return XH.zhi(me);
    return me.notify("<wht>用法：</wht>xianghuo 看香火簿 ｜ xianghuo bai 朝拜 ｜ xianghuo gong <贡物名> [数量] 上贡 ｜ xianghuo zhi 宣法旨（战中）");
};

this.inFight = function (me) {
    if ((me.fight_type && me.fight_type > 0) || me.query_enemy()) {
        me.notify("<hik>战斗中添不了香——先把眼前这场打完。</hik>");
        return true;
    }
    return false;
};

this.mileText = function (m, fam) {
    var a = [];
    if (m.ws) a.push("悟道石 ×" + m.ws);
    if (m.xj) a.push("玄晶 ×" + m.xj);
    if (m.pt) a.push("悟道点 ×" + m.pt);
    if (m.title) a.push("称号「" + fam.name + "·" + fam.titles[WORLD.XIANGHUO.TIERS.length - 1] + "」");
    return a.join("、");
};

this.show = function (me) {
    var XH = WORLD.XIANGHUO;
    var fam = XH.famOf(me);
    var lines = [];
    var i;
    if (!fam) {
        lines.push("<hig>—— 香火·师门供奉 ——</hig>");
        lines.push("你尚未拜入山门。四家山门各有各的香炉：太微观在玉京峰（守玄都旧约，镇墟潮）、玄丘书院在青瓦台（格物致知，以书载道）、赤梧山（炉火锻打，力即是道）、幽泉教（以毒为友，幽冥为家）。");
        lines.push("<wht>拜师：</wht>到各自山门寻掌门，<hiy>bai <掌门></hiy> 入门。拜了师才有香火簿：朝拜、贡物、除恶，香火积到阶，阶位每高一级，本门法旨就重一分。");
        lines.push("");
        lines.push("<hiy>四家法旨（一阶之效，阶位越高越重）</hiy>：");
        for (i = 0; i < XH.ORDER.length; i++) {
            var f = XH.FAM[XH.ORDER[i]];
            lines.push("　· " + f.name + "「" + f.zhiName + "」：" + f.zhiDesc(1));
        }
        for (i = 0; i < lines.length; i++) me.notify(lines[i]);
        return true;
    }

    var xh = XH.xh(me), n = XH.tierOf(me), next = n + 1;
    lines.push("<hig>—— 香火·" + fam.name + " ——</hig>");
    if (next <= XH.TIERS.length) {
        lines.push("香火 " + xh + "　位阶 " + XH.tierWord(me) + "　下一阶「" + next + " 阶·" + fam.titles[next - 1] + "」需 " + XH.TIERS[next - 1] + "，尚缺 " + Math.max(0, XH.TIERS[next - 1] - xh));
    } else {
        lines.push("香火 " + xh + "　位阶 " + XH.tierWord(me) + "（已至顶阶，法旨最重）");
    }
    var baiDone = !!me.query_temp("xh_bai", 0);
    var gUsed = me.query_temp("xh_gong_day", 0) || 0;
    var fUsed = me.query_temp("xh_foe_day", 0) || 0;
    var zLeft = XH.zhiLeft(me);
    lines.push("今日：朝拜 " + (baiDone ? "已添" : "未添") + "（xianghuo bai，+8）　贡物 " + gUsed + "/" + XH.GONG_CAP + "　除恶 " + fUsed + "/" + XH.FOE_TIMES + "　法旨 " + zLeft + "/" + XH.ZHI_PER_DAY + " 次");

    lines.push("");
    lines.push("<hiy>本门贡物</hiy>（xianghuo gong <物名> [数量]，由轻到重）：");
    for (i = 0; i < fam.gong.length; i++) {
        var g = fam.gong[i];
        var obj = me.find_obj_bypath(g.path);
        lines.push("　· " + g.name + "　香火 +" + g.xh + "　出处 " + g.from + "　身上 " + ((obj && obj.count) || 0));
    }

    lines.push("");
    lines.push("<hiy>本门宿敌</hiy>（击杀 +" + XH.FOE_ADD + "，每日计 " + XH.FOE_TIMES + " 次）：");
    for (i = 0; i < fam.foes.length; i++) {
        var fo = fam.foes[i];
        lines.push("　· " + fo.name + "　" + fo.fb + "（" + fo.band + "）");
        lines.push("　　<wht>" + fo.why + "</wht>");
    }

    lines.push("");
    if (n < 1) {
        lines.push("<hiy>法旨「" + fam.zhiName + "」</hiy>（尚未入阶：香火满 " + XH.TIERS[0] + " 得一阶，法旨自落你手）");
    } else {
        lines.push("<hiy>法旨「" + fam.zhiName + "」</hiy>（" + n + " 阶之效　xianghuo zhi 战中宣，每日 " + XH.ZHI_PER_DAY + " 次）");
        lines.push("　" + fam.zhiDesc(n));
        if (n < XH.TIERS.length) lines.push("　<wht>到 " + (n + 1) + " 阶（" + fam.titles[n] + "）将为：" + fam.zhiDesc(n + 1) + "</wht>");
    }
    lines.push("　<wht>来历：</wht>" + fam.zhiWhy);

    lines.push("");
    lines.push("<hiy>升阶赏格</hiy>：");
    for (var k = 1; k <= XH.TIERS.length; k++) {
        var m = XH.MILE[k];
        var got = n >= k;
        lines.push("　" + (got ? "<hig>✓</hig>" : "　") + k + " 阶（" + fam.titles[k - 1] + "，香火 " + XH.TIERS[k - 1] + "）：" + this.mileText(m, fam) + (got ? "（已领）" : ""));
    }
    lines.push("<wht>做满一日：朝拜 8 + 贡物 60 + 除恶 60 = 128 香火。香火只增不减，不入商店、不可交易，只换阶位与法旨。</wht>");
    for (i = 0; i < lines.length; i++) me.notify(lines[i]);
    return true;
};