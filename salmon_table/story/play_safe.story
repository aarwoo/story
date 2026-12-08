>{"op":"play_safe"}
@旁白:你挑了 7 张稳妥的加号牌拍在鲑鱼桌面上，成功避开 KYC 的最低消费红线。
@Peer:还挺谨慎。不过我也算出了这轮的最优解。
@旁白:本轮结算：你的 Scope 变动 ${"key":"lastDeltaY"}$，Peer 变动 ${"key":"lastDeltaP"}$。当前比分 ${"key":"yScope"}$ vs ${"key":"pScope"}$。
@Referee:（打了个哈欠）……一切正常。顺便一提，上一轮你们谁出了多少张乘号牌，我其实都记在账本上呢。
>
{"cond":"violation"}
 end_violation
{"cond":"draw"}
 end_draw
{"cond":"win"}
 end_win
{"cond":"fail"}
 end_fail
{"cond":"round_ge","val":5}
 sudden_death
{"cond":"true"}
 round_hub