---
title: "Choosing the Right Axle Gear Ratio for a Jeep Wrangler JL Rubicon Unlimited"
description: "Learn how to choose the best axle gears for your Jeep JL Rubicon. Compare 4.10, 4.56, 4.88, 5.13 and 5.38 gears, highway RPM, crawl ratios and real-world experience on 35s and 37s."
date: 2026-12-04
draft: false
category: drivetrain
vehicles: [jlur]
difficulty: intermediate
tags: [jeep-jl, jlur, jeep-rubicon, axle-gears, regearing, dana-44, 488-gears, 513-gears, 35-inch-tires, 37-inch-tires, pentastar, crawl-ratio, drivetrain]
cover: ./jeep-jlur-axle-gearing.webp
coverAlt: "Jeep Wrangler JL Rubicon with Dana 44 axle and ring and pinion gear illustration"
coverCaption: "AI-generated drivetrain illustration for educational purposes."
coverPos: "50% 50%"
sources:
  - { title: "Stellantis, 2022 Jeep Wrangler specifications", url: "https://s3.amazonaws.com/chryslermedia.iconicweb.com/mediasite/specs/2022_JP_Wrangler_SP.pdf" }
  - { title: "Stellantis, 2022 Jeep Wrangler feature availability", url: "https://s3.amazonaws.com/chryslermedia.iconicweb.com/mediasite/specs/2022_JP_Wrangler_FApqttbfcmosdr6o53p3ses7lvo.pdf" }
  - { title: "Stellantis, introduction of the 2024 Jeep Wrangler", url: "https://blog.stellantisnorthamerica.com/2023/04/05/jeep-brand-introduces-new-2024-wrangler/" }
  - { title: "Stellantis, 2024 Wrangler 4xe specifications", url: "https://s3.amazonaws.com/chryslermedia.iconicweb.com/mediasite/specs/2024_JP_Wrangler_4xe_SP.pdf" }
  - { title: "Revolution Gear & Axle, JL/JT gear package availability", url: "https://revolutiongear.com/jeep-jl-jt-regear/" }
  - { title: "Yukon Gear & Axle, gear installation and break-in manual", url: "https://www.yukongear.com/web_images/pages/Install%20Manuals/YukonKitInstallManual_Complete.pdf" }
related: ["technical/drivetrain/jeep-xj-axle-gear-ratios", "technical/driveshafts/diagnosing-driveshaft-vibrations"]
calculators: [rpm, crawl, gear]
---

<link rel="stylesheet" href="/css/gear-calc.css">
<script src="/js/gear-calc.js" defer></script>

*A Complete Guide to Regearing Your JLUR for Larger Tires*

## Introduction

Choosing the correct axle gear ratio is one of the most important decisions when building a Jeep Wrangler JL Rubicon Unlimited.

Larger tires effectively change the gearing of the vehicle. They reduce engine RPM at a given road speed, reduce tractive force at the ground, increase the demands placed on the drivetrain and can negatively affect transmission behavior.

However, choosing axle gears isn't simply a matter of matching a gear ratio to a tire size.

You also need to consider:

- Engine characteristics.
- Transmission gear ratios.
- Transfer case gearing.
- Vehicle weight.
- Tire and wheel weight.
- Highway driving.
- Mountain driving.
- Technical rock crawling.
- Ring-and-pinion strength.
- Future tire size plans.
- Overall axle strength.

I've personally run 33-inch, 35-inch and 37-inch tires on my 2020 JLUR, using both factory 4.10 gears and aftermarket 4.88 gears.

This article combines the technical side of choosing axle gears with my firsthand experience driving and wheeling my Jeep.

