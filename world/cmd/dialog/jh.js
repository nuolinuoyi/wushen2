/*
 * 江湖面板（玄枢版）：门派 / 副本 / 禁地
 * AREAS、FBS 为硬编码入口顺序；FBS 顺序 = 副本解锁顺序
 */
this.inherits(COMMAND);
this.command = "jh";
this.allow_busy = true;
this.allow_state = true;
this.allow_die = true;
this.allow_faint = true;
this.regex = /^(\w+)?\s?(lock|\d+)?(?:\s(start[1|2|3]?))?$/;

this.enter = function (me, type, arg, isstart) {
    if (!me.is_player) return;
    var unlock = me.query_temp("fb", 0);
    var unlock2 = me.query_temp("fb2", 0);
    if (arg == "lock")
        return me.send(`{type:"dialog",dialog:"jh",unlock:${unlock},unlock2:${unlock2}}`);
    if (!this.map_json) {
        this.map_json = this.getAllMaps();
    }
    if (!arg && !type) {
        me.send(this.map_json);
        me.send(`{type:"dialog",dialog:"jh",unlock:${unlock},unlock2:${unlock2}}`);
        return;
    }
    var index = parseInt(arg);
    if (!isstart) {
        if (type == "fb") return this.return_fbdesc(me, index);
        if (type == "fam") return this.return_famdesc(me, index);
        return this.return_areadesc(me, index);
    }
    if (me.check_command({
        allow_busy: false, allow_state: false,
        allow_die: false, allow_faint: false,
        allow_fight: false
    }) == false) return;

    if (type == "fb") {
        var fb = this.fbs[index];
        if (!fb || !fb.id) return me.notify("没有这个副本。");
        if (fb.is_lock) return me.notify("暂未开放，正在修复");
        let need = fb.unlock_index != null ? fb.unlock_index : index;
        if (need > unlock) {
            return me.notify((need > 0 ? "你需要先通过「" + (this.fbs[need - 1] ? this.fbs[need - 1].name : "前置副本") + "」才能解锁" : "") + fb.name + "。");
        }
        if (!me.environment) return me.notify("你不知道在哪。");
        if (me.environment.is_fb()) return me.notify("你现在正在副本区域。");
        if (isstart == "start1") {
            if (me.team) return me.notify("你正在队伍中，请让队长开启副本。");
            let can_sd = fb.unlock_index != null ? me.query_temp('fb_sao' + index, 0) === 1 : me.query_temp('fb_sao0') >= index;
            me.notify("即将进入副本【" + fb.name + "】，本次消耗 " + fb.expend + " 点精力。\n当前精力：" + me.query_jingli());
            if (can_sd) {
                return me.send_commands('cr ' + fb.id, "进入副本", "cr " + fb.id + " 0 1", "扫荡一次", "cr " + fb.id + " 0 10", "扫荡十次");
            }
            return me.send_commands('cr ' + fb.id, "进入副本");
        } else if (isstart == "start2") {
            if (!fb.is_diffi) return me.notify(fb.name + "没有困难模式。");
            if (me.team) return me.notify("你正在队伍中，请让队长开启副本。");
            let can_sd = fb.unlock_index != null ? me.query_temp('fb_sao' + index, 0) === 2 : me.query_temp('fb_sao1') >= index;
            me.notify("即将进入副本【" + fb.name + "·困难】，本次消耗 " + fb.expend + " 点精力。\n当前精力：" + me.query_jingli());
            if (can_sd) {
                return me.send_commands('cr ' + fb.id + " 1 0", "进入副本", "cr " + fb.id + " 1 1", "扫荡一次", "cr " + fb.id + " 1 10", "扫荡十次");
            }
            return me.send_commands('cr ' + fb.id + " 1 0", "进入副本");
        } else if (isstart == "start3") {
            if (!fb.can_team()) return me.notify(fb.name + "没有组队模式。");
            if (!me.team) return me.notify("你目前没有在队伍当中，无法进入组队副本。");
            if (me.team[0] !== me) return me.notify("只有队长可以开启组队副本。");
            return me.send_commands('cr ' + fb.id + " 2 0", "进入副本");
        }
        return;
    } else if (type === 'ar') {
        let fb = this.areas[index];
        if (!fb || !fb.id) return me.notify("没有这个区域。");
        if (fb.is_lock) return me.notify("暂未开放，正在修复");
        if (!me.can_trans()) return;
        if (fb.on_enter && fb.on_enter(me) == false) return;
        if (fb.is_copy && !fb.not_fb) {
            return this.enter_ar_fb(me, fb, me.team ? 2 : 0);
        }
        me.moveto(fb.first, me.name + "走了。", me.name + "来了。");
        me.send('{type:"dialog",dialog:"jh",close:true}');
    } else {
        if (!me.can_trans()) return;
        let fb = this.families[index];
        if (!fb || !fb.first) return me.notify("没有这个门派。");
        if (fb.on_enter && fb.on_enter(me) == false) return;
        me.moveto(ROOM.Get(fb.first), me.name + "走了。", me.name + "来了。");
        me.send('{type:"dialog",dialog:"jh",close:true}');
    }
};

