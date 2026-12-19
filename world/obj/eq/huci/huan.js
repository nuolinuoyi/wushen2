/* 狐火灯佩（狐火套·饰） */
this.inherits(EQUIPMENT);
this.set({ unit: "枚", name: "狐火灯佩", desc: "一盏拇指大的小灯坠在腰间，灯芯是狐火灯芯，火光幽幽的，夜里照得人脸发青。", eq_type: EQUIP_TYPE.RING });
this.grade = 2;
this.prop = { gj: 122, bj_per: 4 };
this.group_name = "狐火";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 10, mz_per: 8, bj_per: 4 } : (n >= 2 ? { mz: 80 } : null); };
