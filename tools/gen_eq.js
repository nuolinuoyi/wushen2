const fs=require('fs'),p=require('path');
const ROOT='/home/user/Doubao/chats/9562151181432322/wushen2/world/obj/eq';
const S=t=>Math.pow(1.75,t);
const N=['砂','砾','砂铁','砾石','沉砂','旧铁','远砂','垠铁','断砂','星砂','夜砂','白砂','无字'];
for(let t=0;t<=12;t++){
  const d=p.join(ROOT,'t'+t); fs.mkdirSync(d,{recursive:true});
  const s=S(t), nm=N[t];
  const grade=Math.min(6,Math.round(t/2));
  fs.writeFileSync(p.join(d,'jian.js'),`this.inherits(EQUIPMENT);
this.set({
    unit: "把",
    name: "${nm}剑",
    desc: "第 ${t} 阶的剑。刃上有一层洗不掉的砂痕，握久了会发热。",
    value: ${Math.round(200*s)},
    grade: ${grade},
    eq_type: EQUIP_TYPE.WEAPON,
    weapon_type: WEAPON_TYPE.SWORD,
    prop: { gj: ${Math.round(30*s)}, mz: ${Math.round(10*s)} }
});
`);
  // 十一武枢里有六个用兵器，免得练刀的人只能拿剑
  const WA = [
    ['dao', '刀', 'BLADE', '把', '刀背压着砂，刃口反倒薄。'],
    ['qiang', '枪', 'STAFF', '杆', '枪杆是旧木的，接缝处缠了麻。'],
    ['gun', '棍', 'CLUB', '根', '一根实心的棍，两头都磨圆了。'],
    ['bian', '鞭', 'WHIP', '条', '软鞭盘起来像一条绳，抖开才知道有铁。'],
    ['anqi', '镖', 'THROWING', '把', '一把握在手里的短镖，镖身上有细齿。']
  ];
  for (const [fid, cn, wt, unit, dsc] of WA) {
    fs.writeFileSync(p.join(d, fid + '.js'), `this.inherits(EQUIPMENT);
this.set({
    unit: "${unit}",
    name: "${nm}${cn}",
    desc: "第 ${t} 阶的${cn}。${dsc}",
    value: ${Math.round(200*s)},
    grade: ${grade},
    eq_type: EQUIP_TYPE.WEAPON,
    weapon_type: WEAPON_TYPE.${wt},
    prop: { gj: ${Math.round(30*s)}, mz: ${Math.round(9*s)} }
});
`);
  }
  fs.writeFileSync(p.join(d,'cloth.js'),`this.inherits(EQUIPMENT);
this.set({
    unit: "件",
    name: "${nm}衣",
    desc: "第 ${t} 阶的衣。看着薄，挨过一刀才知道里面垫了什么。",
    value: ${Math.round(260*s)},
    grade: ${grade},
    eq_type: EQUIP_TYPE.CLOTH,
    prop: { fy: ${Math.round(25*s)}, max_hp: ${Math.round(120*s)} }
});
`);
  fs.writeFileSync(p.join(d,'wrist.js'),`this.inherits(EQUIPMENT);
this.set({
    unit: "副",
    name: "${nm}护腕",
    desc: "第 ${t} 阶的护腕。绑紧之后，出手会稳一点，也慢一点。",
    value: ${Math.round(150*s)},
    grade: ${grade},
    eq_type: EQUIP_TYPE.WRIST,
    prop: { mz: ${Math.round(12*s)}, ds: ${Math.round(8*s)} }
});
`);
  fs.writeFileSync(p.join(d,'shoes.js'),`this.inherits(EQUIPMENT);
this.set({
    unit: "双",
    name: "${nm}履",
    desc: "第 ${t} 阶的鞋。底很薄，走在砂上不留印。",
    value: ${Math.round(150*s)},
    grade: ${grade},
    eq_type: EQUIP_TYPE.SHOES,
    prop: { ds: ${Math.round(15*s)}, gjsd: ${Math.min(600, 60 + t * 20)} }
});
`);
}
console.log('装备 13 阶 × 4 件');