this.enter_ar_fb = function (me, fb, diff = 0) {
    let can_sd = me.query_temp('fb_sao' + fb.fb_index, 0) === 1;
    if (can_sd) {
        let sd_diff = diff === 2 ? 0 : diff;
        return me.send_commands('cr ' + fb.id + " " + diff + " 0", "进入副本",
            "cr " + fb.id + " " + sd_diff + " 1", "扫荡一次");
    }
    return me.send_commands('cr ' + fb.id + " " + diff + " 0", "进入副本");
};

this.return_famdesc = function (me, index) {
    if (!(index >= 0 && index < this.families.length)) return me.notify("没有这个门派。");
    var fb = this.families[index];
    if (!fb) return me.notify("没有这个门派。");
    var obj = {};
    obj.type = "dialog";
    obj.dialog = "jh";
    obj.index = index;
    obj.ref = 0;
    obj.desc = fb.query_desc();
    obj.actions = fb.query_actions(me);
    obj.sp = fb.sp;
    obj.t = "fam";
    var fam = fb.family ? FAMILIES[fb.family] : null;
    if (fam && fam.skill_ids) {
        let str = ["师门传承：\n"];
        for (let id of fam.skill_ids) {
            let sk = SKILL.get(id);
            if (!sk) continue;
            str.push("<span cmd='checkskill ", id, " help'>", sk.query_color_name(me), "</span>\n");
        }
        obj.skills = str.join("");
    }
    fb.json = JSON.stringify(obj);
    me.send(fb.json);
};

this.return_areadesc = function (me, index) {
    if (!(index >= 0 && index < this.areas.length)) return me.notify("没有这个区域。");
    var fb = this.areas[index];
    if (!fb) return me.notify("没有这个区域。");
    var obj = {};
    obj.type = "dialog";
    obj.dialog = "jh";
    obj.t = "ar";
    obj.index = index;
    obj.desc = fb.desc;
    obj.actions = fb.query_actions ? fb.query_actions(me) : [];
    obj.reward = "掉落或解谜奖励：\n" + this.fb_drops(fb);
    fb.json = JSON.stringify(obj);
    me.send(fb.json);
};

this.return_fbdesc = function (me, index) {
    if (!(index >= 0 && index < this.fbs.length)) return me.notify("没有这个副本。");
    var fb = this.fbs[index];
    if (!fb) return me.notify("没有这个副本。");
    var obj = {};
    obj.type = "dialog";
    obj.dialog = "jh";
    obj.t = "fb";
    obj.index = index;
    obj.desc = fb.desc;
    obj.status = this.fb_status(fb);
    var exp = fb.query_exp();
    obj.reward = "获得" + exp + "点修为，" + exp + "点潜能\n掉落或解谜奖励：\n" + this.fb_drops(fb);
    obj.diffs = [1, fb.is_diffi ? 1 : 0, fb.can_team() ? 1 : 0];
    if (fb.multi_opt && WORLD.TONGXING) {
        var TT = WORLD.TONGXING;
        obj.reward += "\n同行通道（组队进入）：每人修为 ×1.2；首通同契 玄晶 ×" + TT.bonus(fb) + " ＋ 悟道石 ×" + TT.FIRST_WS
            + "（你：" + (TT.got(me, fb) ? "已领" : "未领") + "）；累计同行 " + TT.cnt(me) + " 次";
    }
    fb.json = JSON.stringify(obj);
    me.send(fb.json);
};

