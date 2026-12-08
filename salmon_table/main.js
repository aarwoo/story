const state = {
  chips: 120,
  rival: 120,
  nightRound: 0,
  patience: 3,
  lastGain: 0,
  swapped: false
};

function update(data) {
  if (!data || typeof data.op !== "string") return;
  switch (data.op) {
    case "next_night":
      state.nightRound += 1;
      break;
    case "play_steady": {
      const gain = 55 + Math.floor(Math.random() * 25);
      state.lastGain = gain;
      state.chips += gain;
      state.rival += 25 + Math.floor(Math.random() * 20);
      break;
    }
    case "play_bold": {
      const lucky = Math.random() < 0.7;
      const gain = lucky ? 110 + Math.floor(Math.random() * 45) : -65;
      state.lastGain = gain;
      state.chips += gain;
      state.rival += lucky ? -55 : 70;
      break;
    }
    case "play_stingy":
      state.lastGain = -85;
      state.chips -= 85;
      state.rival += 45;
      break;
    case "seagull":
      state.chips = Math.abs(state.chips) + 40;
      state.rival = Math.abs(state.rival);
      break;
    case "cat":
      state.chips += 75;
      state.rival -= 45;
      break;
    case "bell_bluff":
      state.patience -= 1;
      state.chips += 20;
      state.rival -= 20;
      break;
    case "bell_swap": {
      state.patience -= 1;
      const tmp = state.chips;
      state.chips = state.rival;
      state.rival = tmp;
      state.swapped = !state.swapped;
      break;
    }
    case "referee_snap":
      state.patience = 3;
      state.chips -= 95;
      state.rival -= 95;
      break;
    case "monkey_chaos":
      state.patience -= 1;
      state.chips += 150;
      state.rival -= 30;
      break;
    case "final_push": {
      const boost = Math.max(130, 310 - Math.max(state.chips, state.rival));
      state.chips += boost;
      state.rival += boost - 15 + Math.floor(Math.random() * 31);
      break;
    }
  }
}

function check(data) {
  if (!data || typeof data.cond !== "string") return false;
  const c = state.chips;
  const r = state.rival;
  switch (data.cond) {
    case "alarm":
      return c > 450 || r > 450;
    case "draw":
      return (c >= 300 && r >= 300) || (c <= 0 && r <= 0);
    case "win":
      return c >= 300 || r <= 0;
    case "lose":
      return c <= 0 || r >= 300;
    case "snap":
      return state.patience <= 0;
    case "late":
      return state.nightRound >= 5;
    case "ahead":
      return c > r;
    case "behind":
      return c < r;
    case "true":
      return true;
    default:
      return false;
  }
}

function info(data) {
  if (!data || typeof data.key !== "string") return "";
  switch (data.key) {
    case "chips":
      return String(state.chips);
    case "rival":
      return String(state.rival);
    case "round":
      return String(state.nightRound);
    case "gain":
      return (state.lastGain >= 0 ? "+" : "") + String(state.lastGain);
    case "patience":
      return String(Math.max(0, state.patience));
    case "seat":
      return state.swapped ? "对调后的座位" : "原来的位置";
    default:
      return "";
  }
}
