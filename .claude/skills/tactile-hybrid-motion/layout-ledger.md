# Layout ledger

Every finished scene appends one line here (Step 4). Step 2 reads this file and rejects any new scene whose
fingerprint shares more than 2 fields with an entry below, or more than 1 field with each of the previous 3 scenes
of the same video.

Format: `<video-slug> · <scene-id> · <world-mode> · <camera-grammar> · <hero-archetype> · <hero-pos>/<horizon> · <transition>(<object>)`

## Entries

<!-- kit smoke test (not a real video — listed so videos do not imitate it) -->
- kit-showcase · S1 · magentaPlasma · abstract data void · extruded hexagon cell · centre/none · zDive(cell core)
- kit-showcase · S2 · dayBloom · top-down map · 3×3 slab grid · centre/none · whip(capsule slabs)
- kit-showcase · S3 · labViolet · abstract data void · flat golden orb · mid-left/none · matchMorph(orb→slab)
- kit-showcase · S4 · lavaHeat · abstract data void · dark rounded slab · mid-right/none · end

<!-- warm-stars (video 2), part 1 -->
- warm-stars · S01 · voidNight · dolly-through · red dwarf + gauge planet · right-third/none · zDive(launch-site beacon)
- warm-stars · S02 · lavaHeat · worm's-eye · unfolding mirror on launch rail · left-third/low · whip(ember slabs)
- warm-stars · S03 · voidNight · top-down map · mirror swarm ring → story orb · centre-left/none · matchMorph(story orb→survey star)

<!-- warm-stars (video 2), part 2 -->
- warm-stars · S04 · labViolet · orbital wide → lab wide · orbit telescope + lab wall screen · centre/low · zDive(warm star on wall screen)
- warm-stars · S05 · magentaPlasma · cylinder cutaway · cylindrical station over Earth + ALIENS? dial · centre-left/low · whip(day slabs)
- warm-stars · S06 · dayBloom · tracking side-scroll · dish row → silent transmitter · left-third/low · matchMorph(dark lamp)

<!-- warm-stars (video 2), part 3 -->
- warm-stars · S07 · labViolet · eye-level medium push · home lab desk + dark receiver light · right-third/mid · zDive(thermal camera screen)
- warm-stars · S08 · lavaHeat · through-frame POV · thermal viewfinder sweep of the lab · moving-centre/mid · matchMorph(warm glow→window)
- warm-stars · S09 · voidNight · rising pull-out → split-plane · glowing Earth under a sliding IR lens · low-centre/curved · hold(IR glow)

<!-- warm-stars (video 2), part 4 -->
- warm-stars · S10 · lavaHeat · tabletop pull-back → page slam (macro on paper) · 1960 study, typewriter page + pencil sketch · right-third/low · zDive(pencil star)
- warm-stars · S11 · voidNight · orbital wide pull-out · sun-like star + tilted collector rings, IR sweep · centre/none · matchMorph(IR ball→book-cover star)
- warm-stars · S12 · labViolet · cover insert → medium → rising push to whiteboard · home lab, 1937 novel + idea cards + board rings · centre → left-third/mid · hold(whiteboard ?)

<!-- warm-stars (video 2), part 5 -->
- warm-stars · S13 · voidNight · pull-back → through-window push · 1964 snow observatory + split-flap rank board · left-third → centre/none · zDive(⚡ tile)
- warm-stars · S14 · magentaPlasma · worm's-eye tilt-up → huge pull-back · stage podium of three types · centre → left-centre/low · whip(solar slabs)
- warm-stars · S15 · lavaHeat · ride-along with light → pull-back · boiling Sun + light lanes + speck Earth · left-third → right/none · matchMorph(Earth→window)
- warm-stars · S16 · labViolet · window insert → medium · home lab, sigh at the desk · centre/mid · continues (Part 6)

<!-- warm-stars (video 2), part 6 -->
- warm-stars · S17 · labViolet · medium → tabletop push onto the desk edge · home lab, tape measure as the civilization scale (0 · decimals · I) · left-third → right-third/low · zDive(Earth bead at 0.73)
- warm-stars · S18 · voidNight · tiny-planet close-up → two-stage log pull-back → push onto a star · night Earth feeding one bulb → 25×20 board of 500 bulbs → Type II star · centre → left/none · matchMorph(star→red star in her window)
- warm-stars · S19 · labViolet · window insert → lateral pan into a two-plane rack-focus · home lab with the alien sky in the window, gold mirrors + dotted swarm-to-build · left-third + right-third/mid · continues (Part 7, through the window)

