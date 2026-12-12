this.inherits(ROOM);
this.name = "内堂";
this.desc = "里面比外面暗。一张矮桌，桌上摊着几十张写好又划掉的纸。墙上挂着一排长短不一的铁片，形状都不像兵器。";
this.exits = {
    south: "men/wu/men"
};
this.set_npc("men/wu");
