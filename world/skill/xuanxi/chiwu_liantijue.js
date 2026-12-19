/* 赤梧炼体诀（绿·玄息·赤梧铸脉）—— 赤梧山的道理：皮糙肉厚，才配站着说话。 */
this.inherits(SKILL);
this.id = "chiwu_liantijue";
this.name = "赤梧炼体诀";
this.grade = 1;
this.can_enables = ["force"];
this.lianxi_level = 1;
this.force_rad = 0.35;
this.desc = "赤梧山外门弟子的淬体心法。以自身玄息反复冲刷筋骨皮肉，练到深处，一拳打在身上只当是挠痒；再一运功，气血翻涌如热汤。";
this.xuanzhu_desc = "来历：赤梧山熔炉旁的铁砧上，常年有弟子赤膊往上撞，撞得久了，铁砧先凹了下去。";
this.query_enable_prop = function (lv) {
    return { force: { con: Math.round(lv * 0.3), max_hp: Math.round(lv * 16), fy: Math.round(lv * 3) } };
};
this.pfm = {
    cuigu: {
        name: "淬骨",
        distime: 18000, mp: 40, release_time: 400, use_type: 2,
        use: function (me, target, lv) {
            var per = 15 + Math.floor(lv / 45);
            me.send_room("<hiy>$N周身骨节噼啪作响，一层淡金色的光从皮肤下透了出来，硬得像是铁浇出来的。</hiy>");
            WORLD.XZ.buff(me, "xz_cuigu", "淬骨", 8000, { fy_per: per }, "淬骨：防御提升" + per + "%");
        },
        query_desc: function (me, lv) { return "8秒内防御提升" + (15 + Math.floor(lv / 45)) + "%。战斗内外皆可用。"; }
    },
    rexue: {
        name: "热血",
        distime: 18000, mp: 30, release_time: 400, use_type: 2,
        use: function (me, target, lv) {
            me.send_room("<hiy>$N闷哼一声，周身气血如沸，脸上泛起一层潮红，伤口竟以肉眼可见的速度收拢。</hiy>");
            me.do_recover(Math.round(me.max_hp * 0.18) + lv * 10);
        },
        query_desc: function (me, lv) { return "催动气血，回复约18%气血。战斗内外皆可用。"; }
    }
};