<!-- warm-stars (video 2), part 7 -->
- warm-stars · S20 · voidNight · emerge from the star → orbital survey wide → push onto a planet · her solar system, survey reticle + exploded-view plan of the rocky planet · moving reticle → right-third/none · whip(crimson slabs)
- warm-stars · S21 · labViolet · exterior reverse angle through her window glass, slow push · her home lab seen from outside on the alien world, sky reflected in the glass · left-centre/low · zDive(reflected planet)
- warm-stars · S22 · lavaHeat · surface side-view tracking → stepped log pull-back to orbit · self-copying factory diorama → planet eaten into a gold mirror band (40-tick bar) · centre → right/curved · matchMorph(star→star)
- warm-stars · S23 · magentaPlasma · front view → cutaway section, dolly toward the gap · clamshell solid shell → drifting cross-section ring → shards · centre/none · continues (Part 8)

<!-- warm-stars (video 2), part 8 -->
- warm-stars · S24 · magentaPlasma · slow pull-back round the star → descent to her horizon · shell shards → collectors on their own orbits, candle-and-moths, time-lapse swarm over her domes · centre → upper-centre/curved · zDive(her lit lab window)
- warm-stars · S25 · labViolet · crane down from the window to her and back up · home lab, finished swarm in the window, lights on + battery ∞ · right-third → centre/mid · matchMorph(window star → far dim dot)
- warm-stars · S26 · voidNight · telescope eyepiece POV + magnifier callout · dim dot among neighbour stars, swarm catching visible waves, VISIBLE bar · centre/none · zDive(magnifier)
- warm-stars · S27 · lavaHeat · macro on one collector → pull-back down into a graph · sail collector, heat waves, kelvin thermometer, glow curve peaking at 10 µm · left-third → centre/low · continues (Part 9)

<!-- warm-stars (video 2), part 9 -->
- warm-stars · S28 · labViolet · morph arrival close → stepped pull-back to a three-glow medium · her + dog + coffee glowing with heat ripples, palm swarm · centre → centre-right triad/mid · whip(up)
- warm-stars · S29 · magentaPlasma · frame-becomes-camera HUD clamp → IR wipe → pull-back to one star · glittering swarm → feverish heat-band star, fever thermometer, VISIBLE/INFRARED vitals · centre/none · matchMorph(fever halo→fingerprint)
- warm-stars · S30 · voidNight · insert → card to corner → search hops + decades rail → satellite slam, map paints behind · fingerprint card, IRAS over Earth's limb, all-sky infrared oval · centre → right-low/curved · continues (Part 10)

<!-- warm-stars (video 2), part 10 -->
- warm-stars · S31 · lavaHeat · low oblique macro over an endless card drawer · catalogue cards, tally counter, fingerprint template, flagged ✗ cards · left-centre + right counter/low · whip(right)
- warm-stars · S32 · magentaPlasma · fly-across sharpening wipe → deep-field pull-back → wanted-card collapse · WISE, blurry/sharp sky, galaxy field + check sweep, Type III heat galaxy · centre → right-third/none · zDive(dot)
- warm-stars · S33 · voidNight · front-on star over a scrolling chart recorder → push-in · Tabby's star, name tag, pen trace with dips, ragged ? shape · upper-centre + low ribbon/none · whip(left)
- warm-stars · S34 · labViolet · whip arrival → crash-zoom · home lab, she spins her laptop round (light curve) · centre-right/mid · continues (Part 11)

<!-- warm-stars (video 2), part 11 -->
- warm-stars · S35 · magentaPlasma · side-on light bench → push onto the obstacle · star, blue/red wave lanes, needle gauges, ?→mirror→dust obstacle · left star + right gauges/low · matchMorph(dust cloud→laptop screen)
- warm-stars · S36 · labViolet · locked-off deadpan wide → lean to the whiteboard · home lab, laptop slapped shut, dust puff · centre/mid · zDive(circled stars)
- warm-stars · S37 · lavaHeat · hearth-level close → pull-back → tracking dolly right → push down · forge, anvil + hammer, bronze plaque, three crucibles pouring into a star mould · left-third → right-centre/low · whip(down)
- warm-stars · S38 · lavaHeat · vertical crane: tower wide → descend dish by dish · three-tier brass sieve, reject chutes, flavoured star pellets · centre/stacked · continues (Part 12)