> **Note:** Planning gears for a Cherokee instead? Read [Choosing the Right Axle Gear Ratio for a Jeep Cherokee XJ](/technical/drivetrain/jeep-xj-axle-gear-ratios). This article is based on my own [2020 JLUR build](/rig-builds/2020-jeep-wrangler-jlur), and you can run your own numbers in the [gear ratio calculators](#gear-ratio-calculators).

## How Axle Gear Ratios Work

The differential contains a ring gear and a pinion gear.

The axle gear ratio is calculated by dividing the number of teeth on the ring gear by the number of teeth on the pinion gear.

For example:

- A ring gear with 41 teeth.
- A pinion gear with 10 teeth.
- 41 divided by 10 equals 4.10.

A 4.10 axle ratio means the driveshaft rotates approximately 4.10 times for one complete revolution of the wheels when both wheels are rotating at the same speed.

Numerically higher axle gears are commonly referred to as deeper or lower gearing.

| Axle ratio | Relative gearing |
| ---------- | ---------------- |
| 3.45       | Taller           |
| 3.73       | Taller           |
| 4.10       | Moderate         |
| 4.56       | Deeper           |
| 4.88       | Deeper           |
| 5.13       | Very deep        |
| 5.38       | Very deep        |

Numerically higher gears increase torque multiplication and engine RPM at a given road speed.

Numerically lower gears reduce engine RPM but provide less torque multiplication.

Axle gears do not increase engine horsepower. They change how the available engine torque is multiplied and delivered to the wheels.

## How Larger Tires Affect Gearing

Larger tires travel farther with each revolution.

This means that increasing tire diameter without changing axle gears reduces engine RPM at a given road speed.

Larger tires also increase the effective lever arm between the axle centerline and the ground, reducing tractive force for a given amount of axle torque.

The relationship can be expressed as:

Effective axle ratio = Original axle ratio × Original tire diameter ÷ New tire diameter

For example, a Jeep originally equipped with 33-inch tires and 4.10 gears:

| Tire size | Axle ratio | Effective ratio relative to original 33-inch tires |
| --- | --- | --- |
| 33" | 4.10 | 4.10 |
| 35" | 4.10 | 3.87 |
| 37" | 4.10 | 3.66 |
| 38" | 4.10 | 3.56 |
| 40" | 4.10 | 3.38 |

<figure class="chart" role="group" aria-label="Effective axle ratio vs. tire diameter"><svg viewBox="0 0 640 340" role="img" aria-label="Line chart. Effective axle ratio falls as tire diameter increases from 33 to 40 inches, for 4.10, 4.56, 4.88 and 5.13 gears." xmlns="http://www.w3.org/2000/svg"><text class="ti" x="62" y="18">Effective axle ratio vs. tire diameter</text><line class="gl" x1="62" x2="522" y1="288" y2="288"/><text class="mu" x="54" y="292" text-anchor="end">3.00</text><line class="gl" x1="62" x2="522" y1="237.20000000000002" y2="237.20000000000002"/><text class="mu" x="54" y="241.20000000000002" text-anchor="end">3.50</text><line class="gl" x1="62" x2="522" y1="186.4" y2="186.4"/><text class="mu" x="54" y="190.4" text-anchor="end">4.00</text><line class="gl" x1="62" x2="522" y1="135.60000000000002" y2="135.60000000000002"/><text class="mu" x="54" y="139.60000000000002" text-anchor="end">4.50</text><line class="gl" x1="62" x2="522" y1="84.79999999999998" y2="84.79999999999998"/><text class="mu" x="54" y="88.79999999999998" text-anchor="end">5.00</text><line class="gl" x1="62" x2="522" y1="34" y2="34"/><text class="mu" x="54" y="38" text-anchor="end">5.50</text><line class="ax" x1="62" x2="62" y1="288" y2="292"/><text class="mu" x="62" y="306" text-anchor="middle">33</text><line class="ax" x1="127.71428571428571" x2="127.71428571428571" y1="288" y2="292"/><text class="mu" x="127.71428571428571" y="306" text-anchor="middle">34</text><line class="ax" x1="193.42857142857142" x2="193.42857142857142" y1="288" y2="292"/><text class="mu" x="193.42857142857142" y="306" text-anchor="middle">35</text><line class="ax" x1="259.1428571428571" x2="259.1428571428571" y1="288" y2="292"/><text class="mu" x="259.1428571428571" y="306" text-anchor="middle">36</text><line class="ax" x1="324.85714285714283" x2="324.85714285714283" y1="288" y2="292"/><text class="mu" x="324.85714285714283" y="306" text-anchor="middle">37</text><line class="ax" x1="390.57142857142856" x2="390.57142857142856" y1="288" y2="292"/><text class="mu" x="390.57142857142856" y="306" text-anchor="middle">38</text><line class="ax" x1="456.2857142857143" x2="456.2857142857143" y1="288" y2="292"/><text class="mu" x="456.2857142857143" y="306" text-anchor="middle">39</text><line class="ax" x1="522" x2="522" y1="288" y2="292"/><text class="mu" x="522" y="306" text-anchor="middle">40</text><line class="ax" x1="62" x2="522" y1="288" y2="288"/><text class="mu" x="292" y="332" text-anchor="middle">Tire diameter (inches)</text><text class="mu" transform="translate(14 161) rotate(-90)" text-anchor="middle">Effective axle ratio</text><polyline class="ln" stroke="#e3b505" points="62.0,176.2 127.7,188.5 193.4,200.0 259.1,211.0 324.9,221.3 390.6,231.1 456.3,240.3 522.0,249.1"/><circle cx="62.0" cy="176.2" r="3" fill="#e3b505"/><circle cx="127.7" cy="188.5" r="3" fill="#e3b505"/><circle cx="193.4" cy="200.0" r="3" fill="#e3b505"/><circle cx="259.1" cy="211.0" r="3" fill="#e3b505"/><circle cx="324.9" cy="221.3" r="3" fill="#e3b505"/><circle cx="390.6" cy="231.1" r="3" fill="#e3b505"/><circle cx="456.3" cy="240.3" r="3" fill="#e3b505"/><circle cx="522.0" cy="249.1" r="3" fill="#e3b505"/><text x="530" y="253.13800000000006" fill="#e3b505" style="fill:#e3b505">4.10</text><polyline class="ln" stroke="#4cc3d9" points="62.0,129.5 127.7,143.1 193.4,156.0 259.1,168.1 324.9,179.6 390.6,190.5 456.3,200.8 522.0,210.6"/><circle cx="62.0" cy="129.5" r="3" fill="#4cc3d9"/><circle cx="127.7" cy="143.1" r="3" fill="#4cc3d9"/><circle cx="193.4" cy="156.0" r="3" fill="#4cc3d9"/><circle cx="259.1" cy="168.1" r="3" fill="#4cc3d9"/><circle cx="324.9" cy="179.6" r="3" fill="#4cc3d9"/><circle cx="390.6" cy="190.5" r="3" fill="#4cc3d9"/><circle cx="456.3" cy="200.8" r="3" fill="#4cc3d9"/><circle cx="522.0" cy="210.6" r="3" fill="#4cc3d9"/><text x="530" y="214.58080000000004" fill="#4cc3d9" style="fill:#4cc3d9">4.56</text><polyline class="ln" stroke="#ef7b62" points="62.0,97.0 127.7,111.6 193.4,125.3 259.1,138.3 324.9,150.6 390.6,162.2 456.3,173.3 522.0,183.8"/><circle cx="62.0" cy="97.0" r="3" fill="#ef7b62"/><circle cx="127.7" cy="111.6" r="3" fill="#ef7b62"/><circle cx="193.4" cy="125.3" r="3" fill="#ef7b62"/><circle cx="259.1" cy="138.3" r="3" fill="#ef7b62"/><circle cx="324.9" cy="150.6" r="3" fill="#ef7b62"/><circle cx="390.6" cy="162.2" r="3" fill="#ef7b62"/><circle cx="456.3" cy="173.3" r="3" fill="#ef7b62"/><circle cx="522.0" cy="183.8" r="3" fill="#ef7b62"/><text x="530" y="187.75840000000002" fill="#ef7b62" style="fill:#ef7b62">4.88</text><polyline class="ln" stroke="#9bd16b" points="62.0,71.6 127.7,86.9 193.4,101.4 259.1,115.0 324.9,127.9 390.6,140.2 456.3,151.8 522.0,162.8"/><circle cx="62.0" cy="71.6" r="3" fill="#9bd16b"/><circle cx="127.7" cy="86.9" r="3" fill="#9bd16b"/><circle cx="193.4" cy="101.4" r="3" fill="#9bd16b"/><circle cx="259.1" cy="115.0" r="3" fill="#9bd16b"/><circle cx="324.9" cy="127.9" r="3" fill="#9bd16b"/><circle cx="390.6" cy="140.2" r="3" fill="#9bd16b"/><circle cx="456.3" cy="151.8" r="3" fill="#9bd16b"/><circle cx="522.0" cy="162.8" r="3" fill="#9bd16b"/><text x="530" y="166.80340000000004" fill="#9bd16b" style="fill:#9bd16b">5.13</text></svg><figcaption>Effective ratio = axle ratio × 33 ÷ tire diameter, so each line shows what a gear set “feels like” compared with the same gears on 33-inch tires. Calculated from nominal tire diameters, not measured.</figcaption></figure>

Installing 37-inch tires on a Rubicon with factory 4.10 gears makes the effective gearing approximately equivalent to running 3.66 gears with the original 33-inch tires.

That is a significant change.

It also doesn't account for additional tire weight, increased rolling resistance, changes in aerodynamics or additional vehicle weight from aftermarket equipment.

## Calculating Factory-Equivalent Gearing

A useful starting point is calculating which axle ratio would restore the original relationship between engine RPM and road speed.

Required axle ratio = Original axle ratio × New tire diameter ÷ Original tire diameter

Using a factory 33-inch tire and 4.10 axle ratio:

| New tire size | Calculated factory-equivalent ratio |
| --- | --- |
| 35" | 4.35 |
| 37" | 4.60 |
| 38" | 4.72 |
| 39" | 4.85 |
| 40" | 4.97 |

This calculation only restores the original mathematical gearing relationship.

It does not compensate for heavier tires, armor, camping equipment or increased drivetrain demands.

That is why I generally prefer gearing somewhat deeper than the factory-equivalent calculation suggests.

## Factory Jeep JL Rubicon Axle Ratios

The JL Rubicon has been available with several different engine, transmission and axle combinations.

Factory gearing depends on the model year, engine, transmission and optional equipment.

The following table summarizes documented configurations rather than claiming every ratio was available in every model year.

| Engine                          | Transmission                              | Documented factory Rubicon gearing examples                               |
| ------------------------------- | ----------------------------------------- | ------------------------------------------------------------------------- |
| 3.6L Pentastar                  | Eight-speed automatic or six-speed manual | 4.10; selected packages offered deeper gearing                            |
| 2.0L turbocharged four-cylinder | Eight-speed automatic                     | 4.10; selected Xtreme packages offered 4.56                               |
| 3.0L EcoDiesel                  | Eight-speed automatic                     | 3.73                                                                      |
| 4xe plug-in hybrid              | Eight-speed hybrid automatic              | 4.10 on documented Rubicon configurations                                 |
| 6.4L HEMI Rubicon 392           | Eight-speed automatic                     | 3.73 on earlier configurations; 4.56 on selected packages and 2024 models |

Jeep offered 4.88 gears on certain 3.6L Rubicon configurations, including manual-transmission applications.

The Xtreme Recon and Xtreme 35 packages also changed factory tire and gearing combinations.

Always verify the original build sheet and actual installed axle assemblies before ordering gears.

Do not assume that all Rubicons came with 4.10 gears.

## JL Rubicon Axles

Conventional JL Rubicon models use modern Dana 44 AdvanTEK axle assemblies.

Common axle designations include:

- M210 front Dana 44.
- M220 rear Dana 44.

Jeep introduced a full-floating Dana 44 HD rear axle for the 2024 Rubicon.

The newer Dana 44 assemblies are different from traditional Dana 44 axles used in older Jeeps.

Ring-and-pinion sets, bearings, carriers, lockers and installation kits are not universally interchangeable between different Dana 44 generations.

Always identify the exact axle before purchasing parts.

### My JLUR axle configuration

My 2020 JLUR currently uses:

| Component         | Specification                             |
| ----------------- | ----------------------------------------- |
| Front axle        | Spicer Ultimate Dana 44 HD                |
| Rear axle         | Factory Rubicon Dana 44                   |
| Front axle shafts | Chromoly                                  |
| Rear axle shafts  | Chromoly                                  |
| Front locker      | Factory Rubicon electronic locker         |
| Rear locker       | Factory Rubicon electronic locker         |
| Axle gears        | 4.88                                      |
| Tires             | 37×12.50R17 Mickey Thompson Baja Boss M/T |


The full parts list and photos are on my [2020 JLUR build page](/rig-builds/2020-jeep-wrangler-jlur).

## JL Eight-Speed Automatic Transmission

One of the biggest advantages of the JL platform is its eight-speed automatic transmission.

The following representative ratios are used for the conventional 850RE-style eight-speed calculations in this article.

| Gear    | Ratio |
| ------- | ----- |
| First   | 4.71  |
| Second  | 3.14  |
| Third   | 2.11  |
| Fourth  | 1.67  |
| Fifth   | 1.28  |
| Sixth   | 1.00  |
| Seventh | 0.84  |
| Eighth  | 0.67  |

Different eight-speed variants may have minor ratio differences. Verify the specific transmission for exact calculations.

First gear provides substantial torque multiplication, while seventh and eighth provide overdrive ratios for highway driving.

The transmission also has considerably more intermediate gear choices than older four-speed Jeep transmissions.

This allows it to maintain a more appropriate engine speed when climbing hills or accelerating with larger tires.

### Six-speed manual transmission

The JL six-speed manual uses approximately:

| Gear   | Ratio |
| ------ | ----- |
| First  | 5.13  |
| Second | 2.63  |
| Third  | 1.53  |
| Fourth | 1.00  |
| Fifth  | 0.81  |
| Sixth  | 0.72  |

The manual has a deeper mechanical first gear than the automatic, but it does not have a torque converter to provide additional multiplication during launch.

Manual-transmission owners may prefer deeper axle gears to improve clutch engagement, low-speed driving and hill starts.

However, the ideal ratio depends on driving habits, vehicle weight and highway RPM preferences.

## Highway RPM Calculations

Engine RPM can be estimated using the following formula:

Engine RPM = MPH × Axle Ratio × Transmission Ratio × Transfer Case Ratio × 336 ÷ Tire Diameter

In normal highway driving, the transfer case high-range ratio is generally 1.00.

For automatic transmissions, the formula assumes the torque converter is locked.

These calculations use nominal tire diameter unless otherwise specified.

Actual effective rolling diameter may differ from the advertised sidewall size.

## JLUR Highway RPM Chart — Eighth Gear

The following table shows calculated engine RPM at 70 MPH with the eight-speed automatic in eighth gear, using a 0.67 transmission ratio.

| Tire size | 4.10 | 4.56 | 4.88 | 5.13 | 5.38 |
| --- | --- | --- | --- | --- | --- |
| 33" | 1,958 | 2,178 | 2,330 | 2,450 | 2,569 |
| 35" | 1,846 | 2,053 | 2,197 | 2,310 | 2,422 |
| 37" | 1,746 | 1,942 | 2,078 | 2,185 | 2,291 |
| 38" | 1,700 | 1,891 | 2,024 | 2,127 | 2,231 |
| 39" | 1,657 | 1,843 | 1,972 | 2,073 | 2,174 |
| 40" | 1,615 | 1,796 | 1,923 | 2,021 | 2,120 |

<figure class="chart" role="group" aria-label="Eighth-gear RPM vs. speed, 37-inch tires"><svg viewBox="0 0 640 340" role="img" aria-label="Line chart of calculated engine RPM from 50 to 80 MPH in eighth gear on 37-inch tires, for 4.10, 4.56, 4.88, 5.13 and 5.38 axle gears. Deeper gears give higher RPM at every speed." xmlns="http://www.w3.org/2000/svg"><text class="ti" x="62" y="18">Eighth-gear RPM vs. speed, 37-inch tires</text><line class="gl" x1="62" x2="522" y1="288" y2="288"/><text class="mu" x="54" y="292" text-anchor="end">1,000</text><line class="gl" x1="62" x2="522" y1="224.5" y2="224.5"/><text class="mu" x="54" y="228.5" text-anchor="end">1,500</text><line class="gl" x1="62" x2="522" y1="161" y2="161"/><text class="mu" x="54" y="165" text-anchor="end">2,000</text><line class="gl" x1="62" x2="522" y1="97.5" y2="97.5"/><text class="mu" x="54" y="101.5" text-anchor="end">2,500</text><line class="gl" x1="62" x2="522" y1="34" y2="34"/><text class="mu" x="54" y="38" text-anchor="end">3,000</text><line class="ax" x1="62" x2="62" y1="288" y2="292"/><text class="mu" x="62" y="306" text-anchor="middle">50</text><line class="ax" x1="138.66666666666666" x2="138.66666666666666" y1="288" y2="292"/><text class="mu" x="138.66666666666666" y="306" text-anchor="middle">55</text><line class="ax" x1="215.33333333333331" x2="215.33333333333331" y1="288" y2="292"/><text class="mu" x="215.33333333333331" y="306" text-anchor="middle">60</text><line class="ax" x1="292" x2="292" y1="288" y2="292"/><text class="mu" x="292" y="306" text-anchor="middle">65</text><line class="ax" x1="368.66666666666663" x2="368.66666666666663" y1="288" y2="292"/><text class="mu" x="368.66666666666663" y="306" text-anchor="middle">70</text><line class="ax" x1="445.33333333333337" x2="445.33333333333337" y1="288" y2="292"/><text class="mu" x="445.33333333333337" y="306" text-anchor="middle">75</text><line class="ax" x1="522" x2="522" y1="288" y2="292"/><text class="mu" x="522" y="306" text-anchor="middle">80</text><line class="ax" x1="62" x2="522" y1="288" y2="288"/><text class="mu" x="292" y="332" text-anchor="middle">Speed (MPH)</text><text class="mu" transform="translate(14 161) rotate(-90)" text-anchor="middle">Engine RPM</text><polyline class="ln" stroke="#e3b505" points="62.0,256.6 138.7,240.8 215.3,224.9 292.0,209.1 368.7,193.2 445.3,177.4 522.0,161.6"/><circle cx="62.0" cy="256.6" r="3" fill="#e3b505"/><circle cx="138.7" cy="240.8" r="3" fill="#e3b505"/><circle cx="215.3" cy="224.9" r="3" fill="#e3b505"/><circle cx="292.0" cy="209.1" r="3" fill="#e3b505"/><circle cx="368.7" cy="193.2" r="3" fill="#e3b505"/><circle cx="445.3" cy="177.4" r="3" fill="#e3b505"/><circle cx="522.0" cy="161.6" r="3" fill="#e3b505"/><text x="530" y="165.55138594594595" fill="#e3b505" style="fill:#e3b505">4.10</text><polyline class="ln" stroke="#4cc3d9" points="62.0,238.8 138.7,221.2 215.3,203.6 292.0,186.0 368.7,168.4 445.3,150.7 522.0,133.1"/><circle cx="62.0" cy="238.8" r="3" fill="#4cc3d9"/><circle cx="138.7" cy="221.2" r="3" fill="#4cc3d9"/><circle cx="215.3" cy="203.6" r="3" fill="#4cc3d9"/><circle cx="292.0" cy="186.0" r="3" fill="#4cc3d9"/><circle cx="368.7" cy="168.4" r="3" fill="#4cc3d9"/><circle cx="445.3" cy="150.7" r="3" fill="#4cc3d9"/><circle cx="522.0" cy="133.1" r="3" fill="#4cc3d9"/><text x="530" y="137.11568778378376" fill="#4cc3d9" style="fill:#4cc3d9">4.56</text><polyline class="ln" stroke="#ef7b62" points="62.0,226.5 138.7,207.6 215.3,188.8 292.0,169.9 368.7,151.0 445.3,132.2 522.0,113.3"/><circle cx="62.0" cy="226.5" r="3" fill="#ef7b62"/><circle cx="138.7" cy="207.6" r="3" fill="#ef7b62"/><circle cx="215.3" cy="188.8" r="3" fill="#ef7b62"/><circle cx="292.0" cy="169.9" r="3" fill="#ef7b62"/><circle cx="368.7" cy="151.0" r="3" fill="#ef7b62"/><circle cx="445.3" cy="132.2" r="3" fill="#ef7b62"/><circle cx="522.0" cy="113.3" r="3" fill="#ef7b62"/><text x="530" y="117.33433254054054" fill="#ef7b62" style="fill:#ef7b62">4.88</text><polyline class="ln" stroke="#9bd16b" points="62.0,216.8 138.7,197.0 215.3,177.2 292.0,157.3 368.7,137.5 445.3,117.7 522.0,97.9"/><circle cx="62.0" cy="216.8" r="3" fill="#9bd16b"/><circle cx="138.7" cy="197.0" r="3" fill="#9bd16b"/><circle cx="215.3" cy="177.2" r="3" fill="#9bd16b"/><circle cx="292.0" cy="157.3" r="3" fill="#9bd16b"/><circle cx="368.7" cy="137.5" r="3" fill="#9bd16b"/><circle cx="445.3" cy="117.7" r="3" fill="#9bd16b"/><circle cx="522.0" cy="97.9" r="3" fill="#9bd16b"/><text x="530" y="101.88014875675672" fill="#9bd16b" style="fill:#9bd16b">5.13</text><polyline class="ln" stroke="#c59bf2" points="62.0,207.1 138.7,186.4 215.3,165.6 292.0,144.8 368.7,124.0 445.3,103.2 522.0,82.4"/><circle cx="62.0" cy="207.1" r="3" fill="#c59bf2"/><circle cx="138.7" cy="186.4" r="3" fill="#c59bf2"/><circle cx="215.3" cy="165.6" r="3" fill="#c59bf2"/><circle cx="292.0" cy="144.8" r="3" fill="#c59bf2"/><circle cx="368.7" cy="124.0" r="3" fill="#c59bf2"/><circle cx="445.3" cy="103.2" r="3" fill="#c59bf2"/><circle cx="522.0" cy="82.4" r="3" fill="#c59bf2"/><text x="530" y="86.42596497297298" fill="#c59bf2" style="fill:#c59bf2">5.38</text></svg><figcaption>Calculated with the 0.67 eighth-gear ratio and a locked torque converter. Theoretical values, not road-test results.</figcaption></figure>

These are theoretical RPM values, not measured road-test results.

Every value in this table is calculated from the formula above and rounded to the nearest whole RPM.

## Seventh Gear vs. Eighth Gear

One of the important considerations when regearing a JLUR is whether the vehicle can maintain eighth gear under normal driving conditions.

A Jeep with taller axle gearing may theoretically have lower cruising RPM in eighth gear, but it may spend more time in seventh gear when climbing grades or driving into a headwind.

The following comparison uses 37-inch tires at 70 MPH.

| Axle ratio | Seventh gear, 0.84 | Eighth gear, 0.67 |
| --- | --- | --- |
| 4.10 | 2,189 | 1,746 |
| 4.56 | 2,435 | 1,942 |
| 4.88 | 2,606 | 2,078 |
| 5.13 | 2,739 | 2,185 |
| 5.38 | 2,873 | 2,291 |

<figure class="chart" role="group" aria-label="Seventh vs. eighth gear at 70 MPH, 37-inch tires"><svg viewBox="0 0 640 340" role="img" aria-label="Grouped bar chart of calculated RPM at 70 MPH on 37-inch tires in seventh and eighth gear for five axle ratios." xmlns="http://www.w3.org/2000/svg"><text class="ti" x="62" y="18">Seventh vs. eighth gear at 70 MPH, 37-inch tires</text><line class="gl" x1="62" x2="624" y1="278" y2="278"/><text class="mu" x="54" y="282" text-anchor="end">0</text><line class="gl" x1="62" x2="624" y1="217" y2="217"/><text class="mu" x="54" y="221" text-anchor="end">1,000</text><line class="gl" x1="62" x2="624" y1="156" y2="156"/><text class="mu" x="54" y="160" text-anchor="end">2,000</text><line class="gl" x1="62" x2="624" y1="95" y2="95"/><text class="mu" x="54" y="99" text-anchor="end">3,000</text><line class="gl" x1="62" x2="624" y1="34" y2="34"/><text class="mu" x="54" y="38" text-anchor="end">4,000</text><text class="mu" transform="translate(14 156) rotate(-90)" text-anchor="middle">Engine RPM</text><rect x="74.4" y="144.5" width="41.8" height="133.5" fill="#e3b505"/><text x="95.3" y="139.5" text-anchor="middle" style="font-size:11.5px">2,189</text><rect x="118.2" y="171.5" width="41.8" height="106.5" fill="#4cc3d9"/><text x="139.1" y="166.5" text-anchor="middle" style="font-size:11.5px">1,746</text><text class="mu" x="118.2" y="296" text-anchor="middle">4.10</text><rect x="186.8" y="129.5" width="41.8" height="148.5" fill="#e3b505"/><text x="207.7" y="124.5" text-anchor="middle" style="font-size:11.5px">2,435</text><rect x="230.6" y="159.5" width="41.8" height="118.5" fill="#4cc3d9"/><text x="251.5" y="154.5" text-anchor="middle" style="font-size:11.5px">1,942</text><text class="mu" x="230.6" y="296" text-anchor="middle">4.56</text><rect x="299.2" y="119.0" width="41.8" height="159.0" fill="#e3b505"/><text x="320.1" y="114.0" text-anchor="middle" style="font-size:11.5px">2,606</text><rect x="343.0" y="151.2" width="41.8" height="126.8" fill="#4cc3d9"/><text x="363.9" y="146.2" text-anchor="middle" style="font-size:11.5px">2,078</text><text class="mu" x="343.0" y="296" text-anchor="middle">4.88</text><rect x="411.6" y="110.9" width="41.8" height="167.1" fill="#e3b505"/><text x="432.5" y="105.9" text-anchor="middle" style="font-size:11.5px">2,739</text><rect x="455.4" y="144.7" width="41.8" height="133.3" fill="#4cc3d9"/><text x="476.3" y="139.7" text-anchor="middle" style="font-size:11.5px">2,185</text><text class="mu" x="455.4" y="296" text-anchor="middle">5.13</text><rect x="524.0" y="102.8" width="41.8" height="175.2" fill="#e3b505"/><text x="544.9" y="97.8" text-anchor="middle" style="font-size:11.5px">2,873</text><rect x="567.8" y="138.2" width="41.8" height="139.8" fill="#4cc3d9"/><text x="588.7" y="133.2" text-anchor="middle" style="font-size:11.5px">2,291</text><text class="mu" x="567.8" y="296" text-anchor="middle">5.38</text><line class="ax" x1="62" x2="624" y1="278" y2="278"/></svg><ul class="chart-leg"><li><i style="background:#e3b505"></i>Seventh gear, 0.84</li><li><i style="background:#4cc3d9"></i>Eighth gear, 0.67</li></ul><figcaption>Calculated, not measured. Whether the transmission holds eighth depends on load, grade, wind and calibration.</figcaption></figure>

This illustrates why choosing deeper axle gears doesn't necessarily mean the engine will always operate at higher RPM during real-world highway driving.

For example, 4.10 gears in seventh gear produce slightly higher engine RPM than 4.88 gears in eighth gear.

However, whether the transmission can hold eighth gear depends on engine load, available torque, grade, wind, speed and transmission calibration.

Regearing does not guarantee that the transmission will remain in eighth gear.

## My Experience Regearing My 2020 JLUR

My 2020 Jeep Wrangler JL Rubicon Unlimited has the 3.6L Pentastar and eight-speed automatic transmission.

I've personally run the following combinations:

| Tire size | Axle gears   |
| --------- | ------------ |
| 33"       | Factory 4.10 |
| 35"       | Factory 4.10 |
| 35"       | 4.88         |
| 37"       | 4.88         |

In my experience, 4.88 gears were just about perfect with 35-inch tires.

After moving up to 37-inch tires, the Jeep feels slightly undergeared with the 4.88s, but the eight-speed automatic does a good job compensating.

I still see eighth gear while cruising on the highway.

I considered going with 5.13 gears, and from a performance standpoint, they probably would have been a little better with 37-inch tires.

However, I was hesitant to go any deeper because I wanted to retain as much ring-and-pinion strength as possible.

The 4.88s get the job done and represent a compromise I'm happy with.

Even with 37-inch tires, armor and the additional weight of my build, the JLUR climbs mountain highways night and day better than my older Cherokee XJ, even with its 4.6L stroker engine.

I don't have to stress about maintaining highway speed on mountain climbs like I did with the XJ.

If I were regearing my JLUR again, I would still choose 4.88 gears.

### Comparing my gearing combinations

Calculated RPM in eighth gear using nominal tire sizes:

| Configuration | 65 MPH | 70 MPH | 75 MPH |
| --- | --- | --- | --- |
| 33s / 4.10 | 1,818 | 1,958 | 2,098 |
| 35s / 4.10 | 1,714 | 1,846 | 1,978 |
| 35s / 4.88 | 2,040 | 2,197 | 2,354 |
| 37s / 4.88 | 1,930 | 2,078 | 2,227 |
| 37s / 5.13 | 2,029 | 2,185 | 2,341 |

<figure class="chart" role="group" aria-label="My JLUR combinations at 70 MPH, eighth gear"><svg viewBox="0 0 640 340" role="img" aria-label="Bar chart of calculated RPM at 70 MPH in eighth gear for 33s with 4.10, 35s with 4.10, 35s with 4.88, 37s with 4.88, and a hypothetical 37s with 5.13." xmlns="http://www.w3.org/2000/svg"><text class="ti" x="62" y="18">My JLUR combinations at 70 MPH, eighth gear</text><line class="gl" x1="62" x2="624" y1="278" y2="278"/><text class="mu" x="54" y="282" text-anchor="end">0</text><line class="gl" x1="62" x2="624" y1="229.20000000000002" y2="229.20000000000002"/><text class="mu" x="54" y="233.20000000000002" text-anchor="end">500</text><line class="gl" x1="62" x2="624" y1="180.4" y2="180.4"/><text class="mu" x="54" y="184.4" text-anchor="end">1,000</text><line class="gl" x1="62" x2="624" y1="131.60000000000002" y2="131.60000000000002"/><text class="mu" x="54" y="135.60000000000002" text-anchor="end">1,500</text><line class="gl" x1="62" x2="624" y1="82.79999999999998" y2="82.79999999999998"/><text class="mu" x="54" y="86.79999999999998" text-anchor="end">2,000</text><line class="gl" x1="62" x2="624" y1="34" y2="34"/><text class="mu" x="54" y="38" text-anchor="end">2,500</text><text class="mu" transform="translate(14 156) rotate(-90)" text-anchor="middle">Engine RPM</text><rect x="95.2" y="86.9" width="44.0" height="191.1" fill="#e3b505"/><text x="117.2" y="81.9" text-anchor="middle" style="font-size:11.5px">1,958</text><text class="mu" x="118.2" y="296" text-anchor="middle">33s</text><text class="mu" x="118.2" y="310" text-anchor="middle">4.10</text><rect x="207.6" y="97.8" width="44.0" height="180.2" fill="#e3b505"/><text x="229.6" y="92.8" text-anchor="middle" style="font-size:11.5px">1,846</text><text class="mu" x="230.6" y="296" text-anchor="middle">35s</text><text class="mu" x="230.6" y="310" text-anchor="middle">4.10</text><rect x="320.0" y="63.6" width="44.0" height="214.4" fill="#e3b505"/><text x="342.0" y="58.6" text-anchor="middle" style="font-size:11.5px">2,197</text><text class="mu" x="343.0" y="296" text-anchor="middle">35s</text><text class="mu" x="343.0" y="310" text-anchor="middle">4.88</text><rect x="432.4" y="75.1" width="44.0" height="202.9" fill="#e3b505"/><text x="454.4" y="70.1" text-anchor="middle" style="font-size:11.5px">2,078</text><text class="mu" x="455.4" y="296" text-anchor="middle">37s</text><text class="mu" x="455.4" y="310" text-anchor="middle">4.88</text><rect x="544.8" y="64.8" width="44.0" height="213.2" fill="#e3b505" fill-opacity=".45" stroke="#e3b505" stroke-dasharray="4 3"/><text x="566.8" y="59.8" text-anchor="middle" style="font-size:11.5px">2,185</text><text class="mu" x="567.8" y="296" text-anchor="middle">37s</text><text class="mu" x="567.8" y="310" text-anchor="middle">5.13</text><line class="ax" x1="62" x2="624" y1="278" y2="278"/></svg><ul class="chart-leg"><li><i style="background:#e3b505"></i>Calculated RPM at 70 MPH, eighth gear</li><li><i style="background:#888;opacity:.55"></i>Faded, dashed bars are hypothetical, not installed</li></ul><figcaption>The first four bars are combinations I have actually run. 37s with 5.13 gears is hypothetical; I did not install it. Calculated with nominal tire sizes.</figcaption></figure>

The last combination is hypothetical. I considered 5.13 gears but did not install them in this JLUR.

Interestingly, 37-inch tires with 5.13 gears produce effective gearing within approximately 0.6% of 35-inch tires with 4.88 gears.

That explains why 5.13 would likely have restored much of the gearing relationship I liked with 35s and 4.88s.

## Recommended JLUR Axle Gears

The following recommendations are starting points for mixed highway and off-road use, not manufacturer requirements.

### 3.6L Pentastar — Eight-speed automatic

| Tire size | Suggested ratio                         | Considerations                                            |
| --------- | --------------------------------------- | --------------------------------------------------------- |
| 33"       | 4.10                                    | Factory gearing generally works well                      |
| 35"       | 4.56–4.88                               | I personally prefer 4.88                                  |
| 37"       | 4.88–5.13                               | 4.88 for my preferred compromise; 5.13 for deeper gearing |
| 38–39"    | 5.13–5.38                               | Evaluate axle strength and vehicle weight                 |
| 40"       | 5.13–5.38 or axle-specific alternatives | Evaluate the entire drivetrain and axle assemblies        |

### 3.6L Pentastar — Six-speed manual

| Tire size | Suggested starting range       |
| --------- | ------------------------------ |
| 33"       | 4.10–4.56                      |
| 35"       | 4.56–4.88                      |
| 37"       | 4.88–5.13                      |
| 38–39"    | 5.13–5.38                      |
| 40"       | Complete drivetrain evaluation |

Manual-transmission drivers who frequently encounter steep terrain or technical trails may favor the deeper end of these ranges.

### 2.0L Turbo — Eight-speed automatic

| Tire size | Suggested starting range       |
| --------- | ------------------------------ |
| 33"       | 4.10                           |
| 35"       | 4.10–4.56                      |
| 37"       | 4.56–4.88                      |
| 38–39"    | 4.88–5.13                      |
| 40"       | Complete drivetrain evaluation |

The turbocharged engine has different torque delivery characteristics from the naturally aspirated Pentastar.

Some owners may be comfortable with taller gearing, while heavier builds or demanding terrain may justify deeper gears.

### 3.0L EcoDiesel

| Tire size | Suggested starting range       |
| --------- | ------------------------------ |
| 33"       | 3.73                           |
| 35"       | 3.73–4.10                      |
| 37"       | 4.10–4.56                      |
| 38–39"    | 4.56–4.88                      |
| 40"       | Complete drivetrain evaluation |

The diesel's substantial low-speed torque and different operating RPM range mean that gasoline-engine gearing recommendations should not automatically be applied to it.

### 4xe Plug-in Hybrid

| Tire size | Suggested starting range          |
| --------- | --------------------------------- |
| 33"       | Factory gearing                   |
| 35"       | 4.10–4.56                         |
| 37"       | 4.56–4.88                         |
| 38–39"    | Specialized drivetrain evaluation |
| 40"       | Specialized drivetrain evaluation |

The 4xe has a different transmission, hybrid control strategy and additional vehicle weight.

Confirm axle gear availability and electronic calibration compatibility before purchasing gears.

### 6.4L Rubicon 392

| Tire size | Suggested starting range       |
| --------- | ------------------------------ |
| 33"       | Factory gearing                |
| 35"       | 3.73–4.56                      |
| 37"       | 4.56–4.88                      |
| 38–39"    | 4.88–5.13                      |
| 40"       | Complete drivetrain evaluation |

The 392's additional power and torque do not eliminate axle strength concerns.

High engine torque, large tires and aggressive driving can substantially increase drivetrain loading.

The 392 also uses a different transfer case low-range ratio from conventional Rubicon models.

All engine-specific recommendations above are editorial starting ranges, not verified performance tests or factory-approved fitment recommendations.

## Transfer Case Gearing and Crawl Ratios

Crawl ratio is the total mechanical reduction between the engine and wheels when the transmission is in first gear and the transfer case is in low range.

Crawl ratio = First Gear Ratio × Transfer Case Low Ratio × Axle Ratio

Conventional JL Rubicon models use a 4.00:1 Rock-Trac low-range ratio.

The Rubicon 392 uses a 2.72:1 low-range ratio.

The Rubicon 4xe uses a 4.00:1 Rock-Trac low range in documented factory configurations.

### JL Rubicon crawl ratios

| Axle gears | Eight-speed automatic, 4:1 | Six-speed manual, 4:1 |
| --- | --- | --- |
| 4.10 | 77.2:1 | 84.1:1 |
| 4.56 | 85.9:1 | 93.6:1 |
| 4.88 | 91.9:1 | 100.1:1 |
| 5.13 | 96.6:1 | 105.3:1 |
| 5.38 | 101.4:1 | 110.4:1 |

<figure class="chart" role="group" aria-label="JL Rubicon crawl ratio with the 4.00:1 transfer case"><svg viewBox="0 0 640 340" role="img" aria-label="Grouped bar chart of mechanical crawl ratio for five axle ratios with the eight-speed automatic and the six-speed manual." xmlns="http://www.w3.org/2000/svg"><text class="ti" x="62" y="18">JL Rubicon crawl ratio with the 4.00:1 transfer case</text><line class="gl" x1="62" x2="624" y1="278" y2="278"/><text class="mu" x="54" y="282" text-anchor="end">0.0</text><line class="gl" x1="62" x2="624" y1="229.20000000000002" y2="229.20000000000002"/><text class="mu" x="54" y="233.20000000000002" text-anchor="end">25.0</text><line class="gl" x1="62" x2="624" y1="180.4" y2="180.4"/><text class="mu" x="54" y="184.4" text-anchor="end">50.0</text><line class="gl" x1="62" x2="624" y1="131.60000000000002" y2="131.60000000000002"/><text class="mu" x="54" y="135.60000000000002" text-anchor="end">75.0</text><line class="gl" x1="62" x2="624" y1="82.79999999999998" y2="82.79999999999998"/><text class="mu" x="54" y="86.79999999999998" text-anchor="end">100.0</text><line class="gl" x1="62" x2="624" y1="34" y2="34"/><text class="mu" x="54" y="38" text-anchor="end">125.0</text><text class="mu" transform="translate(14 156) rotate(-90)" text-anchor="middle">Crawl ratio (:1)</text><rect x="74.4" y="127.2" width="41.8" height="150.8" fill="#e3b505"/><text x="95.3" y="122.2" text-anchor="middle" style="font-size:11.5px">77.2</text><rect x="118.2" y="113.8" width="41.8" height="164.2" fill="#4cc3d9"/><text x="139.1" y="108.8" text-anchor="middle" style="font-size:11.5px">84.1</text><text class="mu" x="118.2" y="296" text-anchor="middle">4.10</text><rect x="186.8" y="110.3" width="41.8" height="167.7" fill="#e3b505"/><text x="207.7" y="105.3" text-anchor="middle" style="font-size:11.5px">85.9</text><rect x="230.6" y="95.3" width="41.8" height="182.7" fill="#4cc3d9"/><text x="251.5" y="90.3" text-anchor="middle" style="font-size:11.5px">93.6</text><text class="mu" x="230.6" y="296" text-anchor="middle">4.56</text><rect x="299.2" y="98.5" width="41.8" height="179.5" fill="#e3b505"/><text x="320.1" y="93.5" text-anchor="middle" style="font-size:11.5px">91.9</text><rect x="343.0" y="82.5" width="41.8" height="195.5" fill="#4cc3d9"/><text x="363.9" y="77.5" text-anchor="middle" style="font-size:11.5px">100.1</text><text class="mu" x="343.0" y="296" text-anchor="middle">4.88</text><rect x="411.6" y="89.3" width="41.8" height="188.7" fill="#e3b505"/><text x="432.5" y="84.3" text-anchor="middle" style="font-size:11.5px">96.6</text><rect x="455.4" y="72.5" width="41.8" height="205.5" fill="#4cc3d9"/><text x="476.3" y="67.5" text-anchor="middle" style="font-size:11.5px">105.3</text><text class="mu" x="455.4" y="296" text-anchor="middle">5.13</text><rect x="524.0" y="80.1" width="41.8" height="197.9" fill="#e3b505"/><text x="544.9" y="75.1" text-anchor="middle" style="font-size:11.5px">101.4</text><rect x="567.8" y="62.5" width="41.8" height="215.5" fill="#4cc3d9"/><text x="588.7" y="57.5" text-anchor="middle" style="font-size:11.5px">110.4</text><text class="mu" x="567.8" y="296" text-anchor="middle">5.38</text><line class="ax" x1="62" x2="624" y1="278" y2="278"/></svg><ul class="chart-leg"><li><i style="background:#e3b505"></i>Eight-speed automatic</li><li><i style="background:#4cc3d9"></i>Six-speed manual</li></ul><figcaption>First gear × 4.00 × axle ratio. Torque converter multiplication is not included.</figcaption></figure>

The automatic transmission calculations do not include variable torque-converter multiplication.

Crawl ratio also does not account for tire diameter, available engine torque, traction or electronic throttle behavior.

A higher crawl ratio can improve low-speed control and mechanical torque multiplication, but it does not independently determine off-road capability.

## Ring-and-Pinion Strength: 4.88 vs. 5.13 vs. 5.38

One concern when selecting deeper axle gears is ring-and-pinion strength.

As the numerical ratio increases within a particular axle family, the pinion often becomes smaller or uses fewer teeth.

However, strength depends on considerably more than the advertised gear ratio.

Important factors include:

- Actual pinion tooth count.
- Pinion diameter.
- Tooth geometry.
- Ring gear diameter.
- Gear material.
- Heat treatment.
- Manufacturing quality.
- Pinion bearing support.
- Housing rigidity.
- Gear installation quality.
- Lubrication.
- Vehicle weight.
- Tire size and traction.
- Shock loading.

Two gear sets with similar advertised ratios do not necessarily have identical strength.

Likewise, the strength difference between 4.88 and 5.13 cannot be expressed as a universal percentage.

For my JLUR, I chose 4.88 rather than 5.13 partly because I wanted to avoid going unnecessarily deep in the axle gears.

That was my personal engineering trade-off, not a claim that every 4.88 gear set has a documented strength advantage over every 5.13 gear set.

If the intended tire size, engine torque and trail use exceed the practical limitations of the axle, upgrading the axle assembly may make more sense than selecting a taller ratio simply to preserve pinion size.

## Gear Availability

Aftermarket gear packages are available for conventional JL M210/M220 Rubicon axles in ratios including:

| Ratio | Conventional M210/M220 aftermarket availability |
| ----- | ----------------------------------------------- |
| 4.56  | Available                                       |
| 4.88  | Available                                       |
| 5.13  | Available                                       |
| 5.38  | Available                                       |

Availability is documented by Revolution Gear & Axle's JL/JT gear package catalog.

Do not assume that every listed gear set fits the newer full-floating rear axle, aftermarket Ultimate Dana 44 assemblies or every Rubicon powertrain.

Confirm the axle model, differential, ring gear attachment, pinion dimensions, bearings and installation kit.

## Vehicle Weight and Tire Weight

A heavily modified JLUR may weigh considerably more than it did from the factory.

Additional weight can come from:

- Steel bumpers.
- Winches.
- Rock sliders.
- Skid plates.
- Heavy-duty axle assemblies.
- Camping equipment.
- Recovery equipment.
- Larger spare tires.
- Larger wheels and tires.

Additional vehicle mass increases the force required to accelerate and climb grades.

Heavier wheels and tires also increase rotational inertia, which affects acceleration and braking.

Heavy axle assemblies increase unsprung mass.

These are related but different effects. Armor and bumpers do not directly increase the rotational inertia of the wheels or drivetrain.

A heavily equipped camping Jeep may benefit from deeper gearing than a relatively lightweight Jeep running the same tire size.

## Gear Installation Quality

A quality gear installation is critical to ring-and-pinion durability.

Important setup measurements include:

- Pinion depth.
- Pinion bearing preload.
- Carrier bearing preload.
- Ring gear backlash.
- Ring gear runout.
- Drive-side and coast-side contact patterns.
- Bearing and housing condition.

Incorrect setup can cause excessive noise, overheating, accelerated wear or gear failure.

There is no universal backlash or bearing preload specification that applies to every Dana 44.

Always use the appropriate axle service information and gear manufacturer instructions.

I've installed gears myself over the years, although I also have my buddy Dave set them up these days.

Related reading on this site: [rear pinion angle](/technical/driveshafts/rear-pinion-angle) and [front pinion angle and caster](/technical/suspension/front-pinion-angle-caster) both affect how a drivetrain holds up after a regear.

## Gear Break-In

New ring-and-pinion sets generally require a break-in period.

The exact procedure depends on the gear manufacturer.

For example, Yukon recommends an initial gentle driving period followed by cooling, avoiding heavy acceleration during early use, waiting at least 500 miles before towing and changing the differential oil after the first 500 miles.

Follow the instructions supplied with the actual gear set rather than treating one manufacturer's procedure as universal.

Avoid subjecting freshly installed gears to sustained heavy loads or demanding rock crawling before completing the required break-in.

## Regearing Costs and Planning

Regearing involves more than purchasing two ring-and-pinion sets.

A complete budget may include:

- Front ring-and-pinion set.
- Rear ring-and-pinion set.
- Master installation kits.
- Bearings.
- Seals.
- Shims.
- Carrier or locker changes where necessary.
- Differential fluid.
- Labor.
- Electronic recalibration.
- Post-break-in fluid changes.

If you are planning to install lockers, doing so during a regear can avoid duplicating some of the labor involved in disassembling and setting up the differential.

Rubicon owners retaining factory electronic lockers should verify compatibility before purchasing aftermarket gear packages.

Obtain a complete quote rather than comparing gear set prices alone.

No current labor or retail prices are included because they vary by location, axle configuration and manufacturer.

## Speedometer and Computer Recalibration

After changing tire diameter or axle gearing, verify the vehicle's electronic configuration.

Depending on the model and calibration method, updates may be required for:

- Tire size.
- Axle ratio.
- Speedometer accuracy.
- Transmission shift behavior.
- Powertrain control functions.

Changing axle gears alone does not necessarily alter wheel-speed-based speedometer readings in the same way it does on an older transfer-case-speed-sensor vehicle.

Use a calibration method compatible with the specific JL model year and powertrain.

## Gear Ratio Calculators

These calculators run in your browser and nothing is sent anywhere. They show calculated results, not measured ones, so check them against your own parts and tire specs.

### Actual Tire Diameter vs. Nominal Tire Diameter

The tire size printed on the sidewall is not necessarily the actual effective rolling diameter.

A nominal 37-inch tire may have a published unloaded diameter smaller than 37 inches.

Effective rolling circumference also varies with tire construction, inflation pressure, load, tread wear and operating conditions.

Do not assume that measuring from the ground to the center of the axle and doubling that measurement gives the exact effective rolling diameter.

The static loaded radius and effective rolling radius are not necessarily identical.

For more accurate RPM calculations, use manufacturer-published revolutions per mile when available.

Effective rolling diameter = 63,360 ÷ (Pi × Revolutions per Mile)

Alternatively, if you have measured the rolling circumference, divide it by Pi.

Effective rolling diameter = Rolling Circumference ÷ Pi

All default article tables use nominal tire diameters so the comparisons remain consistent. The RPM calculator below accepts revolutions per mile if you have it.

### Highway RPM calculator

<div data-gear-calc="rpm" data-vehicle="jl"></div>

### Factory-equivalent gearing calculator

<div data-gear-calc="equiv" data-vehicle="jl"></div>

### Crawl ratio calculator

<div data-gear-calc="crawl" data-vehicle="jl"></div>

### Side-by-side gear comparison

<div data-gear-calc="compare" data-vehicle="jl"></div>

<noscript><p>The calculators need JavaScript. The tables in this article show the same math for common setups.</p></noscript>

## Frequently Asked Questions

### Do I need to regear a JL Rubicon for 35-inch tires?

Not necessarily. Many owners run 35s with factory gearing.

However, heavier vehicles and those driven frequently in mountainous terrain may benefit from deeper gears.

My personal preference for a 3.6L automatic JLUR on 35s is 4.88.

### Are 4.88 gears enough for 37s?

Yes, they can be a very reasonable choice.

My JLUR runs 37s and 4.88s. It feels slightly undergeared compared with my previous 35-inch setup, but the eight-speed works well and I still see eighth gear on the highway.

### Would 5.13 gears be better with 37s?

From a mathematical gearing standpoint, 5.13 would provide approximately 5.1% more mechanical reduction than 4.88.

Whether that is worthwhile depends on the engine, axle, vehicle weight and driving conditions.

I personally chose 4.88.

### Will deeper gears improve fuel economy?

Not necessarily.

Deeper gears increase RPM when the transmission remains in the same gear, but may also reduce the need for downshifting.

Actual fuel economy depends on speed, terrain, tire characteristics, vehicle weight, aerodynamics and driving habits.

### Can factory Dana 44s handle 40-inch tires?

There is no universal answer.

Tire weight, engine torque, locker use, terrain, axle shafts, housing strength and driving style all matter.

Anyone planning 40-inch tires should evaluate the entire axle assembly and drivetrain rather than focusing only on gear availability.

### Should I choose gears for my current tires or future tires?

Consider your realistic long-term tire size.

Regearing is expensive enough that it makes sense to avoid doing the same job twice unnecessarily.

However, don't compromise the vehicle's current performance for an extreme future build that may never happen.

## Final Thoughts

For my 2020 JLUR with the 3.6L Pentastar and eight-speed automatic, I believe 4.88 gears are an excellent all-around choice for 35-inch and 37-inch tires.

They were nearly perfect with 35s.

With 37s, I could see the benefit of 5.13s, but I'm happy with the compromise offered by 4.88.

The eight-speed automatic is a major advantage of the JL platform, and its ability to select an appropriate gear makes driving larger tires considerably easier than it was with my older XJs.

Ultimately, the best gear ratio is the one that matches your entire vehicle and how you actually use it.

*Personal experience and editorial recommendations are provided by Jon Larson. Calculated values are theoretical and use nominal tire diameters.*

## Related Reading

- [Diagnosing Driveshaft Vibrations on Lifted Jeeps](/technical/driveshafts/diagnosing-driveshaft-vibrations)
