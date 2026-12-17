const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const elements = new Map();
const customElements = { define: (name, cls) => elements.set(name, cls) };
const ctx = { HTMLElement: class {}, customElements, console: { info() {} }, window: { customElements } };
vm.runInNewContext(fs.readFileSync(path.join(__dirname, "../main.js"), "utf8"), ctx);
const cal = ctx.costCalendar("Europe/Berlin");
const at = cal.midnight;
const row = (date, state) => ({ start: at(date), state });
function series(rows, start, end, now = "2027-01-01", live = NaN, period = "month") {
  return ctx.costSeries(rows, period, cal, at(start), at(end) - 1, at(now), live);
}

test("both annual views read daily sensors, never old monthly or yearly totals", () => {
  const card = new (elements.get("pc-pool-controller-card"))();
  card._derivedEntities = { energy_cost_daily_entity: "d", energy_cost_net_daily_entity: "n",
    energy_cost_monthly_entity: "old", energy_cost_net_monthly_entity: "old-net" };
  for (const view of ["year", "dynamic"]) {
    assert.equal(card._getCostEntities(view).cost, "d");
    assert.equal(card._getCostEntities(view).net, "n");
  }
});

test("sum daily closings across months even when the last day is free", () => {
  const rows = [row("2026-10-30", 1.2345), row("2026-10-31", 3.2),
    row("2026-11-01", 4), row("2026-11-02", 2.45), row("2026-11-30", 0)];
  const { statistics } = series(rows, "2026-10-01", "2026-12-01");
  assert.deepEqual(Array.from(statistics, x => x.change), [4.4345, 6.45]);
  assert.equal(statistics[0].end, at("2026-11-01"));
});

test("live reading replaces partial recorder day and never leaks into past periods", () => {
  const rows = [row("2026-12-15", 2), row("2026-12-16", 4), row("2026-12-17", 1)];
  const current = series(rows, "2026-12-15", "2027-01-01", "2026-12-17", 3);
  assert.equal(current.statistics[0].change, 9);
  assert.equal(current.missing.size, 0);
  assert.equal(series(rows, "2026-12-15", "2026-12-17", "2026-12-17", 3).statistics[0].change, 6);
  assert.equal(series(rows, "2026-12-15", "2027-01-01", "2026-12-17").statistics[0].change, 7);
});

test("missing and zero are different, duplicate readings count once, years stay separate", () => {
  const rows = [row("2025-12-31", 1), row("2026-01-01", null), row("2026-02-01", 0),
    row("2026-12-01", 2), row("2026-12-01", 2)];
  const result = series(rows, "2025-12-31", "2027-01-01");
  assert.deepEqual(Array.from(result.statistics, x => x.change), [1, 0, 2]);
  assert.ok(result.missing.has("2026-01"));
  assert.ok(result.missing.has("2026-02"));
  assert.ok(!result.missing.has("2025-12"));
});

test("daily bars use local midnight across both daylight saving transitions", () => {
  for (const [date, next, length] of [["2026-03-29","2026-03-30",23],["2026-10-25","2026-10-26",25]]) {
    const { statistics, missing } = series([row(date, 1)], date, next, undefined, NaN, "day");
    assert.equal(statistics.length, 1);
    assert.equal(statistics[0].end - statistics[0].start, length * 3600000);
    assert.equal(missing.size, 0);
  }
});
