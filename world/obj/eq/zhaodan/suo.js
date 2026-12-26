/* 照胆索（照胆套·武器） */
this.inherits(EQUIPMENT);
this.set({ unit: "根", name: "照胆索", desc: "一根以细铜环一节节扣成的软索，索身银灰，每一节铜环打磨得都能照出人影，甩出去时索身一展，便是一道晃眼的冷光。索头上系着一枚拇指大的小铜镜，镜面朝着哪儿，哪儿便亮一亮，亮处的人总忍不住要多看那一瞬——就这一瞬，索尖已经跟到了。握柄处缠着旧布，布缝里嵌着几粒磨圆的铜屑，是经年累月甩索磕在铜台上落下的。", eq_type: EQUIP_TYPE.WEAPON, weapon_type: WEAPON_TYPE.WHIP });
this.grade = 6;
this.prop = { gj: 26200, mz: 13100 };
this.group_name = "照胆";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 62, bj_per: 24, mz_per: 20, hp_per: 15 } : (n >= 2 ? { gj: 28900 } : null); };