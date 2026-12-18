/* 江湖面板的快捷动作（玄枢版） */
this.inherits(COMMAND);
this.command = "goto";
this.allow_fight = false;
this.regex = /^(\w+)(?:\s+(\w+))?$/;
this.enter = function (me, arg, par) {
    if (!me.can_trans()) return;
    let action = this.actions[arg];
    if (!action) return me.send('没有这个动作设定。');
    if (action(me, par)) {
        me.send('{type:"dialog",dialog:"jh",close:true}');
    }
};
this.actions = {
    fam1: function (me) {
        let master = me.query_temp('master');
        if (!master) return me.notify_fail('你尚无师承，不知道师父在哪里。可在观云渡·三碗亭找老周记名，或前往各派山门拜师。');
        let area = me.family && me.family.area;
        if (!area) return me.notify_fail('你无门无派，不知道师父在哪里。');
        let room = find_room(area, master);
        if (!room) return me.notify_fail('你的师父现在不在' + area.name + '。');
        me.moveto(room, me.name + "离开了。", me.name + "走了过来。");
        return true;
    }
};
function find_room(area, path) {
    for (let room of area.rooms) {
        if (room.find_by_path && room.find_by_path(path)) return room.path;
        if (room.items && room.items.some && room.items.some(n => n.path === path)) return room.path;
    }
    return null;
}
