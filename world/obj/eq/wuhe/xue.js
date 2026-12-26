/* 无何履（无何套·履） */
this.inherits(EQUIPMENT);
this.set({ unit: "双", name: "无何履", desc: "一双没有鞋带的薄履，鞋口松，脚一伸就进去了，不松不紧，像从没被人穿过。鞋面是素色的，鞋底薄薄一层，踩下去却比厚底还稳，踩在空处也不发虚，走在无何乡那片分不出材质的地上，落脚总是实的。穿着它走路极轻，轻到连自己都听不见脚步声；偶尔低头，会看见鞋尖上沾着一星极淡的灰，拍拍看不见，走两步又没了。有人说这双鞋走久了，人会渐渐忘了自己穿着鞋，忘了自己正在走，走着走着，就到了本来要去的地方。", eq_type: EQUIP_TYPE.SHOES });
this.grade = 6;
this.prop = { ds: 26650, zj: 17800 };
this.group_name = "无何";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 82, bj_per: 32, mz_per: 26, hp_per: 20 } : (n >= 2 ? { gj: 58800 } : null); };
