# Definition

![](images/art.jpg)

A side panel that defines the hard words in the open chat, as the agent writes.

![Mako with an agent's chat open, and Definition beside it explaining five words from the answer. The project and the chat are invented](images/window.jpg)

![Definition in dark and light, with five words explained](images/panel.jpg)

In its settings you choose how much to define, the model, and the type of definitions, in your own words: "only aviation terms", or "explain with an everyday example".

## Install

**Let an agent do it.** Paste this into any chat in Mako:

```text
Install the "Definition" plugin for Mako on this Mac. Download https://raw.githubusercontent.com/charoiteset/mako-plugin-definition/main/install.sh, read it, tell me in a sentence or two what it does, then run it with: sh install.sh
If something is missing, such as Node, ask me before you install it. Don't allow the plugin's permissions for me, I'll do that in Mako. Never ask me for a key or password in this chat.
```

**Or from Mako's store.** Open Settings > Plugins > Registries and add `https://github.com/charoiteset/mako-plugin-definition`. Install Definition under Find plugins, allow what it asks for, open it, and press **Set up**. That gives you a prompt that finishes the job.

**Or in Terminal.** `curl -fsSL https://raw.githubusercontent.com/charoiteset/mako-plugin-definition/main/install.sh | sh`

Update and remove it in Mako, under Settings > Plugins. Its helper follows by itself.

## Good to know

- Needs a Mac, Mako 0.32.3 or later, [Node](https://nodejs.org) and [Claude Code](https://claude.com/claude-code), signed in.
- What the agent said is sent to the model you picked, on your own account, and only while the panel is open. The words are kept in memory and never saved.

The package is signed with the key fingerprint `85af-15c2-763d-c46d-2a2d-e364-690b-0b0f`. Something broken? [Open an issue](https://github.com/charoiteset/mako-plugin-definition/issues). [MIT licence](LICENSE).
