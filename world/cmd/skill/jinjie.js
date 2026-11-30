this.inherits(COMMAND);
this.command = "jinjie";
this.allow_state = true;
this.allow_fight = false;
this.regex = /^([^\s]+)$/;
this.enter = function (me, skname) {
    if (!me.skills) return me.notify("你还不会任何武录。");
    var id = null, base = null;
    for (var sid in me.skills) {
        var b = SKILL.get(sid);
        if (!b) continue;
        if (b.type !== SKILL_TYPES.SKILL) continue;
        if (sid === skname || b.name === skname
            || (b.name && b.name.indexOf(skname) >= 0)) { id = sid; base = b; break; }
    }
    if (!id) return me.notify("你身上没有这门武录。");
    var sk = me.skills[id];
    if (sk.level < 1000) {
        return me.notify("<wht>" + base.color_name + "</wht> 才到 " + sk.level
            + " 级。转进要一千级，路还长。");
    }
    if (!base.upgrade) {
        return me.notify("<wht>" + base.color_name + "</wht> 已经是这条线的尽头。再往上是无字录，那里还没有字。");
    }
    var target = SKILL.get(base.upgrade);
    if (!target) return me.notify("后续的武录还没写出来。");
    if (me.skills[target.id]) {
        return me.notify("你已经会 <wht>" + target.color_name + "</wht> 了。");
    }
    if (sk.addin && sk.addin.length) {
        me.notify("<mem>转进时页边的批注会留下，重抄一遍就没有了。</mem>");
    }
    var enabledBase = null;
    for (var bid in me.skills) {
        var bb = SKILL.get(bid);
        if (bb && bb.type === SKILL_TYPES.BASE && me.skills[bid].enable_skill === id) {
            enabledBase = bid;
            break;
        }
    }
    if (base.grade_up(me, target)) {
        if (enabledBase && me.skills[enabledBase]) {
            me.skills[enabledBase].enable_skill = target.id;
            me.skills[target.id][enabledBase] = true;
            me.init_skill();
            me.recount();
            me.notify("<mem>新的武录已经接在你原来的武枢上。</mem>");
        }
        me.notify("<hiy>你把 " + base.color_name + " 练到头，笔一落，字换了。</hiy>");
        me.notify("<hic>旧录已成 " + target.color_name + "。</hic>");
    }
};
