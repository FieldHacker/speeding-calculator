# Speeding calculator

How much time does speeding really save, and how much riskier does it make the trip?

**[Open the calculator](https://fieldhacker.github.io/speeding-calculator/)**

![Two cars race through the same traffic lights](screenshot.png)

Pick a trip, or type in your own miles, limits, lights and stop signs. Slide how far over the limit to go. You see the time saved next to the rise in crash and death risk, and two cars drive the trip so you can watch what the lights do.

In the example drive across town (5 miles, 9 lights timed for the limit), going 45 in a 35 saves about 38 seconds. The risk that someone dies goes up to about 2.7 to 4 times.

## This is a rough estimate

It is hypothetical and meant for learning. It isn't driving advice, and it can't tell you the risk of your own trip.

| From published studies and US data | Our own assumptions |
|---|---|
| How crash and death risk rise with speed: [Elvik and others, 2019](https://toi.brage.unit.no/toi-xmlui/handle/11250/2602278) | The low end of the death risk. The death results describe all traffic, so we scale them down to guess at one driver |
| Deaths per mile by road type: [FHWA, 2022](https://www.fhwa.dot.gov/policyinformation/statistics/2022/pdf/fi30.pdf) | Traffic lights: 90 second cycle, 45 green, evenly spaced |
| Years of life lost per death, about 40: [NHTSA, 2007 data](https://crashstats.nhtsa.dot.gov/Api/Public/ViewPublication/811443) | How fast cars speed up and brake, and 3 seconds at a stop sign |
| Death risk for a pedestrian by impact speed: [AAA Foundation, 2011](https://aaafoundation.org/impact-speed-pedestrians-risk-severe-injury-death/) | 1.5 seconds to react and hard braking on a dry road |

Known weak spots:

- The highway numbers are rougher, because the study trusts its results most below about 59 mph.
- The starting risk is an average that already includes people who speed.
- Multipliers stop at 10, because no study reaches that far.
- Real lights, traffic and roads aren't this tidy.

If you know a better source or spot a mistake, please open an issue.

## Run it

It is one HTML file. Download `index.html` and open it. It sends nothing anywhere. The only thing it loads is a font from Google Fonts, and it remembers your last trip in your own browser.

To check the math: `node test.js`

## What we won't add

Anything that says how fast to drive to be on time, helps avoid tickets, or runs on a live location while driving.

## License

MIT. Code assisted with Claude.
