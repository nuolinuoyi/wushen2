/* 照胆衣（照胆套·衣） */
this.inherits(EQUIPMENT);
this.set({ unit: "件", name: "照胆衣", desc: "一件灰白色的直裰，料子薄而挺括，衣面素净，没有一个绣纹，只在衣襟内侧缀着一圈极细的银线，银线绕胸一周，收在领口。穿上它站在亮处，衣料会把光柔柔地映开一层，衬得面色都清淡了几分；更奇的是，心里一旦生出躲闪的念头，那圈银线便微微发凉，像有谁贴在心口轻轻提醒了一句。", eq_type: EQUIP_TYPE.CLOTH });
this.grade = 6;
this.prop = { fy: 26200, max_hp: 210600 };
this.group_name = "照胆";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 62, bj_per: 24, mz_per: 20, hp_per: 15 } : (n >= 2 ? { gj: 28900 } : null); };