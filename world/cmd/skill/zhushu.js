this.inherits(COMMAND);
this.command = "zhushu";
this.allow_state = true;
this.allow_fight = false;
this.regex = /^([^\s]+)(?:\s+([^\s]+))?$/;
this.enter = function (me, skname, slotname) {
    if (!me.skills) return me.notify("你还不会任何武录，无录可注。");
    var target_id = null, target_base = null;
    for (var id in me.skills) {
        var base = SKILL.get(id);
        if (!base) continue;
        if (base.type !== SKILL_TYPES.SKILL) continue;
        if (id === skname || base.name === skname
            || (base.name && base.name.indexOf(skname) >= 0)) {
            target_id = id;
            target_base = base;
            break;
        }
    }
    if (!target_id) return me.notify("你身上没有这门武录。");
    if (!slotname) {
        var list = [];
        for (var i = 0; i < SKILL.PROPERTIES.length; i++) {
            list.push("[" + (i + 1) + "]" + SKILL.PROPERTIES[i].name);
        }
        return me.notify("《" + target_base.color_name + "》可注的批注：\n" + list.join("　")
            + "\n用法：zhushu " + target_base.name + " 淬锋");
    }
    var idx = -1;
    var num = parseInt(slotname);
    if (num >= 1 && num <= SKILL.PROPERTIES.length) {
        idx = num - 1;
    } else {
        for (var j = 0; j < SKILL.PROPERTIES.length; j++) {
            if (SKILL.PROPERTIES[j].name === slotname) { idx = j; break; }
        }
    }
    if (idx < 0) return me.notify("没有这条批注。");

    var sk = me.skills[target_id];
    if (!sk.addin) sk.addin = [];
    if (sk.addin.length >= SKILL.ADDIN_MAX)
        return me.notify("这门武录已经注满 " + SKILL.ADDIN_MAX + " 处，再写就糊了。");
    if (sk.addin.indexOf(idx) >= 0)
        return me.notify("这处批注你已经注过了。");

    var scroll = null;
    if (me.items) {
        for (var k = 0; k < me.items.length; k++) {
            var it = me.items[k];
            if (!it) continue;
            if (it.path && it.path.startsWith("book/zhushu")) { scroll = it; break; }
        }
    }
    if (!scroll) return me.notify("你身上没有注疏残卷。");

    var lv = sk.level;
    target_base.release_prop(me, lv);
    sk.addin.push(idx);
    target_base.attach_prop(me, lv);
    me.remove_obj(scroll, 1);
    me.notify("<hic>你把「" + SKILL.PROPERTIES[idx].name + "」这条批注压在《"
        + target_base.color_name + "》的页边。纸一合，字像沉进砂里。</hic>");
    var grd = target_base.query_grade(me);
    me.notify("<wht>「" + SKILL.PROPERTIES[idx].name + "」生效，你的录阶升到第 " + grd + " 阶。</wht>");
    me.recount();
};
