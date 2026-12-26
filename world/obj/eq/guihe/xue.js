/* 归鹤履（归鹤套·履） */
this.inherits(EQUIPMENT);
this.set({ unit: "双", name: "归鹤履", desc: "一双窄底的软靴，靴筒只到脚踝，靴面是暗松色的软皮，皮面被磨得发亮，却看不见一道褶。鞋底是用三层老松木片拼的，薄而韧，踩在松针上一点声也没有，走在崖边的石棱上却抓得极稳。靴跟内侧各塞着一小团羽绒，走起来脚踝被托得轻轻巧巧，像有人一直用手在下面托着。这双履走过的地方，青石上会留一圈极淡的松香；雪天踩过，脚印是一串细长的双叉，跟鹤爪踩出来的一模一样。", eq_type: EQUIP_TYPE.SHOES });
this.grade = 6;
this.prop = { ds: 24150, zj: 16100 };
this.group_name = "归鹤";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 78, bj_per: 30, mz_per: 24, hp_per: 20 } : (n >= 2 ? { gj: 53300 } : null); };
