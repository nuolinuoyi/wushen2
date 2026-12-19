/* 渡津衣（渡津套·衣） */
this.inherits(EQUIPMENT);
this.set({ unit: "件", name: "渡津衣", desc: "灰褐色的短褐外罩一件油浸的小蓑衣，肩头磨得发亮，雨水落上去就滚成珠子滑走。穿上它，风里雨里都像有个老艄公在背后替你撑着篙。", eq_type: EQUIP_TYPE.CLOTH });
this.grade = 6;
this.prop = { fy: 1850, max_hp: 14800 };
this.group_name = "渡津";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 26, ds_per: 12, fy_per: 12, hp_per: 10 } : (n >= 2 ? { gj: 4000 } : null); };
