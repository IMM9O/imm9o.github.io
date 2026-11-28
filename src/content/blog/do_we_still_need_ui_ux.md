---
author: Islam Muhammad
title: "Do we still need UI/UX?"
description: AI assistants can now act inside apps. My take on which screens fade, which stay, and the evidence we have today.
pubDatetime: 2026-11-28T06:00:00Z
tags:
  - ai
  - ux
featured: false
draft: true
ogImage: https://images.unsplash.com/photo-1716113837779-dc9196cd7f5d?auto=format&fit=crop&w=1200&h=630&q=80
---

A user interface (UI) exists so you can reach a service or a database without talking to it directly. A booking screen is a friendly face for a "create this record" request. User experience (UX) is the work of making that trip short and clear.

Now you can tell an assistant what you want, and it can send the request for you. So do we still need all those screens?

This question came up during one of my company weeks, where we had discussions and debates. One of those debates asked if we still need UI/UX. This article is not a summary of that session, and it does not come directly from it. What you read here is my own thinking after coming back to the question.

This is my own take, and I hold it to one rule. If I expect something in the future and I can point to evidence for it today, it will most likely happen. If I can't point to any, it stays a guess. Under each claim you will find what exists now, and where the proof is thin. It is also the first of several articles about where I think we go from here, one idea at a time.

