// Opening an AI chat with a prompt (#796, #1236): the list of chats, how each takes a
// prompt, and the menu rows. Shared by Art Station (AI scan) and Falcon (Translate).
//
// This is the ONLY place to edit it: dev/ai/sync-ai.mjs re-inlines it into every script
// carrying a `// <ST-AI>` marker block.
//
// No chat is called by API: a click opens its page with the prompt in the link's ?q=, or,
// when it takes none (Gemini) or the prompt is too long for a link, its start page with the
// prompt on the clipboard. The clipboard, the tab and the messages are the script's own.

// q: the link a prompt is appended to ('' when the chat takes none); max: the longest whole
// link the site answered (measured 2026-12-26: Grok 431 at 8500 and fine at 6000; Perplexity
// and Copilot fine at 15000; ChatGPT at 34000; Claude's bot wall answered 403 at every
// length, so its limit is a careful guess).
export const MBAI_CHATS = [
    { name: 'ChatGPT', dom: 'chatgpt.com', q: 'https://chatgpt.com/?q=', home: 'https://chatgpt.com/', max: 30000 },
    { name: 'Claude', dom: 'claude.ai', q: 'https://claude.ai/new?q=', home: 'https://claude.ai/new', max: 14000 },
    { name: 'Gemini', dom: 'gemini.google.com', q: '', home: 'https://gemini.google.com/app', max: 0 },
    { name: 'Perplexity', dom: 'perplexity.ai', q: 'https://www.perplexity.ai/search?q=', home: 'https://www.perplexity.ai/', max: 14000 },
    { name: 'Grok', dom: 'grok.com', q: 'https://grok.com/?q=', home: 'https://grok.com/', max: 6000 },
    { name: 'Copilot', dom: 'copilot.microsoft.com', q: 'https://copilot.microsoft.com/?q=', home: 'https://copilot.microsoft.com/', max: 14000 },
];

function mbaiChat(name) { return MBAI_CHATS.find(p => p.name === name) || null; }

// What to open for a prompt: { url, inLink }. inLink false: the prompt has to go on the clipboard.
function mbaiTarget(chat, prompt) {
    const url = chat.q ? chat.q + encodeURIComponent(prompt) : '';
    return url && url.length <= chat.max ? { url, inLink: true } : { url: chat.home, inLink: false };
}

// The menu's rows, the chat used last first. c: the script's own classes { row, last, icon };
// icon(dom): the icon's URL; esc: the script's HTML escape.
function mbaiRows(last, c, icon, esc) {
    return MBAI_CHATS.slice().sort((a, b) => (b.name === last) - (a.name === last))
        .map(p => `<button type="button" class="${c.row}${p.name === last ? ' ' + c.last : ''}" data-n="${esc(p.name)}"><img class="${c.icon}" src="${esc(icon(p.dom))}" alt="" width="16" height="16">${esc(p.name)}</button>`).join('');
}

// What the sync inlines, in order. Node specs import the functions from here.
export const MBAI_INLINE = { consts: { MBAI_CHATS }, fns: [mbaiChat, mbaiTarget, mbaiRows] };
export { mbaiChat, mbaiTarget, mbaiRows };
