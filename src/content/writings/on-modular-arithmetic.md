---
title: A small note on modular arithmetic
description: A short math-flavored sample post — congruence as a way of seeing sameness.
pubDate: 2026-11-15
tags: [math, notes]
draft: false
---

This is a **sample math writing** so the site has something to render (including KaTeX). Replace it with a real note when ready.

## Congruence

We say integers $a$ and $b$ are congruent modulo $n$ when $n$ divides $a - b$:

$$
a \equiv b \pmod{n} \iff n \mid (a - b).
$$

The useful mental model is not only “remainder after division,” though that is equivalent for positive $n$. It is **sameness on a clock with $n$ hours**: two times that land on the same mark are interchangeable for the purpose at hand.

## Why it shows up everywhere

- Cryptography and hashing rely on arithmetic that wraps.
- Calendar calculations are modular by nature.
- In topology and algebra, quotients often feel like modular thinking made geometric.

If you only remember one sentence: modular arithmetic is how we formalize “these differ by a multiple of something we have decided not to see.”
