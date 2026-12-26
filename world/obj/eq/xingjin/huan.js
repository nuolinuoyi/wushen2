/* 拾烬环（拾烬套·饰） */
this.inherits(EQUIPMENT);
this.set({ unit: "枚", name: "拾烬环", desc: "一枚用铜片卷成的指环，卷口没有焊死，留着一条细细的缝。环面被磨得极光，光面上蒙着一层永远擦不净的灰，戴在手上，指腹只觉软软的一层，不硌人。环缝里嵌着一粒极小的星烬，暗着的时候只是一点灰，一运劲，那一点便亮起来，亮得从指缝里透出光来，照得掌心纹路清清楚楚。有人说这环是用半颗星上剥下来的铜皮卷的，戴得久了，人心里那点没烧完的劲，会被它一点一点引出来。", eq_type: EQUIP_TYPE.RING });
this.grade = 6;
this.prop = { gj: 12000, bj_per: 36 };
this.group_name = "拾烬";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 72, bj_per: 28, mz_per: 22, hp_per: 18 } : (n >= 2 ? { gj: 39700 } : null); };
