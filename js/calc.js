/* Obračun rokova, tarife i taksi: ista logika kao u aplikaciji, prenesena u pregledač.
   Datumi su "dan broj" (UTC), bez vremenske zone. */
var GlavaCalc = (function (R) {
  'use strict';
  var DAY = 86400000;
  function d(y, m, day) { return new Date(Date.UTC(y, m - 1, day)); }
  function add(date, n) { return new Date(date.getTime() + n * DAY); }
  function iso(date) { return date.toISOString().slice(0, 10); }
  function parse(s) { var p = s.split('-').map(Number); return d(p[0], p[1], p[2]); }

  function easter(year) {
    var a = year % 4, b = year % 7, c = year % 19;
    var e1 = (19 * c + 15) % 30, e2 = (2 * a + 4 * b - e1 + 34) % 7;
    var n = e1 + e2 + 114;
    return add(d(year, Math.floor(n / 31), n % 31 + 1), 13);
  }
  function weekend(date) { var w = date.getUTCDay(); return w === 0 || w === 6; }

  var years = {};
  function yearInfo(year) {
    if (years[year]) return years[year];
    var closed = {}, warned = {}, moved = [];
    R.holidays.forEach(function (h) {
      [year - 1, year].forEach(function (y) {
        var start = h.kind === 'fixed' ? d(y, h.month, h.day) : add(easter(y), h.offset || 0);
        var block = [];
        for (var i = 0; i < (h.length || 1); i++) block.push(add(start, i));
        block.forEach(function (x) {
          var target = h.non_working === false ? (h.warn ? warned : null) : closed;
          if (target) (target[iso(x)] = target[iso(x)] || []).push(h.code);
        });
        if (h.transfer_if_sunday && h.non_working !== false) moved.push([h, block]);
      });
    });
    moved.sort(function (a, b) { return a[1][0] - b[1][0]; });
    moved.forEach(function (m) {
      m[1].forEach(function (x) {
        if (x.getUTCDay() !== 0) return;
        var c = add(m[1][m[1].length - 1], 1);
        while (weekend(c) || closed[iso(c)]) c = add(c, 1);
        (closed[iso(c)] = closed[iso(c)] || []).push(m[0].code + ':transfer');
      });
    });
    return (years[year] = { closed: closed, warned: warned });
  }
  function dayInfo(date) {
    var y = yearInfo(date.getUTCFullYear()), reasons = (y.closed[iso(date)] || []).slice();
    if (weekend(date)) reasons.unshift('weekend');
    return { working: !reasons.length, reasons: reasons, warnings: y.warned[iso(date)] || [] };
  }
  function nextWorking(date) { do { date = add(date, 1); } while (!dayInfo(date).working); return date; }

  /* načini dostavljanja po zakonu: dani fikcije */
  var COURT = { direct: 0, court_box_posted: 8, failed_personal: 30 };
  var DELIVERY = {
    zpp: COURT, zus: COURT,
    zkp: { direct: 0, court_box_posted: 8 },
    zup: { direct: 0, failed_personal: 15, public_zup: 15, esanduce_unopened: 15 },
    zio: { direct: 0, court_box_posted: 8, etabla_zio: 8 }
  };
  /* tužba u upravnom sporu: akt je dostavio organ uprave, po ZUP-u */
  var DELIVERY_LAW = { zus_tuzba: 'zup' };
  function rule(code) {
    var x = R.rules.filter(function (r) { return r[0] === code; })[0];
    return x && { code: x[0], profile: x[1], law: x[2], article: x[3], amount: x[4], verified: !!x[5], sr: x[6], ru: x[7] };
  }
  function ways(code) { return DELIVERY[DELIVERY_LAW[code] || rule(code).profile]; }

  function deadline(code, eventDate, way) {
    var r = rule(code), days = ways(code)[way];
    if (days === undefined) throw new Error('delivery_not_for_law');
    var delivered = add(eventDate, days), nominal = add(delivered, r.amount);
    var info = dayInfo(nominal), due = info.working ? nominal : nextWorking(nominal);
    return { rule: r, event: eventDate, fiction: days, delivered: delivered, start: add(delivered, 1),
      nominal: nominal, reasons: info.reasons, due: due, warnings: dayInfo(due).warnings };
  }

  /* najkasnije N dana pre ročišta: neradan dan se pomera na prethodni radni */
  function beforeHearing(hearing, days) {
    var nominal = add(hearing, -days), info = dayInfo(nominal), due = nominal;
    while (!dayInfo(due).working) due = add(due, -1);
    return { nominal: nominal, reasons: info.reasons, due: due };
  }

  /* tarifa: poeni po vrednosti spora */
  function scalePoints(valuePoints) {
    var T = R.tariff, top = T.value_bands[T.value_bands.length - 1], i;
    for (i = 0; i < T.value_bands.length; i++) if (valuePoints <= T.value_bands[i][0]) return T.value_bands[i][1];
    var extra = 0, lower = top[0];
    for (i = 0; i < T.overflow.segments.length; i++) {
      var s = T.overflow.segments[i];
      if (valuePoints <= lower) break;
      var end = s[0] === null ? valuePoints : Math.min(valuePoints, s[0]);
      extra += Math.ceil((end - lower) / s[1] - 1e-9);
      if (s[0] === null) break;
      lower = s[0];
    }
    return top[1] + Math.min(extra, T.overflow.cap);
  }
  var MULT = { main_submission: 1, other_submission: 0.5, hearing_held: 1, hearing_adjourned: 0.5, legal_remedy: 2, warning_letter: 0.5 };
  function action(kind, value, hours) {
    var base = scalePoints(value / R.pointValue), points = base * MULT[kind];
    if (kind.indexOf('hearing') === 0) points += R.tariff.constants.hearing_hour * (hours || 0);
    return { base: base, points: points, amount: points * R.pointValue };
  }
  function courtFee(value, doc) {
    var F = R.fees, b = F.bands.filter(function (x) { return x.upto === null || value <= x.upto; })[0];
    var base = Math.min(b.base + Math.max(value - b.over, 0) * Number(b.rate), F.max.general);
    base = Math.round(base * 100) / 100;
    return Math.round(base * Number(F.multipliers[doc]) * 100) / 100;
  }
  return { d: d, add: add, iso: iso, parse: parse, easter: easter, dayInfo: dayInfo, rule: rule, ways: ways,
    deadline: deadline, beforeHearing: beforeHearing, scalePoints: scalePoints, action: action, courtFee: courtFee, rules: R.rules, holidays: R.holidays };
})(typeof GLAVA_RULES !== 'undefined' ? GLAVA_RULES : require('./rules.js'));
if (typeof module !== 'undefined') module.exports = GlavaCalc;
