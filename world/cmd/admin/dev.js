// 开发用调参指令，只在测试服生效（config 里 istest 的服务器）。
// 用法：
//   dev exp 1000000      —— 给经验，抬高修为上限
//   dev skill sword 1200 —— 直接把某门武学/武枢设到指定等级
//   dev cap              —— 看当前修为上限
//   dev room             —— 看当前房间路径
//   dev room yz/dajie    —— 直接挪到某个房间（测试用，省得一路走）
//   dev clear            —— 清空背包里非装备的东西（测试角色塞满了就用这个）
//   dev hp 1000          —— 把气血压到指定值（试药、试回血用）
//   dev lv 1200          —— 把主要武枢一起拉到某档
//   dev gear 4           —— 穿上某档的四件装备
//   dev jl               —— 重置每天的精力额度
//   dev heal             —— 补满气血内力
//   dev fb 20            —— 把墟的解锁进度直接推到第 20 个，省得一个个打过去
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
    if (type === "fb") {
        var n = parseInt(a || b || 0);
        if (!(n > 0)) return me.notify("dev fb <进度>");
        me.set_temp("fb", n);
        me.set_temp("fb2", 0);
        return me.notify("墟解锁进度设到 " + n + "。");
    }
    if (type === "cap") return me.notify("修为上限 " + me.skill_limit() + "，当前等级 " + me.level + "。");
    if (type === "stat") {
        return me.notify("攻 " + me.gj + " 防 " + me.fy + " 命 " + me.mz + " 闪 " + me.ds
            + " 架 " + me.zj + " 血 " + me.hp + "/" + me.max_hp + " 内力 " + me.max_mp + " 出手 " + me.gjsd + "毫秒");
    }
    if (type === "hp") {
        var hv = parseInt(a || b || 0);
        if (!(hv > 0)) return me.notify("dev hp <气血>");
        me.hp = Math.min(hv, me.max_hp);
        me.notify_hp();
        return me.notify("气血设到 " + me.hp + "/" + me.max_hp + "。");
    }
    if (type === "clear") {
        var n = 0;
        var list = (me.items || []).slice();
        for (var i = 0; i < list.length; i++) {
            var it = list[i];
            if (!it || it.is_equipment) continue;
            me.remove_obj(it, it.count || 1);
            n++;
        }
        return me.notify("清掉 " + n + " 样杂物，背包还剩 " + (me.items ? me.items.length : 0) + " / " + me.max_item_count + "。");
    }
    if (type === "room") {
        if (!a) return me.notify("房间 " + (me.environment ? me.environment.path : "无"));
        var rm = ROOM.Get(a);
        if (!rm) return me.notify("没有这个房间：" + a);
        me.moveto(a, me.name + "走了。", me.name + "来了。");
        return me.notify("挪到 " + a + "。");
    }
    if (type === "gear") {
        // 直接穿上一档的四件套，模拟该档玩家的装备水平
        if (!a) return me.notify("dev gear <阶>");
        var t = parseInt(a);
        var list = ["jian", "cloth", "shoes", "wrist"];
        var got = [];
        for (var i = 0; i < list.length; i++) {
            var path = "eq/t" + t + "/" + list[i];
            if (!OBJ.CREATE(path, 1)) return me.notify("没有这一档装备：" + path);
            var it = OBJ.CREATE(path, 1);
            me.add_obj(it);
            me.equip(it);
            got.push(it.color_name);
        }
        me.recount();
        return me.notify("换上第 " + t + " 阶：" + got.join("、") + "。攻 " + me.gj + " 血 " + me.max_hp);
    }
    if (type === "lv") {
        // 把所有武枢拉到同一档，模拟一个只练了主修的玩家
        if (!a) return me.notify("dev lv <等级>");
        var lv = parseInt(a);
        // 只给一个主修武录 + 四个武枢，贴近正常玩家的配置；给太多录会把属性叠高
        var ids = ["sword", "force", "dodge", "parry", "duan_liu"];
        for (var j = 0; j < ids.length; j++) {
            var sk2 = SKILL.get(ids[j]);
            if (!sk2) continue;
            me.skills[ids[j]] = { level: lv, exp: 0 };
            if (sk2.attach_prop) sk2.attach_prop(me, lv);
        }
        me.init_skill();
        me.recount();
        return me.notify("武枢拉到 " + lv + " 级。攻 " + me.gj + " 防 " + me.fy + " 血 " + me.max_hp);
    }
    if (type === "reset") {
        // 把武学与装备清空，属性回到白板，专供数值测试
        me.skills = {};
        me.equipment = [];
        me.clear_prop();   // 引擎把属性加成都记在 this.prop 上
        me.init_skill();
        me.recount();
        return me.notify("已清空武学与装备。攻 " + me.gj + " 防 " + me.fy);
    }
    if (type === "props") {
        var keys = ["gj", "fy", "mz", "ds", "zj", "max_hp", "max_mp", "gjsd", "hp_per"];
        var out = [];
        for (var k = 0; k < keys.length; k++) out.push(keys[k] + "=" + me.query_prop(keys[k]));
        var w = me.equipment && me.equipment[EQUIP_TYPE.WEAPON];
        return me.notify("装备加成 " + out.join(" ") + "；武器 " + (w ? w.name : "空"));
    }
    if (type === "jl") {
        me.remove_temp("ex_jl");
        me.remove_temp("ad_jl");
        return me.notify("精力重置，现在 " + me.query_jingli() + "。");
    }
    if (type === "heal") {
        me.hp = me.max_hp; me.mp = me.max_mp;
        return me.notify("气血内力补满。");
    }
    if (type === "give") {
        if (!a) return me.notify("dev give <物件路径> [数量]");
        var n = parseInt(b || 1);
        var obj = OBJ.CREATE(a, n);
        if (!obj) return me.notify("没有这个物件：" + a);
        me.add_obj(obj);
        return me.notify("拿到 " + obj.color_name + " ×" + n + "。");
    }
    return me.notify("用法：dev exp/skill/cap/stat/room/gear/lv/fb/give/jl/heal");
};
