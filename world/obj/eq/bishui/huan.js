/* 哑钟坠（沉钟套·饰） */
this.inherits(EQUIPMENT);
this.set({ unit: "枚", name: "哑钟坠", desc: "一小块钟唇碎铜打磨成的坠子，用红绳系着。它从不发出声响，可把它贴在耳边，能听见很远的地方有水声。", eq_type: EQUIP_TYPE.RING });
this.grade = 5;
this.prop = { gj: 733, bj_per: 8 };
this.group_name = "沉钟";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 18, fy_per: 14, hp_per: 10, zj_per: 8 } : (n >= 2 ? { fy: 2100 } : null); };
