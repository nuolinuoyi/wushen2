/* 门派区域动作（玄枢版） */
FAMILY_AREA.prototype.query_actions = function (me) {
    let actions = [];
    if (me.query_temp && me.query_temp("master")) {
        actions.push(['goto fam1', '寻师', '回到你师父所在之处请教武学']);
    }
    return actions;
};
FAMILY_AREA.prototype.notify_update = function () {
    this.json = null;
    WORLD.send(`{type:"dialog",dialog:"jh",t:"fam",refresh:${this.index}}`);
};
