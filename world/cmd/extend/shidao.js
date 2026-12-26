/* 试道碑（v0.9）：叩玄台云纹深处的五座残碑。
   用法：shidao 查看；shidao <wufeng|liuying|buzhou|changye|zhouliu>（或 1–5 / 碑名）开碑问道。 */
this.inherits(COMMAND);
this.command = "shidao";
this.allow_state = true;
this.allow_fight = false;

var SD_KEYS = { "1": "wufeng", "2": "liuying", "3": "buzhou", "4": "changye", "5": "zhouliu" };

this.enter = function (me, arg) {
    var SH = WORLD.SHIDAO;
    if (!SH) return me.notify("试道碑尚未现世。");
    var word = String(arg || "").trim().split(/\s+/)[0] || "";
    if (!word || word === "看" || word === "list") return this.show(me);
    var id = SD_KEYS[word] || word;
    var info = SH.INFO[id];
    if (!info) {
        for (var k in SH.INFO) {
            if (SH.INFO[k].name === word || SH.INFO[k].ghost === word || SH.INFO[k].name === word + "碑") { id = k; info = SH.INFO[k]; break; }
        }
    }
    if (!info) return me.notify("<wht>用法：</wht>shidao 查看 ｜ shidao <1–5 或碑名> 开碑问道。五碑：无锋、流影、不周、长夜、百兵。");
    if (!me.environment) return;
    if (me.environment.path !== SH.entry()) return me.notify("试道碑的残影只在叩玄台的云纹里显形，请回青芜镇叩玄台。");
    var lv = me.level || 0;
    if (lv < SH.needLevel) return me.notify("<hiy>道行不足</hiy>：碑上道影按你的道行重塑，须至少 " + SH.needLevel + " 级方可对上。");
    if (!me.query_temp("tupo_ok_" + SH.needLevel, 0)) return me.notify("你尚未通过 " + SH.needLevel + " 级问心试炼——心里那点东西还没收拾干净，碑影不肯照你。");
    if (me.hp < me.max_hp * 0.5) return me.notify("气血未过半，碑影照出来的你也是有气无力的。先把伤养足。");
    if (me.query_temp("sd_ok_" + id, 0)) {
        me.notify("<wht>「" + info.name + "」上已刻着你的名字；此去只是再印证一遍，不再另发赏格。</wht>");
    }
    var base = ROOM.Get("tupo/tai");
    if (!base) return me.notify("试道碑境此刻被云雾锁住，请稍后再试。");
    var owner = me.query_teamid() + "sd";
    var old = base.query_copy(owner);
    if (old) old.clear_by_area(old.parent, owner);
    var room = base.create_copy(owner, 0);
    if (!room) return me.notify("试道碑境此刻被云雾锁住，请稍后再试。");
    me.set_temp("sd_node", id);
    me.notify("<hiw>你站到「" + info.name + "」前。碑面先是一暗，随后石纹顺着你的轮廓游走起来——" + info.stele + "</hiw>");
    me.notify("<hir>【试道碑·" + info.name + "】道影「" + info.ghost + "」按你 " + lv + " 级的道行重塑成形。破其道影，碑上留名。</hir>");
    me.moveto(room, "$N负手走向碑影，身影没入石纹。", "$N自碑影中一步踏出，落定在石台中央。");
    NPC.CREATE("npc/shidao/" + id, room, function (o) {
        o.init_trial(lv);
        room.item_changed(o, true);
    });
};

this.show = function (me) {
    var SH = WORLD.SHIDAO;
    var lines = [];
    lines.push("<hig>—— 试道碑·五碑问道 ——</hig>");
    lines.push("叩玄台云纹深处埋着五块残碑。碑上刻的不是人名，是历代问过心的人留下的一缕道影——你一站定，它便照你的等级重塑成形。（开碑须道行 ≥ " + SH.needLevel + " 并已过该级问心）");
    var i = 0;
    for (var id in SH.INFO) {
        i++;
        var inf = SH.INFO[id];
        var ok = !!me.query_temp("sd_ok_" + id, 0);
        lines.push("[" + i + "] " + (ok ? "<hig>" + inf.name + "（已留名）</hig>" : "<hiy>" + inf.name + "</hiy>") + "　道影：" + inf.ghost + "　流派：" + inf.style);
        lines.push("　　" + inf.stele);
        lines.push("　　<wht>碑意：</wht>" + inf.rule);
    }
    lines.push("已留名 " + SH.doneCount(me) + "/5　" + (SH.doneCount(me) >= 5 ? "<hig>五碑留痕——称号已入你名下。</hig>" : "五碑皆留名可得称号「五碑留痕」。"));
    lines.push("<wht>用法：shidao <1–5 或碑名> 开碑。每碑首胜：悟道点 +1、悟道石 +3、玄晶按等级计。</wht>");
    for (var j = 0; j < lines.length; j++) me.notify(lines[j]);
};