this.fb_drops = function (fb) {
    var json = [];
    var drops = fb.drops || [];
    fb.drop_items = [];
    for (var i = 0; i < drops.length; i++) {
        var oitem = OBJ.CREATE(drops[i]);
        if (oitem) {
            json.push("<span cmd='look3 " + fb.drop_items.length + " of fb_" + fb.area_index + "'>" + oitem.color_name + "</span>");
            fb.drop_items.push(oitem);
        }
    }
    return json.join("\n");
};

this.fb_status = function (fb) {
    let status = [];
    let fblock = fb.fb_index + 1;
    let fb_key = "fb_first_" + fblock + "_0";
    let ss_0 = WORLD.DATA.query_temp(fb_key);
    status[0] = ss_0 ? [1, ss_0] : [0, fb.is_diffi ? "" : fb.ss_title];
    if (fb.is_diffi) {
        fb_key = "fb_first_" + fblock + "_1";
        ss_0 = WORLD.DATA.query_temp(fb_key);
        status[1] = ss_0 ? [1, ss_0] : [0, fb.ss_title ?? ""];
    } else status[1] = null;
    if (fb.can_team()) {
        fb_key = "fb_first_" + fblock + "_2";
        ss_0 = WORLD.DATA.query_temp(fb_key);
        status[2] = ss_0 ? [1, ss_0] : [0, ""];
    }
    return status;
};

this.init = function () {
    this.map_json = this.getAllMaps();
};

this.getAllMaps = function () {
    var map = {};
    map.type = "dialog";
    map.dialog = "jh";
    map.fbs = [];
    map.families = [];
    map.areas = [];
    this.fbs = [];
    this.families = [];
    this.areas = [];
    for (var i = 0; i < WORLD.AREAS.length; i++) {
        var area = WORLD.AREAS[i];
        area.area_index = i;
        if (AREAS[area.id] != null) {
            let index = AREAS[area.id];
            map.families[index] = area.name;
            this.families[index] = area;
        } else if (FB_INDEX[area.id] != null) {
            area.fb_index = FB_INDEX[area.id];
            map.fbs.push(area.name);
            this.fbs.push(area);
            FBS[area.id] = area;
        } else if (JDS[area.id] != null) {
            let index = JDS[area.id];
            area.jd_index = index;
            this.areas[index] = area;
            map.areas[index] = area.name;
        }
    }
    AREA.FBS = this.fbs;
    return JSON.stringify(map);
};

AREA.Get_FB = function (id) {
    return FBS[id] || null;
};
this.get_area = function (id) {
    if (!this.areas) this.getAllMaps();
    let index = AREAS[id];
    if (index >= 0) return this.families ? this.families[index] : null;
    return null;
};

// 门派页签顺序
const AREAS = {
    taiwei: 0, xuanqiu: 1, chiwu: 2, youquan: 3, guanyun: 4
};
// 副本解锁顺序（务必与等级带一致）
const FB_INDEX = {
    "zhulin": 0, "chenzhou": 1, "huci": 2, "shiliandong": 3,
    "heifan": 4, "jianzhong": 5, "moyan": 6, "xuelian": 7,
    "shuanghaigu": 8, "xuandu": 9, "suoyaota": 10, "xinmo": 11,
    "yujie": 12, "xiyuan": 13, "bishui": 14, "guanxing": 15, "huozhong": 16, "wentianlu": 17,
    "tianmen": 18, "yunmeng": 19, "leichi": 20, "xuanpu": 21, "ziwei": 22, "duxu": 23,
    "xuhai": 24, "kunwu": 25, "fusang": 26, "juntian": 27, "ruoshui": 28, "guixu": 29,
    "tianyuan": 30, "daye": 31, "hanqing": 32, "changye": 33, "wangyan": 34, "tianlv": 35,
    "changgeng": 36, "wuyiguan": 37, "zhaodan": 38, "wangji": 39, "wanren": 40, "wending": 41,
    "xingjin": 42, "kongsang": 43, "bailu": 44, "guihe": 45, "wuhe": 46, "taixu": 47
};
var FBS = {};
const JDS = { qingwu: 0, shuofeng: 1, xuandushi: 2 };