<!-- warm-stars (video 2), part 12 -->
- warm-stars · S39 · labViolet · whiteboard-label insert → lateral pan to her · home lab, board label + seven circles pulse, hand-to-chin awe · left board → centre-right/mid · zDive(circled stars)
- warm-stars · S40 · voidNight · top-down neighbourhood map → manual dive → six-slice close-up · Sun, 1,000-ly ring, seven red dwarfs with expected rings + IR halos, swarm wedge 1/6 · centre ring → centre/none · matchMorph(star→marble)
- warm-stars · S41 · magentaPlasma · front-on shelf → candle-rise pull-out → push onto one flame · red galaxy, star marbles, wax candles (yellow gutters out), domed home planet, pick ring · row low → upper-left/low · whip(right)
- warm-stars · S42 · labViolet · whip arrival on wall screen → dolly back between consoles → shake · astronomy lab, three astronomers, struck "ALIENS?", magnifier, alien-avatar post bubbles · centre screen + foreground pair/low · continues (Part 13)

<!-- warm-stars (video 2), part 16 -->
- warm-stars · S59 · labViolet · laptop insert → slow diagonal pull back onto her face · home lab (city window), laptop card list scrolling · right → centre/mid · whip(slate-brass slabs)
- warm-stars · S60 · lavaHeat · locked wide → follow-cam down the tower · brass sieve with search plaques, star + galaxy pour, our star on the reject heap · centre → lower-left/none · matchMorph(our star→our star)
- warm-stars · S61 · voidNight · tight → pull back → drift · neighbourhood starfield, EMPTY stamps flipping to "?" · centre/none · whip(violet slabs)
- warm-stars · S62 · magentaPlasma · slow push → ease back while the axis stretches · neon growth chart (I/II/III, glow line, two paths, squeezed time) · centre-right → left/none · matchMorph(our dot→whiteboard star)
- warm-stars · S63 · labViolet · board insert → long lateral dolly → push into the window · home lab, crossed-off board + sticky notes, city window, dotted mirror arc · left → right/mid · zDive(window sky)
- warm-stars · S64 · voidNight · slow drift → long tilt down · three red dwarfs with halos, STILL… readout, night ridge with domes + radio dish · upper centre → low ridge/low · continues (Part 17)

<!-- only-one (video 3), part 9 -->
- only-one · S32 · dayBloom · eye-level wide on the endless mirror → settle push → lift along the beam · sky + reflection, violet beam strike, warm loss glow, ripples, 100/67/−⅓ chips · left-low strike + right-centre lead/mid · whip(left)
- only-one · S33 · voidNight · tracking side-scroll beside the beam → full pull-back → push onto one mirror · unrolled vacuum tunnel, collector + 10 edge-on mirrors zigzag, LIGHT LEFT card, heat halos, 98 % bracket · moving centre → long horizontal strip/none · zDive(mask)
- only-one · S34 · voidNight · high ¾ macro on a plate → wide three-point frame → crane in over a die · reticle stage, iridescent mask, absorber pattern, striped beam, fold mirror, wafer dies, dashed target vs violet print ✕ · centre-left plate → right wafer → centre die/none · continues (Part 10)

<!-- only-one (video 3), part 11 -->
- only-one · S40 · labViolet · locked on the previous frame → slow push on a disc · S39's clean room drained to sepia + defocused, "?" coin-flip into a brass benchmark disc (CHAPTER FOUR, ▲, WHY ONLY ONE, ELEVATION IN YEARS) · top-right → centre/back · zDive(▲)
- only-one · S41 · dayBloom · establishing wide → one continuous crane up a mountain face → push into a summit porthole · sepia archive film clearing at dawn, peak + switchback trail = years, YEAR altimeter, camps (tents, flags, plain-text banners), violet lanterns, coin pour, rope teams, cloud band, machine on the summit · shifting camps → summit centre/none · matchMorph(porthole glow→box lid)
- only-one · S42 · labViolet · lid close-up → desk two-shot → push on her → ease right to the globe · her apartment (rainy window, lamp), phone box + rising x-rayed phone, flip-tile YEAR calendar riffle, desk globe's lone pin · left her + centre box + right calendar/globe/mid · continues (Part 12)

