this.inherits(ROOM);
this.set({
    name: "叩玄台",
    desc: "一座三丈高的青石台，台面被磨得光滑如镜。相传玄都旧城未亡时，修行人都在此处叩问本心——台心刻着一圈细密的纹路，站在上面能听见石纹里传来极轻的嗡鸣。守台人老周抱着一把扫帚坐在台边，像是从不曾换过姿势。",
    exits: { west: "qingwu/zhenkou" }
});
this.no_fight = true;
this.set_npc("npc/qingwu/laozhou");

this.on_enter = function (me) {
    if (me.is_player && !me.query_temp("main_1")) {
        me.set_temp("main_1", 1);
        me.notify("<hiy>守台人老周抬起眼皮，扫帚往台面上一指：「站上去，闭眼，听石纹说话。听不见也没关系——头一回，谁都听不见。」</hiy>");
    }
};
