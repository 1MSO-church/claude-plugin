# Forecasting Christmas and Easter attendance

Follow this when someone asks how many people to expect at a coming holiday. Read every count from the headcount tool. Don't reuse numbers from an earlier conversation.

## 1. Gather

- **The services to forecast.** Use the dates and times the user gave. If they gave none, find them with `pc_services_types_list` and `pc_services_plans_list` (service types "Christmas Eve" and "Easter"). If those tools aren't available, ask for the times.
- **Three years of headcounts**, one call per year: the current year and the two before it. Include every room, and leave `day_of_week` out so weekday and Saturday services come back.
- **Christmas** is every service on December 23 and 24. **Easter** is every service from the Saturday before through Easter Sunday. Check which days and times each past year really had before calling any service new.

## 2. Clean

- Holiday counts are often entered under both "Sunday Gathering" and a holiday event, sometimes with different start times. Count each service once. Use the holiday event when it has the counts.
- One entry can hold the total for several services. If a regular-event count equals the sum of the holiday-event counts, it is that total, not another service.
- Ignore a zero next to a real count for the same service. Leave missing counts out of averages.
- Leave out midweek events such as Pursuit.

## 3. Forecast the main service

1. **Baseline:** for each year, average the main-service total (all services that day added together) for the last eight regular Sundays before the holiday. Leave out Easter and Christmas themselves.
2. **Ratio:** for each past year, divide the holiday's main-service total by that year's baseline.
3. **Projection:** multiply this year's baseline by the average of the past ratios. Round to the nearest 10.
4. **Test it:** apply the older year's ratio to the newer year's baseline and compare the result with the actual count. State the miss.
5. **Range:** at least 8% either side of the projection, and wider if the test missed by more or the past ratios are further apart than that.

With only one past year, give a wider range and say why. With none, say there isn't enough history and don't forecast.

## 4. Split it by service

- Split by each service's share in past years, matching by day and by order in the day (first, middle, last), not by exact time.
- When a service is added, some people move from another service instead of being additional. Keep the holiday total from step 3 and re-divide it.
- Say which splits come from history and which are judgment. The total is always more reliable than a single service.
- Forecast kids' rooms separately. Start from last year's holiday count, and raise or lower it only if kids' counts on recent Sundays have changed.
- Check that the services add up to each day's subtotal and the total.

## 5. Show it

Give these in this order:

1. **The answer in one sentence:** the expected total, how much of it is main service and kids, the likely range, and last year's actual.
2. **A table:** one row per service with main service, kids and total, a subtotal for each day, and the total.
3. **The chart** described below.
4. **How it was worked out,** in two or three sentences: the baseline, the past ratios, how the test came out, and what was judgment.

Always call these numbers "expected" or "projected", never "attendance".

### The chart

- A year-over-year line chart of main-service Sunday totals, January to December, with one line each for the current year and the two before it. Start the vertical axis at zero.
- Show each holiday as one labeled point: all its services added together, on the same measure as the lines. Say in a note which days each year includes.
- Draw the projection as a hollow point joined by a dashed line, with a bar for the likely range. Actual counts are solid.
- Label Easter and Christmas points with the year and number. Don't label ordinary Sundays.
- For an Easter forecast, line the years up by weeks before Easter instead of by date, because Easter moves. Show about 12 weeks before and 4 weeks after.
- Leave a gap where a Sunday has no count. Don't draw it as zero.
- Note under the chart that kids' rooms aren't included, and the date of the latest count.
- If charts can't be shown in the conversation, give the table and offer the chart as a file.