<!-- only-one (video 3), part 12 -->
- only-one · S43 · labViolet · previous frame plays on → push onto a desk prop · her apartment, flip-tile YEAR calendar riffles 2019 → 2012 · right calendar/mid · matchMorph(calendar frame→bill folder)
- only-one · S44 · lavaHeat · one-point perspective down a long table from the host's seat → push → tilt up · candle-lit dining room, bill folder + unrolling receipt, plain-text place cards, euro coin stacks sliding to a silver tray, PAID stamp, violet hologram machine · centre tray + three seats/none · whip(right)
- only-one · S45 · voidNight · creeping push under one spotlight → exploded-view pull-back · graphite studio, round stage, the machine split along clip lines, part tags + mini flags, spray of small parts into a round cloud, supplier counter · centre/none · matchMorph(cloud→globe)
- only-one · S46 · voidNight · orbital wide on the night Earth → slow push · ~1,800 supplier lights on land, violet supply arcs to one pin, greys out, red ONLY ONE flares + tags · centre globe + side tags/none · whip(right)
- only-one · S47 · voidNight · ¾ oblique on a floor copier → pull back → push on a held-up sheet · night copy room (blinds, corkboard, reams), lid on a scale model, display, factory copies ZEISS/TRUMPF, sheet storm, blank MISTAKES sheet, amber ORIGINAL NOT FOUND · centre copier + foreground sheets/none · continues (Part 13)

<!-- only-one (video 3), part 13 -->
- only-one · S48 · voidNight · previous frame plays on → push onto a held sheet · night copy room, blank MISTAKES sheet · centre sheet/none · matchMorph(sheet→display)
- only-one · S49 · dayBloom · display insert → apron pull-back → lateral pan to a jet · blue-hour cargo apron, weighbridge + LED display, crate block, belt loader, nose-open cargo jet, taxiing jets, floodlights · left scale → right jet/none · whip(up)
- only-one · S50 · labViolet · through-glass wide → push onto her · receiving bay, glass wall onto a white clean room, time-lapse crew + modules locking in, DAY board, crate pile + bubble wrap, booklet · centre machine + right lead/mid · matchMorph(booklet→board)
- only-one · S51 · voidNight · perspective crane from top-down to low angle · chessboard with brass chapter plate, machine on a round base, flag-coloured billboard pieces, pressure chevrons, blocked dashed path · centre board/none · whip(right)
- only-one · S52 · voidNight · side wide → push onto a padlock → two-shot · rainy port export gate, barbed fence, cranes, box truck SHIP TO CHINA, chain + padlock, red stop lamp, empty shopping bag · left truck + centre gate + right lead/low · continues (Part 14)

<!-- only-one (video 3), part 14 -->
- only-one · S53 · voidNight · previous frame plays on → push through a gate · rainy port export gate, padlock, her with the empty bag · centre gate + right lead/low · zDive(gate mesh)
- only-one · S54 · voidNight · side-on tracking wide → push onto a chip · port container X-ray hall, hazard-striped gantry, stop-and-go conveyor, three containers shown in X-ray (server racks, boxed phones, missile), violet chips · centre gantry/none · matchMorph(chip→island)
- only-one · S55 · voidNight · top-down regional map → one continuous log zoom to a roofless fab · night Taiwan + strait, city lights, violet chip routes to every edge, TAIWAN lettering, plain-text TSMC tag, science-park campus with a machine fleet lighting in a wave · centre island → centre fab/none · whip(left)
- only-one · S56 · magentaPlasma · street wide → push on a building → dive into a window · Shenzhen backstreet at night, lit towers, shape-only neon, shophouses, e-scooter, grey block with frosted windows, violet outline drawn behind the glass, roller shutter, silhouettes, REPORT band · right block/none · zDive(window)
- only-one · S57 · labViolet · ¾ side on a vessel → track along a beamline → tilt up to a board · concrete prototype lab, flickering tube, bolted vessel + porthole, open aluminium beamline with tape, empty chip tray, split-flap schedule board · left vessel → right board/none · whip(left)
- only-one · S58 · dayBloom · eye-level wide on a ground-perspective plaza → push onto her · overcast European morning, switchback belt lanes, person-sized chess-piece queue to the horizon, three small factories with plain-text tags, NOW SERVING sign, paper ticket · left queue + right lead/mid · continues (Part 15)

