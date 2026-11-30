---
author: Islam Muhammad
title: "How I compare Linux distros after 4 years on Ubuntu"
description: Pop!_OS and Fedora felt mostly similar to Ubuntu to me. These are the three things I compare to tell distros apart, and where I land.
pubDatetime: 2026-11-28T06:30:00Z
tags:
  - linux
  - ubuntu
  - fedora
  - review
featured: false
draft: false
ogImage: https://images.unsplash.com/photo-1763568258143-904ea924ac53?auto=format&fit=crop&w=1200&h=630&q=80
---

I used Ubuntu for work, every day, for 4 years. I also tried Pop!\_OS and Fedora, and in daily use they felt mostly similar to it.

That leaves a fair question. If distros (Linux distributions) can feel this close, what is worth comparing when you pick one?

My answer has three parts. We will build it one part at a time, and each part covers something the one before it cannot. This is the way I look at it, from the machines I used. Yours can lead you somewhere else.

![An open laptop with code on the screen in neon light](https://images.unsplash.com/photo-1763568258143-904ea924ac53?auto=format&fit=crop&w=1400&q=80)

<p style="text-align:center;font-size:0.9em;opacity:0.8">Photo by <a href="https://unsplash.com/@dkomow">Daniil Komov</a> on <a href="https://unsplash.com/photos/open-laptop-with-code-on-screen-neon-lighting-RdeKfL3w344">Unsplash</a></p>

## Table of contents

## What did I try, and what felt the same?

I came to Linux from Windows. Ubuntu was my work system. I also wanted to give old hardware a new life, and I was curious about the other choices.

![Three cards: Ubuntu for daily use for 4 years, Pop!_OS on some old PCs, and Fedora on one of my old laptops](@assets/images/real_difference_between_linux_distros/my-distros.png)

Pop!\_OS went on some old PCs and Fedora on an old laptop. The daily experience felt mostly similar. I did not run Arch, openSUSE or an atomic system as my daily system, so what I say about those is how they work, not how they feel to live with.

Part of that similarity has a plain explanation. These systems share the Linux kernel and much of the tooling around it, so shell, Git and SSH habits move with you. A desktop system then stacks more parts on that base.

<svg viewBox="0 0 420 378" role="img" aria-labelledby="stack-title" style="width:100%;height:auto;max-width:520px;display:block;margin:2rem auto;">
<title id="stack-title">A pyramid of the Linux desktop. From the base: kernel, display system, compositor or window manager, and desktop environment. The package manager installs these parts</title>
<rect x="30" y="8" width="360" height="58" rx="29" style="fill:rgb(var(--color-card));stroke:rgb(var(--color-accent));stroke-width:2;stroke-dasharray:7 4"/>
<text x="210" y="32" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:15px;font-weight:700">Package manager installs it</text>
<text x="210" y="52" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:14px">APT · DNF · pacman</text>
<path d="M210 70 V94 M203 87 L210 96 L217 87" style="fill:none;stroke:rgb(var(--color-accent));stroke-width:2"/>
<path d="M92.0 102 H328.0 L345.0 164 H75.0 Z" style="fill:rgb(var(--color-accent));fill-opacity:0.34;stroke:rgb(var(--color-accent));stroke-width:1.5;stroke-linejoin:round"/>
<text x="210" y="129" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:16px;font-weight:700">Desktop environment</text>
<text x="210" y="150" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:14px">what you work in</text>
<path d="M72.0 170 H348.0 L365.0 232 H55.0 Z" style="fill:rgb(var(--color-accent));fill-opacity:0.25;stroke:rgb(var(--color-accent));stroke-width:1.5;stroke-linejoin:round"/>
<text x="210" y="197" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:16px;font-weight:700">Compositor / WM</text>
<text x="210" y="218" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:14px">places your windows</text>
<path d="M52.0 238 H368.0 L385.0 300 H35.0 Z" style="fill:rgb(var(--color-accent));fill-opacity:0.17;stroke:rgb(var(--color-accent));stroke-width:1.5;stroke-linejoin:round"/>
<text x="210" y="265" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:16px;font-weight:700">Display system</text>
<text x="210" y="286" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:14px">Wayland · X11</text>
<path d="M32.0 306 H388.0 L405.0 368 H15.0 Z" style="fill:rgb(var(--color-accent));fill-opacity:0.08;stroke:rgb(var(--color-accent));stroke-width:1.5;stroke-linejoin:round"/>
<text x="210" y="333" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:16px;font-weight:700">Linux kernel</text>
<text x="210" y="354" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:14px">talks to the hardware</text>
</svg>

The package manager sits outside the pyramid because it installs these parts. It is also the first thing I compare.

## First: how do I get my software?

One habit from Linux stayed with me: I expect one default tool to manage my installed apps and packages.

It showed when I moved to macOS. Apps there can come from different places, such as the App Store. I went looking for something similar and found Homebrew. I did not use Homebrew on Linux, although I know it is available there.

So when I look at a distro, I ask which package manager it has and what its repositories (its software sources) offer.

| Family  | Tool and format | Examples             |
| ------- | --------------- | -------------------- |
| Debian  | APT, `.deb`     | Debian, Ubuntu, Mint |
| Red Hat | DNF, `.rpm`     | Fedora, RHEL         |
| Arch    | pacman          | Arch, EndeavourOS    |

Pop!\_OS builds on Ubuntu, so it uses APT too. Between families, the commands are only part of the change. Package names can differ: a development library can end in `-dev` on Ubuntu and in `-devel` on Fedora. A project guide written only for Ubuntu then needs some translation on Fedora.

Flatpak, Snap and AppImage work across distros, which narrows this gap for many desktop apps. System tools and libraries still depend on the distro.

**The answer so far:** I compare where the software comes from. That still does not say when a new version of it will reach the machine.

## Second: when does my system change?

Two distros can use the same kind of tool and move at very different speeds. These are the three words you will meet.

<svg viewBox="0 0 420 394" role="img" aria-labelledby="updates-title" style="width:100%;height:auto;max-width:520px;display:block;margin:2rem auto;">
<title id="updates-title">Three update rhythms. Point release is a calendar with a few big events, rolling is a stream of small changes, and atomic switches between two complete system states</title>
<rect x="8" y="8" width="404" height="118" rx="16" style="fill:rgb(var(--color-accent));fill-opacity:.07;stroke:rgb(var(--color-accent));stroke-opacity:.5;stroke-width:1.5"/>
<text x="210" y="34" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:16px;font-weight:700">Point release: a calendar</text>
<line x1="50" y1="70" x2="370" y2="70" style="stroke:rgb(var(--color-text-base));stroke-opacity:.4;stroke-width:3"/>
<circle cx="70" cy="70" r="15" style="fill:rgb(var(--color-accent))"/>
<circle cx="210" cy="70" r="15" style="fill:rgb(var(--color-accent))"/>
<circle cx="350" cy="70" r="15" style="fill:rgb(var(--color-accent))"/>
<text x="210" y="110" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:14px">big changes on planned versions</text>
<rect x="8" y="138" width="404" height="118" rx="16" style="fill:rgb(var(--color-accent));fill-opacity:.07;stroke:rgb(var(--color-accent));stroke-opacity:.5;stroke-width:1.5"/>
<text x="210" y="164" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:16px;font-weight:700">Rolling: a stream</text>
<path d="M40 200 Q82 180 125 200 T210 200 T295 200 T380 200" style="fill:none;stroke:rgb(var(--color-accent));stroke-opacity:.5;stroke-width:3"/>
<circle cx="40.0" cy="200.0" r="5" style="fill:rgb(var(--color-accent))"/>
<circle cx="61.2" cy="192.9" r="5" style="fill:rgb(var(--color-accent))"/>
<circle cx="82.5" cy="190.0" r="5" style="fill:rgb(var(--color-accent))"/>
<circle cx="103.8" cy="192.9" r="5" style="fill:rgb(var(--color-accent))"/>
<circle cx="125.0" cy="200.0" r="5" style="fill:rgb(var(--color-accent))"/>
<circle cx="146.2" cy="207.1" r="5" style="fill:rgb(var(--color-accent))"/>
<circle cx="167.5" cy="210.0" r="5" style="fill:rgb(var(--color-accent))"/>
<circle cx="188.8" cy="207.1" r="5" style="fill:rgb(var(--color-accent))"/>
<circle cx="210.0" cy="200.0" r="5" style="fill:rgb(var(--color-accent))"/>
<circle cx="231.2" cy="192.9" r="5" style="fill:rgb(var(--color-accent))"/>
<circle cx="252.5" cy="190.0" r="5" style="fill:rgb(var(--color-accent))"/>
<circle cx="273.8" cy="192.9" r="5" style="fill:rgb(var(--color-accent))"/>
<circle cx="295.0" cy="200.0" r="5" style="fill:rgb(var(--color-accent))"/>
<circle cx="316.2" cy="207.1" r="5" style="fill:rgb(var(--color-accent))"/>
<circle cx="337.5" cy="210.0" r="5" style="fill:rgb(var(--color-accent))"/>
<circle cx="358.8" cy="207.1" r="5" style="fill:rgb(var(--color-accent))"/>
<circle cx="380.0" cy="200.0" r="5" style="fill:rgb(var(--color-accent))"/>
<text x="210" y="240" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:14px">small changes as they are ready</text>
<rect x="8" y="268" width="404" height="118" rx="16" style="fill:rgb(var(--color-accent));fill-opacity:.07;stroke:rgb(var(--color-accent));stroke-opacity:.5;stroke-width:1.5"/>
<text x="210" y="294" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:16px;font-weight:700">Atomic: two complete states</text>
<rect x="38" y="308" width="120" height="40" rx="20" style="fill:rgb(var(--color-accent));fill-opacity:0.08;stroke:rgb(var(--color-accent));stroke-width:2;stroke-linejoin:round"/>
<text x="98" y="333" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:14px;font-weight:700">Previous</text>
<rect x="262" y="308" width="120" height="40" rx="20" style="fill:rgb(var(--color-accent));fill-opacity:0.34;stroke:rgb(var(--color-accent));stroke-width:2;stroke-linejoin:round"/>
<text x="322" y="333" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:14px;font-weight:700">New</text>
<path d="M170 320 H248 M240 314 L250 320 L240 326" style="fill:none;stroke:rgb(var(--color-accent));stroke-width:2.5"/>
<path d="M250 338 H172 M180 332 L170 338 L180 344" style="fill:none;stroke:rgb(var(--color-text-base));stroke-width:2;stroke-dasharray:5 4"/>
<text x="210" y="372" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:14px">switch forward, or go back</text>
</svg>

| Model         | You get                         | You accept         |
| ------------- | ------------------------------- | ------------------ |
| Point release | Big changes on planned versions | Upgrade days       |
| Rolling       | New software early              | Regular care       |
| Atomic        | The old system as a way back    | New install habits |

Ubuntu and Fedora Workstation use point releases. Ubuntu publishes a version every April and October, and every second April brings an LTS (long-term support) version. Fedora moves to new software sooner than an Ubuntu LTS does.

Arch and openSUSE Tumbleweed are rolling. New packages keep arriving, so the maintenance is spread through the year. On Arch, that includes reading the official news before an upgrade, because a change can need a manual step.

![The "This is fine" dog sits in a burning room: skipped the update news](@assets/images/real_difference_between_linux_distros/rolling-update.png)

Atomic describes how an update is applied: all of it, or none of it. Fedora Silverblue and Kinoite keep a previous version you can start again. It is a separate question from release timing, so one distro can have numbered versions and atomic updates. A system rollback does not replace a backup of your files.

None of the three wins for everyone. Someone who wants the newest software can be happy with the same rolling system that another person finds tiring.

**The answer so far:** software source, then pace of change. Both can match on two machines that still look nothing alike.

## Third: how does it feel to work in it?

The desktop environment is the part you touch all day: panels, windows, settings and the app launcher. One distro can offer several, and two distros can share one.

<svg viewBox="0 0 420 420" role="img" aria-labelledby="wheel-title" style="width:100%;height:auto;max-width:520px;display:block;margin:2rem auto;">
<title id="wheel-title">A wheel of seven desktops: GNOME, KDE Plasma, COSMIC, Cinnamon, Xfce, LXQt and Budgie</title>
<circle cx="210" cy="210" r="148" style="fill:none;stroke:rgb(var(--color-text-base));stroke-opacity:.35;stroke-width:2;stroke-dasharray:3 7"/>
<line x1="210" y1="210" x2="210.0" y2="62.0" style="stroke:rgb(var(--color-accent));stroke-opacity:.35;stroke-width:2"/>
<line x1="210" y1="210" x2="325.7" y2="117.7" style="stroke:rgb(var(--color-accent));stroke-opacity:.35;stroke-width:2"/>
<line x1="210" y1="210" x2="354.3" y2="242.9" style="stroke:rgb(var(--color-accent));stroke-opacity:.35;stroke-width:2"/>
<line x1="210" y1="210" x2="274.2" y2="343.3" style="stroke:rgb(var(--color-accent));stroke-opacity:.35;stroke-width:2"/>
<line x1="210" y1="210" x2="145.8" y2="343.3" style="stroke:rgb(var(--color-accent));stroke-opacity:.35;stroke-width:2"/>
<line x1="210" y1="210" x2="65.7" y2="242.9" style="stroke:rgb(var(--color-accent));stroke-opacity:.35;stroke-width:2"/>
<line x1="210" y1="210" x2="94.3" y2="117.7" style="stroke:rgb(var(--color-accent));stroke-opacity:.35;stroke-width:2"/>
<circle cx="210" cy="210" r="62" style="fill:rgb(var(--color-card));stroke:rgb(var(--color-accent));stroke-width:3"/>
<text x="210" y="206" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:16px;font-weight:700">Pick your</text>
<text x="210" y="228" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:16px;font-weight:700">desktop</text>
<circle cx="210.0" cy="62.0" r="47" style="fill:rgb(var(--color-card))"/>
<circle cx="210.0" cy="62.0" r="47" style="fill:rgb(var(--color-accent));fill-opacity:0.34;stroke:rgb(var(--color-accent));stroke-width:2;stroke-linejoin:round"/>
<text x="210.0" y="61.0" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:14px;font-weight:700">GNOME</text>
<text x="210.0" y="80.0" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:14px">focused</text>
<circle cx="325.7" cy="117.7" r="47" style="fill:rgb(var(--color-card))"/>
<circle cx="325.7" cy="117.7" r="47" style="fill:rgb(var(--color-accent));fill-opacity:0.34;stroke:rgb(var(--color-accent));stroke-width:2;stroke-linejoin:round"/>
<text x="325.7" y="116.7" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:14px;font-weight:700">Plasma</text>
<text x="325.7" y="135.7" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:14px">flexible</text>
<circle cx="354.3" cy="242.9" r="47" style="fill:rgb(var(--color-card))"/>
<circle cx="354.3" cy="242.9" r="47" style="fill:rgb(var(--color-accent));fill-opacity:0.34;stroke:rgb(var(--color-accent));stroke-width:2;stroke-linejoin:round"/>
<text x="354.3" y="241.9" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:14px;font-weight:700">COSMIC</text>
<text x="354.3" y="260.9" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:14px">tiling</text>
<circle cx="274.2" cy="343.3" r="47" style="fill:rgb(var(--color-card))"/>
<circle cx="274.2" cy="343.3" r="47" style="fill:rgb(var(--color-accent));fill-opacity:0.1;stroke:rgb(var(--color-accent));stroke-width:2;stroke-linejoin:round"/>
<text x="274.2" y="342.3" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:14px;font-weight:700">Cinnamon</text>
<text x="274.2" y="361.3" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:14px">classic</text>
<circle cx="145.8" cy="343.3" r="47" style="fill:rgb(var(--color-card))"/>
<circle cx="145.8" cy="343.3" r="47" style="fill:rgb(var(--color-accent));fill-opacity:0.1;stroke:rgb(var(--color-accent));stroke-width:2;stroke-linejoin:round"/>
<text x="145.8" y="342.3" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:14px;font-weight:700">Xfce</text>
<text x="145.8" y="361.3" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:14px">light</text>
<circle cx="65.7" cy="242.9" r="47" style="fill:rgb(var(--color-card))"/>
<circle cx="65.7" cy="242.9" r="47" style="fill:rgb(var(--color-accent));fill-opacity:0.1;stroke:rgb(var(--color-accent));stroke-width:2;stroke-linejoin:round"/>
<text x="65.7" y="241.9" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:14px;font-weight:700">LXQt</text>
<text x="65.7" y="260.9" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:14px">light, Qt</text>
<circle cx="94.3" cy="117.7" r="47" style="fill:rgb(var(--color-card))"/>
<circle cx="94.3" cy="117.7" r="47" style="fill:rgb(var(--color-accent));fill-opacity:0.1;stroke:rgb(var(--color-accent));stroke-width:2;stroke-linejoin:round"/>
<text x="94.3" y="116.7" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:14px;font-weight:700">Budgie</text>
<text x="94.3" y="135.7" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:14px">clean</text>
</svg>

| Desktop    | Character              | Seen on             |
| ---------- | ---------------------- | ------------------- |
| GNOME      | Focused, few options   | Ubuntu, Fedora      |
| KDE Plasma | Very configurable      | Kubuntu, Fedora KDE |
| COSMIC     | Tiling built in, young | Pop!\_OS            |
| Cinnamon   | Classic layout         | Linux Mint          |
| Xfce       | Light, traditional     | Xubuntu             |
| LXQt       | Light, Qt based        | Lubuntu             |
| Budgie     | Clean, classic         | Ubuntu Budgie       |

### What happened when I tried to change the feel?

I was keen to make my Ubuntu look like macOS 26, and I found a way to do it with open source work. My laptop may have felt bad and slow because of some of those settings.

I say "may" because I did not measure it or find a setting that caused it. It still raises a question for any heavy visual change: can you undo it if the machine starts to feel worse? A backup or a system snapshot before the change, and one change at a time, make that easier to answer.

Under the desktop you will also meet X11 and Wayland, which handle drawing and input. Wayland is the newer one and keeps apps more isolated from each other. If you depend on a tool for screen recording, remote control or global shortcuts, test it on the setup you plan to use.

**The answer so far:** software source, pace of change and daily feel. Now the useful part: what do you do with them?

## So how do I use these three?

I read them as three questions, and use the answers to cut a long list down to two names.

<svg viewBox="0 0 420 404" role="img" aria-labelledby="pick-title" style="width:100%;height:auto;max-width:520px;display:block;margin:2rem auto;">
<title id="pick-title">A funnel for choosing a distro: required software, then update model, then desktop, which leaves two distros to test on a live USB</title>
<path d="M8.0 8 H412.0 L385.0 80 H35.0 Z" style="fill:rgb(var(--color-accent));fill-opacity:0.08;stroke:rgb(var(--color-accent));stroke-width:1.5;stroke-linejoin:round"/>
<text x="210" y="39" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:17px;font-weight:700">1. Software</text>
<text x="210" y="61" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:14px">what must work?</text>
<path d="M39.0 86 H381.0 L354.0 158 H66.0 Z" style="fill:rgb(var(--color-accent));fill-opacity:0.17;stroke:rgb(var(--color-accent));stroke-width:1.5;stroke-linejoin:round"/>
<text x="210" y="117" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:17px;font-weight:700">2. Updates</text>
<text x="210" y="139" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:14px">planned, fresh, atomic?</text>
<path d="M70.0 164 H350.0 L323.0 236 H97.0 Z" style="fill:rgb(var(--color-accent));fill-opacity:0.26;stroke:rgb(var(--color-accent));stroke-width:1.5;stroke-linejoin:round"/>
<text x="210" y="195" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:17px;font-weight:700">3. Desktop</text>
<text x="210" y="217" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:14px">how should it feel?</text>
<path d="M210 240 V262 M203 255 L210 264 L217 255" style="fill:none;stroke:rgb(var(--color-accent));stroke-width:2.5"/>
<circle cx="210" cy="332" r="64" style="fill:rgb(var(--color-accent));fill-opacity:0.34;stroke:rgb(var(--color-accent));stroke-width:3;stroke-linejoin:round"/>
<text x="210" y="320" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:20px;font-weight:700">Test 2</text>
<text x="210" y="342" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:14px">on a live</text>
<text x="210" y="360" text-anchor="middle" style="fill:rgb(var(--color-text-base));font-size:14px">USB</text>
</svg>

1. **Which software must work?** Its official install pages show which systems it supports.
2. **How much change do you want, and when?** Planned versions, a steady stream, or updates with a way back.
3. **How do you want to work?** A focused screen, many options, built-in tiling or a classic layout.

Then the real machine gets a vote. A live USB, where the distro offers one, lets you try Wi-Fi, sound, an external monitor and your daily apps before you install. Installed behavior can differ, so back up your files first. Defaults, drivers, documentation and community help can also separate two distros that look equal on these three questions.

## Where do I land?

For developers, and for anyone who wants less hassle and less setup, my recommendation is Ubuntu LTS as a daily driver. The reasons that matter to me are widely supported packages and little setup. It is also what I used for work for 4 years.

Official pages add facts about support, as I read them in November 2026:

| Source                                                             | What it says                                                                                    |
| ------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------- |
| [Ubuntu](https://ubuntu.com/about/release-cycle)                   | An LTS gets 5 years of standard security maintenance for the Main repository                    |
| [Ubuntu Pro](https://ubuntu.com/pro)                               | Longer coverage; the release cycle page says it is free for personal use on up to five machines |
| [Certified hardware](https://ubuntu.com/certified)                 | Canonical tests the listed models                                                               |
| [Docker](https://docs.docker.com/engine/install/)                  | Ubuntu is a supported platform                                                                  |
| [Microsoft](https://learn.microsoft.com/en-us/windows/wsl/install) | Ubuntu is the default distro for a WSL install                                                  |

These facts do not promise a trouble-free machine, and other distros have vendor support too. Docker lists Fedora and Debian as well. If you want newer software on planned versions, Fedora is a sensible choice. If you want rolling or atomic updates, your three answers will point somewhere else, and that is fine.

> So how do I compare two distros? I look at where the software comes from, when the system changes and how it feels to work in it. Then I try it on the machine that has to run it.

Which of the three matters most on your machine? Start your short list there.

## Need more?

- [Ubuntu release cycle](https://ubuntu.com/about/release-cycle)
- [Fedora Atomic Desktops](https://fedoraproject.org/atomic-desktops/)
- [Arch Linux: system maintenance](https://wiki.archlinux.org/title/System_maintenance)
- [Flathub](https://flathub.org/)
- [GNOME](https://www.gnome.org/), [KDE Plasma](https://kde.org/plasma-desktop/) and [COSMIC](https://system76.com/cosmic)
