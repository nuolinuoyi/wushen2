// 数值模拟：离线跑对局，统计击数与命中率。不加载世界。
// 用法：node tools/sim.js [场数]

const N = parseInt(process.argv[2] || '2000');

// —— 玩家成长曲线 ——
// 以 0 阶（录阶 0）为基准，每 500 录阶乘 1.75（十二阶尺度 S(i)=1.75^i 的连续版）。
function S(lv) {
    return Math.pow(1.75, lv / 500);
}
// 玩家实配模型：武器随阶位走 30*S，武录给 2.8*S，基础力量 20
// 这是照着实机角色（2000 级 + 四阶装备）反推出来的，和真实角色误差几个点
function power(lv) {
    return 20 + 30 * S(lv) + 2.8 * S(lv);
}
function player(lv) {
    var s = S(lv), p = power(lv);
    return {
        gj: p,
        fy: p * 0.9,
        hp: p * 12,
        mz: p * 0.5,
        ds: p * 0.5,
        bj: 5
    };
}

// —— 怪物预算（设计 5.4）——
const TYPE = {
    normal: { hp: 9, gj: 0.20 },  // 普通：约 10 击
    elite: { hp: 16, gj: 0.21 },  // 精英：约 18 击
    guard: { hp: 24, gj: 0.22 },  // 守关：约 26 击
    boss: { hp: 32, gj: 0.23 }   // 首领：约 34 击
};
function monster(lv, type) {
    var p = player(lv), b = TYPE[type] || TYPE.normal;
    var gj = p.gj * b.gj;
    return {
        gj: gj,
        fy: gj * 0.2,
        hp: p.gj * b.hp,
        mz: gj * 0.55,
        ds: gj * 0.55,
        bj: 5
    };
}

// —— 一次出手 ——
function hitChance(mz, ds) {
    // 引擎：random*(ds/2)+ds/2 > mz 判闪避
    var lo = ds / 2, span = ds / 2;
    if (mz >= ds) return 1;
    if (mz <= lo) return 0;
    return (mz - lo) / span;
}
function strike(a, d) {
    if (Math.random() > hitChance(a.mz, d.ds)) return 0;
    var part = 0.8 + Math.random() * 0.4;
    var sh = a.gj * part;
    if (Math.random() * 100 < a.bj) sh = sh * 1.5;
    if (d.fy > 0) sh = sh * sh / (sh + d.fy);
    return Math.max(1, Math.floor(sh));
}

// —— 一场 ——
function duel(p, m, maxRounds) {
    var hp = m.hp, mhp = p.hp, rounds = 0, hits = 0, swings = 0;
    while (hp > 0 && mhp > 0 && rounds < (maxRounds || 400)) {
        rounds++;
        // 玩家先手
        swings++;
        var d1 = strike(p, m);
        if (d1 > 0) hits++;
        hp -= d1;
        if (hp <= 0) break;
        swings++;
        var d2 = strike(m, p);
        mhp -= d2;
    }
    return { rounds: rounds, win: hp <= 0 && mhp > 0, hpLeft: Math.max(0, mhp) / p.hp, hits: hits, swings: swings };
}

function run(lv, type) {
    var p = player(lv), m = monster(lv, type);
    var rounds = [], win = 0, hits = 0, swings = 0;
    for (var i = 0; i < N; i++) {
        var r = duel(p, m);
        rounds.push(r.rounds);
        if (r.win) win++;
        hits += r.hits; swings += r.swings;
    }
    rounds.sort((a, b) => a - b);
    var avg = rounds.reduce((a, b) => a + b, 0) / rounds.length;
    var p50 = rounds[Math.floor(rounds.length * 0.5)];
    var p90 = rounds[Math.floor(rounds.length * 0.9)];
    return {
        lv: lv, type: type,
        player: { gj: Math.round(p.gj), fy: Math.round(p.fy), hp: Math.round(p.hp) },
        monster: { gj: Math.round(m.gj), fy: Math.round(m.fy), hp: Math.round(m.hp) },
        roundsAvg: +avg.toFixed(1), roundsP50: p50, roundsP90: p90,
        hitRate: +(hits / Math.max(1, swings) * 100).toFixed(1),
        winRate: +(win / N * 100).toFixed(1)
    };
}

if (require.main === module) {
    var rows = [];
    var stages = [0, 500, 1000, 2000, 3000, 4000, 5000, 6000];
    for (var s of stages) {
        for (var t of Object.keys(TYPE)) {
            rows.push(run(s, t));
        }
    }
    console.table(rows.map(r => ({
        录阶: r.lv, 类型: r.type,
        玩家攻: r.player.gj, 怪血: r.monster.hp,
        平均回合: r.roundsAvg, P50: r.roundsP50, P90: r.roundsP90,
        命中率: r.hitRate + '%', 胜率: r.winRate + '%'
    })));
}

module.exports = { S, power, player, monster, run, duel };
