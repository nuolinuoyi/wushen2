// 淘砂：野地三处能翻砂，拿精力换潜能。越往南翻得越深，出得也越多。
this.inherits(COMMAND);
this.command = "tao";
this.allow_state = true;
this.allow_fight = false;

const COST = 10;

this.enter = function (me) {
    var room = me.environment;
    if (!room || !room.tao_rate) {
        return me.notify("这里没有砂可淘。砂城墟口往南是一片滩。");
    }
    if (me.query_jingli() < COST) {
        return me.notify("你没什么力气了，翻不动砂。");
    }
    me.expend_jingli(COST);
    var lv = 0;
    if (me.skills) {
        for (var id in me.skills) {
            var b = SKILL.get(id);
            if (b && b.type === SKILL_TYPES.BASE && me.skills[id].level > lv) lv = me.skills[id].level;
        }
    }
    // 单位精力的产出要比墟低一档，不然挂在这儿淘砂比下墟划算，墟就没人进了
    var pot = Math.round(40 * (1 + lv / 100) * room.tao_rate);
    me.add_exp(0, pot);
    me.set_temp("tao_n", me.query_temp("tao_n", 0) + 1);
    var lines = [
        "你把砂往两边拨开，指甲缝里灌满了白的。",
        "你蹲下去翻了一阵，砂从指缝里漏回去一半。",
        "你抓了一把砂在手里搓，搓出几粒沉一点的。"
    ];
    me.send_room("<wht>$N蹲在砂边翻了一阵。</wht>", me);
    me.notify(lines[Math.floor(Math.random() * lines.length)] + room.tao_note
        + "\n得灵砂 <hiy>" + pot + "</hiy>。精力 " + me.query_jingli() + "。");
}
