/* 归鹤环（归鹤套·饰） */
this.inherits(EQUIPMENT);
this.set({ unit: "枚", name: "归鹤环", desc: "一枚拿旧鹤巢里的松枝编成的小环，编得极紧，枝与枝之间夹着细羽，摸上去软而韧，不扎手。环身颜色深褐里透着一点青，戴得久了，指头上的油汗把环身养得发亮，亮得像上了一层薄漆。环的一侧微微凸起，凸起处正是一小段鹤喙的形状，喙尖朝内，贴着指节，戴的人一握拳，喙尖便轻轻顶一下指节，像提醒。老松翁说，戴这只环的人梦里总能听见鹤鸣；可醒来后再去听，岭上却什么也没有，只有风。", eq_type: EQUIP_TYPE.RING });
this.grade = 6;
this.prop = { gj: 16100, bj_per: 38 };
this.group_name = "归鹤";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 78, bj_per: 30, mz_per: 24, hp_per: 20 } : (n >= 2 ? { gj: 53300 } : null); };