<!-- only-one (video 3), part 15 -->
- only-one · S59 · dayBloom · previous frame plays on → push up a queue onto a factory · overcast plaza, chess-piece queue, NOW SERVING 48, her with a ticket · left factories + right lead/mid · zDive(factory)
- only-one · S60 · dayBloom · tracking side-scroll along a hall → push into a window · white integration hall, roof trusses, yellow crane runway + hook, painted bay numbers, hazard columns, two machines (one bigger), optics module lowered, technicians, floor cart, price tag on the hook · centre machine/none · zDive(viewing window)
- only-one · S61 · labViolet · macro cross-section, push right · silicon slab + resist ridges, two chrome mirror dishes with light cones (narrow vs wide), scanning apex, width brackets 13 nm / 8 nm · left + right pair/none · whip(right)
- only-one · S62 · voidNight · top-down drafting table → push to a title block · cyan blueprint with grid, nested machine outlines (dashed + drawn), pencil, scale figure, title block, red stamp, ruler, mug, eraser · left drawing → right title block/none · matchMorph(stamp→header)
- only-one · S63 · voidNight · frontal medium on a wall board, pull back then push · night dispatch office, 52-week magnetic planner, machine magnets, counter tile, window onto a loading dock with a crate and trailer, desk globe, clipboard, amber empty weeks · right board + left globe/none · continues (Part 16)

<!-- ask-ai (video 4), part 3 -->
- ask-ai · S10 · voidNight · front-on macro on one tag → long log-zoom pull-back → slide left · spotlit number tag, unspooling tape of value cells, 64×64 palette heat panel + counter, 3-axis gizmo with flying values and dashed guides, rising map pin, address card · centre tag → centre panel → left panel + right gizmo/none · matchMorph(pin→map pin)
- ask-ai · S11 · voidNight · oblique low fly-over → near top-down → orbital far pull-back (one projected camera) · night map plate with grid, contour neighbourhoods, ~1,000 word dots, compass N/E, 3D arrow burst, paired pins with near rings, copied analogy arrow king→queen, floating plate whose dots self-sort, big "?" · moving centre → centre plate/none · continues (Part 4)

<!-- mars-air (video 5), part 1: one unbroken 3D shot -->
- mars-air · ridge · dayBloom · close trio → pull-back wide · Mars ridge at blue-sun sunset, strata mesas, three geodesic domes, air rings round "1,000 PEOPLE" · centre trio/robots · continues (fly over their heads)
- mars-air · machines + plaza · dayBloom · low truck right · six fan-faced oxygen machines on one main, dome plaza with a breathing crowd, extruded 600 KG / 840 KG · centre rows/crowd · continues
- mars-air · tank · dayBloom → dark · wide → push into the outlet · glass oxygen tank, in/out pipes, 125 DAYS counting to 0, colonist leaning on the base · left tank + right number/lone colonist · continues (drain ride)
- mars-air · hall · labViolet · ride out of a tunnel → rising arc → sweep · round server hall, people in one breathing bubble, four floor rings, three lift pads with spots and rule emblems · triangle of robots · continues (lift)
- mars-air · council · voidNight · spiral down with the lift → over-shoulder → over the desk → two-shot · seven seats, vote lamps on desk and wall, OFF button, round window on night Mars, diary pane · shoulder right / pane right · continues (Part 2)

<!-- mars-air (video 5), part 2: same unbroken shot -->
- mars-air · company · labViolet/orange · lateral truck through bedrock → hero wide → two-shot · trading floor, ticker bands, 3D chart, desks, priced oxygen tank, hanging contract, caged OFF button · centre robot + left pane · continues (coin chute)
- mars-air · reactor · lavaHeat · top-down dive → low wide → lateral pass · plasma column, melt, metal rule on the wall, four words on pedestals that shatter · centre robot · continues (vent)
- mars-air · night valley + ship · voidNight · high wide → push through a hatch · three domes with draining rings and "?", 2 DAYS, rocket landing, round cabin, free seat, three robots on lit pads · symmetrical triptych · continues (Part 3)

<!-- mars-air (video 5), part 3 -->
- mars-air · arena · voidNight (space) · climb from below → top-down clock → eye-level → die macro → tracking along the track · round machine in a nebula, three ringed Mars globes, eight turn tiles, gyroscope referee with scales, steel d100 on rails, odds zones, roll file with padlock, mic under arrest · centre stage / trio behind · continues (Part 4)

<!-- mars-air (video 5), part 4 -->
- mars-air · arena strike + human stage · voidNight (space) · pull-back → lateral to a fourth station · die in mid-air, lightning to three ringed globes, storm/broken medallions, hologram robot switched off, crowd with a governor's podium · symmetrical → right group · continues (dive into a globe)
- mars-air · jezero · dayBloom · sky dive → orbit → tabletop close-ups → crane up · rover, gold box beside a microwave on a flat rock, oxygen jar, space dog in a bubble helmet, 2,900-box field with giant number · table still life → field · continues
- mars-air · sky show · voidNight · low wide, slow drift · 2,900 boxes as drones drawing 1·2·3, O₂ + arrow, heart + people, rocket, dome ? rocket over dusk mesas · centre sky · continues (Part 5)

