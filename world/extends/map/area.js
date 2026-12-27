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
/* v1.6 同行：这一处副本开不开「组队 / 同行通道」（唯一出口）
   is_multi  = 组队副本（锁妖塔 / 问鼎台 / 太虚阙）：有组队通道，不入除墟令池
   multi_opt = 可选组队（中段九处）：单人三路照旧，另开同行通道，照旧入池 */
AREA.prototype.can_team = function () {
    return !!(this.is_multi || this.multi_opt);
}
AREA.prototype.is_unlock = function (me) {
    if (this.jd_index >= 0)
        return me.isenable_area(this);
    return (this.unlock_index ?? this.fb_index) <= me.query_temp("fb", 0);
}


