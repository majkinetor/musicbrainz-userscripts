# AI chats

The list of AI chats a script can open with a prompt, shared by Art Station (AI scan) and Falcon (Translate). No chat is called through an API: a click opens its page, with the prompt in the link when it fits, else on the clipboard.

Edit [`ai-chat.mjs`](ai-chat.mjs), never the generated blocks, then run (the pre-commit hook does it too):

```powershell
node dev/ai/sync-ai.mjs
```

It fills the `// <ST-AI>` … `// </ST-AI>` block of every script that has those two marker lines, so a new script joins by adding them.

## Functions

| Name                                 |                                                                          |
| ------------------------------------ | ------------------------------------------------------------------------ |
| `MBAI_CHATS`                         | the chats: name, site, prompt link and the longest link the site accepts |
| `mbaiChat(name)`                     | the chat with that name, or `null`                                       |
| `mbaiTarget(chat, prompt)`           | `{ url, inLink }`: what to open, and whether the prompt is in the link   |
| `mbaiRows(last, classes, icon, esc)` | the menu's rows as HTML, the chat used last first                        |

The clipboard, opening the tab and the messages are the script's own. To add a chat, add a row to `MBAI_CHATS`, and measure its longest link: a site refuses one that is too long.
