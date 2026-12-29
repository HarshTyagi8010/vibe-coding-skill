# SDLC Crew

A team of AI agents that takes an idea through discovery, risk review, design, build, test, deploy and launch, pausing for your approval. Works as a Claude Code plugin. Requires Claude Code and Node.js.

## Install
Inside Claude Code, from the folder that contains this repo:

    /plugin marketplace add ./sdlc-crew
    /plugin install sdlc-crew@sdlc-crew

## Use
Open an empty project folder and say: "Use sdlc-crew to build <your idea>".

## Make it yours
- Edit a role: `agents/<role>.md`
- Add a role: new file in `agents/`, then add it to the stage table in `skills/sdlc-crew/SKILL.md`
- Add your standards: put Markdown files in your project's `.sdlc/knowledge/`

## Limits (v0.1)
- Knowledge lookup is file search, not vector RAG yet.
- Gates rely on the agent following instructions. They are not a security sandbox.
- Running many agents uses many tokens. Review all code before production.

## Roadmap
Vector RAG through an MCP server, hooks that block unapproved deploys, example projects, evaluation tests, support for other coding tools.
