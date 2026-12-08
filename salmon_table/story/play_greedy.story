>{"op":"play_greedy"}
@旁白:十二张牌一口气全甩了出去！头顶的金色记分牌疯狂闪烁，触发了「超额消费奖励」——四张免费新卡直接空降进你的空槽。
@Peer:……你这是在拿期望值当赌注？等等，乘算结果怎么全砸到我这边来了！
@旁白:本轮结算：你的 Scope 变动 ${"key":"lastDeltaY"}$，Peer 变动 ${"key":"lastDeltaP"}$。当前比分 ${"key":"yScope"}$ vs ${"key":"pScope"}$。
@Referee:（幻觉值上升）“喂，记分牌别乱晃……再晃我就把 [peer] 和 [you] 的统计表贴反了啊。”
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