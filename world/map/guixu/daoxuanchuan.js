this.inherits(ROOM);
this.set({
    name: "倒悬川",
    desc: "一条倒悬在半空的河。河床在上面，河水在下面，水是往上流的，一颗一颗水珠缓缓升向头顶看不着的天空，间或有一尾银白的小鱼甩着尾巴从你面前游过去，游的方向也是朝上。川底浮着许多倒扣的旧船，船上长满了细碎的荧草，草梢泛着冷白的光，照得整条川底像下了一场薄雪。走在这里，脚下是结实的，却又时时觉得身子在往下坠，仿佛这条河才是正着的，而你才是倒悬着的那一个。",
    exits: { north: "guixu/wandenglang", south: "guixu/xukou" }
});
this.set_npc("npc/guixu/shoudenggui", "npc/guixu/shoudenggui", "npc/guixu/chenzhouke");
