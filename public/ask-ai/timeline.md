# Voiceover timeline (60 fps, 27622 frames, speakers: narrator, viewer)

| # | speaker | frames | seconds | text |
|---|---|---|---|---|
| 0 | narrator | 0–65 | 0.00–1.08s | You type a question. |
| 1 | narrator | 108–190 | 1.80–3.16s | Why is the sky blue? |
| 2 | narrator | 231–502 | 3.86–8.36s | You press enter, and less than a second later, words start appearing. |
| 3 | narrator | 536–925 | 8.94–15.42s | In that blink, a machine did hundreds of billions of calculations just to produce the first word. |
| 4 | narrator | 962–1046 | 16.03–17.44s | And here's the strange part. |
| 5 | narrator | 1073–1326 | 17.89–22.10s | When it wrote that first word, it had no idea how its answer would end. |
| 6 | narrator | 1352–1634 | 22.53–27.23s | It doesn't write sentences, it guesses one small piece at a time. |
| 7 | viewer | 1657–1771 | 27.62–29.52s | Wait, it's just guessing? |
| 8 | narrator | 1808–1832 | 30.14–30.54s | Guessing? |
| 9 | narrator | 1870–1943 | 31.16–32.38s | Incredibly well. |
| 10 | narrator | 1980–2408 | 33.00–40.14s | But when scientists finally built a microscope to look inside one of these AIs, they found something hiding in the guesses. |
| 11 | narrator | 2454–2545 | 40.90–42.42s | Something nobody programmed. |
| 12 | narrator | 2589–2932 | 43.14–48.86s | To see it, let's follow your question, every step, from the moment you press enter. |
| 13 | narrator | 2975–3186 | 49.58–53.10s | First surprise, the AI never sees your words. |
| 14 | narrator | 3186–3385 | 53.10–56.42s | Your sentence gets chopped into chunks called tokens. |
| 15 | narrator | 3431–3677 | 57.18–61.28s | A token can be a whole word, part of a word, or just a few letters. |
| 16 | narrator | 3714–3923 | 61.90–65.38s | Common words stay whole, rarer ones get broken up. |
| 17 | narrator | 3949–4121 | 65.82–68.68s | The word strawberry might arrive as three chunks. |
| 18 | narrator | 4162–4332 | 69.36–72.20s | S-T-R-A-W, berry. |
| 19 | narrator | 4400–4673 | 73.33–77.88s | That's partly why AI famously struggled to count the R's in strawberry. |
| 20 | narrator | 4710–4856 | 78.50–80.94s | It never saw the letters, only the chunks. |
| 21 | narrator | 4856–5087 | 80.94–84.78s | Each chunk is then swapped for a number from a fixed list. |
| 22 | narrator | 5122–5311 | 85.36–88.52s | A big model's list holds over a hundred thousand pieces. |
| 23 | narrator | 5348–5491 | 89.14–91.52s | Your question is now just a row of numbers. |
| 24 | narrator | 5523–5674 | 92.06–94.56s | But a number like that means nothing on its own. |
| 25 | narrator | 5705–5831 | 95.08–97.18s | So each token becomes something richer. |
| 26 | narrator | 5857–5966 | 97.61–99.44s | A list of thousands of numbers. |
| 27 | narrator | 6001–6079 | 100.02–101.32s | Think of them as coordinates. |
| 28 | narrator | 6116–6208 | 101.93–103.46s | An address for meaning. |
| 29 | narrator | 6242–6288 | 104.04–104.80s | Picture a map. |
| 30 | narrator | 6314–6460 | 105.23–107.66s | Not with two directions like north and east. |
| 31 | narrator | 6487–6557 | 108.12–109.29s | With thousands of them. |
| 32 | narrator | 6585–6954 | 109.75–115.90s | On this map, Cat sits near Dog, Paris sits near London, Sky sits near Cloud. |
| 33 | narrator | 6989–7094 | 116.48–118.24s | Even the directions mean something. |
| 34 | narrator | 7127–7176 | 118.78–119.60s | Start at King. |
| 35 | narrator | 7202–7426 | 120.04–123.76s | Move the way you'd go from man to woman and you land near Queen. |
| 36 | narrator | 7462–7543 | 124.36–125.72s | Nobody drew this map. |
| 37 | narrator | 7569–7680 | 126.15–128.00s | The AI built it by itself. |
| 38 | narrator | 7717–7789 | 128.61–129.82s | We'll see how in a moment. |
| 39 | narrator | 7824–7883 | 130.40–131.38s | There's a problem though. |
| 40 | narrator | 7914–7979 | 131.90–132.98s | Take the word Bank. |
| 41 | narrator | 8014–8156 | 133.57–135.94s | A river bank or the bank that holds your money. |
| 42 | narrator | 8156–8320 | 135.94–138.66s | same token, same starting address. |
| 43 | narrator | 8352–8713 | 139.20–145.22s | So the AI lets every word look at every other word and ask, which of you changes what I mean? |
| 44 | narrator | 8747–8852 | 145.78–147.54s | This trick is called attention. |
| 45 | narrator | 8886–9091 | 148.10–151.52s | If river is nearby, bank gets pulled toward water. |
| 46 | narrator | 9119–9283 | 151.99–154.72s | If loan is nearby, it drifts toward money. |
| 47 | narrator | 9314–9467 | 155.24–157.78s | Every word nudges every other word's address. |
| 48 | narrator | 9502–9626 | 158.36–160.44s | Then it happens again and again. |
| 49 | narrator | 9661–10008 | 161.02–166.80s | In the biggest models, your words pass through around a hundred layers of this, one after another. |
| 50 | narrator | 10046–10124 | 167.44–168.74s | Early layers sought out grammar. |
| 51 | narrator | 10157–10260 | 169.28–171.00s | Later layers hold bigger ideas. |
| 52 | narrator | 10290–10456 | 171.50–174.26s | Who did what to whom or whether something is a joke. |
| 53 | narrator | 10487–10879 | 174.79–181.32s | This design came from a 2017 paper by researchers at Google called, attention is all you need. |
| 54 | narrator | 10904–11090 | 181.74–184.84s | It's the tea in chat GPT, transformer. |
| 55 | viewer | 11160–11276 | 186.00–187.94s | Okay but who taught it all this? |
| 56 | viewer | 11307–11399 | 188.45–189.98s | Who told it what bank means? |
| 57 | narrator | 11426–11621 | 190.44–193.68s | Nobody and that's the most surprising part. |
| 58 | narrator | 11654–11879 | 194.24–197.98s | Everything it knows lives in a huge set of numbers called parameters. |
| 59 | narrator | 11930–12018 | 198.84–200.29s | Think of them as dials. |
| 60 | narrator | 12040–12175 | 200.67–202.92s | A big model has hundreds of billions. |
| 61 | narrator | 12218–12379 | 203.63–206.32s | At the start, every dial is set at random. |
| 62 | narrator | 12410–12571 | 206.84–209.52s | Ask it anything and it spits out gibberish. |
| 63 | narrator | 12599–12684 | 209.98–211.40s | Then training begins. |
| 64 | narrator | 12724–12864 | 212.06–214.40s | Show it a sentence with the last word hidden. |
| 65 | narrator | 12896–12978 | 214.93–216.30s | The cat sat on the... |
| 66 | narrator | 13015–13051 | 216.92–217.52s | Let it guess. |
| 67 | narrator | 13085–13150 | 218.08–219.16s | Check the real answer. |
| 68 | narrator | 13179–13516 | 219.65–225.26s | Then nudge every dial, just a tiny bit, so the right word becomes a little more likely. |
| 69 | narrator | 13554–13703 | 225.90–228.38s | Now repeat that, trillions of times. |
| 70 | narrator | 13736–14010 | 228.94–233.50s | One open model from Meta was trained on 15 trillion tokens of text. |
| 71 | narrator | 14040–14368 | 234.01–239.46s | For a person reading non-stop with no sleep, that would take more than 80,000 years. |
| 72 | narrator | 14403–14684 | 240.04–244.74s | To predict the next word in all of that, the dials slowly organize themselves. |
| 73 | narrator | 14713–14888 | 245.22–248.14s | Into grammar, facts, that map of meaning. |
| 74 | narrator | 14922–15113 | 248.69–251.88s | Nobody placed them there, prediction carved them out. |
| 75 | narrator | 15113–15751 | 251.88–262.52s | This takes months on tens of thousands of chips running at once, and each of those chips holds billions of switches, printed with light by a machine you might remember. |
| 76 | narrator | 15788–15884 | 263.14–264.74s | Last comes finishing school. |
| 77 | narrator | 15907–16322 | 265.12–272.04s | People rate its answers and it gets nudged again, toward being helpful and polite, instead of rambling like the internet. |
| 78 | viewer | 16363–16544 | 272.72–275.74s | So, it's just really fancy autocomplete? |
| 79 | narrator | 16606–16708 | 276.76–278.46s | In a way, yes. |
| 80 | narrator | 16762–16858 | 279.36–280.96s | Watch what happens to your question. |
| 81 | narrator | 16858–17317 | 280.96–288.62s | After the last layer, the AI gives a score to every token on its list, all hundred thousand of them. |
| 82 | narrator | 17347–17756 | 289.12–295.94s | For the first word of the answer, maybe the score's highest, then sunlight, then because. |
| 83 | narrator | 17797–17926 | 296.62–298.76s | Way down at the bottom, banana. |
| 84 | narrator | 17968–18083 | 299.46–301.38s | It doesn't always take the top pick. |
| 85 | narrator | 18115–18311 | 301.91–305.18s | A setting called temperature adds a small roll of the dice. |
| 86 | narrator | 18344–18526 | 305.73–308.76s | That's why the same question can get two different answers. |
| 87 | narrator | 18526–18802 | 308.76–313.36s | The chosen word is added to the end and the whole thing runs again. |
| 88 | narrator | 18850–19075 | 314.16–317.92s | Every layer, every attention check to pick one more word. |
| 89 | narrator | 19104–19273 | 318.40–321.22s | Each new word looks back at everything before it. |
| 90 | narrator | 19292–19454 | 321.54–324.24s | Your question and every word already written. |
| 91 | narrator | 19481–19574 | 324.69–326.24s | That's how it stays on topic. |
| 92 | narrator | 19606–20026 | 326.76–333.76s | A 500 word answer means roughly 650 trips through the entire machine, one after another. |
| 93 | viewer | 20053–20225 | 334.22–337.08s | Then why does it sometimes just make things up? |
| 94 | narrator | 20225–20598 | 337.08–343.30s | Because it learned to produce the most likely next word, not the true one, usually those match. |
| 95 | narrator | 20634–20948 | 343.89–349.14s | When they don't, you get a smooth, confident, completely invented answer. |
| 96 | narrator | 20996–21074 | 349.94–351.24s | So that's the machine. |
| 97 | narrator | 21110–21191 | 351.83–353.18s | One word at a time. |
| 98 | narrator | 21215–21248 | 353.59–354.14s | No plan. |
| 99 | narrator | 21284–21418 | 354.74–356.96s | At least, that's what most people assumed. |
| 100 | narrator | 21457–21852 | 357.62–364.20s | Then, in 2025, researchers at Anthropic built a kind of microscope for their AI, Claude. |
| 101 | narrator | 21852–22080 | 364.20–368.00s | It shows which ideas light up inside while it works. |
| 102 | narrator | 22118–22219 | 368.63–370.31s | They asked it to finish a rhyme. |
| 103 | narrator | 22242–22711 | 370.70–378.52s | The first line ended with grab it, and before it wrote a single word of the next line, rabbit was already lit up inside. |
| 104 | narrator | 22745–22967 | 379.09–382.78s | It picked the ending first, then wrote a line to land there. |
| 105 | narrator | 22989–23258 | 383.15–387.64s | When the researchers switched rabbit off, it wrote a new line ending in habit. |
| 106 | narrator | 23295–23346 | 388.24–389.10s | They found more. |
| 107 | narrator | 23346–23750 | 389.10–395.84s | Ask for the capital of the state that contains Dallas and you can watch it think Texas, then hop to Austin. |
| 108 | narrator | 23780–23815 | 396.34–396.92s | Two steps. |
| 109 | narrator | 23843–23868 | 397.38–397.80s | Inside. |
| 110 | narrator | 23907–24082 | 398.45–401.36s | When it adds numbers, it runs two paths at once. |
| 111 | narrator | 24105–24187 | 401.75–403.12s | One makes a rough estimate. |
| 112 | narrator | 24207–24346 | 403.44–405.76s | The other works out the exact last digit. |
| 113 | narrator | 24373–24425 | 406.21–407.08s | Then they meet. |
| 114 | narrator | 24454–24728 | 407.57–412.14s | But ask the AI how it did the sum and it describes the method you learned in school. |
| 115 | narrator | 24763–24793 | 412.72–413.22s | Carry the one. |
| 116 | narrator | 24828–24920 | 413.81–415.34s | That's not what happened inside. |
| 117 | viewer | 24920–25072 | 415.34–417.86s | It doesn't even know how it thinks. |
| 118 | narrator | 25127–25211 | 418.78–420.18s | Honestly, neither do you. |
| 119 | narrator | 25244–25368 | 420.74–422.80s | You can't feel your neurons firing either. |
| 120 | narrator | 25397–25621 | 423.29–427.02s | You just get the answer, and a story about where it came from. |
| 121 | narrator | 25657–25891 | 427.61–431.52s | Nobody wrote rules for grammar, or rhyme, or planning ahead. |
| 122 | narrator | 25927–26357 | 432.12–439.28s | Engineers built a machine that guesses the next word, then fed it more text than you could read in a thousand lifetimes. |
| 123 | narrator | 26357–26674 | 439.28–444.56s | And to get good at guessing, it built something that looks a lot like understanding. |
| 124 | narrator | 26718–26970 | 445.30–449.50s | We still don't fully know what's in there, we're only just learning how to look. |
| 125 | narrator | 27024–27173 | 450.40–452.88s | And the chips behind today's most powerful AI? |
| 126 | narrator | 27203–27436 | 453.38–457.26s | They're printed by one machine that only one company on Earth can build. |
| 127 | narrator | 27464–27562 | 457.73–459.36s | That story is right here. |
