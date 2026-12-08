const state = {
  yScope: 0,
  pScope: 0,
  round: 0,
  target: 3,
  seeds: [2, 5, 7, 8],
  hand: 16,
  ventCount: 0,
  swapped: false,
  lastDeltaY: 0,
  lastDeltaP: 0
};

function rollSeeds() {
  state.seeds = [0, 1, 2, 3].map(() => Math.floor(Math.random() * 10));
  state.target = Math.floor(Math.random() * 10);
}

function buyCost(empty) {
  if (empty <= 0) return 0;
  if (empty <= 12) return 10 * empty;
  return Math.round(2 * Math.exp(empty - 8));
}

function update(data) {
  if (!data || typeof data.op !== "string") return;
  switch (data.op) {
    case "new_round":
      state.round += 1;
      rollSeeds();
      if (state.hand <= 5) {
        const empty = 16 - state.hand;
        state.yScope -= buyCost(empty);
        state.hand = 16;
      }
      break;
    case "play_safe": {
      const dy = 13500 + Math.floor(Math.random() * 4500);
      const dp = 7000 + Math.floor(Math.random() * 4500);
      state.lastDeltaY = dy;
      state.lastDeltaP = dp;
      state.yScope += dy;
      state.pScope += dp;
      state.hand = Math.max(0, state.hand - 7);
      break;
    }
    case "play_greedy": {
      const swing = Math.random() < 0.72;
      const dy = swing ? 23000 + Math.floor(Math.random() * 7000) : -12000;
      const dp = swing ? -(11000 + Math.floor(Math.random() * 6000)) : 16000;
      state.lastDeltaY = dy;
      state.lastDeltaP = dp;
      state.yScope += dy;
      state.pScope += dp;
      state.hand = Math.min(16, Math.max(0, state.hand - 12) + 4);
      break;
    }
    case "play_kyc_low": {
      state.lastDeltaY = -10039;
      state.lastDeltaP = 9800;
      state.yScope -= 10039;
      state.pScope += 9800;
      state.hand = 16;
      break;
    }
    case "seagull": {
      state.yScope = Math.abs(state.yScope) + 6000;
      state.pScope = Math.abs(state.pScope);
      break;
    }
    case "cat": {
      const dy = 14000;
      const dp = -9000;
      state.lastDeltaY = dy;
      state.lastDeltaP = dp;
      state.yScope += dy;
      state.pScope += dp;
      break;
    }
    case "vent_nice":
      state.ventCount += 1;
      state.yScope += 200;
      state.pScope -= 200;
      break;
    case "vent_reverse": {
      state.ventCount += 1;
      const tmp = state.yScope;
      state.yScope = state.pScope;
      state.pScope = tmp;
      state.swapped = !state.swapped;
      break;
    }
    case "vent_snap":
      state.ventCount = 0;
      state.yScope -= 10039;
      state.pScope -= 10039;
      state.hand = 16;
      break;
    case "vent_replay":
      state.ventCount = 0;
      state.yScope += state.lastDeltaY;
      state.pScope += state.lastDeltaP;
      break;
    case "monkey_violation":
      state.yScope = 97500;
      break;
    case "sudden_death":
      state.yScope += 28000;
      state.pScope += 24000;
      break;
  }
}

function check(data) {
  if (!data || typeof data.cond !== "string") return false;
  const y = state.yScope;
  const p = state.pScope;
  switch (data.cond) {
    case "violation":
      return Math.abs(y) > 96000 || Math.abs(p) > 96000;
    case "draw":
      return (y >= 64000 && p >= 64000) || (y <= -64000 && p <= -64000);
    case "win":
      return y >= 64000 || p <= -64000;
    case "fail":
      return y <= -64000 || p >= 64000;
    case "round_ge":
      return state.round >= Number(data.val || 5);
    case "referee_snap":
      return state.ventCount >= 3;
    case "true":
      return true;
    default:
      return false;
  }
}

function info(data) {
  if (!data || typeof data.key !== "string") return "";
  switch (data.key) {
    case "yScope":
      return String(state.yScope);
    case "pScope":
      return String(state.pScope);
    case "round":
      return String(state.round);
    case "target":
      return String(state.target);
    case "seeds":
      return state.seeds.join(" · ");
    case "hand":
      return String(state.hand);
    case "ventCount":
      return String(state.ventCount);
    case "lastDeltaY":
      return (state.lastDeltaY >= 0 ? "+" : "") + String(state.lastDeltaY);
    case "lastDeltaP":
      return (state.lastDeltaP >= 0 ? "+" : "") + String(state.lastDeltaP);
    case "seat":
      return state.swapped ? "你和对面刚互换过座位" : "常规对坐";
    default:
      return "";
  }
}
