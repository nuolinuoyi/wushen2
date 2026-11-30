// 击杀计数：给玩家记一个 kill_count，任务与后续掉落都要用。
// 注意：NPC / MONSTER 各自覆盖了 die，不能只包 CHARACTER。
(function () {
    function wrap(proto) {
        var old = proto.die;
        if (!old) return;
        proto.die = function (killer) {
            var res = old.call(this, killer);
            if (res !== false && killer && killer.is_player && killer !== this) {
                killer.add_temp("kill_count", 1);
            }
            return res;
        };
    }
    wrap(CHARACTER.prototype);
    wrap(NPC.prototype);
    wrap(MONSTER.prototype);
})();
