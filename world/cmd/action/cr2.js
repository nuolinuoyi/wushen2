/* 副本首杀信息查看 */
this.inherits(COMMAND);
this.command = "cr2";
this.allow_fight = true;
this.allow_die = true;
this.allow_state = true;
this.regex = /(\d+)\s(\d+)/;
this.enter = function (me, index, diff) {
    index = parseInt(index);
    diff = parseInt(diff);
    let area = AREA.FBS[index];
    if (!area || !area.is_copy) return me.send('你要看哪个副本？');
    const DIFFS = ["普通", "困难", "组队"];
    let key = "fb_first_" + (area.fb_index + 1) + "_" + diff;
    let name = WORLD.DATA.query_temp(key);
    let fbname = area.name + (DIFFS[diff] || "") + "模式";
    if (!name) return me.send(fbname + "尚未完成首杀。");
    let str = ['<hic>', fbname, '由 ' + name + " 首次通过。</hic>\n"];
    if (diff < 2) {
        for (let fam of ["TAIWEI", "XUANQIU", "CHIWU", "YOUQUAN", "NONE"]) {
            if (!FAMILIES[fam]) continue;
            key = "fb_first_" + fam + "_" + (area.fb_index + 1) + "_" + diff;
            name = WORLD.DATA.query_temp(key);
            str.push(FAMILIES[fam].name, name ? ('弟子 ' + name + ' 已首通。\n') : '尚未完成首通。\n');
        }
    }
    me.send(str.join(""));
};
