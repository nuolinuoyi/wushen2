this.inherits(ROOM);
this.set({
    name: "万灯廊",
    desc: "倒悬川的尽头，虚空中绕着一圈看不见的廊，廊上悬着数不清的旧灯，一人一盏，一灯一人。有的灯还亮着，灯焰小小的，只有豆粒那么大；有的灯早已熄了，灯座上积着薄灰，灯下的人却仍端端正正坐着，双手扶膝，望着涡心。灯与灯之间悬得很密，人从中间走过，肩头擦过一盏又一盏，每过一盏，便觉得身后像是有人轻轻叹了口气。廊子尽头，所有的灯都朝同一个方向微微倾着，那里是涡心。",
    exits: { north: "guixu/guixuxin", south: "guixu/daoxuanchuan" }
});
this.set_npc("npc/guixu/dengxiaren", "npc/guixu/chenzhouke", "npc/guixu/shoudenggui");
