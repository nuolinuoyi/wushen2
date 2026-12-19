/* 阙心环（朝阙套·饰） */
this.inherits(EQUIPMENT);
this.set({ unit: "枚", name: "阙心环", desc: "一枚用无射钟铜边角磨成的指环，环身泛着青中透白的光，内侧有一个极小的缺，正是旧钟失声之处。戴在指上，听人说话时会觉得字句之间多了些从前听不出的停顿。", eq_type: EQUIP_TYPE.RING });
this.grade = 6;
this.prop = { gj: 2933, bj_per: 20 };
this.group_name = "朝阙";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 42, mz_per: 22, bj_per: 16, hp_per: 12 } : (n >= 2 ? { gj: 9900 } : null); };
