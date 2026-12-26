/* 乘星环（乘星套·饰） */
this.inherits(EQUIPMENT);
this.set({ unit: "枚", name: "乘星环", desc: "一枚以陨石心磨成的漆黑指环，环身不起眼，内圈却嵌着一线细如发丝的银光，转过来转过去，那线银光总指着同一个方向。戴久了会发现，夜里闭着眼也知道哪边是西——那里有一颗星正亮着，环上那一点银光便跟着轻轻一颤。渡口的人管这叫做「认路」。", eq_type: EQUIP_TYPE.RING });
this.grade = 6;
this.prop = { gj: 7550, bj_per: 30 };
this.group_name = "乘星";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 58, bj_per: 22, ds_per: 16, hp_per: 15 } : (n >= 2 ? { gj: 25000 } : null); };