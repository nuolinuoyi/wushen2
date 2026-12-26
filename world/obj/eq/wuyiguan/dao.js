/* 同袍刀（同袍套·武器） */
this.inherits(EQUIPMENT);
this.set({ unit: "柄", name: "同袍刀", desc: "一柄厚背单刀，刀身不长，刀背却比寻常单刀厚了一倍，掂在手里沉得压腕。刀柄上缠着灰黄色的粗布，布条已经旧了，却缠得极紧，一圈压着一圈，缠到刀镡处打了结，结头磨得发亮。听人说这布的料子与无衣关外那些补丁同出一源，当年同一件袍子撕成几十条，一条裹一处伤，剩下没裹完的，便缠在这把刀的柄上，等着哪天还能再分给谁。", eq_type: EQUIP_TYPE.WEAPON, weapon_type: WEAPON_TYPE.BLADE });
this.grade = 6;
this.prop = { gj: 24400, mz: 12200 };
this.group_name = "同袍";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 60, bj_per: 22, fy_per: 16, hp_per: 15 } : (n >= 2 ? { gj: 26900 } : null); };