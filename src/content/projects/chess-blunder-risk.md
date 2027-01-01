---
title: "Chess Blunder-Risk Predictor"
summary: "Can you see a blunder coming? I trained a model to spot the danger before you make the move."
date: 2026-12-31
stack: ["Python", "LightGBM", "Stockfish", "SHAP", "Streamlit", "Lichess data"]
links:
  - label: "Live app"
    url: "https://kwakuschessapp.streamlit.app"
  - label: "Code"
    url: "https://github.com/greatkae/chess_blunder_risk"
  - label: "Full blog series"
    url: "https://greatkae.github.io/chess_blunder_risk"
theme: "chess"
cta:
  label: "Try it yourself"
  url: "https://kwakuschessapp.streamlit.app"
---

I play a lot of chess, and like everyone who plays, I blunder.

You make your move, you let go of the piece, and then you see it. For my senior project, I wanted to catch it before it happens.

![Me and my senior project poster.](/images/projects/chess/poster.jpg)

## The data

Lichess publishes every rated game played on its site. I took one month of it, 11.7 million games, and drew a random sample from the ones a chess engine had already evaluated.

Then I had to decide what a blunder even is. I went with any move that drops your chance of winning by more than 20 percentage points. That's about 1 in every 22 moves.

## What I did

I gave the model three things to go on: your rating, the clock, and how hard the position is. For that last one, a chess engine called Stockfish worked through 187,191 moves from real games. The model learned from most of those games and was tested on the rest.

Then I turned it into an app. You upload a screenshot of a board, it reads the pieces, and it tells you your risk and why.

![The app reading a board and estimating the risk of a blunder.](/images/projects/chess/app_try_it.png)

## What I found

It's less about how good you are and more about the spot you're in.

Your rating alone makes the model 1.3 times better than a random guess. Add the clock and the position, and it's **5.1 times better**.

<dl class="lift">
<dt>Your rating</dt><dd style="--x:1.3">1.3×</dd>
<dt>Rating + clock</dt><dd style="--x:1.6">1.6×</dd>
<dt>Rating + position</dt><dd class="big" style="--x:4.7">4.7×</dd>
<dt>All three together</dt><dd class="big" style="--x:5.1">5.1×</dd>
<p>How well it finds blunders compared with a random guess.</p>
</dl>

I also tried it on games from a year later, and it still works: 4.6 times better than a random guess.

## Where it gets it wrong

![White to move. The rook on d1 is free.](/images/projects/chess/rook_endgame.png)

White can just take the rook. You see it, I see it, and my model still gives a 1500-rated player with a minute and a half left a <span class="risk">21% chance of blundering</span>. It knows what a mistake would cost you. It doesn't know that the right move is staring you in the face.

That's the first thing I'd fix.

## What I learned

Everything here rested on one choice I made before I trained anything: what to call a blunder. And a good score can hide things. My model passed every test I gave it, and it took one simple rook endgame to show me what it was missing.

![Explaining the project at the poster session.](/images/projects/chess/presenting.jpg)

Go on and [try it yourself](https://kwakuschessapp.streamlit.app).
