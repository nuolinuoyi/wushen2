/*
 * 排行榜面板：玄枢版（修为榜/等级榜/势力榜），数据来自 WORLD.STATS.SCORE / SC_STATS
 */
this.inherits(COMMAND);
this.command = "stats";
this.allow_busy = true;
this.allow_state = true;
this.allow_die = true;
this.allow_faint = true;
this.regex = /^(\w+)(?:\s+([a-zA-Z]+))?(?:\s+(\d+))?$/;

this.enter = function (me, type, fam, index) {
    const STATS = WORLD.STATS;
    if (!type) return;
    const famKey = fam && fam.toLowerCase() !== "all" ? fam.toUpperCase() : "";
    if (type === "weapon") {
        // 兵器谱：暂不开放，返回占位
        let arr = [];
        for (let i = 0; i < 10; i++) arr.push('["暂无",0]');
        return me.send('{"type":"dialog","dialog":"stats","weapons":[' + arr.join(",") + ']}');
    }
    let ary = STATS.SCORE || [];
    if (famKey && STATS.SC_STATS && STATS.SC_STATS[famKey]) ary = STATS.SC_STATS[famKey];
    if (type === "score") {
        let str = ['{"type":"dialog","dialog":"stats","scores":['];
        for (let i = 0; i < Math.min(20, ary.length); i++) {
            if (i > 0) str.push(",");
            str.push(JSON.stringify([ary[i].name || "无", ary[i].score || 0]));
        }
        str.push('],"score":', me.score || 0, ',"fam":"', fam || "", '"}');
        return me.send(str.join(""));
    }
    if (index) {
        let item = ary[parseInt(index) - 1];
        if (!item) return me.send("你要看什么？");
        let user = WORLD.getUser(item.id);
        if (!user) return me.send((item.name || "对方") + "现在不在线。");
        return me.notify(user.query_desc ? user.query_desc(me, "look1") : item.name);
    }
    let str = ['{"type":"dialog","dialog":"stats","tops":['];
    for (let i = 0; i < Math.min(20, ary.length); i++) {
        if (i > 0) str.push(",");
        str.push(JSON.stringify([(ary[i].title ? ary[i].title + " " : "") + (ary[i].name || "虚位以待"), ary[i].score || 0]));
    }
    let myRank = ary.findIndex(x => x.id === me.id) + 1;
    str.push('],"top":', myRank, ',"sc":', (ary.find(x => x.id === me.id) || {}).score || 0, ',"fam":"', fam || "", '"}');
    me.send(str.join(""));
};