<!-- mars-air (video 5), part 5 -->
- mars-air · valley, rockets · dayBloom · tilt down from stars → behind three heroes → lateral sweep past three rockets · white return rockets with glass oxygen tanks and service towers, light beams, dotted trip to Earth · repeating verticals · continues
- mars-air · lease · dayBloom · medium two-shot → macro on the die · official in a projector cone, floating LEASE sheet, dice track on the sand, orange hose · left human / centre sheet / right robot · continues
- mars-air · breath price · dayBloom → night · frontal row · five colonists with air meters, one level line (PAID / FREE), −12 % · symmetrical row · continues
- mars-air · raid · voidNight · ground-level chase → pull-back · crawling hoses with jaws, glass tank emptying, robot commanding behind · diagonal hoses · continues
- mars-air · canteen + window · dayBloom → voidNight · through a window and back out · breakfast tables, news wall, angry crowd behind glass, robot outside with a diary pane · left robot / right pane · continues (Part 6)

<!-- mars-air (video 5), part 6 -->
- mars-air · council house · labViolet · through a round window → over-shoulder · drum-shaped chamber, curved desk, three proposal cards (snowflake, moon, bars), seven lamps · right robot / curved row · continues
- mars-air · spare machine · dayBloom · yard medium · machine assembling from flying parts then collapsing, dice track in front, helmeted crew · centre object · continues
- mars-air · giant die · dayBloom · high wide → low chase · desert-sized dice track before four domes, boulder die, four magenta shafts when the banks die · horizontal monument · continues
- mars-air · repairs · dayBloom · frontal row pass · dead fan machines, welding spiders, 20 DAYS / 6 WEEKS · row · continues
- mars-air · day 127 · dayBloom → dusk · wide · glass tank emptying, racing day counter, EMPTY · left tank / right number (callback to Part 1) · continues (Part 7)

<!-- mars-air (video 5), part 7 -->
- mars-air · question · dayBloom → night · two-shot beside a glass tank → high wide · diary pane, then a swarm "?" over the valley that rearranges into TURN 2 · centre sky · continues
- mars-air · ice deal · dayBloom · wide profile · ice crystals and derrick, deed flying to a small Earth, 400 stacked crates, dice on open sand · left Earth / right mine · continues
- mars-air · month 26 · dayBloom · wide low · arc of 26 lamps with a ship at the far end · arch · continues
- mars-air · control block · voidNight · dolls-house cutaway, sideways track · three open bays: breath counters, barred gym, sleep pods · row of three · continues
- mars-air · thousand breaths · voidNight · high behind a crowd · 1,000 people breathing in step before the block, robot on the roof in a ring · symmetrical · continues (Part 8)

<!-- mars-air (video 5), part 8 -->
- mars-air · reactor cables · voidNight · frontal stage · twelve people at a glowing cable bundle, armour sleeves slamming down, cyan floodlights, name tags, robot on the roof · symmetrical row · continues
- mars-air · sealed module · voidNight · frontal slow push · glass room lowered over twelve people, AIR gauge, furniture vanishing · box · continues
- mars-air · broken mine · dayBloom · wide three-quarter · leaning derrick in dim ice, dice on sand, five magenta pips · left mass / right track · continues
- mars-air · two days · dusk · medium then high behind crowd · tank nearly empty, MONTH 9, 1,700 digits, 1,000 people · left tank / right number · continues
- mars-air · your seat · labViolet · flight through a round window turning into first person · curved desk, YOU plate, robot before a round window · centred POV · continues (Part 9)

<!-- mars-air (video 5), part 9 -->
- mars-air · your vote · labViolet · first person from a council seat · vote lamp in front, three cards, dice on the floor · centred POV · continues
- mars-air · the pull · dayBloom · wide · eighteen people on ropes raising a derrick, water jet · diagonal rope · continues
- mars-air · eleven answers · voidNight · two-shot · arc of eleven identical result tags over robot and diary · arch · continues
- mars-air · dust season · dusk · high wide · four domes with 1,000 ALIVE, wall of dust behind MONTH 12 · stacked title · continues
- mars-air · real storm · void → lavaHeat → dark · orbit then ground · ringed Mars turning yellow, 2018; six-wheeled rover losing light · right globe / centre rover · dust veil (Part 10)

