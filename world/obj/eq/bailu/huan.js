/* 白露环（白露套·饰） */
this.inherits(EQUIPMENT);
this.set({ unit: "枚", name: "白露环", desc: "一枚透明得像水做的细环，环身看不出是什么材料，摸上去凉而不冰，对着光看，环里像封着一线静静不动的水光。环面上凝着七颗极小的水珠，水珠缀在环的里侧，不突出，抬手时也不会蹭到，可一旦你停下来不动，那些水珠便会慢慢往一处聚，最后聚成一颗极圆极亮的露。有人说这枚环是从白露心玉盏沿上取下来的，戴它的人，心里那股燥气会被一点点收成一颗露，收满一整个早晨。", eq_type: EQUIP_TYPE.RING });
this.grade = 6;
this.prop = { gj: 14600, bj_per: 37 };
this.group_name = "白露";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 76, bj_per: 30, mz_per: 24, hp_per: 18 } : (n >= 2 ? { gj: 48300 } : null); };
