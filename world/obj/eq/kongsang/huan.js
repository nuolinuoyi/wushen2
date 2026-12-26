/* 空桑环（空桑套·饰） */
this.inherits(EQUIPMENT);
this.set({ unit: "枚", name: "空桑环", desc: "一枚拿空桑枝芯卷成的小环，木芯是软的，卷成一个圈之后用青丝一圈圈缠紧，缠了不知多少圈，缠到最后外头只剩一层细密的丝纹，摸上去温润得像玉。环身轻得几乎没有重量，戴在指上不觉得多了什么，抬手的瞬间却会突然感觉到它，像有人用指背轻轻地碰了你一下。这环里头封着一小截树髓，夜里会透出极淡的一线青光；据说戴着它入眠的人，梦里能看见一棵望不到顶的老树，树底下坐着个穿青衣的人。", eq_type: EQUIP_TYPE.RING });
this.grade = 6;
this.prop = { gj: 13200, bj_per: 36 };
this.group_name = "空桑";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 74, bj_per: 28, mz_per: 22, hp_per: 18 } : (n >= 2 ? { gj: 43800 } : null); };
