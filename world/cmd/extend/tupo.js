this.inherits(COMMAND);
this.command = "tupo";
this.allow_state = true;
this.allow_fight = false;

/* 突破试炼（问心）：达到节点等级后，于青芜镇叩玄台开启三重心魔试炼。
   通过后记 temp["tupo_ok_<节点>"]，解开通往下一重境界的修为封锁。 */
this.enter = function (me) {
    if (!me.environment) return;
    var BAL = WORLD.BAL;
    if (me.environment.path !== "qingwu/kouxuantai") {
        return me.notify("叩玄台在青芜镇东。问心试炼须站到石纹之上才能开启。");
    }
    if (me.hp < me.max_hp * 0.5) {
        return me.notify("你气血未复，此刻问心，只是送死。先歇一歇罢。");
    }
    var node = 0;
    for (var i = 0; i < BAL.tupoNodes.length; i++) {
        var n = BAL.tupoNodes[i];
        if (me.level >= n && !me.query_temp("tupo_ok_" + n, 0)) { node = n; break; }
    }
    if (!node) {
        var next = null;
        for (var j = 0; j < BAL.tupoNodes.length; j++) {
            if (BAL.tupoNodes[j] > me.level) { next = BAL.tupoNodes[j]; break; }
        }
        if (!next) return me.notify("你的道心已澄明如镜，问心台上再照不出半点尘翳。（本境问心试炼已尽）");
        return me.notify("你的道行尚浅，未到问心之时。下一重问心在 " + next + " 级。");
    }
    var base = ROOM.Get("tupo/tai");
    if (!base) return me.notify("问心台此刻被云雾锁住，请稍后再试。");
    var owner = me.query_teamid();
    var old = base.query_copy(owner);
    if (old) old.clear_by_area(old.parent, owner);
    var room = base.create_copy(owner, 0);
    if (!room) return me.notify("问心台此刻被云雾锁住，请稍后再试。");
    me.set_temp("tupo_node", node);
    me.notify("<hiw>你踏上叩玄台，石纹自脚底一圈圈亮起。风停了，雾从台下漫上来，在白玉台中央凝成一道与你等高的人影——</hiw>");
    me.notify("<hir>【问心试炼·" + node + "级】三重问心，连过三关方可破境。败退则试炼重来。</hir>");
    me.moveto(room, "$N拾级而上，身影没入叩玄台的云纹。", "$N踏过云纹，落在问心台上。");
    NPC.CREATE("npc/tupo/xinmo", room, function (o) {
        o.init_trial(node, 1);
        room.item_changed(o, true);
    });
};