// 六门求录：站在哪一家的内堂，就问哪一家要那一本秘传。
// 条件：该枢已经有 1500 级（或它的进阶录到了 1500），同一本只给一次。
// 用法：
//   qiulu            —— 听这一家把话说一遍
//   qiulu 一线不还    —— 求这一本
//   qiulu 矾楼        —— 按门名求
this.inherits(COMMAND);
this.command = "qiulu";
this.regex = /^([^\s]*)$/;
this.allow_state = true;
this.allow_fight = false;
this.allow_busy = false;

var NEED = 1500;

this.find_keeper = function (me) {
    if (!me.environment || !me.environment.items) return null;
    for (var i = 0; i < me.environment.items.length; i++) {
        var it = me.environment.items[i];
        if (it.men_id && it.men_skill) return it;
    }
    return null;
}

this.enter = function (me, arg) {
    var npc = this.find_keeper(me);
    if (!npc) {
        return me.notify("这里没有执录的人。砂城墟口往东是一条势力巷，六家的门都开在那儿。");
    }
    // 记次数：第一次是领活，第二次回来就算复命
    me.set_temp("men_seen_" + npc.men_id, me.query_temp("men_seen_" + npc.men_id, 0) + 1);
    arg = (arg || "").trim();
    if (!arg) {
        var base = SKILL.get(npc.men_base);
        var mi = SKILL.get(npc.men_skill);
        var lv = Math.max(me.query_skill(npc.men_base, 0), me.query_skill(npc.men_base + "2", 0));
        return me.notify("<hiy>" + npc.name + "：" + npc.men_motto + "</hiy>\n"
            + "<wht>" + npc.men_name + "的门里压着一本《" + mi.color_name + "》。</wht>\n"
            + "条件：" + base.color_name + "到 " + NEED + " 级。你现在 " + lv + " 级。\n"
            + (lv >= NEED ? "说 qiulu " + npc.men_miname + " 就能求。" : "火候还差一些。"));
    }
    var ok = (arg === npc.men_name || arg === npc.men_miname || arg === npc.men_skill);
    if (!ok) return me.notify(npc.name + "摇了摇头：这儿没有这一本。");
    if (me.query_skill(npc.men_skill, 0) > 0) {
        return me.notify(npc.name + "看了你一眼：" + npc.men_miname + "给过你了，别再来一趟。");
    }
    var lv = Math.max(me.query_skill(npc.men_base, 0), me.query_skill(npc.men_base + "2", 0));
    if (lv < NEED) {
        var base = SKILL.get(npc.men_base);
        return me.notify(npc.name + "把册子按住：" + base.color_name + "不到 " + NEED + "，这字你看不懂。");
    }
    var mi = SKILL.get(npc.men_skill);
    me.set_skill(npc.men_skill, 0);
    me.send_room("<hiy>$N把《" + mi.color_name + "》推到$n面前，纸角压着桌沿。</hiy>", me);
    me.notify("<hiy>" + npc.name + "：" + npc.men_motto + "</hiy>\n"
        + "你收下了《" + mi.color_name + "》。它归在" + SKILL.get(npc.men_base).color_name + "这一枢下面，"
        + "说 enable " + SKILL.get(npc.men_base).color_name + " " + mi.color_name + " 就能挂上。");
    if (me.send_skills) me.send_skills();
}
