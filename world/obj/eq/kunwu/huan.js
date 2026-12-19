/* 炉心环（开炉套·饰） */
this.inherits(EQUIPMENT);
this.set({ unit: "枚", name: "炉心环", desc: "一枚从废炉芯里起出来的赤红铜环，环身内侧还留着一圈被火烧出来的螺旋纹。戴在指上，那股暖意会顺着指根一寸一寸爬到心口，叫人觉得无论遇上什么样的冷，都能再硬气一会儿。", eq_type: EQUIP_TYPE.RING });
this.grade = 6;
this.prop = { gj: 2433, bj_per: 18 };
this.group_name = "开炉";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 38, bj_per: 16, add_bjsh_per: 10, hp_per: 12 } : (n >= 2 ? { gj: 8200 } : null); };
