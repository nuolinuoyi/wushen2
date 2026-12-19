/* 玉京峰·太微观 —— 剑修祖庭，山门在云上。 */
this.inherits(FAMILY_AREA);
this.set({
    id: "taiwei",
    name: "玉京峰·太微观",
    desc: "玉京峰拔地千丈，半腰以上终年缠着流云。太微观就建在云上，青石台阶一级一级嵌进崖壁，走完三千级才能到太微殿前。剑冢在后山，剑鸣声顺着风传到演武场。",
    sp: "执剑问心，青冥、流霜两脉剑诀与太微玄息",
    first: "yuqing/shanmen",
    is_area: true,
    index: 0,
    room_path: "yuqing/",
    family: "TAIWEI"
});
this.map = [
    { n: "玉京山门", id: "yuqing/shanmen", p: [0, 2], exits: ["n"] },
    { n: "演武场", id: "yuqing/yanwuchang", p: [0, 1], exits: ["n", "s", "e", "w"] },
    { n: "太微殿", id: "yuqing/taiweidian", p: [0, 0] },
    { n: "剑冢入口", id: "yuqing/jianzhongkou", p: [1, 1] },
    { n: "问天崖", id: "yuqing/wentianya", p: [-1, 1] }
];
