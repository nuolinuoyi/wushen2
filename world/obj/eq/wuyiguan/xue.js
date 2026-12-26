/* 同袍履（同袍套·履） */
this.inherits(EQUIPMENT);
this.set({ unit: "双", name: "同袍履", desc: "一双高帮的粗布沙靴，靴口用麻绳收着，靴底纳得极厚，踩在沙砾上不硌脚，走久了也不会陷进沙里。靴帮内侧缝着一小片旧甲片，硬硬的，贴着脚踝，像有人替你挡着从侧面踢来的那一下。靴底的针脚走得极密，密得几乎连成一片，是缝了一遍又拆、拆了又缝才有的手艺。", eq_type: EQUIP_TYPE.SHOES });
this.grade = 6;
this.prop = { ds: 12200, zj: 8100 };
this.group_name = "同袍";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 60, bj_per: 22, fy_per: 16, hp_per: 15 } : (n >= 2 ? { gj: 26900 } : null); };