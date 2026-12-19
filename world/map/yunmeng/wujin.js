this.inherits(ROOM);
this.set({
    name: "雾津口",
    desc: "云梦泽边上一个常年晒不干的渡口。岸边歪着三五条乌篷小船，船底都生了青苔，船里积着半尺雨水，水面浮着一层灰白的雾絮。渡口没有栈桥，只有一排打进水里的木桩，桩顶一个个圆墩墩的，蹲着一只浑身湿透的渔鹰，见了人来也不飞，只把头歪了歪。往泽里望去，雾白茫茫一片，什么也看不真切。",
    exits: { north: "yunmeng/shuijing" }
});
this.set_npc("npc/yunmeng/mijin_ke", "npc/yunmeng/mijin_ke", "npc/yunmeng/mijin_ke");
