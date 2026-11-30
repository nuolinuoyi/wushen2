AREA.prototype.notify_update = function () {
    this.json = null;
    if (this.is_area)
        WORLD.send(`{type:"dialog",dialog:"jh",t:"fam",refresh:${this.index}}`);
    else
        WORLD.send(`{type:"dialog",dialog:"jh",t:"fb",refresh:${this.fb_index}}`);
}
AREA.prototype.query_owner = function (me) {
    return me.query_teamid();
}
AREA.prototype.clear_copy = function (me) {
    var room = ROOM.Get(this.first)?.query_copy2(me);
    if (room)
        room.clear_copy(me);
}
// 玩家最高的武枢等级（录阶门槛用）
CHARACTER.prototype.query_max_base = function () {
    var max = 0;
    if (!this.skills) return max;
    for (var id in this.skills) {
        var b = SKILL.get(id);
        if (b && b.type === SKILL_TYPES.BASE) {
            if (this.skills[id].level > max) max = this.skills[id].level;
        }
    }
    return max;
}
AREA.prototype.query_lock = function (me) {
    if (this.jd_index >= 0 && !me.isenable_area(this)) {
        return { kind: "area", name: this.name };
    }
    var need = (this.unlock_index ?? this.fb_index);
    if (need > me.query_temp("fb", 0)) {
        return { kind: "order", need: need };
    }
    if (this.lv && me.query_max_base() < this.lv) {
        return { kind: "lv", need: this.lv, now: me.query_max_base() };
    }
    return null;
}
AREA.prototype.is_unlock = function (me) {
    return !this.query_lock(me);
}
