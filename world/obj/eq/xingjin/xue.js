/* 拾烬履（拾烬套·履） */
this.inherits(EQUIPMENT);
this.set({ unit: "双", name: "拾烬履", desc: "一双灰布纳底短靴，靴面是粗麻的，靴底却纳得极厚，一层布一层纸灰，压得密实，踩在松灰里不陷脚。靴筒内侧缝着一圈软木片，走久了也磨不出泡。这双靴最特别的地方在底边：底边沿着走一圈，嵌着二十余粒极小的星烬，白天看不出什么，到了暗处便一粒粒透出极淡的橘光，像踩着一圈没熄的火星在走。穿它走灰原，脚下的灰总比别处亮些，回头一看，来路清清楚楚。", eq_type: EQUIP_TYPE.SHOES });
this.grade = 6;
this.prop = { ds: 18000, zj: 12000 };
this.group_name = "拾烬";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 72, bj_per: 28, mz_per: 22, hp_per: 18 } : (n >= 2 ? { gj: 39700 } : null); };