![A hand pointing at a blank smartphone screen](https://images.unsplash.com/photo-1716113837779-dc9196cd7f5d?auto=format&fit=crop&w=1400&q=80)

<p style="text-align:center;font-size:0.9em;opacity:0.8">Photo by <a href="https://unsplash.com/@jakubzerdzicki">Jakub Żerdzicki</a> on <a href="https://unsplash.com/photos/a-person-holding-a-cell-phone-in-their-hand-5SFiVF4lfnM">Unsplash</a></p>

## Table of contents

## What is my prediction?

TL;DR: **the assistant becomes the place where you start.** Apps stay, and their screens show up when you need to check something or look around.

Take a meeting. Today you open the calendar app, find the day, tap the plus button, fill in a form and save. In the version I expect, you say "book 30 minutes with the design team on Tuesday". The assistant finds a slot and shows you that day's agenda right there, so you can see what the meeting sits next to. You confirm. You open the full calendar app when you want to plan your whole week.

I don't expect the calendar app to die. I expect you to open it less often for small jobs.

Where do I stand today? My AI use started with coding assistants, and now I work with an agent next to my IDE (the code editor). I ask the coding agent to run Git, GitHub and deploy steps when I could click through a web UI. I also ask AI for a setting or an answer before I dig through menus or docs. These are small moves, and both skip a screen that was built for the same job.

## How did we get here?

Each big change in interfaces moved the computer a step closer to how you already express yourself. Early programmers spoke the machine's language. Command lines let you type words, as long as you learned the exact ones. Graphical interfaces let you point at things, and touch removed the mouse. With AI models you can write a sentence the way you would say it to a person.

<svg viewBox="0 0 420 330" role="img" aria-labelledby="stairs-title" style="width:100%;height:auto;max-width:520px;display:block;margin:2rem auto;">
<title id="stairs-title">A staircase of interfaces, each step closer to how people express themselves: machine code, commands, mouse, touch, and plain language</title>
<path d="M10 320 L10 270 L90 270 L90 220 L170 220 L170 170 L250 170 L250 120 L330 120 L330 70 L410 70 L410 320 Z" style="fill:rgb(var(--color-accent));fill-opacity:0.12;stroke:rgb(var(--color-text-base));stroke-width:1.5;stroke-linejoin:round"/>
<rect x="330" y="70" width="80" height="250" style="fill:rgb(var(--color-accent));fill-opacity:0.25;stroke:rgb(var(--color-accent));stroke-width:2.5"/>
<text x="50" y="258" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:15px;font-weight:700">Bits</text>
<text x="130" y="208" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:15px;font-weight:700">Commands</text>
<text x="210" y="158" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:15px;font-weight:700">Mouse</text>
<text x="290" y="108" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:15px;font-weight:700">Touch</text>
<text x="370" y="36" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:15px;font-weight:700">Plain</text>
<text x="370" y="56" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:15px;font-weight:700">language</text>
<text x="20" y="40" style="fill:rgb(var(--color-text-base));font-size:14px">Closer to how you talk</text>
<path d="M20 58 L190 58 M180 51 L192 58 L180 65" style="fill:none;stroke:rgb(var(--color-accent));stroke-width:2.5"/>
</svg>

Notice that the old steps did not vanish. You still use a terminal, and you still use a mouse. A new step takes over the jobs it does better. I expect the same from assistants.

I also think AI is one of the most human inventions we have made. That is a big claim, and it gets its own article.

## What does a real app teach us about UI change?

WhatsApp does one core job, chat, and its screens still keep moving. WhatsApp published this comparison with its 2024 design update:

![WhatsApp design over the years: five phone screens from 2011, 2012, 2020, 2021 and 2024](@assets/images/do_we_still_need_ui_ux/whatsapp-design-timeline.png)

<p style="text-align:center;font-size:0.9em;opacity:0.8">Image: WhatsApp, via <a href="https://techcrunch.com/2024/05/09/whatsapp-streamlining-navigation-darker-dark-mode/">TechCrunch</a></p>

The first screen is an iPhone and the next ones are Android. To compare like with like, here is the iPhone in 2011 next to the iPhone in 2024:

![WhatsApp on iPhone in 2011, with Broadcast Message and Group Chat buttons above a search field, next to 2024, with an Ask Meta AI or Search box and chat filters](@assets/images/do_we_still_need_ui_ux/whatsapp-iphone-2011-2024.png)

<p style="text-align:center;font-size:0.9em;opacity:0.8">Composed from images by WhatsApp: the 2011 screen from the timeline above, the 2024 screen from <a href="https://www.meta.com/design-at-meta/blog/whatsapp-user-interface-update/">Meta's design blog</a></p>

Look at the top of the chat list. In 2011 it holds two buttons, Broadcast Message and Group Chat, plus a search field. In 2024 the same area holds a box that says **"Ask Meta AI or Search"**, with filters under it. The bottom bar changed too: Favorites, Status, Contacts, Chats and Settings became Updates, Calls, Communities, Chats and Settings.

First, look at how designers keep pulling useful actions to places you can see. WhatsApp [added chat filters](https://blog.whatsapp.com/find-messages-faster-with-chat-filters) (All, Unread, Groups) in April 2024, and in October it let you [build your own lists](https://blog.whatsapp.com/focus-on-what-matters-with-custom-lists) from the same row. On Android, the same 2024 update [moved the main tabs to the bottom](https://techcrunch.com/2024/05/09/whatsapp-streamlining-navigation-darker-dark-mode/).

![WhatsApp chat list with All, Unread and Groups filter buttons above the chats](@assets/images/do_we_still_need_ui_ux/whatsapp-chat-filters.png)

<p style="text-align:center;font-size:0.9em;opacity:0.8">Image: <a href="https://blog.whatsapp.com/find-messages-faster-with-chat-filters">WhatsApp blog</a></p>

### Fewer steps, fewer menus

My take is that WhatsApp is pushing hard on two things: bringing the iPhone and Android experiences closer, and taking actions out of long paths and menus.

Meta's [own account of the 2024 update](https://www.meta.com/design-at-meta/blog/whatsapp-user-interface-update/) backs the second one clearly:

- The bottom bar on Android is there to help people find what they need faster.
- On iPhone, a small tray that expands replaced a full-screen attachment menu.
- Filters sit at the top of the list, so you find a chat without scrolling through the whole inbox.

The first one needs a caveat. Both 2024 screens share the "Ask Meta AI or Search" box and the chat filters, but Meta also says WhatsApp should look native to your device. So I read it as the same features in each platform's own style.

Cutting steps this way means **better screens**, with the common actions one tap away. It shows the pressure to shorten paths. It doesn't show that people ask when they could tap.

### Where does "ask" sit?

The AI entry point sits at the top of the main screen. One app can't prove where the whole industry goes. It does show where one very large product decided to put "ask".

## Is the three-click rule real?

You may have heard it in mobile and web work: a feature more than three clicks away is a hidden feature. It is a real and well-known rule of thumb, but **it does not hold up.**

[Nielsen Norman Group calls the rule false](https://www.nngroup.com/articles/3-click-rule/) and says no published study supports it. The article cites a 2003 test by Josh Porter, which found that people did not give up more often after three clicks, and their satisfaction did not drop. What helps more:

- Labels that tell you what is behind a link before you tap it.
- Clear signs of where you are.
- Fast screens. Five quick clicks can beat three slow ones.

Why does a myth belong in an article about AI? Because the real problem under it is true: people can't use what they can't find. A text box looks like it solves that, since there is nothing to dig through. It also hides **everything**. A menu at least shows you what the app can do. An empty box asks you to know it already.

## Which screens fade first?

I expect the change to start with three kinds of UI. None of them will disappear overnight.

### Single-task apps

These are apps and screens that do one small thing: add a reminder, convert a value, set a timer. Opening one costs almost as much as the job itself. If the assistant can finish the job from a sentence, the screen has little left to offer.

The evidence today is real but early. Apple says its new [Siri AI](https://www.apple.com/newsroom/2026/09/siri-ai-a-profoundly-more-capable-and-personal-assistant-is-here/), in beta since September 2026, can add or change calendar events from a simple description. That shows the job can be done without the form. It does not show that people stopped opening small apps.

### Long forms and wizards

Booking, signing up and changing a setting often turn into five screens in a row. You know the result you want, and the wizard makes you translate it into its fields. An assistant can do that translation, ask you only for what is missing, and show the result.

Be careful here, because money raises the bar. OpenAI tried checkout inside ChatGPT, then [stepped back in March 2026](https://openai.com/index/powering-product-discovery-in-chatgpt/). It wrote that the first version of Instant Checkout did not offer the flexibility it aimed for, and let merchants use their own checkout screens. A form that looks boring can carry rules, options and trust that are hard to move into a chat.

### Dashboards and search screens

Many screens exist so you can find one number or one record. You pick a date range, add two filters and read one line. "How many orders failed yesterday?" is shorter than that path.

This works when your question is clear. A dashboard still earns its place when you don't know the question yet and want something odd to catch your eye.

## Which screens stay?

Two jobs keep needing a screen: **checking** and **exploring**.

Checking means you see what will happen before it happens. "I booked it" is not enough when the assistant could have picked the wrong week, the wrong person or the wrong price. A summary card with a confirm button costs you two seconds and can save a bad day.

Exploring means you don't know what you want yet. Picking a hotel, a pair of shoes or a movie is a visual job. You compare, change your mind and notice things you never thought to ask for.

You can place most tasks with two questions: do you already know what you want, and what does a mistake cost?

<svg viewBox="0 0 420 380" role="img" aria-labelledby="quad-title" style="width:100%;height:auto;max-width:520px;display:block;margin:2rem auto;">
<title id="quad-title">Four cases. You know what you want and a mistake is cheap: just ask. You know and a mistake is costly: ask, then check on screen. You are still looking and a mistake is cheap: browse on screen. You are still looking and a mistake is costly: compare on screen with help</title>
<rect x="46" y="34" width="180" height="140" rx="14" style="fill:rgb(var(--color-accent));fill-opacity:0.28;stroke:rgb(var(--color-accent));stroke-width:2.5"/>
<rect x="232" y="34" width="180" height="140" rx="14" style="fill:rgb(var(--color-accent));fill-opacity:0.16;stroke:rgb(var(--color-text-base));stroke-width:1.5"/>
<rect x="46" y="180" width="180" height="140" rx="14" style="fill:rgb(var(--color-accent));fill-opacity:0.08;stroke:rgb(var(--color-text-base));stroke-width:1.5"/>
<rect x="232" y="180" width="180" height="140" rx="14" style="fill:rgb(var(--color-card));stroke:rgb(var(--color-text-base));stroke-width:1.5;stroke-dasharray:6 4"/>
<text x="136" y="95" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:18px;font-weight:700">Just ask</text>
<text x="136" y="122" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:14px">Set a reminder</text>
<text x="322" y="95" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:18px;font-weight:700">Ask, then check</text>
<text x="322" y="122" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:14px">Send money</text>
<text x="136" y="241" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:18px;font-weight:700">Browse</text>
<text x="136" y="268" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:14px">Pick a movie</text>
<text x="322" y="241" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:18px;font-weight:700">Compare</text>
<text x="322" y="268" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:14px">Rent a flat</text>
<text x="136" y="22" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:14px">Cheap mistake</text>
<text x="322" y="22" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:14px">Costly mistake</text>
<text x="26" y="104" text-anchor="middle" transform="rotate(-90 26 104)" style="fill:rgb(var(--color-text-base));font-size:14px">You know</text>
<text x="26" y="250" text-anchor="middle" transform="rotate(-90 26 250)" style="fill:rgb(var(--color-text-base));font-size:14px">Still looking</text>
<text x="229" y="352" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:14px">The further from "Just ask",</text>
<text x="229" y="372" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:14px">the more you need a screen</text>
</svg>

The assistant does not have to leave the chat to give you that screen. In October 2025 OpenAI introduced [apps inside ChatGPT](https://openai.com/index/introducing-apps-in-chatgpt/) with interactive interfaces in the conversation. In January 2026 the Model Context Protocol (MCP, a standard way to connect AI to tools) added [MCP Apps](https://blog.modelcontextprotocol.io/posts/2026-01-26-mcp-apps/), so a tool can return a form, a chart or a dashboard in place of plain text. The announcement gives the reason: with text only, every action needs another prompt.

This is the strongest sign I see. The people building chat tools are putting UI back into the chat.

### Typing is not free

Prompting has its own cost. You have to know what you want and put it into words. Nielsen Norman Group [wrote in 2024](https://www.nngroup.com/articles/response-outlining/) that some people can't state their needs at the start, and that buttons and suggestions inside a chatbot can cut the effort. Jakob Nielsen calls this [the articulation barrier](https://www.uxtigers.com/post/ai-articulation-barrier), and in 2023 estimated that many people struggle to write well enough to get strong results. He calls his numbers rough, so read them that way. The point still matters for design: a button is often faster than a sentence.

## Do apps need to support AI?

For the assistant-first world to work well, the assistant needs a safe way to act inside your app. That applies to mobile **and** web. An app can describe its actions ("create event", "track order") so an assistant can call them directly, with no guessing about which button to press.

Each platform is building its own door:

| Where          | How you support it | Status, November 2026                                                                     |
| -------------- | ------------------ | ----------------------------------------------------------------------------------------- |
| iPhone and Mac | App Intents        | [Developer preview](https://developer.apple.com/news/?id=gdk2umrf) for Siri AI            |
| Android        | AppFunctions       | [Experimental](https://developer.android.com/ai/appfunctions)                             |
| Web            | WebMCP             | [Proposed standard](https://developer.chrome.com/docs/ai/webmcp), in a Chrome trial       |
| Chat tools     | MCP Apps           | [Official MCP extension](https://blog.modelcontextprotocol.io/posts/2026-01-26-mcp-apps/) |

None of this means "done". Apple says third-party apps in this preview reach customers in a few months, and Siri AI is not available in the EU on iPhone and iPad for now. Android asks developers to join a preview before Gemini can use their functions. The direction is the same on all four rows, though.

### What if an app or website has no AI support?

An assistant is not stuck. Give it the website or the app, and a model that can read the screen can click, type and scroll through the same steps you would. The site or app does not have to add anything for AI.

This already ships:

- **Websites.** Anthropic made [Claude in Chrome](https://claude.com/resources/articles/claude-in-chrome-generally-available) generally available on paid plans in August 2026. It points at tools with no AI connection, such as internal dashboards and vendor portals. Claude clicks links, moves between pages and fills in forms with your existing logins.
- **Websites again.** Google's [auto browse](https://support.google.com/gemini/answer/16821166) in Chrome compares products, fills carts and books reservations. It is an experimental desktop feature for some paying users in the US. You take over to finish a payment, accept terms or create an account.
- **A year earlier.** OpenAI's [ChatGPT agent](https://openai.com/index/introducing-chatgpt-agent/) launched in July 2025 with a visual browser, made to work with sites designed for people. OpenAI now marks that launch post as outdated and points to newer products.
- **Phone apps.** Google's Gemini has [screen automation](https://support.google.com/pixelphone/answer/16940971?hl=en) on some Android phones, a beta for select apps, such as ordering food or booking a ride.

![Boromir meme: One does not simply just ask an app with no AI support](@assets/images/do_we_still_need_ui_ux/meme-app-support.png)

It can, with a cost. "It can click" and "it finishes the job" are different claims. [ClawBench](https://arxiv.org/html/2604.08523v1), a research preprint from April 2026, gave agents 153 everyday tasks on 144 live websites, such as buying, booking and applying for jobs. The best model it tested, Claude Sonnet 4.6, passed **33.3%**. GPT-5.4 passed 6.5%. The test blocked the final submission so nothing real got sent, and an AI evaluator judged the runs. Newer models exist, so treat the numbers as a snapshot.

The vendors warn you too. Google says Gemini's screen automation can make mistakes and that you are responsible for them. Anthropic's [computer use docs](https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool) mention speed, wrong click positions and prompt injection (text on a page or image that tricks the model into following it).

And the website may object. Amazon took Perplexity to court over its shopping agent. In August 2026 a US appeals court [lifted the early ban](https://www.pearlcohen.com/ninth-circuit-vacates-injunction-against-perplexitys-ai-shopping-agent/) on that agent. The court kept its ruling narrow and sent the case back to the lower court, so don't read it as a green light for every agent on every site.

<svg viewBox="0 0 420 372" role="img" aria-labelledby="routes-title" style="width:100%;height:auto;max-width:520px;display:block;margin:2rem auto;">
<title id="routes-title">The assistant has two routes into an app. With native support it calls the app's actions through App Intents, AppFunctions, WebMCP or MCP Apps. Without it, it reads the screen and taps, which works in more places but is slower and less reliable</title>
<rect x="130" y="10" width="160" height="48" rx="24" style="fill:rgb(var(--color-accent));fill-opacity:0.25;stroke:rgb(var(--color-accent));stroke-width:2.5"/>
<text x="210" y="40" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:17px;font-weight:700">Assistant</text>
<path d="M170 58 C150 90 106 80 106 116" style="fill:none;stroke:rgb(var(--color-accent));stroke-width:3"/>
<path d="M250 58 C270 90 314 80 314 116" style="fill:none;stroke:rgb(var(--color-text-base));stroke-width:2;stroke-dasharray:7 5"/>
<rect x="14" y="116" width="184" height="52" rx="10" style="fill:rgb(var(--color-card));stroke:rgb(var(--color-accent));stroke-width:2"/>
<text x="106" y="139" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:15px;font-weight:700">App has support</text>
<text x="106" y="158" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:14px">calls its actions</text>
<rect x="222" y="116" width="184" height="52" rx="10" style="fill:rgb(var(--color-card));stroke:rgb(var(--color-text-base));stroke-width:1.5;stroke-dasharray:7 5"/>
<text x="314" y="139" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:15px;font-weight:700">No support</text>
<text x="314" y="158" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:14px">reads the screen</text>
<path d="M34 168 L34 322 M34 202 L52 202 M34 242 L52 242 M34 282 L52 282 M34 322 L52 322" style="fill:none;stroke:rgb(var(--color-accent));stroke-width:2"/>
<text x="60" y="207" style="fill:rgb(var(--color-text-base));font-size:14px">App Intents</text>
<text x="60" y="247" style="fill:rgb(var(--color-text-base));font-size:14px">AppFunctions</text>
<text x="60" y="287" style="fill:rgb(var(--color-text-base));font-size:14px">WebMCP</text>
<text x="60" y="327" style="fill:rgb(var(--color-text-base));font-size:14px">MCP Apps</text>
<path d="M242 168 L242 242 M242 202 L260 202 M242 242 L260 242" style="fill:none;stroke:rgb(var(--color-text-base));stroke-width:1.5;stroke-dasharray:7 5"/>
<text x="268" y="207" style="fill:rgb(var(--color-text-base));font-size:14px">taps and types</text>
<text x="268" y="247" style="fill:rgb(var(--color-text-base));font-size:14px">like you do</text>
<text x="106" y="360" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:14px;font-weight:700">Preferred route</text>
<text x="314" y="290" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:14px;font-weight:700">Fallback: slower,</text>
<text x="314" y="310" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:14px;font-weight:700">more mistakes</text>
</svg>

| Question           | Native support      | Screen reading                   |
| ------------------ | ------------------- | -------------------------------- |
| Who does the work? | The app team        | The AI vendor                    |
| Which apps work?   | Apps that added it  | Many more, within product limits |
| What can break?    | The declared action | A misread screen or wrong tap    |

Screen reading widens the reach, so an app with no support can still be used through an assistant. Native support is how you decide what that assistant does with your product. It also gives your UI a second reader: if an agent works from your screen, clear labels help it for the same reason they help a person.

There is a wrinkle for UX: the cleaner path may skip your screens. Your home page, your offers and your careful onboarding can all sit unseen while an assistant calls one action. Some companies may not like that, and I expect not all of them will open the door at the same speed.

## What about Apple?

Apple gives a useful signal. In January 2026, Apple and Google announced in a [joint statement](https://blog.google/company-news/inside-google/company-announcements/joint-statement-google-apple/) that the next generation of Apple's foundation models (the base models behind its AI features) will be based on Google's Gemini models and cloud technology. Apple said it chose Google's technology after careful evaluation. It also said Apple Intelligence keeps running on Apple devices and on its own Private Cloud Compute.

My reading: Apple left the race to build the base model on its own. That is my opinion, and the statement does not say it in those words. What it still holds is the thing this article is about: the phone, the assistant on it, and the way apps plug into that assistant.

## So, do we still need UI/UX?

Yes. I expect fewer screens for getting small things done, and a bigger job for UX: deciding what you must see, when you must see it, and how you take control back.

Here is my scorecard. "High" means the thing itself ships or is officially specified. "Medium" means the signs point that way but come with limits. "Low" means I have little proof that it is happening yet.

| What I expect                              | Proof today                                   | How sure |
| ------------------------------------------ | --------------------------------------------- | -------- |
| Assistants click through unsupported sites | Shipping, but weak on a hard live test        | Medium   |
| Apps cut steps and menus                   | WhatsApp's 2024 update                        | High     |
| Screens appear inside assistants           | ChatGPT apps, MCP Apps                        | High     |
| Apps add doors for assistants              | The four routes above, mostly early           | Medium   |
| You start with the assistant               | Siri AI beta, "Ask Meta AI"                   | Medium   |
| Screens stay for checking and exploring    | Checkout step-back, Gemini confirmations      | Medium   |
| Assistants handle long forms               | Screen automation beta                        | Low      |
| Single-task apps fade                      | The job works by voice or text, usage unknown | Low      |

Read the table with one warning. Proof that something **can** happen is weaker than proof that people **choose** it. Most of what I found is the first kind, and a lot of it is a beta or a preview.

If you build apps, here is where I would start:

1. List the five actions people come to your app for. Check which of them your platform can expose to an assistant.
2. Give every risky action a clear screen that shows what will happen, with a way to cancel.
3. Keep your screens readable: real labels, clear states and accessible controls help people and agents.
4. Invest in the screens where people explore and compare. I expect those to matter longer.

> The UI was built so you could reach a service easily. If a sentence reaches it more easily, the sentence wins that job. The screen keeps the jobs where you need your eyes.

The next question in this line is closer to home for developers: if an agent writes, runs and debugs code, do we still need an IDE? I will give that one its own article.

## Need more?

- [The 3-Click Rule for Navigation Is False](https://www.nngroup.com/articles/3-click-rule/) (Nielsen Norman Group)
- [MCP Apps announcement](https://blog.modelcontextprotocol.io/posts/2026-01-26-mcp-apps/)
- [WebMCP docs](https://developer.chrome.com/docs/ai/webmcp) (Chrome for Developers)
- [AppFunctions overview](https://developer.android.com/ai/appfunctions) (Android Developers)
- [ClawBench: can AI agents complete everyday online tasks?](https://arxiv.org/html/2604.08523v1) (preprint)
- My earlier post: [AI skills that do not get old](/posts/ai_skills_that_do_not_get_obsolete/)
