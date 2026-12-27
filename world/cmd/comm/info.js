/* 个人信息速览 */
this.inherits(COMMAND);
this.command = "info";
this.allow_busy = true;
this.allow_state = true;
this.allow_die = true;
this.enter = function (me, tid) {
    let notifier = me;
    if (tid && me.user_level > 0) {
        me = WORLD.getUser(tid);
        if (!me) return notifier.send('没有这个角色。');
    }
    let BAL = WORLD.BAL;
    let str = [];
    str.push(me.color_name, "\n");
    str.push("道行等级：", me.level || 0, "（", BAL.realm(me.level || 0).title, "）\n");
    str.push("修为：", me.exp, " / ", BAL.totalExp((me.level || 0) + 1), "（下一级）\n");
    str.push("潜能：", me.pot, "\n");
    str.push("武学上限：", me.skill_limit(), " 级\n");
    str.push("精力：", me.query_jingli(), "/", me.query_jclimit(), "\n");
    str.push("今日副本次数：", me.query_temp("fb_count_day", 0), "\n");
    str.push("悟道点：", me.query_temp("wudao_pt", 0), "（已分配：锋", me.query_temp("wudao_feng", 0),
        " 固", me.query_temp("wudao_gu", 0), " 疾", me.query_temp("wudao_ji", 0),
        " 明", me.query_temp("wudao_ming", 0), " 衍", me.query_temp("wudao_yan", 0), " 势", me.query_temp("wudao_shi", 0), "）\n");
    if (WORLD.GOUJI && WORLD.GOUJI.HUBS) {
        var gjSlots = [];
        for (var gi = 0; gi < WORLD.GOUJI.SLOTS.length; gi++) {
            var gs = WORLD.GOUJI.SLOTS[gi];
            var gh = WORLD.GOUJI.slotOf(me, gs.i);
            gjSlots.push(gs.name.replace("位", "") + ":" + (gh ? WORLD.GOUJI.HUBS[gh].name : "空"));
        }
        str.push("玄枢盘：", gjSlots.join(" "), "（gouji 查看盘面）\n");
    }
    if (WORLD.LIANZHU) {
        str.push("连珠：已串 ", WORLD.LIANZHU.doneCount(me), "/", WORLD.LIANZHU.COMBOS.length,
            "　连珠印 ", me.query_temp("lz_zhu", 0), "/3（lianzhu 查看）\n");
    }
    if (WORLD.QIWEN) {
        var qwOn = WORLD.QIWEN.wens(me);
        var qwNames = [];
        for (var qwi = 0; qwi < qwOn.length; qwi++) qwNames.push(WORLD.QIWEN.BY_ID[qwOn[qwi]].name);
        str.push("器纹：已得 ", WORLD.QIWEN.gotCount(me), "/", WORLD.QIWEN.LIST.length,
            "　承纹 ", qwNames.length ? qwNames.join("·") : "无", "（qiwen 查看）\n");
    }
    str.push("门派：", me.family ? me.family.name : "无", "\n");
    if (WORLD.XIANGHUO) {
        var xhFam = WORLD.XIANGHUO.famOf(me);
        if (xhFam) {
            str.push("香火：", xhFam.name, "·", WORLD.XIANGHUO.tierWord(me), "　香火 ", WORLD.XIANGHUO.xh(me), "（xianghuo 查看）\n");
        } else {
            str.push("香火：未入山门（xianghuo 查看四家法旨）\n");
        }
    }
    if (WORLD.HUTIAN) {
        if (WORLD.HUTIAN.opened(me)) {
            str.push("壶天：", WORLD.HUTIAN.SOIL_NAMES[WORLD.HUTIAN.soil(me)], "　地 ", WORLD.HUTIAN.plots(me), "/", WORLD.HUTIAN.MAX_PLOT, " 块（hutian 查看）\n");
        } else {
            str.push("壶天：未启（道行满 ", WORLD.HUTIAN.MIN_LEVEL, " 级可开，hutian 查看）\n");
        }
    }
    if (WORLD.GUMING) {
        var gmSt = WORLD.GUMING.equippedStats(me);
        if (gmSt.slots) {
            str.push("骨铭：已刻 ", gmSt.filled, "/", gmSt.slots, " 槽　共鸣 ", gmSt.res, " 处（guming 查看）\n");
        } else {
            str.push("骨铭：未刻（guming 查看）\n");
        }
    }
    if (WORLD.TONGXING) {
        var txN = WORLD.TONGXING.cnt(me);
        if (txN > 0) {
            str.push("同行录：同行 ", txN, " 次（tongxing 查看）\n");
        } else {
            str.push("同行录：未同行（tongxing 查看中段九处同契）\n");
        }
    }
    notifier.send(str.join(""));
};
