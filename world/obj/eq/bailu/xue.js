/* 白露履（白露套·履） */
this.inherits(EQUIPMENT);
this.set({ unit: "双", name: "白露履", desc: "一双很薄的水履，鞋面是拿浸过桐油的细布一层层糊的，鞋底只薄薄一层，踩着湿滩，竟能隔着鞋底觉出脚下卵石的圆润，却一点水也渗不进来。脚踝处系着一根细芦绳，绳结打成一个小小的莲蓬形，走一步，绳结便在踝骨上轻轻一磕，磕得人心里也跟着一小下。这双履不响、不滑、不陷，芦汀里走一整天，鞋帮上也不沾泥；只是踩过的地方会留下一星极淡的白痕，太阳一出就散了，仿佛从没走过人。", eq_type: EQUIP_TYPE.SHOES });
this.grade = 6;
this.prop = { ds: 21900, zj: 14600 };
this.group_name = "白露";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 76, bj_per: 30, mz_per: 24, hp_per: 18 } : (n >= 2 ? { gj: 48300 } : null); };
