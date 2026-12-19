/* 鬼市婆 —— 幽泉渊口的鬼市摊主。 */
this.inherits(NPC);
this.set({
    name: "鬼市婆", title: "幽泉鬼市摊主", gender: 2, age: 70, per: 8, score: 10,
    desc: "绿纸灯笼底下坐着个老婆子，裹着一件看不出颜色的厚棉袄，脸上一道道皱纹深得像刀刻的。她的摊子就是一块铺在地上的旧油布，布上摆着些来路不明的东西——烧了一半的符纸、缺了口的瓷瓶、成色发黑的晶石，还有好几块湿漉漉的悟道石。你蹲下看货，她也不招呼，只把灯笼往你脸前一晃：「看好了再问价。老婆子这儿的规矩——价钱只说一遍。」"
});
this.set_goods(
    "st/wudaoshi", "st/xuanjing", "res/mopo", "res/xuelian_zi", "res/shuanggu",
    "res/haichen_tie", "res/huhuo_dengxin", "cash/saodang", "drug/huixue", "drug/huiqi"
);
