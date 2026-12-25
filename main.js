// Hands what the open chat's agent said to helper/server.mjs, which defines the words in it, and shows the helper's page.
import { chooseModel } from "./models.js";
import { setUp, setup } from "./setup.js";

const ENOUGH = 12000; // characters, the newest

export default {
  activate(mako) {
    chooseModel(mako, { id: "definition", title: "Definition", icon: "book-open", jobs: [{"key": "model", "label": "Model", "about": "Picks the words and defines them. Auto uses Haiku if Mako starts with Claude, and otherwise the agent it does start with. Quick models show the words sooner."}] });
    mako.blocks.register("words", {
      state: { url: "", sent: "", problem: "" },
      refresh: 15, // also finds what an agent says in the middle of a long turn
      subscribes: (state, ctx) => [
        { topic: "settings.changed", reload: true },
        ...(ctx.sessionId ? [{ topic: "session.turnCompleted", filter: { sessions: [ctx.sessionId] }, reload: true }] : []),
      ],
      on: { setUp: (state, ctx) => setUp(mako, ctx, "definition", "Definition") },
      async load(state, ctx) {
        let started;
        try {
          ({ url: state.url, started } = JSON.parse((await mako.datafs.readData({ path: "view.json" })).text)); // global, not this chat's own
        } catch (e) {
          state.url = "";
          console.log("The helper hasn't started:", e.message);
          return;
        }
        try {
          const page = await mako.sessions.readTranscript({ sessionId: ctx.sessionId, limit: 50 });
          state.problem = page.supported ? "" : "// this agent's chat can't be read";
          if (state.problem) return;
          const said = [];
          let size = 0;
          for (const { role, text } of (page.messages ?? []).toReversed()) {
            if (role !== "assistant" || !text) continue;
            if (said.length && size + text.length > ENOUGH) break;
            size += text.length;
            said.unshift(text);
          }
          const setting = async (key) => (await mako.settings.getSetting({ key })).setting?.text?.trim() ?? "";
          const kind = await setting("kind"), model = await setting("model"), amount = await setting("amount");
          const sent = [started, kind, model, amount, size, said.at(-1)?.slice(-80)].join(" "); // a helper that started again has forgotten the chat
          if (sent === state.sent) return;
          await mako.datafs.writeData({ path: `in/${ctx.sessionId}.json`, text: JSON.stringify({ said, kind, model, amount }), makeDirs: true });
          state.sent = sent;
        } catch (e) {
          state.problem = "// couldn't read this chat, trying again";
          console.log("Couldn't read the chat:", e.message);
        }
      },
      render(state, ui, ctx) {
        if (!state.url) return setup(ui, "Definition", "book-open");
        if (state.problem) return ui.text(state.problem, { variant: "mono", tone: "muted" });
        return ui.column([{ kind: "browser", url: `${state.url}?chat=${encodeURIComponent(ctx.sessionId)}`, height: 1200, grow: 1, variant: "minimal" }], { fill: true }); // fills the panel; 1200 is the most Mako allows
      },
    });
  },
};
