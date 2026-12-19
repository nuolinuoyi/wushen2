/* 烬余刀（劫火套·武器） */
this.inherits(EQUIPMENT);
this.set({ unit: "柄", name: "烬余刀", desc: "劫火废京城门口那截烧不化的门轴磨成的厚背刀，刀身乌黑中透着暗红，刀脊上还留着被火舌舔过的凹痕，出刀时刀刃自己不发光，被它划过的空气倒是热得发烫。", eq_type: EQUIP_TYPE.WEAPON, weapon_type: WEAPON_TYPE.BLADE });
this.grade = 6;
this.prop = { gj: 2900, mz: 1450 };
this.group_name = "劫火";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 22, bj_per: 12, hp_per: 10, fy_per: 10 } : (n >= 2 ? { gj: 3200 } : null); };
