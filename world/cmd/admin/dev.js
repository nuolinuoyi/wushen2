// 开发用调参指令，只在测试服生效（config 里 istest 的服务器）。
// 用法：
//   dev exp 1000000      —— 给经验，抬高修为上限
//   dev skill sword 1200 —— 直接把某门武学/武枢设到指定等级
//   dev cap              —— 看当前修为上限
//   dev room             —— 看当前房间路径
this.inherits(COMMAND);
this.command = "dev";
this.allow_level = 3;
this.regex = /^([a-z]+)(?:\s+([^\s]+))?(?:\s+(\d+))?$/;
this.enter = function (me, type, a, b) {
    if (!WORLD.SERVER || !WORLD.SERVER.istest) {
        return me.notify("这个指令只在测试服开着。");
    }
    if (!me.is_player) return;
    if (type === "exp") {
        var n = parseInt(b || a || 0);
        if (!(n > 0)) return me.notify("dev exp 要带数字。");
        me.add_exp(n, n);
        return me.notify("加了 " + n + " 经验，当前修为上限 " + me.skill_limit() + "。");
    }
    if (type === "skill") {
        if (!a || !b) return me.notify("dev skill <id> <level>");
        var sk = SKILL.get(a);
        if (!sk) return me.notify("没有这个武学。");
        if (!me.skills) me.skills = {};
        me.skills[a] = { level: parseInt(b), exp: 0 };
        if (sk.attach_prop) sk.attach_prop(me, parseInt(b));
        me.init_skill();
        me.recount();
        return me.notify(sk.color_name + " 设到 " + b + " 级。");
    }
    if (type === "cap") return me.notify("修为上限 " + me.skill_limit() + "，当前等级 " + me.level + "。");
    if (type === "stat") {
        return me.notify("攻 " + me.gj + " 防 " + me.fy + " 命 " + me.mz + " 闪 " + me.ds
            + " 架 " + me.zj + " 血 " + me.hp + "/" + me.max_hp + " 内力 " + me.max_mp + " 出手 " + me.gjsd + "毫秒");
    }
    if (type === "room") return me.notify("房间 " + (me.environment ? me.environment.path : "无"));
    if (type === "give") {
        if (!a) return me.notify("dev give <物件路径> [数量]");
        var n = parseInt(b || 1);
        var obj = OBJ.CREATE(a, n);
        if (!obj) return me.notify("没有这个物件：" + a);
        me.add_obj(obj);
        return me.notify("拿到 " + obj.color_name + " ×" + n + "。");
    }
    return me.notify("用法：dev exp/skill/cap/room");
};
