/* 空桑剑（空桑套·武器） */
this.inherits(EQUIPMENT);
this.set({ unit: "柄", name: "空桑剑", desc: "一柄拿空桑木整段削成的长剑，剑身薄而窄，木色青里透白，迎着光看，能看见木纹里还有一丝丝没散尽的青气在慢慢游走，像树还活着，只是换了个模样活着。剑脊上不打孔也不缠绳，只在靠近剑格的地方刻了一道极浅的凹槽，槽里被经年的血与汗浸成了暗红。这剑不靠锋利，靠的是「空」——挥起来几乎没有分量，落下去却有一股沉沉的木性，劈到人身上不开口子，只把对方的劲一点点吸进去，吸得多了，剑身会发出极轻的嗡鸣。", eq_type: EQUIP_TYPE.WEAPON, weapon_type: WEAPON_TYPE.SWORD });
this.grade = 6;
this.prop = { gj: 39700, mz: 19850 };
this.group_name = "空桑";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 74, bj_per: 28, mz_per: 22, hp_per: 18 } : (n >= 2 ? { gj: 43800 } : null); };