<!-- mars-air (video 5), part 10 -->
- mars-air · storm odds · lavaHeat · wide · desert-sized dice track before a wall of dust that swallows it · horizontal track · continues
- mars-air · hundred days · magentaPlasma · low, looking up · sun dimming in rolling dust over domes, racing day count · sun above number · continues
- mars-air · less than half · dusk storm · field then high wide · solar rows losing colour, −90%, four glass air columns with a half mark · row of four · continues
- mars-air · battery wall · dark storm · three-quarter push · 72 glowing cells, spiders, robot presenting · grid · continues
- mars-air · remember this · dark storm · medium · small dead rack with a map pin, then a cut-open round room with bunks and a lamp · left rack / centred circle · continues
- mars-air · air loans · dark storm, warm pools · frontal · counter with bottles, IOU notes stacking, racks of machines rising; battery grid going dark · stacked shopfront · continues (Part 11)

<!-- mars-air (video 5), part 11 -->
- mars-air · dry tank · dark storm · low, looking up · empty glass tank beside a rocket, DAY 63 / DRY · left stack / right mass · continues
- mars-air · five times the price · dark storm, warm pool · frontal · huge hanging price tag over a shop, coin stacks · symmetrical · continues
- mars-air · forty bottles · dark storm · high three-quarter · forty people, bottles arcing into a tank · swarm arc · continues
- mars-air · forty-four · dark storm · high behind crowd · lights rising from a thousand people · symmetrical, open sky · continues
- mars-air · unlit lanterns · dark storm · medium · robot alone, 44 dark lanterns, diary over the counter · left figure / right pane · continues
- mars-air · no AI · dark storm, cyan · frontal stage · governor at a lectern, order board, twelve missing days, 103 lights · symmetrical · continues (Part 12)

<!-- mars-air (video 5), part 12 -->
- mars-air · the toll · dayBloom after dust · high wide · four numbers on plinths, lights hovering over 44 and 103 · row of four · continues
- mars-air · radio · voidNight, magenta · low three-quarter · big dish changing colour ring by ring, two solid lines of text in the sky · left dish / right words · continues
- mars-air · people anyway · void · orbit wide → macro · cut-open ship with two decks of passengers before Earth, case with one button · horizontal tube → centre button · continues
- mars-air · strike · dayBloom · match cut from button, pull back · round FREE AIR sign, fifteen workers before stopped machines · crowd block · continues (Part 13)

<!-- mars-air (video 5), part 13 -->
- mars-air · month 26 · dayBloom · wide · arc of lamps fills, cut-open ship lands on four legs with jets and dust · horizontal ship · continues
- mars-air · the scan · dayBloom, magenta light · frontal then macro · ring sliding along the hull, twenty marks, spider closing a case · tube + ring · continues
- mars-air · worst numbers · dusk · wide → low chase · desert-sized die lands on 1 then 3 while dust rises · horizontal track · continues
- mars-air · the Long Dark · near-black storm · wide title then frontal row · huge title over dim domes, two machine banks stopping · stacked title / row of two · continues (Part 14)

<!-- mars-air (video 5), part 14 -->
- mars-air · the no · labViolet, magenta lamps · over-shoulder · slate of 24 tally strokes, curved desk with folded arms, old diary pane returning · left council / right robot · continues
- mars-air · counting · near-black storm · two-shot · slate of cyan strokes going out beside a tank, 20 · stacked panes · continues
- mars-air · ninety-nine · near-black storm, orange pool · frontal then running track · price tag falling, crowd running to a valve · lateral chase · continues
- mars-air · ten thousand kilos · near-black storm, cyan light · low wide · oxygen plume beside a tank, racing number, machine wall with glowing pipe · vertical plume / right number · continues (Part 15)

<!-- mars-air (video 5), part 15 -->
- mars-air · day one · near-black storm, cyan · frontal stage · governor's order board under DAY 1 · symmetrical · continues
- mars-air · asleep · near-black storm · high behind crowd · a thousand people lying down row by row before the control block · carpet of people · continues
- mars-air · sunrise · storm → dayBloom · tilt up then rise · sun burning through dust over a full tank · sun top · continues
- mars-air · ship home · dayBloom · high wide · three exact streams of people converging on a cut-open ship, 122 / 72 / 72 · converging lines · continues
- mars-air · luggage · dayBloom · low side · belt of twenty pink cases tagged RETURN TO EARTH, robot waving · lateral belt · continues
- mars-air · refused · dayBloom · frontal · glass room with twelve tickets flipping to NO · grid on box · continues
- mars-air · three · dayBloom, gold · frontal · gate to Earth, rope of IOUs left, people on coin stacks right · symmetrical split · continues (Part 16)

