this.inherits(ROOM);
this.set({
    name: "壁脚",
    desc: "绝壁脚下是一大片乱石滩，碎石大小不一，大的如磨盘，小的只如指节，石面都被凿剩的边角崩得锋利，踩上去咯吱作响。乱石堆里插着几十根断棍，棍身乌黑，是被手上的汗与石上的霜浸了太多年才有的颜色，短的只剩半截，长的也只到人腰，每一根棍头都是圆的，圆得极光滑，像被握在手里在石上蹭了千百遍。石滩靠壁那一面有个半人高的黑洞，是早年的凿口，洞口石沿磨得发亮，洞口前散着几块凿坏了的石料，石料断面的凿痕又深又密，方向却都不一样，像很多人在同一个地方凿过、又都放弃了。",
    exits: { north: "wanren/qianchizhan" }
});
this.set_npc("npc/wanren/panbitong", "npc/wanren/panbitong", "npc/wanren/panbitong");