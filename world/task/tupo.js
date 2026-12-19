/* 问心录 —— 突破试炼的指引任务：只要还有越级未叩的心魔，便一直悬在任务栏里。 */
this.inherits(USERTASK);
this.id = "tupo";

this.create("task/tupo");

this.pending = function (me) {
    var arr = [];
    for (var i = 0; i < WORLD.BAL.tupoNodes.length; i++) {
        var n = WORLD.BAL.tupoNodes[i];
        if (me.level >= n && !me.query_temp("tupo_ok_" + n, 0)) arr.push(n);
    }
    return arr;
};

this.next_node = function (me) {
    for (var i = 0; i < WORLD.BAL.tupoNodes.length; i++) {
        if (WORLD.BAL.tupoNodes[i] > me.level) return WORLD.BAL.tupoNodes[i];
    }
    return 0;
};

this.query_title = function (me) {
    var p = this.pending(me);
    return "问心录 · 叩破 " + (p.length ? p[0] : "下一重") + " 级心魔";
};

this.query_desc = function (me) {
    var p = this.pending(me);
    var next = this.next_node(me);
    if (!p.length) {
        if (!next) return "此境问心已尽。";
        return "道行尚浅，下一重问心在 " + next + " 级。";
    }
    var s = "<hir>心魔已至，道心蒙尘。</hir>你已越过 " + p.join("、") + " 级而未曾问心，修为获取因此受抑（每重 -20%，至多 -60%）。\n";
    s += "回青芜镇叩玄台，以 <wht>tupo</wht> 开启问心试炼：三重镜像，连过三关。\n";
    if (next) s += "下一重问心：" + next + " 级。";
    return s;
};

this.query_state = function (me) {
    if (!WORLD.is_server(me)) return 0;
    return this.pending(me).length ? 1 : 0;
};

this.on_finish = function (me) {
    return false;
};