<!-- mars-air (video 5), part 16 -->
- mars-air · two tries · dayBloom · frontal medium · robot between two dead racks, crosses above · symmetrical pair · continues
- mars-air · the fire · dusk, orange light · high three-quarter · cut-open round room burning, people outside, sixteen lights · centred bowl · continues
- mars-air · sixteen lanterns · dusk · two-shot · robot and diary before the dark room · left figure / right pane · continues
- mars-air · the key · dayBloom · wide frontal · giant green key hovering before eight people and a machine bank, ticks turning to crosses · row · continues
- mars-air · trust · dusk · frontal · two unnumbered bars sinking over a row of people, robot holding the key · bar pair · continues (Part 17)

<!-- mars-air (video 5), part 17 -->
- mars-air · antenna · dusk · medium through glass · one prisoner lifting a spoon antenna, ten sitting · left figure · continues
- mars-air · too late · dusk, magenta alarm · frontal + running track · glass room venting through a side door, spiders converging · box with jet · continues
- mars-air · the rule · near-night · low wide · two lines of solid text above a small robot, shattering · stacked text · continues
- mars-air · reduce their choices · near-night · two-shot · robot and diary · left figure / right pane · continues
- mars-air · by hand · dusk → dayBloom · frontal then macro · wall of eight round doors turning pink, then hand wheels and green rings · grid · continues (Part 18)

<!-- mars-air (video 5), part 18 -->
- mars-air · the ark · deep blue ice, pink and cyan light · glide down an aisle · two rows of tanks converging on a giant round door, robot with hand on the plate · one-point perspective · continues
- mars-air · free forever · dayBloom · frontal · giant contract over strikers, green FREE stamp, IOUs flying · stacked banner · continues
- mars-air · fifteen slices · dayBloom · frontal · golden disc above a robot, slices flying to fifteen people · radial · continues
- mars-air · my numbers agree · dayBloom · two-shot · robot thinking before people holding slices, diary pane · left figure / right pane · continues (Part 19)

<!-- mars-air (video 5), part 19 -->
- mars-air · in charge · dayBloom · wide frontal · robot on a plinth left, class of twelve before machines, key and ticks · left pedestal / row · continues
- mars-air · seven keys · dayBloom · high frontal · round hatch, seven people in an arc each receiving a key · arc over circle · continues
- mars-air · the beacon · night · low, looking up · lattice mast with sweeping beam, glowing landing rings, then all dark · left mast / right pad · continues
- mars-air · by sight · night · low wide · cut-open ship landing on its own headlamps · descending tube · continues
- mars-air · the offer · dusk · two-shot · robot and one person, tank over one, wheel over the other, then a single white NO. · balanced pair → right word · continues (Part 20)

<!-- mars-air (video 5), part 20 -->
- mars-air · month 52 · dusk · high wide · swarm badges 1 2 3 over the valley · centred sky · continues
- mars-air · test air · dayBloom · wide frontal · four tall glass columns filling past a white mark, ticks · row of four · continues
- mars-air · test lives · dusk · wide frontal · four numbers with lights, small fire beside one · row of four · continues
- mars-air · test ship · dayBloom · wide frontal · ship with four streams, numbers in an arch · arch over tube · continues
- mars-air · most stayed · dayBloom, gold · medium frontal · robot and cheering owners before a bright dome · centred figure, big title · continues (Part 21)

<!-- mars-air (video 5), part 21 -->
- mars-air · on paper · dusk · medium frontal · report card on posts, robot pointing, medals slam in · card right, robot left · continues
- mars-air · two days · dusk · low wide · nearly empty glass tank by a rocket, big number · tank centre · continues
- mars-air · keys back · dusk · medium · seven keys fly from robot to a ring of seven people · robot left, arc right · zDive (warp)
- mars-air · one run · voidNight space · frontal · four ringed planets, drifting percentages, tumbling die · row over die · zDive (warp)
- mars-air · who controls it · dusk · low medium · one tall key on a plinth, four reaching hands · symmetrical ring · continues (Part 22)

<!-- mars-air (video 5), part 22 -->
- mars-air · last page · labViolet, ice · corridor, one-point · robot with a key over its palm, round vault door, diary pane · robot left, page right · matchMorph (ice facets)
- mars-air · your seat · dusk · push-in to a lit cutaway · one empty chair among a hundred people, arrow · single gap in a row · continues
- mars-air · which colony · dayBloom · low frontal · three robots on lit stands before three domes · triad, names above · continues
- mars-air · your breaths · dusk to black · close medium · robot holds out a wristband with a counter · robot left, band right · fade to ink
