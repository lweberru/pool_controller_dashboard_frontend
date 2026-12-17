/**
 * Pool Controller - simplified modular Lovelace card
 * - Single-file HACS frontend plugin
 * - Supports `content` config: controller | calendar | waterquality | maintenance | cost | pv (default: controller)
 */

const VERSION = "2.14.14";
try { console.info(`[pool_controller_dashboard_frontend] loaded v${VERSION}`); } catch (_e) {}

const CARD_TYPE = "pc-pool-controller";
const DEFAULTS = {
	content: "controller",
	cost_view: "dynamic",
	debug_cost: false,
	pv_timerange: "day",
	pv_show_pv: true,
	pv_show_pool_load: true,
	pv_show_house_load: true,
	pv_show_surplus: true,
	pv_show_pump_threshold: true,
	pv_show_aux_threshold: true,
	pv_legend_show_pv_group: true,
	pv_legend_show_pool_load: true,
	pv_legend_show_house_load: true,
	pv_legend_show_surplus: true,
	pv_legend_show_thresholds: false,
	waterquality_show_ph: true,
	waterquality_show_orp: true,
	waterquality_show_salt: true,
	waterquality_show_tds: true,
	waterquality_show_alkalinity: true,
	waterquality_ph_min: 6.8,
	waterquality_ph_max: 8.2,
	waterquality_orp_min: 300,
	waterquality_orp_max: 800,
};

const I18N = {
	de: {
		ui: {
			controller_title: "Steuerung",
			calendar_title: "Kalender",
			waterquality_title: "Wasserqualität",
			maintenance_title: "Wartungsarbeiten",
			cost_title: "Kosten",
			pv_chart_title: "PV",
			pv_type_pv: "PV",
			pv_type_power_saving: "Stromsparen",
			pv_mode_standard: "PV-Optimierung aktiv",
			pv_mode_power_saving: "Stromsparmodus aktiv",
			pv_range_day: "Heute",
			pv_range_h4: "4h",
			pv_range_h12: "12h",
			pv_range_h24: "24h",
			pv_range_h48: "48h",
			pv_range_d7: "7d",
			select_content: "Angezeigter Inhalt",
			cost_view: "Zeitraum",
			cost_view_day: "Tag",
			cost_view_week: "Woche",
			cost_view_month: "Monat",
			cost_view_year: "Jahr",
			cost_view_dynamic: "Dynamisch",
			cost_variant_net: "Netto (mit PV-Abzug)",
			cost_variant_gross: "Brutto (ohne PV-Abzug)",
			cost_missing: "Kosten-Sensoren nicht gefunden",
			cost_gaps: "Fehlende Tageswerte in {months}. Summen enthalten nur erfasste Tage.",
			cost_error: "Kostenverlauf konnte nicht geladen werden.",
			now_short: "jetzt",
			maintenance_mode_title: "Wartungsmodus aktiv",
			maintenance_mode_text: "Automatik ist deaktiviert. Schalte Wartung aus, um Automatik wieder zu erlauben.",
			sensor_health_title: "Sensor-Erreichbarkeit gestört",
			sensor_health_ok: "Messsystem erreichbar",
			sensor_health_unknown: "Messsystem nicht vollständig konfiguriert",
			sensor_health_esp32_unreachable: "ESP32 nicht erreichbar",
			sensor_health_water_sensor_unreachable: "Wassersensor nicht erreichbar",
			sensor_health_both_unreachable: "ESP32 und Wassersensor nicht erreichbar",
			maintenance: "Wartung",
			water_quality: "Wasserqualität",
			sanitizer: "Desinfektion",
			sanitizer_chlorine: "Chlor",
			sanitizer_saltwater: "Salzwasser",
			sanitizer_mixed: "Mischbetrieb",
			ph: "pH",
			chlorine: "Chlor (mV)",
			salt: "Salz",
			tds: "TDS",
			alkalinity: "Alkalinität",
			sanitizer_product: "Mittel",
			sanitizer_product_dichlor: "Dichlor",
			sanitizer_product_trichlor: "Trichlor",
			sanitizer_product_cal_hypo: "Calciumhypochlorit",
			sanitizer_product_liquid_chlorine: "Flüssigchlor",
			sanitizer_product_salt_cell: "Salzelektrolyse",
			sanitizer_product_other: "Andere",
			maintenance_actions: "Handlungsempfehlungen",
			action_measure_first: "Kalibrierung läuft: Bitte warten, bis genügend stabile Samples vorliegen",
			action_none: "Keine Korrektur nötig",
			action_raise_bicarbonate: "TA erhöhen mit Natriumhydrogencarbonat (TA+)",
			action_lower_ph_minus: "TA senken mit pH-",
			action_water_change_then_adjust: "Zuerst Wasserwechsel, danach TA neu bewerten",
			dose_total: "Gesamt",
			dose_step: "Pro Schritt",
			dose_steps: "Schritte",
			wait_before_retest: "Wartezeit bis Nachmessung",
			water_change_before_adjust: "Wasserwechsel vor Korrektur",
			credit_label: "Gutschrift",
			credit_filter_label: "Filter-Gutschrift",
			credit_frost_label: "Frost-Gutschrift",
			credit_shift_label: "Frost verschoben",
			add_ph_plus: "pH+ hinzufügen",
			add_ph_minus: "pH- hinzufügen",
			add_salt: "Salz hinzufügen",
			add_chlorine: "Chlor hinzufügen",
			low_chlorine: "Niedriger Chlorgehalt",
			water_safety_critical: "Kritisches Wasser-kippt-Risiko",
			water_safety_warning: "Erhöhtes Wasser-kippt-Risiko",
			water_safety_ok: "Alle Wasserwerte liegen im optimalen Bereich",
			warning_short: "Warnung",
			critical_short: "Kritisch",
			ph_warning_lower: "Warnung unterhalb",
			ph_warning_upper: "Warnung oberhalb",
			water_safety_reason_very_low_orp: "Desinfektion sehr schwach",
			water_safety_reason_high_ph_low_orp: "Hoher pH macht niedrigen ORP besonders kritisch",
			water_safety_reason_low_orp: "ORP-/Chlorwert zu niedrig",
			water_safety_reason_ph_out_of_range: "pH außerhalb Komfortbereich",
			mixed_chlor_hint: "Im Mischbetrieb: Chlor-Generator prüfen",
			saltwater_chlor_hint: "Salzwasser: Elektrolyse prüfen statt man. Zugabe",
			change_water: "Wasser wechseln",
			no_actions_needed: "Keine Aktionen notwendig",
			sanitizer_label: "Desinfektion",
			next_event: "Nächstes Ereignis",
			next_filter_cycle: "Nächster Filterlauf",
			next_frost_cycle: "Nächster Frostlauf",
			main_switch: "Netz/Versorgung",
			pump_switch: "Umwälzpumpe",
			aux_heater_switch: "Zusatzheizung",
			pv: "PV",
			pv_off: "Aus",
			pv_stage1: "Stufe 1 (Pumpe)",
			pv_stage2: "Stufe 2 (Zusatzheizung)",
			frost: "Frostschutz",
			quiet: "Ruhezeit",
			event_rain_blocked: "Event entfällt wegen Regen ({pct}%)",
			additional_heater: "Zusatzheizung",
			knob_target_tip: "Sollwert: {base}°C (ziehbar)",
			knob_effective_tip: "Effektiver Sollwert: {effective}°C (Basis {base}°C, Offset {offset}°C)",
			sanitizer: "Desinfektion",
			in_short: "in",
			days_short: "T",
			hours_short: "h",
			minutes_short: "min",
		},
		editor: {
			select_controller: "Controller wählen",
			please_choose: "Bitte wählen",
			temp_min: "Min. Temperatur",
			temp_max: "Max. Temperatur",
			step: "Schrittweite",
			controller_placeholder: "Wähle eine Integration/Instanz",
			content: "Angezeigter Inhalt",
			cost_view: "Kosten-Zeitraum",
			cost_debug: "Kosten-Debug anzeigen",
			waterquality_bars: "Wasserqualitäts-Balken",
			waterquality_show_ph: "pH",
			waterquality_show_orp: "ORP / Chlor",
			waterquality_show_salt: "Salz",
			waterquality_show_tds: "TDS",
			waterquality_show_alkalinity: "Alkalinität",
			waterquality_ranges: "Sichtbereich der Skalen",
			waterquality_ph_min: "pH von",
			waterquality_ph_max: "pH bis",
			waterquality_orp_min: "ORP von (mV)",
			waterquality_orp_max: "ORP bis (mV)",
			pv_timerange: "PV-Zeitraum",
			pv_series: "PV-Reihen",
			pv_show_pv: "PV",
			pv_show_pool_load: "Pool-Last",
			pv_show_house_load: "Hauslast",
			pv_show_surplus: "PV-Überschuss Pool",
			pv_show_pump_threshold: "Schwelle Pumpe",
			pv_show_aux_threshold: "Schwelle Zusatzheizung",
			pv_legend: "PV-Legende",
			pv_legend_show_pv_group: "Legendeneintrag PV",
			pv_legend_show_pool_load: "Legendeneintrag Pool-Last",
			pv_legend_show_house_load: "Legendeneintrag Hauslast",
			pv_legend_show_surplus: "Legendeneintrag PV-Überschuss",
			pv_legend_show_thresholds: "Legendeneintrag Stromspar-Schwellen",
			copy_pv_apex_config: "PV Apex-Config kopieren",
			copy_pv_apex_success: "Apex-Config in Zwischenablage kopiert.",
			copy_pv_apex_failed: "Kopieren fehlgeschlagen.",
			pv_timerange_options: {
				day: "Heute",
				h4: "Letzte 4h",
				h12: "Letzte 12h",
				h24: "Letzte 24h",
				h48: "Letzte 48h",
				d7: "Letzte 7 Tage"
			},
			content_options: {
				controller: "Steuerung",
				calendar: "Kalender",
				waterquality: "Wasserqualität",
				maintenance: "Wartung",
				cost: "Kosten",
				pv: "PV & Stromsparen"
			}
		},
		actions: {
			maintenance: "Wartung",
			away: "Abwesend",
			power_saving: "Stromsparen",
			dynamic_target: "Dynamik",
			bathing: "Baden",
			filter: "Filtern",
			chlorine: "Chloren",
			pause: "Pause",
			boost: "Boost",
			read_blueriiot: "Jetzt messen"
		},
		tooltips: {
			away: { active: "Abwesend — Klick beendet", inactive: "Abwesend-Modus aktivieren" },
			power_saving: { active: "Stromsparen — Klick beendet", inactive: "Stromsparen aktivieren" },
			dynamic_target: { active: "Dynamische Zieltemperatur aktiv — Klick deaktiviert", inactive: "Dynamische Zieltemperatur aktivieren" },
			bathing: { active: "Bade-Modus — verbleibend: {mins} min — Klick beendet", inactive: "Baden für {mins} Minuten starten" },
			filter: { active: "Filter — verbleibend: {mins} min — Klick beendet", inactive: "Filtern für {mins} Minuten starten" },
			chlorine: { active: "Stoßchlorung — verbleibend: {mins} min — Klick beendet", inactive: "Stoßchlorung für {mins} Minuten starten" },
			pause: { active: "Pause — verbleibend: {mins} min — Klick beendet", inactive: "Pause für {mins} Minuten starten" },
			aux: { active: "Zusatzheizung erlauben an", inactive: "Zusatzheizung erlauben aus" },
			rain: "Regenwahrscheinlichkeit: {pct}%",
			read_blueriiot: "BlueRiiot jetzt auslesen"
		},
		dial: {
			bathing_left: "Baden — verbleibend: {mins} min",
			filter_left: "Filtern — verbleibend: {mins} min",
			chlorine_left: "Chloren — verbleibend: {mins} min",
			pause_left: "Pause — verbleibend: {mins} min",
			chlorine_active: "Stoßchlorung — verbleibend: {mins} min",
			frost: "Frostschutz"
		},
		status: {
			maintenance: "Wartung",
			manual: "Manuell",
			away: "Abwesend",
			power_saving: "Stromsparen",
			pause: "Pause",
			bathing: "Baden",
			chlorine: "Chloren",
			filter: "Filtern",
			boost: "Boost",
			heating: "Heizbetrieb",
			idle: "Leerlauf",
			off: "Aus"
		},
		errors: {
			required_controller: "Bitte Device oder Climate-Entity angeben",
			entity_not_found: "Entity nicht gefunden: {entity}",
			device_not_found: "Device nicht gefunden: {device}"
		}
	},
	en: {
		ui: {
			controller_title: "Controller",
			calendar_title: "Calendar",
			waterquality_title: "Water quality",
			maintenance_title: "Maintenance",
			cost_title: "Costs",
			pv_chart_title: "PV",
			pv_type_pv: "PV",
			pv_type_power_saving: "Power saving",
			pv_mode_standard: "PV optimization active",
			pv_mode_power_saving: "Power-saving mode active",
			pv_range_day: "Today",
			pv_range_h4: "4h",
			pv_range_h12: "12h",
			pv_range_h24: "24h",
			pv_range_h48: "48h",
			pv_range_d7: "7d",
			select_content: "Displayed content",
			cost_view: "Period",
			cost_view_day: "Day",
			cost_view_week: "Week",
			cost_view_month: "Month",
			cost_view_year: "Year",
			cost_view_dynamic: "Dynamic",
			cost_variant_net: "Net (PV deducted)",
			cost_variant_gross: "Gross (no PV credit)",
			cost_missing: "Cost sensors not found",
			cost_gaps: "Missing days in {months}. Totals include recorded days only.",
			cost_error: "Could not load cost history.",
			now_short: "now",
			maintenance_mode_title: "Maintenance mode active",
			maintenance_mode_text: "Automation is disabled. Turn off maintenance to resume automation.",
			sensor_health_title: "Sensor reachability problem",
			sensor_health_ok: "Measurement system reachable",
			sensor_health_unknown: "Measurement system not fully configured",
			sensor_health_esp32_unreachable: "ESP32 unreachable",
			sensor_health_water_sensor_unreachable: "Water sensor unreachable",
			sensor_health_both_unreachable: "ESP32 and water sensor unreachable",
			maintenance: "Maintenance",
			water_quality: "Water quality",
			sanitizer: "Sanitizer",
			sanitizer_chlorine: "Chlorine",
			sanitizer_saltwater: "Saltwater",
			sanitizer_mixed: "Mixed",
			ph: "pH",
			chlorine: "Chlorine (mV)",
			salt: "Salt",
			tds: "TDS",
			alkalinity: "Alkalinity",
			sanitizer_product: "Product",
			sanitizer_product_dichlor: "Dichlor",
			sanitizer_product_trichlor: "Trichlor",
			sanitizer_product_cal_hypo: "Calcium hypochlorite",
			sanitizer_product_liquid_chlorine: "Liquid chlorine",
			sanitizer_product_salt_cell: "Salt chlorinator",
			sanitizer_product_other: "Other",
			maintenance_actions: "Action recommendations",
			action_measure_first: "Calibration running: please wait for enough stable samples",
			action_none: "No correction required",
			action_raise_bicarbonate: "Raise TA with bicarbonate (TA+)",
			action_lower_ph_minus: "Lower TA with pH-",
			action_water_change_then_adjust: "Do water change first, then re-evaluate TA",
			dose_total: "Total",
			dose_step: "Per step",
			dose_steps: "Steps",
			wait_before_retest: "Wait before re-test",
			water_change_before_adjust: "Water change before correction",
			credit_label: "Credit",
			credit_filter_label: "Filter credit",
			credit_frost_label: "Frost credit",
			credit_shift_label: "Frost shifted",
			add_ph_plus: "Add pH+",
			add_ph_minus: "Add pH-",
			add_salt: "Add salt",
			add_chlorine: "Add chlorine",
			low_chlorine: "Low chlorine",
			water_safety_critical: "Critical water spoilage risk",
			water_safety_warning: "Elevated water spoilage risk",
			water_safety_ok: "All water values are in the optimal range",
			warning_short: "Warning",
			critical_short: "Critical",
			ph_warning_lower: "Warning below",
			ph_warning_upper: "Warning above",
			water_safety_reason_very_low_orp: "Sanitizing power very low",
			water_safety_reason_high_ph_low_orp: "High pH makes low ORP especially critical",
			water_safety_reason_low_orp: "ORP/chlorine too low",
			water_safety_reason_ph_out_of_range: "pH outside comfort range",
			mixed_chlor_hint: "Mixed mode: check chlorinator",
			saltwater_chlor_hint: "Saltwater: use chlorinator instead of manual dosing",
			change_water: "Change water",
			no_actions_needed: "No actions needed",
			sanitizer_label: "Sanitizer",
			next_event: "Next event",
			next_filter_cycle: "Next filter cycle",
			next_frost_cycle: "Next frost run",
			main_switch: "Main supply",
			pump_switch: "Pump",
			aux_heater_switch: "Aux heater",
			pv: "PV",
			pv_off: "Off",
			pv_stage1: "Stage 1 (Pump)",
			pv_stage2: "Stage 2 (Aux heater)",
			frost: "Frost protection",
			quiet: "Quiet hours",
			event_rain_blocked: "Event canceled due to rain ({pct}%)",
			additional_heater: "Auxiliary heater",
			knob_target_tip: "Target setpoint: {base}°C (draggable)",
			knob_effective_tip: "Effective setpoint: {effective}°C (base {base}°C, offset {offset}°C)",
			in_short: "in",
			days_short: "d",
			hours_short: "h",
			minutes_short: "min",
		},
		editor: {
			select_controller: "Select controller",
			please_choose: "Please choose",
			temp_min: "Min temperature",
			temp_max: "Max temperature",
			step: "Step",
			controller_placeholder: "Select an integration/instance",
			content: "Displayed content",
			cost_view: "Cost period",
			cost_debug: "Show cost debug",
			waterquality_bars: "Water-quality bars",
			waterquality_show_ph: "pH",
			waterquality_show_orp: "ORP / chlorine",
			waterquality_show_salt: "Salt",
			waterquality_show_tds: "TDS",
			waterquality_show_alkalinity: "Alkalinity",
			waterquality_ranges: "Scale display range",
			waterquality_ph_min: "pH from",
			waterquality_ph_max: "pH to",
			waterquality_orp_min: "ORP from (mV)",
			waterquality_orp_max: "ORP to (mV)",
			pv_timerange: "PV time range",
			pv_series: "PV series",
			pv_show_pv: "PV",
			pv_show_pool_load: "Pool load",
			pv_show_house_load: "House load",
			pv_show_surplus: "PV surplus pool",
			pv_show_pump_threshold: "Pump threshold",
			pv_show_aux_threshold: "Aux threshold",
			pv_legend: "PV legend",
			pv_legend_show_pv_group: "Legend item PV",
			pv_legend_show_pool_load: "Legend item Pool load",
			pv_legend_show_house_load: "Legend item House load",
			pv_legend_show_surplus: "Legend item PV surplus",
			pv_legend_show_thresholds: "Legend item Power-saving thresholds",
			copy_pv_apex_config: "Copy PV Apex config",
			copy_pv_apex_success: "Apex config copied to clipboard.",
			copy_pv_apex_failed: "Copy failed.",
			pv_timerange_options: {
				day: "Today",
				h4: "Last 4h",
				h12: "Last 12h",
				h24: "Last 24h",
				h48: "Last 48h",
				d7: "Last 7 days"
			},
			content_options: {
				controller: "Controller",
				calendar: "Calendar",
				waterquality: "Water quality",
				maintenance: "Maintenance",
				cost: "Costs",
				pv: "PV & Power saving"
			}
		},
		actions: {
			maintenance: "Maintenance",
			away: "Away",
			power_saving: "Power saving",
			dynamic_target: "Dynamic",
			bathing: "Bathing",
			filter: "Filter",
			chlorine: "Chlorine",
			pause: "Pause",
			boost: "Boost",
			read_blueriiot: "Measure now"
		},
		tooltips: {
			away: { active: "Away — click to stop", inactive: "Enable away mode" },
			power_saving: { active: "Power saving — click to stop", inactive: "Enable power saving" },
			dynamic_target: { active: "Dynamic target enabled — click to disable", inactive: "Enable dynamic target" },
			bathing: { active: "Bathing — left: {mins} min — click to stop", inactive: "Start bathing for {mins} minutes" },
			filter: { active: "Filter — left: {mins} min — click to stop", inactive: "Start filter for {mins} minutes" },
			chlorine: { active: "Quick chlorine — left: {mins} min — click to stop", inactive: "Start quick chlorine for {mins} minutes" },
			pause: { active: "Pause — left: {mins} min — click to stop", inactive: "Start pause for {mins} minutes" },
			aux: { active: "Allow auxiliary heater on", inactive: "Allow auxiliary heater off" },
			rain: "Rain probability: {pct}%",
			read_blueriiot: "Read BlueRiiot now"
		},
		dial: {
			bathing_left: "Bathing — left: {mins} min",
			filter_left: "Filter — left: {mins} min",
			chlorine_left: "Chlorine — left: {mins} min",
			pause_left: "Pause — left: {mins} min",
			chlorine_active: "Quick — left: {mins} min",
			frost: "Frost protection"
		},
		status: {
			maintenance: "Maintenance",
			manual: "Manual",
			away: "Away",
			power_saving: "Power saving",
			pause: "Pause",
			bathing: "Bathing",
			chlorine: "Chlorine",
			filter: "Filter",
			boost: "Boost",
			heating: "Heating",
			idle: "Idle",
			off: "Off"
		},
		errors: {
			required_controller: "Please provide a device or climate entity",
			entity_not_found: "Entity not found: {entity}",
			device_not_found: "Device not found: {device}"
		}
	}
};

// Only override the translated cost labels, preserving the existing fallback.
I18N.es = { ...I18N.de, ui: { ...I18N.de.ui,
	cost_gaps: "Faltan días en {months}. Los totales solo incluyen los días registrados.",
	cost_error: "No se pudo cargar el historial de costes.",
} };
I18N.fr = { ...I18N.de, ui: { ...I18N.de.ui,
	cost_gaps: "Jours manquants en {months}. Seuls les jours enregistrés sont inclus.",
	cost_error: "Impossible de charger l’historique des coûts.",
} };

function _langFromHass(hass) { return (hass?.language || hass?.locale?.language || 'de').split('-')[0]; }
function _t(lang, key, vars) {
	const dict = I18N[lang] || I18N.de;
	const parts = key.split('.');
	let cur = dict;
	for (const p of parts) cur = cur?.[p];
	let res = (typeof cur === 'string') ? cur : key;
	if (vars && typeof vars === 'object') {
		for (const k of Object.keys(vars)) {
			try {
				res = String(res).replace(new RegExp(`\\{${k}\\}`, 'g'), String(vars[k]));
			} catch (_e) {
				// ignore replacement errors
			}
		}
	}
	return res;
}

/**
 * Erzeugt ein modales Popup mit einem History-Graph.
 * @param {HTMLElement} triggerElement - Das Element, auf das geklickt wurde.
 * @param {Object} hass - Das Home Assistant State Objekt.
 * @param {Array} entities - Liste der Sensoren.
 * @param {number} hours - Stunden (default 24).
 * @param {string} title - Titel des Popups.
 */
/**
 * Erzeugt ein modales Popup mit einem History-Graph.
 * Fixes: "darkMode" undefined, "get" undefined (localize) und Chart-Rendering.
 */
/**
 * Erzeugt ein modales Popup mit einem History-Graph.
 * Version: 2026-Stable-Fix
 */
async function showHistoryPopup(triggerElement, hass, entities, hours = 24, title = "Power history") {
  const helpers = await window.loadCardHelpers();

  // --- Overlay ---
  const overlay = document.createElement("div");
  Object.assign(overlay.style, {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0,0,0,0.8)",
    backdropFilter: "blur(8px)",
    zIndex: "10000",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    opacity: 0,
    transition: "opacity 0.3s ease"
  });

  // --- Dialog ---
  const dialog = document.createElement("div");
  Object.assign(dialog.style, {
    backgroundColor: "var(--card-background-color, #1c1c1c)",
    color: "var(--primary-text-color, white)",
    borderRadius: "16px",
    padding: "24px",
    width: "95%",
    maxWidth: "650px",
    display: "flex",
    flexDirection: "column",
    boxShadow: "0px 20px 50px rgba(0,0,0,0.7)",
    overflow: "hidden"
  });

  dialog.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
      <h3 style="margin:0;font-family:sans-serif;">${title}</h3>
      <button id="close-popup"
              style="background:none;border:none;color:var(--primary-text-color);
                     cursor:pointer;font-size:32px;line-height:1;">
        &times;
      </button>
    </div>
    <div id="chart-container" style="height:400px;width:100%;"></div>
  `;

  // --- Karte erstellen ---
  const cardConfig = {
    type: "statistics-graph",
    entities: entities.map(e => ({ entity: e })),
    hours_to_show: Number(hours),
    refresh_interval: 0
  };

  const cardElement = await helpers.createCardElement(cardConfig);

  // --- DOM anhängen ---
  document.body.appendChild(overlay);
  overlay.appendChild(dialog);
  dialog.querySelector("#chart-container").appendChild(cardElement);

  // --- Hass setzen ---
  cardElement.hass = hass;

  // --- Fade-in ---
  requestAnimationFrame(() => {
    overlay.style.opacity = "1";
  });

  // --- Close-Logik ---
  const close = () => {
    overlay.style.opacity = "0";
    setTimeout(() => {
      if (overlay.parentNode) document.body.removeChild(overlay);
    }, 300);
  };

  overlay.addEventListener("click", e => {
    if (e.target === overlay) close();
  });
  dialog.querySelector("#close-popup").addEventListener("click", close);
}


// Recorder "state" is the final reading of a bucket. For reset-at-midnight
// sensors a month must be built from one closing reading per local day.
function costCalendar(timeZone) {
	const fmt = new Intl.DateTimeFormat("sv-SE", {
		timeZone, year: "numeric", month: "2-digit", day: "2-digit",
		hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23",
	});
	const dayFormat = new Intl.DateTimeFormat("sv-SE", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" });
	const day = ms => dayFormat.format(ms);
	// Resolve a calendar date in HA's zone, independently of the browser and DST.
	function midnight(date) {
		const target = Date.parse(date + "T00:00:00Z");
		let ms = target;
		for (let i = 0; i < 2; i++) {
			const p = Object.fromEntries(fmt.formatToParts(ms).map(part => [part.type, Number(part.value)]));
			ms += target - Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
		}
		return ms;
	}
	return { day, midnight };
}

function costSeries(rows, period, calendar, start, end, now, live) {
	const { day, midnight } = calendar;
	const today = day(now);
	const readings = new Map();
	for (const row of rows) {
		if (row.start < start || row.start > end || row.start > now || !Number.isFinite(row.state)) continue;
		readings.set(day(row.start), row.state);
	}
	// Replace today's partial hourly archive, never add a live reading twice.
	if (start <= now && now <= end && Number.isFinite(live)) readings.set(today, live);

	const buckets = new Map();
	const missing = new Set();
	// Iterate date labels in UTC, not 24-hour increments in the local zone.
	const cursor = new Date(day(start) + "T00:00:00Z");
	const last = day(Math.min(end, now));
	while (cursor.toISOString().slice(0, 10) <= last) {
		const date = cursor.toISOString().slice(0, 10);
		const month = date.slice(0, 7);
		const key = period === "month" ? month : date;
		if (!readings.has(date)) {
			missing.add(month);
		} else {
			const amount = Math.round(readings.get(date) * 10000);
			buckets.set(key, (buckets.get(key) || 0) + amount);
		}
		cursor.setUTCDate(cursor.getUTCDate() + 1);
	}
	const statistics = Array.from(buckets, ([key, amount]) => {
		const date = period === "month" ? key + "-01" : key;
		const next = new Date(date + "T00:00:00Z");
		if (period === "month") next.setUTCMonth(next.getUTCMonth() + 1);
		else next.setUTCDate(next.getUTCDate() + 1);
		return {
			start: Math.max(start, midnight(date)),
			end: Math.min(end + 1, midnight(next.toISOString().slice(0, 10))),
			change: amount / 10000,
		};
	});
	return { statistics, missing };
}

class PoolControllerCard extends HTMLElement {
	setConfig(config) {
		if (!config || (!config.climate_entity && !config.device_id)) {
			throw new Error(_t("de", "errors.required_controller"));
		}
		// Only store controller + content config (no per-entity overrides)
		const next = {
			type: config.type || `custom:${CARD_TYPE}`,
			content: config.content ?? DEFAULTS.content,
			cost_view: config.cost_view ?? DEFAULTS.cost_view,
			debug_cost: config.debug_cost ?? DEFAULTS.debug_cost,
			pv_timerange: config.pv_timerange ?? DEFAULTS.pv_timerange,
			pv_show_pv: config.pv_show_pv ?? DEFAULTS.pv_show_pv,
			pv_show_pool_load: config.pv_show_pool_load ?? DEFAULTS.pv_show_pool_load,
			pv_show_house_load: config.pv_show_house_load ?? DEFAULTS.pv_show_house_load,
			pv_show_surplus: config.pv_show_surplus ?? DEFAULTS.pv_show_surplus,
			pv_show_pump_threshold: config.pv_show_pump_threshold ?? DEFAULTS.pv_show_pump_threshold,
			pv_show_aux_threshold: config.pv_show_aux_threshold ?? DEFAULTS.pv_show_aux_threshold,
			pv_legend_show_pv_group: config.pv_legend_show_pv_group ?? DEFAULTS.pv_legend_show_pv_group,
			pv_legend_show_pool_load: config.pv_legend_show_pool_load ?? DEFAULTS.pv_legend_show_pool_load,
			pv_legend_show_house_load: config.pv_legend_show_house_load ?? DEFAULTS.pv_legend_show_house_load,
			pv_legend_show_surplus: config.pv_legend_show_surplus ?? DEFAULTS.pv_legend_show_surplus,
			pv_legend_show_thresholds: config.pv_legend_show_thresholds ?? DEFAULTS.pv_legend_show_thresholds,
			waterquality_show_ph: config.waterquality_show_ph ?? DEFAULTS.waterquality_show_ph,
			waterquality_show_orp: config.waterquality_show_orp ?? DEFAULTS.waterquality_show_orp,
			waterquality_show_salt: config.waterquality_show_salt ?? DEFAULTS.waterquality_show_salt,
			waterquality_show_tds: config.waterquality_show_tds ?? DEFAULTS.waterquality_show_tds,
			waterquality_show_alkalinity: config.waterquality_show_alkalinity ?? DEFAULTS.waterquality_show_alkalinity,
			waterquality_ph_min: config.waterquality_ph_min ?? DEFAULTS.waterquality_ph_min,
			waterquality_ph_max: config.waterquality_ph_max ?? DEFAULTS.waterquality_ph_max,
			waterquality_orp_min: config.waterquality_orp_min ?? DEFAULTS.waterquality_orp_min,
			waterquality_orp_max: config.waterquality_orp_max ?? DEFAULTS.waterquality_orp_max,
		};
		if (config.device_id) {
			next.device_id = config.device_id;
		} else if (config.climate_entity) {
			next.climate_entity = config.climate_entity;
		}
		this._config = next;
		this._derivedEntities = null;
		this._derivedForClimate = null;
		this._derivedForDevice = null;
		if (!this.shadowRoot) {
			this.attachShadow({ mode: "open" });
		}
		this._render();
	}

	set hass(hass) {
		const oldHass = this._hass;
		this._hass = hass;
		// Während Dial-Drag: UI nicht neu aufbauen (würde Pointer-Interaktion / Hover stören)
		if (this._isDraggingDial) return;
		const content = (this._config?.content || DEFAULTS.content || "controller").toString().trim();
		if (content === "cost") {
			const view = (this._config?.cost_view || DEFAULTS.cost_view || "day").toString().trim();
			const costEntities = this._getCostEntities(view);
			const host = this.shadowRoot?.querySelector("[data-cost-graph]");
			if (!oldHass || !host) {
				this._render();
				return;
			}
			// Only cost sensor changes: update embedded cards when cost values actually change.
			const costIds = [costEntities.cost, costEntities.net].filter(Boolean);
			if (costIds.length) {
				const costChanged = costIds.some((entityId) => {
					const oldState = oldHass.states[entityId];
					const newState = hass.states[entityId];
					if (!oldState && !newState) return false;
					if (!oldState || !newState) return true;
					return this._stateSig(entityId, oldState) !== this._stateSig(entityId, newState);
				});
				if (costChanged) {
					this._attachCostGraph();
				}
			}
			return;
		}
		if (content === "pv") {
			const host = this.shadowRoot?.querySelector("[data-pv-graph]");
			if (!oldHass || !host) {
				this._render();
				return;
			}
			const effectiveConfig = this._withDerivedConfig(this._config || {});
			const pvIds = this._getEntityIdsForContent("pv", effectiveConfig);
			if (!pvIds.length) {
				this._render();
				return;
			}
			const pvChanged = pvIds.some((entityId) => {
				const oldState = oldHass.states[entityId];
				const newState = hass.states[entityId];
				if (!oldState && !newState) return false;
				if (!oldState || !newState) return true;
				return this._stateSig(entityId, oldState) !== this._stateSig(entityId, newState);
			});
			if (pvChanged) {
				this._attachPvGraph();
			}
			return;
		}
		if (!oldHass) {
			this._render();
			return;
		}
		const effectiveConfig = this._withDerivedConfig(this._config || {});
		const ids = this._getEntityIdsForContent(content, effectiveConfig);
		if (!ids.length) {
			this._render();
			return;
		}
		const changed = ids.some((entityId) => {
			const oldState = oldHass.states[entityId];
			const newState = hass.states[entityId];
			if (!oldState && !newState) return false;
			if (!oldState || !newState) return true;
			return this._stateSig(entityId, oldState) !== this._stateSig(entityId, newState);
		});
		if (changed) {
			this._render();
		}
	}

	connectedCallback() {
		this._render();
	}

	getCardSize() {
		return 5;
	}

	// ========================================
	// MODULAR: Haupt-Render orchestriert alles
	// ========================================
	async _render() {
		const h = this._hass;
		const c = this._config;
		if (!this.shadowRoot) {
			this.attachShadow({ mode: "open" });
		}
		const lang = _langFromHass(h);
		const content = (c?.content || DEFAULTS.content || "controller").toString().trim();
		this._ensureShell();
		this._updateShellTitle(this._buildHeaderBaseTitle(content, c, lang));
		if (!h || !c) {
			this._setShellLoading();
			return;
		}
		// First paint: draw a static content scaffold immediately, then patch with live data.
		this._ensureContentScaffold(content, c, lang);

		// Falls optionale Entities nicht im Config sind, leite sie aus der Backend-Instanz ab.
		await this._ensureDerivedEntities();
		const effectiveConfig = this._withDerivedConfig(c);
		const climateEntityId = effectiveConfig.climate_entity || c.climate_entity || null;
		const climate = climateEntityId ? h.states[climateEntityId] : null;
		if (!climate) {
			if (effectiveConfig.device_id) {
				this._renderError(_t(lang, "errors.device_not_found", { device: effectiveConfig.device_id }));
			} else {
				this._renderError(_t(lang, "errors.entity_not_found", { entity: climateEntityId }));
			}
			return;
		}

		// Daten vorbereiten
		const data = this._applyOptimisticActions(this._prepareData(h, effectiveConfig, climate));
		this._renderData = data;

		// Dynamisches Rendering in statische Shell
		// Determine selected content block and title (append pool friendly name)
		const poolName = climate.attributes?.friendly_name || "";
		let headerBase = this._buildHeaderBaseTitle(content, c, lang);
		if (content === "cost") {
			const viewKey = `ui.cost_view_${(c.cost_view || DEFAULTS.cost_view || "day").toString().trim()}`;
			const viewLabel = _t(lang, viewKey);
			headerBase = `${_t(lang, "ui.cost_title")} — ${viewLabel}`;
		} else if (content === "pv") {
			const pvType = data.powerSavingActive ? _t(lang, "ui.pv_type_power_saving") : _t(lang, "ui.pv_type_pv");
			const range = (c.pv_timerange || DEFAULTS.pv_timerange || "day").toString().trim();
			const rangeLabel = _t(lang, `ui.pv_range_${range}`);
			headerBase = `${pvType}${poolName ? ` — ${poolName}` : ""} — ${rangeLabel}`;
		}
		const headerTitle = c.title || (content === "pv" ? headerBase : (headerBase + (poolName ? ` — ${poolName}` : "")));

		let blockHtml = "";
		switch (content) {
			case "calendar":
				blockHtml = this._renderCalendarBlock(data, effectiveConfig);
				break;
			case "waterquality":
				blockHtml = this._renderWaterqualityBlock(data, effectiveConfig);
				break;
			case "maintenance":
				blockHtml = this._renderMaintenanceBlock(data, effectiveConfig);
				break;
			case "cost":
				blockHtml = this._renderCostBlock(data, effectiveConfig);
				break;
			case "pv":
				blockHtml = this._renderPvBlock(data, effectiveConfig);
				break;
			case "controller":
			default:
				blockHtml = this._renderControllerBlock(data, effectiveConfig);
		}
		this._renderIntoShell({
			content,
			data,
			effectiveConfig,
			headerTitle,
			maintenanceActive: !!data.maintenanceActive,
			maintenanceEntityId: data.maintenanceEntityId,
			maintenanceTitle: _t(lang, "ui.maintenance_mode_title"),
			maintenanceText: _t(lang, "ui.maintenance_mode_text"),
			blockHtml,
		});

		this._attachHandlers();
		this._attachCostGraph();
		this._attachPvGraph();
	}

	_ensureContentScaffold(content, config, lang) {
		const host = this.shadowRoot?.querySelector('[data-role="content-host"]');
		if (!host) return;
		const current = host.getAttribute("data-content") || "";
		if (current === content && host.childElementCount > 0) return;

		let scaffold = "";
		if (content === "controller") {
			scaffold = this._renderControllerScaffold(lang, config);
		} else if (content === "waterquality") {
			scaffold = this._renderWaterqualityScaffold(lang);
		}
		if (!scaffold) return;
		host.innerHTML = scaffold;
		host.setAttribute("data-content", content);
	}

	_renderControllerScaffold(lang, c) {
		return `<div class="dial-container" data-role="pc-controller-root">
			<div class="dial" style="--accent:#8a3b32; --target-accent:rgba(138,59,50,0.3); --effective-accent:rgba(138,59,50,0.6)" data-dial data-role="pc-dial">
				<div class="ring">
					<div class="power-top" data-role="pc-power-top"><span class="power-pill" data-role="pc-power-pill">--W</span></div>
					<svg class="ring-svg" data-role="pc-ring-svg" viewBox="0 0 100 100">
						<path class="ring-track" d="${this._arcPath(50, 50, 44, 135, 270)}"></path>
					</svg>
					<div class="status-icons">
						<div class="status-icon frost" data-role="pc-status-frost" title="${_t(lang, "ui.frost")}"><ha-icon icon="mdi:snowflake"></ha-icon></div>
						<div class="status-icon" data-role="pc-status-quiet" title="${_t(lang, "ui.quiet")}"><ha-icon icon="mdi:power-sleep"></ha-icon></div>
						<div class="status-icon" data-role="pc-status-pv" title="${_t(lang, "ui.pv")}"><ha-icon icon="mdi:solar-power"></ha-icon></div>
						<div class="status-icon rain" data-role="pc-status-rain" title="${_t(lang, "tooltips.rain", { pct: 0 })}"><ha-icon icon="mdi:weather-rainy"></ha-icon></div>
						<div class="status-icon warn" data-role="pc-status-sensor-health" title="${_t(lang, "ui.sensor_health_ok")}"><ha-icon icon="mdi:access-point-network-off"></ha-icon></div>
					</div>
				</div>
				<div class="dial-core">
					<div class="temp-current" data-role="pc-temp-current">--<span style="font-size:0.55em">°C</span></div>
					<div class="divider"></div>
					<div class="temp-target-row">
						<span class="temp-target-left" data-role="pc-temp-target">--°C</span>
						<span class="temp-target-mid" data-role="pc-temp-mid">${this._renderStatusMidIcon({ maintenanceActive: false, hvac: "off", hvacAction: null, bathingState: { active: false }, filterState: { active: false }, chlorState: { active: false }, pauseState: { active: false } })}</span>
						<span class="temp-target-right" data-role="pc-temp-outdoor"></span>
					</div>
					<div class="switch-icons-row">
						<div class="switch-icon" data-role="pc-switch-main" title="${_t(lang, "ui.main_switch")}"><ha-icon icon="mdi:power-plug"></ha-icon></div>
						<div class="switch-icon" data-role="pc-switch-pump" title="${_t(lang, "ui.pump_switch")}"><ha-icon icon="mdi:pump"></ha-icon></div>
						<div class="switch-icon" data-role="pc-switch-aux" title="${_t(lang, "ui.aux_heater_switch")}"><ha-icon icon="mdi:fire"></ha-icon></div>
					</div>
				</div>
				<div data-role="pc-dial-timer-host"></div>
				<div class="timer-text" data-role="pc-power-saving-reason" style="font-weight:600; display:none;"></div>
			</div>
			<div class="temp-controls">
				<button class="temp-btn" data-action="dec">−</button>
				<button class="temp-btn" data-action="inc">+</button>
			</div>
			<div class="action-buttons">
				<button class="action-btn power-saving" data-action="power-saving-toggle"><ha-icon icon="mdi:leaf"></ha-icon><span>${_t(lang, "actions.power_saving")}</span></button>
				<button class="action-btn away" data-action="away-toggle"><ha-icon icon="mdi:home-export-outline"></ha-icon><span>${_t(lang, "actions.away")}</span></button>
				<button class="action-btn" data-mode="bathing" data-duration="60" data-start="${c?.bathing_start || ""}" data-stop="${c?.bathing_stop || ""}" data-active="false"><ha-icon icon="mdi:pool"></ha-icon><span>${_t(lang, "actions.bathing")}</span></button>
				<button class="action-btn filter" data-mode="filter" data-duration="30" data-start="${c?.filter_start || ""}" data-stop="${c?.filter_stop || ""}" data-active="false"><ha-icon icon="mdi:rotate-right"></ha-icon><span>${_t(lang, "actions.filter")}</span></button>
				<button class="action-btn chlorine" data-mode="chlorine" data-duration="5" data-start="${c?.chlorine_start || ""}" data-stop="${c?.chlorine_stop || ""}" data-active="false"><ha-icon icon="mdi:fan"></ha-icon><span>${_t(lang, "actions.chlorine")}</span></button>
				<button class="action-btn" data-mode="pause" data-duration="60" data-start="${c?.pause_start || ""}" data-stop="${c?.pause_stop || ""}" data-active="false"><ha-icon icon="mdi:pause-circle"></ha-icon><span>${_t(lang, "actions.pause")}</span></button>
				<button class="action-btn aux" data-action="aux-toggle" title="${_t(lang, "tooltips.aux.inactive")}"><ha-icon icon="mdi:fire"></ha-icon><span>${_t(lang, "ui.additional_heater")}</span></button>
				<button class="action-btn dynamic-target" data-action="dynamic-target-toggle" title="${_t(lang, "tooltips.dynamic_target.inactive")}"><ha-icon icon="mdi:thermometer-auto"></ha-icon><span>${_t(lang, "actions.dynamic_target")}</span></button>
			</div>
		</div>`;
	}

	_renderWaterqualityScaffold(lang) {
		const phTicksMajor = Array.from({ length: 15 }, (_, i) => `<div class="scale-tick major" style="left: ${(i / 14) * 100}%"></div>`).join("");
		const phTicksMinor = Array.from({ length: 14 }, (_, i) => `<div class="scale-tick minor" style="left: ${((i + 0.5) / 14) * 100}%"></div>`).join("");
		const phLabels = Array.from({ length: 15 }, (_, i) => {
			const cls = `scale-label-abs${i === 0 ? " first" : ""}${i === 14 ? " last" : ""}`;
			return `<span class="${cls}" style="left: ${(i / 14) * 100}%">${i}</span>`;
		}).join("");
		return `<div class="quality" data-role="pc-waterquality-root">
			<div class="info-badge" data-role="pc-wq-sanitizer">${_t(lang, "ui.sanitizer")}: --</div>
			<div class="scale-container">
				<div class="scale-title-row" title="--"><div class="scale-title">${_t(lang, "ui.ph")}</div><div class="scale-value" data-role="pc-wq-ph-value">--</div></div>
				<div style="position: relative;" data-role="pc-wq-ph-wrap" title="--"><div class="scale-marker-line" data-role="pc-wq-ph-marker" style="display:none;"></div><div class="scale-bar ph-bar">${phTicksMajor}${phTicksMinor}</div></div>
				<div class="scale-labels-abs">${phLabels}</div>
			</div>
			<div class="scale-container">
				<div class="scale-title-row" title="--"><div class="scale-title">${_t(lang, "ui.chlorine")}</div><div class="scale-value" data-role="pc-wq-chlor-value">--</div></div>
				<div style="position: relative;" data-role="pc-wq-chlor-wrap" title="--"><div class="scale-marker-line" data-role="pc-wq-chlor-marker" style="display:none;"></div><div class="scale-bar chlor-bar"><div class="scale-tick major" style="left:0%"></div><div class="scale-tick major" style="left:25%"></div><div class="scale-tick major" style="left:50%"></div><div class="scale-tick major" style="left:75%"></div><div class="scale-tick major" style="left:100%"></div></div></div>
				<div class="scale-labels"><span>0</span><span>300</span><span>600</span><span>900</span><span>1200</span></div>
			</div>
			<div class="scale-container">
				<div class="scale-title-row" title="--"><div class="scale-title">${_t(lang, "ui.salt")}</div><div class="scale-value" data-role="pc-wq-salt-value">--</div></div>
				<div style="position: relative;" data-role="pc-wq-salt-wrap" title="--"><div class="scale-marker-line" data-role="pc-wq-salt-marker" style="display:none;"></div><div class="scale-bar salt-bar"><div class="scale-tick major" style="left:0%"></div><div class="scale-tick major" style="left:25%"></div><div class="scale-tick major" style="left:50%"></div><div class="scale-tick major" style="left:75%"></div><div class="scale-tick major" style="left:100%"></div></div></div>
				<div class="scale-labels"><span>0</span><span>2.5</span><span>5</span><span>7.5</span><span>10</span></div>
				<div class="scale-labels" style="margin-top:6px; font-size:11px; color:#666;"><span>0%</span><span>0.25%</span><span>0.50%</span><span>0.75%</span><span>1.00%</span></div>
			</div>
			<div class="scale-container">
				<div class="scale-title-row" title="--"><div class="scale-title">${_t(lang, "ui.tds")}</div><div class="scale-value" data-role="pc-wq-tds-value">--</div></div>
				<div style="position: relative;" data-role="pc-wq-tds-wrap" title="--"><div class="scale-marker-line" data-role="pc-wq-tds-marker" style="display:none;"></div><div class="scale-bar tds-bar"><div class="scale-tick major" style="left:0%"></div><div class="scale-tick major" style="left:25%"></div><div class="scale-tick major" style="left:50%"></div><div class="scale-tick major" style="left:75%"></div><div class="scale-tick major" style="left:100%"></div></div></div>
				<div class="scale-labels"><span>0</span><span>500</span><span>1000</span><span>1500</span><span>2000</span></div>
			</div>
			<div class="scale-container">
				<div class="scale-title-row" title="--"><div class="scale-title">${_t(lang, "ui.alkalinity")}</div><div class="scale-value" data-role="pc-wq-alk-value">--</div></div>
				<div style="position: relative;" data-role="pc-wq-alk-wrap" title="--"><div class="scale-marker-line" data-role="pc-wq-alk-marker" style="display:none;"></div><div class="scale-bar tds-bar"><div class="scale-tick major" style="left:0%"></div><div class="scale-tick major" style="left:25%"></div><div class="scale-tick major" style="left:50%"></div><div class="scale-tick major" style="left:75%"></div><div class="scale-tick major" style="left:100%"></div></div></div>
				<div class="scale-labels"><span>0</span><span>60</span><span>120</span><span>180</span><span>240</span></div>
			</div>
			<div data-role="pc-wq-hints-host"></div>
		</div>`;
	}

	_buildHeaderBaseTitle(content, config, lang) {
		const titles = {
			controller: _t(lang, "ui.controller_title"),
			calendar: _t(lang, "ui.calendar_title"),
			waterquality: _t(lang, "ui.waterquality_title"),
			maintenance: _t(lang, "ui.maintenance_title"),
			cost: _t(lang, "ui.cost_title"),
			pv: _t(lang, "ui.pv_chart_title"),
		};
		if (content === "cost") {
			const viewKey = `ui.cost_view_${(config?.cost_view || DEFAULTS.cost_view || "day").toString().trim()}`;
			const viewLabel = _t(lang, viewKey);
			return `${_t(lang, "ui.cost_title")} — ${viewLabel}`;
		}
		return titles[content] || "Pool Controller";
	}

	_ensureShell() {
		if (!this.shadowRoot) return;
		if (this.shadowRoot.querySelector('[data-role="card-shell"]')) return;
		this.shadowRoot.innerHTML = `
		${this._getStyles()}
		<ha-card data-role="card-shell">
			<div class="header">
				<div class="title" data-role="header-title"></div>
				<div class="header-actions"></div>
			</div>
			<div class="maintenance-mode hidden" data-role="maintenance-banner"></div>
			<div class="block" data-role="content-host"></div>
		</ha-card>`;
	}

	_updateShellTitle(title) {
		const titleEl = this.shadowRoot?.querySelector('[data-role="header-title"]');
		if (titleEl) titleEl.textContent = title || "";
	}

	_setShellLoading() {
		const host = this.shadowRoot?.querySelector('[data-role="content-host"]');
		if (!host) return;
		host.innerHTML = `<div class="block-loading"><div class="loading-line w70"></div><div class="loading-line w50"></div><div class="loading-line w60"></div></div>`;
	}

	_renderIntoShell({ content, data, effectiveConfig, headerTitle, maintenanceActive, maintenanceEntityId, maintenanceTitle, maintenanceText, blockHtml }) {
		this._updateShellTitle(headerTitle);
		const maintenanceEl = this.shadowRoot?.querySelector('[data-role="maintenance-banner"]');
		if (maintenanceEl) {
			if (maintenanceActive) {
				maintenanceEl.classList.remove("hidden");
				if (maintenanceEntityId) maintenanceEl.setAttribute("data-more-info", maintenanceEntityId);
				else maintenanceEl.removeAttribute("data-more-info");
				maintenanceEl.innerHTML = `<div class="maintenance-mode-title">${maintenanceTitle}</div><div class="maintenance-mode-text">${maintenanceText}</div>`;
			} else {
				maintenanceEl.classList.add("hidden");
				maintenanceEl.removeAttribute("data-more-info");
				maintenanceEl.innerHTML = "";
			}
		}
		const host = this.shadowRoot?.querySelector('[data-role="content-host"]');
		if (!host) return;
		if (content === "controller") {
			const sig = this._getControllerStructureSignature(data, effectiveConfig);
			if (this._controllerPatchSig === sig && this._patchControllerBlock(host, data, effectiveConfig)) {
				return;
			}
			host.innerHTML = blockHtml || "";
			this._controllerPatchSig = sig;
			this._waterqualityPatchSig = null;
			return;
		}
		if (content === "waterquality") {
			const sig = this._getWaterqualityStructureSignature(data, effectiveConfig);
			if (this._waterqualityPatchSig === sig && this._patchWaterqualityBlock(host, data, effectiveConfig)) {
				return;
			}
			host.innerHTML = blockHtml || "";
			this._waterqualityPatchSig = sig;
			this._controllerPatchSig = null;
			return;
		}
		host.innerHTML = blockHtml || "";
		this._controllerPatchSig = null;
		this._waterqualityPatchSig = null;
	}

	_getControllerViewFlags(d, c) {
		const disabled = !!d.maintenanceActive;
		const showAwayButton = !!(
			d.awayEntityId ||
			d.awayStartButtonEntityId ||
			d.awayStopButtonEntityId ||
			this._hasService("pool_controller", "start_away") ||
			this._hasService("pool_controller", "stop_away")
		);
		const showPowerSavingButton = !!(
			this._hasService("pool_controller", "start_power_saving") ||
			this._hasService("pool_controller", "stop_power_saving") ||
			d.powerSavingActiveEntityId ||
			d.powerSavingAvailableEntityId ||
			d.climateEntityId
		);
		const showAuxButton = !!(
			(c.aux_entity && this._hass.states[c.aux_entity]) ||
			(c.aux_binary && this._hass.states[c.aux_binary])
		);
		const showDynamicTargetButton = !!(
			d.climateEntityId && (
				this._hasService("pool_controller", "set_dynamic_target") ||
				d.dynamicTargetProfileEntityId
			)
		);
		return { disabled, showAwayButton, showPowerSavingButton, showAuxButton, showDynamicTargetButton };
	}

	_getControllerDurations(d, c) {
		const _numPos = (v, fallback) => {
			if (v == null) return fallback;
			const n = Number(v);
			if (!Number.isFinite(n) || n <= 0) return fallback;
			return n;
		};
		const bathingDur = _numPos(d.bathingMaxMins, (Number.isFinite(Number(c.bathing_max_mins)) ? Number(c.bathing_max_mins) : 60));
		const filterDur = _numPos(d.filterMaxMins, (Number.isFinite(Number(c.filter_max_mins)) ? Number(c.filter_max_mins) : 30));
		const chlorDur = _numPos(d.chlorMaxMins, (Number.isFinite(Number(c.chlor_max_mins)) ? Number(c.chlor_max_mins) : 5));
		const pauseDur = _numPos(d.pauseMaxMins, (Number.isFinite(Number(c.pause_max_mins)) ? Number(c.pause_max_mins) : 60));

		const cfgFilter = c.filter_duration_entity ? this._num(this._hass.states[c.filter_duration_entity]?.state) : null;
		const cfgChlor = c.chlorine_duration_entity ? this._num(this._hass.states[c.chlorine_duration_entity]?.state) : null;
		const cfgBath = c.bathing_duration_entity ? this._num(this._hass.states[c.bathing_duration_entity]?.state) : null;
		return {
			finalBathDur: Number.isFinite(Number(cfgBath)) ? cfgBath : bathingDur,
			finalFilterDur: Number.isFinite(Number(cfgFilter)) ? cfgFilter : filterDur,
			finalChlorDur: Number.isFinite(Number(cfgChlor)) ? cfgChlor : chlorDur,
			pauseDur,
		};
	}

	_getControllerStructureSignature(d, c) {
		const f = this._getControllerViewFlags(d, c);
		return JSON.stringify({
			disabled: f.disabled,
			showAwayButton: f.showAwayButton,
			showPowerSavingButton: f.showPowerSavingButton,
			showAuxButton: f.showAuxButton,
			showDynamicTargetButton: f.showDynamicTargetButton,
			bathingActive: !!d.bathingState?.active,
			filterActive: !!d.filterState?.active,
			chlorActive: !!d.chlorState?.active,
			pauseActive: !!d.pauseState?.active,
			awayActive: !!d.awayActive,
			powerSavingActive: !!d.powerSavingActive,
			auxOn: !!d.auxOn,
			dynamicTargetActive: this._isDynamicTargetActive(d.dynamicTargetProfile),
			maintenanceActive: !!d.maintenanceActive,
			sensorHealthProblem: !!d.sensorHealthProblem,
			lang: _langFromHass(this._hass),
		});
	}

	_renderDialSvgMarkup(d) {
		const RING_CX = 50;
		const RING_CY = 50;
		const RING_R = 44;
		const DOT_R = RING_R;
		const RING_START_DEG = 135;
		const lang = _langFromHass(this._hass);
		const dotCurrentFill = d.poolVisualOn
			? (d.auxOn ? "rgba(192,57,43,0.6)" : "rgba(192,57,43,0.55)")
			: "rgba(122,130,138,0.9)";
		const baseTargetAngle = Number.isFinite(Number(d.targetAngle)) ? Number(d.targetAngle) : Number(d.dialAngle || 0);
		const effectiveTargetAngle = Number.isFinite(Number(d.effectiveTargetAngle)) ? Number(d.effectiveTargetAngle) : baseTargetAngle;
		const baseTargetVal = Number.isFinite(Number(d.targetBase)) ? Number(d.targetBase) : (Number.isFinite(Number(d.target)) ? Number(d.target) : null);
		const effectiveTargetVal = Number.isFinite(Number(d.targetEffective)) ? Number(d.targetEffective) : baseTargetVal;
		const offsetVal = Number.isFinite(Number(d.targetOffset))
			? Number(d.targetOffset)
			: ((baseTargetVal != null && effectiveTargetVal != null) ? (effectiveTargetVal - baseTargetVal) : null);
		const baseTxt = baseTargetVal != null ? baseTargetVal.toFixed(1) : "–";
		const effectiveTxt = effectiveTargetVal != null ? effectiveTargetVal.toFixed(1) : "–";
		const offsetTxt = offsetVal != null ? offsetVal.toFixed(1) : "0.0";
		const targetTip = _t(lang, "ui.knob_target_tip", { base: baseTxt });
		const effectiveTip = _t(lang, "ui.knob_effective_tip", { effective: effectiveTxt, base: baseTxt, offset: offsetTxt });
		const effectiveArcStart = Math.min(baseTargetAngle, effectiveTargetAngle);
		const effectiveArcSweep = Math.abs(effectiveTargetAngle - baseTargetAngle);
		const hasEffectiveArc = effectiveArcSweep > 0.01;
		return `
			<path class="ring-track" d="${this._arcPath(RING_CX, RING_CY, RING_R, RING_START_DEG, 270)}" />
			${baseTargetAngle > d.dialAngle ? `<path class="ring-target" d="${this._arcPath(RING_CX, RING_CY, RING_R, RING_START_DEG + d.dialAngle, baseTargetAngle - d.dialAngle)}" />` : ""}
			<path class="ring-progress" d="${this._arcPath(RING_CX, RING_CY, RING_R, RING_START_DEG, d.dialAngle)}" />
			${baseTargetAngle > d.dialAngle ? `<path class="ring-highlight" d="${this._arcPath(RING_CX, RING_CY, RING_R, RING_START_DEG + d.dialAngle, baseTargetAngle - d.dialAngle)}" />` : ""}
			${hasEffectiveArc ? `<path class="ring-effective" d="${this._arcPath(RING_CX, RING_CY, RING_R, RING_START_DEG + effectiveArcStart, effectiveArcSweep)}" />` : ""}
			<circle class="ring-dot-current" cx="${RING_CX + DOT_R * Math.cos((RING_START_DEG + d.dialAngle) * Math.PI / 180)}" cy="${RING_CY + DOT_R * Math.sin((RING_START_DEG + d.dialAngle) * Math.PI / 180)}" r="1.25" style="fill:${dotCurrentFill};" />
			<circle class="ring-dot-target" cx="${RING_CX + DOT_R * Math.cos((RING_START_DEG + baseTargetAngle) * Math.PI / 180)}" cy="${RING_CY + DOT_R * Math.sin((RING_START_DEG + baseTargetAngle) * Math.PI / 180)}" r="2.5"><title>${targetTip}</title></circle>
			<circle class="ring-dot-effective" cx="${RING_CX + DOT_R * Math.cos((RING_START_DEG + effectiveTargetAngle) * Math.PI / 180)}" cy="${RING_CY + DOT_R * Math.sin((RING_START_DEG + effectiveTargetAngle) * Math.PI / 180)}" r="2"><title>${effectiveTip}</title></circle>
		`;
	}

	_renderTargetWithOffset(d) {
		const base = Number.isFinite(Number(d.targetBase)) ? Number(d.targetBase) : (Number.isFinite(Number(d.target)) ? Number(d.target) : null);
		const mainText = base != null ? `${base.toFixed(1)}°C` : "–°C";
		const dynamicActive = this._isDynamicTargetActive(d.dynamicTargetProfile);
		if (!dynamicActive || !Number.isFinite(Number(d.targetOffset))) {
			return `<span class="target-main">${mainText}</span>`;
		}
		const offset = Number(d.targetOffset);
		const sign = offset > 0 ? "+" : "";
		const offsetMoreInfo = d.targetOffsetEntityId ? ` data-more-info="${d.targetOffsetEntityId}"` : "";
		return `<span class="target-main">${mainText}</span><span class="target-offset"${offsetMoreInfo}>${sign}${offset.toFixed(1)}°C</span>`;
	}

	_isDynamicTargetActive(profileRaw) {
		const profile = String(profileRaw || "").toLowerCase();
		return !!profile && profile !== "off" && profile !== "aus" && profile !== "unknown" && profile !== "unavailable";
	}

	_patchControllerBlock(host, d, c) {
		const root = host.querySelector('[data-role="pc-controller-root"]');
		if (!root) return false;
		const lang = _langFromHass(this._hass);
		const f = this._getControllerViewFlags(d, c);
		const durations = this._getControllerDurations(d, c);

		const accent = d.poolVisualOn ? "#c0392b" : "#9aa4ad";
		const targetAccent = d.poolVisualOn ? "#c0392b" : "#9aa4ad";
		const effectiveAccent = d.poolVisualOn ? "#8a3b32" : "#59636e";
		const dial = root.querySelector('[data-role="pc-dial"]');
		if (dial) {
			dial.classList.toggle("disabled", f.disabled);
			dial.style.setProperty("--accent", accent);
			dial.style.setProperty("--target-accent", targetAccent);
			dial.style.setProperty("--effective-accent", effectiveAccent);
			dial.style.setProperty("--offset-accent", effectiveAccent);
		}

		const powerTop = root.querySelector('[data-role="pc-power-top"]');
		if (powerTop) {
			if (d.powerTooltip) powerTop.setAttribute("title", d.powerTooltip);
			else powerTop.removeAttribute("title");
			if (d.powerMoreInfoEntityId) powerTop.setAttribute("data-more-info", d.powerMoreInfoEntityId);
			else powerTop.removeAttribute("data-more-info");
		}
		const powerPill = root.querySelector('[data-role="pc-power-pill"]');
		if (powerPill) {
			if (d.displayPower !== null) {
				powerPill.textContent = `${d.displayPower}W`;
				powerPill.style.display = "inline-flex";
			} else {
				powerPill.style.display = "none";
			}
		}

		const ringSvg = root.querySelector('[data-role="pc-ring-svg"]');
		if (ringSvg) ringSvg.innerHTML = this._renderDialSvgMarkup(d);

		const rainPct = Number.isFinite(Number(d.eventRainProbability)) ? Math.round(Number(d.eventRainProbability)) : 0;
		const pvStageLabel = d.powerSavingActive
			? (d.powerSavingStage === 2 ? _t(lang, "ui.pv_stage2") : d.powerSavingStage === 1 ? _t(lang, "ui.pv_stage1") : _t(lang, "ui.pv_off"))
			: null;
		const pvTitle = d.powerSavingActive ? `${_t(lang, "ui.pv")}: ${pvStageLabel}` : _t(lang, "ui.pv");
		const pvClass = d.powerSavingActive
			? (d.powerSavingStage === 2 ? "active stage2" : d.powerSavingStage === 1 ? "active stage1" : "")
			: (d.pvAllows ? "active" : "");

		const frostEl = root.querySelector('[data-role="pc-status-frost"]');
		if (frostEl) {
			frostEl.className = `status-icon frost ${d.frost ? "active" : ""}`;
			frostEl.setAttribute("title", _t(lang, "ui.frost"));
		}
		const quietEl = root.querySelector('[data-role="pc-status-quiet"]');
		if (quietEl) {
			quietEl.className = `status-icon ${d.quiet ? "active" : ""}`;
			quietEl.setAttribute("title", _t(lang, "ui.quiet"));
		}
		const pvEl = root.querySelector('[data-role="pc-status-pv"]');
		if (pvEl) {
			pvEl.className = `status-icon ${pvClass}`;
			pvEl.setAttribute("title", pvTitle);
		}
		const rainEl = root.querySelector('[data-role="pc-status-rain"]');
		if (rainEl) {
			rainEl.className = `status-icon rain ${d.eventRainBlocked ? "active" : ""}`;
			rainEl.setAttribute("title", _t(lang, "tooltips.rain", { pct: rainPct }));
		}
		const sensorHealthEl = root.querySelector('[data-role="pc-status-sensor-health"]');
		if (sensorHealthEl) {
			sensorHealthEl.className = `status-icon warn ${d.sensorHealthProblem ? "active" : ""}`;
			sensorHealthEl.setAttribute("title", d.sensorHealthLabel || _t(lang, "ui.sensor_health_ok"));
			if (d.sensorHealthMoreInfoEntityId) sensorHealthEl.setAttribute("data-more-info", d.sensorHealthMoreInfoEntityId);
			else sensorHealthEl.removeAttribute("data-more-info");
		}

		const tempCurrent = root.querySelector('[data-role="pc-temp-current"]');
		if (tempCurrent) tempCurrent.innerHTML = `${d.current != null ? d.current.toFixed(1) : "–"}<span style="font-size:0.55em">°C</span>`;
		const tempTarget = root.querySelector('[data-role="pc-temp-target"]');
		if (tempTarget) tempTarget.innerHTML = this._renderTargetWithOffset(d);
		const tempMid = root.querySelector('[data-role="pc-temp-mid"]');
		if (tempMid) tempMid.innerHTML = this._renderStatusMidIcon(d);
		const tempOut = root.querySelector('[data-role="pc-temp-outdoor"]');
		if (tempOut) tempOut.textContent = d.outdoorTemp != null ? `${d.outdoorTemp.toFixed(1)}°C` : "";

		const swMain = root.querySelector('[data-role="pc-switch-main"]');
		if (swMain) swMain.classList.toggle("active", !!d.mainSwitchOn);
		const swPump = root.querySelector('[data-role="pc-switch-pump"]');
		if (swPump) swPump.classList.toggle("active", !!d.pumpSwitchOn);
		const swAux = root.querySelector('[data-role="pc-switch-aux"]');
		if (swAux) swAux.classList.toggle("active", !!d.auxHeatingSwitchOn);

		const timerHost = root.querySelector('[data-role="pc-dial-timer-host"]');
		if (timerHost) timerHost.innerHTML = this._renderDialTimer(d);

		const reasonEl = root.querySelector('[data-role="pc-power-saving-reason"]');
		if (reasonEl) {
			const txt = this._powerSavingReasonText(d);
			reasonEl.textContent = txt || "";
			reasonEl.style.display = txt ? "block" : "none";
		}

		const powerSavingBtn = root.querySelector('[data-action="power-saving-toggle"]');
		if (powerSavingBtn) {
			powerSavingBtn.classList.toggle("active", !!d.powerSavingActive);
			powerSavingBtn.title = d.powerSavingActive ? _t(lang, "tooltips.power_saving.active") : _t(lang, "tooltips.power_saving.inactive");
		}
		const awayBtn = root.querySelector('[data-action="away-toggle"]');
		if (awayBtn) {
			awayBtn.classList.toggle("active", !!d.awayActive);
			awayBtn.title = d.awayActive ? _t(lang, "tooltips.away.active") : _t(lang, "tooltips.away.inactive");
		}
		const blueriiotBtn = root.querySelector('[data-action="blueriiot-read"]');
		if (blueriiotBtn) blueriiotBtn.classList.toggle("active", !!d.blueriiotReadPending);

		const bathingBtn = root.querySelector('[data-mode="bathing"]');
		if (bathingBtn) {
			bathingBtn.classList.toggle("active", !!d.bathingState.active);
			bathingBtn.dataset.active = String(!!d.bathingState.active);
			bathingBtn.dataset.duration = String(durations.finalBathDur);
			bathingBtn.title = d.bathingState.active
				? _t(lang, "tooltips.bathing.active", { mins: (d.bathingEta != null ? d.bathingEta : durations.finalBathDur) })
				: _t(lang, "tooltips.bathing.inactive", { mins: durations.finalBathDur });
		}
		const filterBtn = root.querySelector('[data-mode="filter"]');
		if (filterBtn) {
			filterBtn.classList.toggle("active", !!d.filterState.active);
			filterBtn.dataset.active = String(!!d.filterState.active);
			filterBtn.dataset.duration = String(durations.finalFilterDur);
			filterBtn.title = d.filterState.active
				? _t(lang, "tooltips.filter.active", { mins: (d.filterEta != null ? d.filterEta : durations.finalFilterDur) })
				: _t(lang, "tooltips.filter.inactive", { mins: durations.finalFilterDur });
		}
		const chlorBtn = root.querySelector('[data-mode="chlorine"]');
		if (chlorBtn) {
			chlorBtn.classList.toggle("active", !!d.chlorState.active);
			chlorBtn.dataset.active = String(!!d.chlorState.active);
			chlorBtn.dataset.duration = String(durations.finalChlorDur);
			chlorBtn.title = d.chlorState.active
				? _t(lang, "tooltips.chlorine.active", { mins: (d.chlorEta != null ? d.chlorEta : durations.finalChlorDur) })
				: _t(lang, "tooltips.chlorine.inactive", { mins: durations.finalChlorDur });
		}
		const pauseBtn = root.querySelector('[data-mode="pause"]');
		if (pauseBtn) {
			pauseBtn.classList.toggle("active", !!d.pauseState.active);
			pauseBtn.dataset.active = String(!!d.pauseState.active);
			pauseBtn.dataset.duration = String(durations.pauseDur);
			pauseBtn.title = d.pauseState.active
				? _t(lang, "tooltips.pause.active", { mins: (d.pauseEta != null ? d.pauseEta : durations.pauseDur) })
				: _t(lang, "tooltips.pause.inactive", { mins: durations.pauseDur });
		}

		const auxBtn = root.querySelector('[data-action="aux-toggle"]');
		if (auxBtn) {
			auxBtn.classList.toggle("active", !!d.auxOn);
			auxBtn.title = d.auxOn ? _t(lang, "tooltips.aux.active") : _t(lang, "tooltips.aux.inactive");
		}

		const dynamicBtn = root.querySelector('[data-action="dynamic-target-toggle"]');
		if (dynamicBtn) {
			const dynamicActive = this._isDynamicTargetActive(d.dynamicTargetProfile);
			dynamicBtn.classList.toggle("active", dynamicActive);
			dynamicBtn.title = dynamicActive ? _t(lang, "tooltips.dynamic_target.active") : _t(lang, "tooltips.dynamic_target.inactive");
		}

		root.querySelectorAll(".temp-btn, .action-btn").forEach((el) => {
			if (f.disabled) el.setAttribute("disabled", "");
			else if (el.dataset.action !== "maintenance-toggle") el.removeAttribute("disabled");
		});
		return true;
	}

	_getWaterqualityStructureSignature(d, c) {
		const settings = this._getWaterqualitySettings(d, c);
		return JSON.stringify({
			lang: _langFromHass(this._hass),
			hasSanitizerLabel: !!d.sanitizerModeLabel,
			hasSanitizerProductLabel: !!d.sanitizerProductLabel,
			sanitizerMode: d.sanitizerMode || "",
			chlorOkMin: Number.isFinite(Number(c?.chlor_ok_min)) ? Number(c.chlor_ok_min) : DEFAULTS.chlor_ok_min,
			settings,
		});
	}

	_getWaterqualitySettings(d, c) {
		const configuredNumber = (key, fallback, min, max) => {
			const value = Number(c?.[key]);
			return Number.isFinite(value) && value >= min && value <= max ? value : fallback;
		};
		let phMin = configuredNumber("waterquality_ph_min", DEFAULTS.waterquality_ph_min, 0, 14);
		let phMax = configuredNumber("waterquality_ph_max", DEFAULTS.waterquality_ph_max, 0, 14);
		let orpMin = configuredNumber("waterquality_orp_min", DEFAULTS.waterquality_orp_min, 0, 2000);
		let orpMax = configuredNumber("waterquality_orp_max", DEFAULTS.waterquality_orp_max, 0, 2000);
		if (phMax - phMin < 0.2) [phMin, phMax] = [DEFAULTS.waterquality_ph_min, DEFAULTS.waterquality_ph_max];
		if (orpMax - orpMin < 50) [orpMin, orpMax] = [DEFAULTS.waterquality_orp_min, DEFAULTS.waterquality_orp_max];
		return {
			showPh: c?.waterquality_show_ph !== false,
			showOrp: c?.waterquality_show_orp !== false,
			showSalt: c?.waterquality_show_salt !== false,
			showTds: c?.waterquality_show_tds !== false,
			showAlkalinity: c?.waterquality_show_alkalinity !== false,
			phMin,
			phMax,
			orpMin,
			orpMax,
			phWarningMin: Number.isFinite(Number(d?.waterSafetyPhMin)) ? Number(d.waterSafetyPhMin) : 7.0,
			phWarningMax: Number.isFinite(Number(d?.waterSafetyPhMax)) ? Number(d.waterSafetyPhMax) : 7.8,
			orpWarning: Number.isFinite(Number(d?.waterSafetyOrpWarning)) ? Number(d.waterSafetyOrpWarning) : 550,
			orpCritical: Number.isFinite(Number(d?.waterSafetyOrpCritical)) ? Number(d.waterSafetyOrpCritical) : 400,
		};
	}

	_getOrpGradient(min, max, critLow = 400, warnLow = 550) {
		const safeCritLow = Number.isFinite(critLow) ? critLow : 400;
		const safeWarnLow = Number.isFinite(warnLow) ? Math.max(warnLow, safeCritLow + 20) : Math.max(550, safeCritLow + 20);
		const optHigh = 760;
		const warnHigh = 810;
		const critHigh = 880;

		const span = Math.max(1, max - min);
		const pct = (v) => Math.max(0, Math.min(100, ((v - min) / span) * 100));

		const red = "#d7263d";
		const yellow = "#f5a524";
		const green = "#1bbc63";

		const t1 = safeCritLow;
		const t2 = safeCritLow + Math.min(50, (safeWarnLow - safeCritLow) * 0.4);
		const t3 = safeWarnLow;
		const t4 = safeWarnLow + Math.min(70, Math.max(30, (optHigh - safeWarnLow) * 0.35));
		const t5 = Math.max(t4 + 20, optHigh);
		const t6 = Math.max(t5 + 20, warnHigh);
		const t7 = Math.max(t6 + 30, critHigh);

		const rawStops = [
			{ p: pct(min), c: red },
			{ p: pct(t1), c: red },
			{ p: pct(t2), c: yellow },
			{ p: pct(t3), c: yellow },
			{ p: pct(t4), c: green },
			{ p: pct(t5), c: green },
			{ p: pct(t6), c: yellow },
			{ p: pct(t7), c: red },
			{ p: pct(max), c: red }
		];

		rawStops.sort((a, b) => a.p - b.p);

		const cleanStops = [];
		for (let i = 0; i < rawStops.length; i++) {
			const s = rawStops[i];
			if (cleanStops.length > 0 && Math.abs(cleanStops[cleanStops.length - 1].p - s.p) < 0.1) {
				continue;
			}
			cleanStops.push(s);
		}
		if (cleanStops.length === 0 || cleanStops[0].p > 0) {
			cleanStops.unshift({ p: 0, c: rawStops[0]?.c || red });
		}
		if (cleanStops[cleanStops.length - 1].p < 100) {
			cleanStops.push({ p: 100, c: rawStops[rawStops.length - 1]?.c || red });
		}

		return `linear-gradient(90deg, ${cleanStops.map(s => `${s.c} ${s.p.toFixed(1)}%`).join(", ")})`;
	}

	_renderWaterqualityScale({ entityId, title, value, valueText, wrapRole, markerRole, valueRole, barClass, barStyle = "", min, max, decimals = 0, thresholds = [] }) {
		const format = (number) => Number(number).toFixed(decimals).replace(/\.0$/, "");
		const ticks = Array.from({ length: 5 }, (_, index) => min + ((max - min) * index / 4));
		const visibleThresholds = thresholds.filter(({ value: threshold }) => Number.isFinite(Number(threshold)) && threshold >= min && threshold <= max);
		return `<div class="scale-container" ${entityId ? `data-more-info="${entityId}"` : ""}>
			<div class="scale-title-row" title="${valueText}">
				<div class="scale-title">${title}</div>
				<div class="scale-value" data-role="${valueRole}">${valueText}</div>
			</div>
			<div style="position: relative;" data-role="${wrapRole}" title="${valueText}">
				<div class="scale-marker-line" data-role="${markerRole}" style="${value != null ? `left: ${this._pct(value, min, max)}%` : "display:none;"}"></div>
				${visibleThresholds.map(({ value: threshold, kind }) => `<div class="scale-threshold ${kind}" style="left:${this._pct(threshold, min, max)}%"></div>`).join("")}
				<div class="scale-bar ${barClass}" style="${barStyle}">${ticks.map((_, index) => `<div class="scale-tick major" style="left:${(index / 4) * 100}%"></div>`).join("")}</div>
			</div>
			<div class="scale-labels">${ticks.map((tick) => `<span>${format(tick)}</span>`).join("")}</div>
			${visibleThresholds.length ? `<div class="scale-threshold-legend">${visibleThresholds.map(({ value: threshold, kind, label }) => `<span class="${kind}">${label}: ${format(threshold)}${decimals === 0 ? " mV" : ""}</span>`).join("")}</div>` : ""}
		</div>`;
	}

	_patchWaterqualityBlock(host, d, c) {
		const root = host.querySelector('[data-role="pc-waterquality-root"]');
		if (!root) return false;
		const lang = _langFromHass(this._hass);

		const phValueText = d.ph != null ? `${d.ph.toFixed(2)}` : "–";
		const chlorValueText = d.chlor != null ? `${d.chlor.toFixed(0)} mV` : "–";
		const saltValueText = d.salt != null ? `${d.salt.toFixed(2)} g/L (${(d.salt * 0.1).toFixed(2)}%)` : "–";
		const tdsValueText = d.tds != null ? `${d.tds.toFixed(0)} ppm` : "–";
		const alkValueText = d.alkalinity != null
			? `${d.alkalinity.toFixed(0)} ppm${d.alkalinityStatusLabel ? ` · ${d.alkalinityStatusLabel}` : ""}`
			: "–";

		const sanitizerBadge = root.querySelector('[data-role="pc-wq-sanitizer"]');
		if (sanitizerBadge) {
			const mode = d.sanitizerModeLabel || "—";
			const product = d.sanitizerProductLabel ? ` · ${_t(lang, "ui.sanitizer_product")}: ${d.sanitizerProductLabel}` : "";
			sanitizerBadge.textContent = `${_t(lang, "ui.sanitizer")}: ${mode}${product}`;
		}

		const setText = (role, text) => {
			const el = root.querySelector(`[data-role="${role}"]`);
			if (el) el.textContent = text;
		};
		setText("pc-wq-ph-value", phValueText);
		setText("pc-wq-chlor-value", chlorValueText);
		setText("pc-wq-salt-value", saltValueText);
		setText("pc-wq-tds-value", tdsValueText);
		setText("pc-wq-alk-value", alkValueText);

		const setTitle = (role, title) => {
			const el = root.querySelector(`[data-role="${role}"]`);
			if (el) el.setAttribute("title", title);
		};
		setTitle("pc-wq-ph-wrap", phValueText);
		setTitle("pc-wq-chlor-wrap", chlorValueText);
		setTitle("pc-wq-salt-wrap", saltValueText);
		setTitle("pc-wq-tds-wrap", tdsValueText);
		setTitle("pc-wq-alk-wrap", alkValueText);

		const settings = this._getWaterqualitySettings(d, c);
		const chlorBar = root.querySelector('[data-role="pc-wq-chlor-wrap"] .scale-bar');
		if (chlorBar) {
			chlorBar.style.background = this._getOrpGradient(settings.orpMin, settings.orpMax, settings.orpCritical, settings.orpWarning);
		}

		const setMarker = (role, value, min, max) => {
			const marker = root.querySelector(`[data-role="${role}"]`);
			if (!marker) return;
			if (value == null) {
				marker.style.display = "none";
				return;
			}
			marker.style.display = "block";
			marker.style.left = `${this._pct(value, min, max)}%`;
		};
		setMarker("pc-wq-ph-marker", d.ph, settings.phMin, settings.phMax);
		setMarker("pc-wq-chlor-marker", d.chlor, settings.orpMin, settings.orpMax);
		setMarker("pc-wq-salt-marker", d.salt, 0, 10);
		setMarker("pc-wq-tds-marker", d.tds, 0, 2000);
		setMarker("pc-wq-alk-marker", d.alkalinity, 0, 240);

		const hintsHost = root.querySelector('[data-role="pc-wq-hints-host"]');
		if (hintsHost) {
			hintsHost.innerHTML = this._renderWaterqualityHints(d, c, lang);
		}

		return true;
	}

	_renderWaterqualityHints(d, c, lang) {
		const saltAddDisplay = (d.saltAddNum != null && d.saltAddNum > 0)
			? (d.saltAddNum >= 1000
				? `${Math.round(d.saltAddNum)} ${d.saltAddUnit} (${(d.saltAddNum / 1000).toFixed(2)} kg)`
				: `${Math.round(d.saltAddNum)} ${d.saltAddUnit}`)
			: null;
		const chlorOkMin = Number.isFinite(Number(c?.chlor_ok_min)) ? Number(c.chlor_ok_min) : DEFAULTS.chlor_ok_min;
		const chlorLow = (d.chlor != null) && (chlorOkMin != null) && (Number(d.chlor) < Number(chlorOkMin));
		const isSaltwater = d.sanitizerMode === "saltwater";
		const isMixed = d.sanitizerMode === "mixed";
		const saltAddNeeded = !!saltAddDisplay;
		const showSaltwaterHint = isSaltwater && chlorLow && !saltAddNeeded;
		const showMixedHint = isMixed && chlorLow && !saltAddNeeded;
		const items = [];
		const waterSafetyText = this._waterSafetyMessage(d);
		if (waterSafetyText) {
			const waterSafetyStatus = String(d?.waterSafetyStatus || "").toLowerCase();
			const waterSafetyClass = ["ok", "warning", "critical"].includes(waterSafetyStatus) ? ` ${waterSafetyStatus}` : "";
			items.push(`<div class="info-badge water-safety${waterSafetyClass}">${waterSafetyText}</div>`);
		}

		if (saltAddDisplay) {
			items.push(`<div class="info-badge">${_t(lang, "ui.add_salt")}: <strong>${saltAddDisplay}</strong></div>`);
		}
		if (chlorLow) {
			items.push(`<div class="info-badge">${_t(lang, "ui.low_chlorine")}</div>`);
		}
		if (showSaltwaterHint) {
			items.push(`<div class="info-badge">${_t(lang, "ui.saltwater_chlor_hint")}</div>`);
		}
		if (showMixedHint) {
			items.push(`<div class="info-badge">${_t(lang, "ui.mixed_chlor_hint")}</div>`);
		}
		if (d.alkalinityActionLabel && d.alkalinityAction && d.alkalinityAction !== "none" && d.alkalinityAction !== "measure_first") {
			items.push(`<div class="info-badge">${d.alkalinityActionLabel}</div>`);
		}
		if (!items.length) return "";
		return `<div class="credit-row">${items.join("")}</div>`;
	}

	// ========================================
	// MODULAR: Daten-Vorbereitung
	// ========================================
	_prepareData(h, c, climate) {
		const tc = this._effectiveTempConfig();
		const current = this._num(climate.attributes.current_temperature);
		const target = this._num(climate.attributes.temperature) ?? this._num(climate.attributes.target_temp) ?? this._num(climate.attributes.max_temp);
		const targetBaseEntityId = c.target_temp_base_entity || this._derivedEntities?.target_temp_base_entity || null;
		const targetEffectiveEntityId = c.target_temp_effective_entity || this._derivedEntities?.target_temp_effective_entity || null;
		const targetOffsetEntityId = c.target_temp_offset_entity || this._derivedEntities?.target_temp_offset_entity || null;
		const dynamicTargetProfileEntityId = c.dynamic_target_profile_entity || this._derivedEntities?.dynamic_target_profile_entity || null;
		const targetBase = targetBaseEntityId ? this._num(h.states[targetBaseEntityId]?.state) : target;
		const targetEffective = targetEffectiveEntityId ? this._num(h.states[targetEffectiveEntityId]?.state) : targetBase;
		const targetOffset = targetOffsetEntityId ? this._num(h.states[targetOffsetEntityId]?.state) : ((targetEffective != null && targetBase != null) ? (targetEffective - targetBase) : null);
		const dynamicTargetProfile = dynamicTargetProfileEntityId ? (h.states[dynamicTargetProfileEntityId]?.state || null) : null;
		const hvac = climate.state;
		const hvacAction = climate.attributes.hvac_action;
		const climateOff = hvac === "off" || hvac === "unavailable" || hvac === "unknown";
		const auxOn = c.aux_entity ? this._isOn(h.states[c.aux_entity]) : (h.states[c.aux_binary]?.state === "on");

		const maintenanceEntityId = c.maintenance_entity || this._derivedEntities?.maintenance_entity || null;
		const maintenanceActive = maintenanceEntityId ? this._isOn(h.states[maintenanceEntityId]) : false;

		const awayEntityId = c.away_entity || this._derivedEntities?.away_entity || null;
		const awayActive = awayEntityId ? this._isOn(h.states[awayEntityId]) : false;
		const awayStartButtonEntityId = c.away_start_button || this._derivedEntities?.away_start_button || null;
		const awayStopButtonEntityId = c.away_stop_button || this._derivedEntities?.away_stop_button || null;
		const powerSavingActiveEntityId = c.power_saving_active_entity || this._derivedEntities?.power_saving_active_entity || null;
		const powerSavingAvailableEntityId = c.power_saving_available_entity || this._derivedEntities?.power_saving_available_entity || null;
		const powerSavingActive = powerSavingActiveEntityId ? this._isOn(h.states[powerSavingActiveEntityId]) : false;
		const powerSavingAvailable = powerSavingAvailableEntityId ? this._isOn(h.states[powerSavingAvailableEntityId]) : false;

		const heatReasonEntityId = c.heat_reason_entity || this._derivedEntities?.heat_reason_entity || null;
		const runReasonEntityId = c.run_reason_entity || this._derivedEntities?.run_reason_entity || null;
		const heatReason = heatReasonEntityId ? (h.states[heatReasonEntityId]?.state || null) : null;
		const runReason = runReasonEntityId ? (h.states[runReasonEntityId]?.state || null) : null;
		const runCreditSourceEntityId = c.run_credit_source_entity || this._derivedEntities?.run_credit_source_entity || null;
		const runCreditMinutesEntityId = c.run_credit_minutes_entity || this._derivedEntities?.run_credit_minutes_entity || null;
		const filterCreditMinutesEntityId = c.filter_credit_minutes_entity || this._derivedEntities?.filter_credit_minutes_entity || null;
		const filterMissingMinutesEntityId = c.filter_missing_minutes_entity || this._derivedEntities?.filter_missing_minutes_entity || null;
		const frostCreditMinutesEntityId = c.frost_credit_minutes_entity || this._derivedEntities?.frost_credit_minutes_entity || null;
		const frostCreditShiftMinutesEntityId = c.frost_credit_shift_minutes_entity || this._derivedEntities?.frost_credit_shift_minutes_entity || null;

		const runCreditSource = runCreditSourceEntityId ? (h.states[runCreditSourceEntityId]?.state || null) : null;
		const runCreditMinutes = runCreditMinutesEntityId ? this._num(h.states[runCreditMinutesEntityId]?.state) : null;
		const filterCreditMinutes = filterCreditMinutesEntityId ? this._num(h.states[filterCreditMinutesEntityId]?.state) : null;
		const filterMissingMinutes = filterMissingMinutesEntityId ? this._num(h.states[filterMissingMinutesEntityId]?.state) : null;
		const frostCreditMinutes = frostCreditMinutesEntityId ? this._num(h.states[frostCreditMinutesEntityId]?.state) : null;
		const frostCreditShiftMinutes = frostCreditShiftMinutesEntityId ? this._num(h.states[frostCreditShiftMinutesEntityId]?.state) : null;
		const runReasonNorm = String(runReason || "").toLowerCase();
		const heatReasonNorm = String(heatReason || "").toLowerCase();

		// Physical switch states (mirrored by backend as binary_sensors)
		const mainSwitchOnEntityId = c.main_switch_on_entity || this._derivedEntities?.main_switch_on_entity || null;
		const pumpSwitchOnEntityId = c.pump_switch_on_entity || this._derivedEntities?.pump_switch_on_entity || null;
		const auxHeatingSwitchOnEntityId = c.aux_heating_switch_on_entity || this._derivedEntities?.aux_heating_switch_on_entity || null;

		const shouldMainOnEntityId = c.should_main_on_entity || this._derivedEntities?.should_main_on_entity || null;
		const shouldPumpOnEntityId = c.should_pump_on_entity || this._derivedEntities?.should_pump_on_entity || null;
		const shouldAuxOnEntityId = c.should_aux_on_entity || this._derivedEntities?.should_aux_on_entity || null;
		const mainSwitchOn = mainSwitchOnEntityId ? this._isOn(h.states[mainSwitchOnEntityId]) : false;
		const pumpSwitchOn = pumpSwitchOnEntityId ? this._isOn(h.states[pumpSwitchOnEntityId]) : false;
		const auxHeatingSwitchOn = auxHeatingSwitchOnEntityId ? this._isOn(h.states[auxHeatingSwitchOnEntityId]) : false;

		const shouldMainOn = shouldMainOnEntityId ? this._isOn(h.states[shouldMainOnEntityId]) : null;
		const shouldPumpOn = shouldPumpOnEntityId ? this._isOn(h.states[shouldPumpOnEntityId]) : null;
		const shouldAuxOn = shouldAuxOnEntityId ? this._isOn(h.states[shouldAuxOnEntityId]) : null;
		let powerSavingStage = 0;
		if (powerSavingActive) {
			if (shouldAuxOn || auxHeatingSwitchOn) {
				powerSavingStage = 2;
			} else if ((runReasonNorm === "power_saving" && shouldPumpOn) || shouldPumpOn) {
				powerSavingStage = 1;
			}
		}

		// Timer-States: bevorzugt neue Minuten-Sensoren (v2 Timer-Refactor), mit Fallback auf alte *_until Sensoren.
		const manualTimerEntity = c.manual_timer_entity;
		const autoFilterTimerEntity = c.auto_filter_timer_entity;
		const pauseTimerEntity = c.pause_timer_entity;
		const hasNewTimerSensors = (
			(manualTimerEntity && h.states[manualTimerEntity]) ||
			(autoFilterTimerEntity && h.states[autoFilterTimerEntity]) ||
			(pauseTimerEntity && h.states[pauseTimerEntity])
		);

		let bathingState;
		let filterState;
		let chlorState;
		let pauseState;
		let frostState;
		if (hasNewTimerSensors) {
			bathingState = this._manualTimerState(h, manualTimerEntity, "bathing");
			chlorState = this._manualTimerState(h, manualTimerEntity, "chlorine");
			const manualFilterState = this._manualTimerState(h, manualTimerEntity, "filter");
			const autoFilterState = this._simpleTimerState(h, autoFilterTimerEntity);
			filterState = (manualFilterState.active ? manualFilterState : autoFilterState);
			pauseState = this._simpleTimerState(h, pauseTimerEntity);
			// Frost-Timer analog zu anderen Timern
			const frostTimerEntity = this._derivedEntities?.frost_timer_entity || this._config?.frost_timer_entity;
			frostState = this._simpleTimerState(h, frostTimerEntity);
		} else {
			bathingState = this._modeState(h, c.bathing_entity, c.bathing_until, c.bathing_active_binary);
			filterState = this._modeState(h, c.filter_entity, c.filter_until, c.next_filter_in);
			chlorState = this._modeState(h, c.chlorine_entity, c.chlorine_until, c.chlorine_active_entity);
			pauseState = this._modeState(h, c.pause_entity, c.pause_until, c.pause_active_entity);
			frostState = { active: false, eta: null, duration_minutes: null };
		}
		
		const frost = c.frost_entity ? this._isOn(h.states[c.frost_entity]) : false;
		const quiet = c.quiet_entity ? this._isOn(h.states[c.quiet_entity]) : false;
		const climateHeat = hvac === "heat";
		const poolVisualOn = climateHeat || (!climateOff && !!(
			mainSwitchOn ||
			pumpSwitchOn ||
			auxHeatingSwitchOn ||
			auxOn ||
			hvacAction === "heating" ||
			bathingState.active ||
			filterState.active ||
			chlorState.active ||
			pauseState.active ||
			frost
		));
		const pvAllows = c.pv_entity ? this._isOn(h.states[c.pv_entity]) : false;
		const pvPowerEntityId = c.pv_smoothed_entity || null;
		const outdoorTempEntityId = c.outdoor_temp_entity || this._derivedEntities?.outdoor_temp_entity || null;
		const outdoorTemp = outdoorTempEntityId ? this._num(h.states[outdoorTempEntityId]?.state) : null;
		const nextFrostMinsEntityId = c.next_frost_mins_entity || this._derivedEntities?.next_frost_mins_entity || null;
		const nextFrostMins = nextFrostMinsEntityId ? this._num(h.states[nextFrostMinsEntityId]?.state) : null;
		
		const mainPowerEntityId = c.main_power_entity || null;
		const auxPowerEntityId = c.aux_power_entity || null;
		const totalPowerEntityId = this._resolvePreferredPowerEntity(c, this._derivedEntities || {});
		const mainPower = mainPowerEntityId ? this._num(h.states[mainPowerEntityId]?.state) : null;
		const auxPower = auxPowerEntityId ? this._num(h.states[auxPowerEntityId]?.state) : null;
		const powerVal = mainPower ?? (totalPowerEntityId ? this._num(h.states[totalPowerEntityId]?.state) : null);

		// Display power: prefer total (main + aux) if available, else fallback.
		let displayPower = null;
		let powerMoreInfoEntityId = null;
		let powerTooltip = "";
		if (mainPower != null || auxPower != null) {
			displayPower = (mainPower ?? 0) + (auxPower ?? 0);
			powerMoreInfoEntityId = totalPowerEntityId || mainPowerEntityId || auxPowerEntityId;
			if (mainPower != null && auxPower != null) {
				powerTooltip = `${mainPower}W + ${auxPower}W`;
			} else if (mainPower != null) {
				powerTooltip = `${mainPower}W`;
			} else if (auxPower != null) {
				powerTooltip = `${auxPower}W`;
			}
		} else if (powerVal != null) {
			displayPower = powerVal;
			powerMoreInfoEntityId = totalPowerEntityId || null;
			powerTooltip = `${powerVal}W`;
		}

		const ph = c.ph_entity ? this._num(h.states[c.ph_entity]?.state) : null;
		const chlor = c.chlorine_value_entity ? this._num(h.states[c.chlorine_value_entity]?.state) : null;
		const saltEntityId = c.salt_entity || this._derivedEntities?.salt_entity;
		const saltAddEntityId = c.salt_add_entity || this._derivedEntities?.salt_add_entity || null;
		const tdsEntityId = c.tds_entity || this._derivedEntities?.tds_entity;
		const sanitizerModeEntityId = c.sanitizer_mode_entity || this._derivedEntities?.sanitizer_mode_entity || null;
		const sanitizerProductEntityId = c.sanitizer_product_entity || this._derivedEntities?.sanitizer_product_entity || null;
		const sanitizerModeRaw = sanitizerModeEntityId ? (h.states[sanitizerModeEntityId]?.state || null) : null;
		const sanitizerProductRaw = sanitizerProductEntityId ? (h.states[sanitizerProductEntityId]?.state || null) : null;
		const sanitizerMode = (sanitizerModeRaw && ["chlorine", "saltwater", "mixed"].includes(String(sanitizerModeRaw)))
			? String(sanitizerModeRaw)
			: null;
		const sanitizerModeLabel = sanitizerMode ? this._sanitizerModeLabel(sanitizerMode) : null;
		const sanitizerProduct = sanitizerProductRaw ? String(sanitizerProductRaw).toLowerCase() : null;
		const sanitizerProductLabel = sanitizerProduct ? this._sanitizerProductLabel(sanitizerProduct) : null;
		const waterSafetyRiskEntityId = c.water_safety_risk_entity || this._derivedEntities?.water_safety_risk_entity || null;
		const waterSafetyStatusEntityId = c.water_safety_status_entity || this._derivedEntities?.water_safety_status_entity || null;
		const waterSafetyReasonEntityId = c.water_safety_reason_entity || this._derivedEntities?.water_safety_reason_entity || null;
		const waterSafetyOrpWarningEntityId = c.water_safety_orp_warning_entity || this._derivedEntities?.water_safety_orp_warning_entity || null;
		const waterSafetyOrpCriticalEntityId = c.water_safety_orp_critical_entity || this._derivedEntities?.water_safety_orp_critical_entity || null;
		const waterSafetyPhMinEntityId = c.water_safety_ph_min_entity || this._derivedEntities?.water_safety_ph_min_entity || null;
		const waterSafetyPhMaxEntityId = c.water_safety_ph_max_entity || this._derivedEntities?.water_safety_ph_max_entity || null;
		const waterSafetyRisk = waterSafetyRiskEntityId ? this._isOn(h.states[waterSafetyRiskEntityId]) : false;
		const waterSafetyStatus = waterSafetyStatusEntityId ? (h.states[waterSafetyStatusEntityId]?.state || null) : null;
		const waterSafetyReason = waterSafetyReasonEntityId ? (h.states[waterSafetyReasonEntityId]?.state || null) : null;
		const waterSafetyOrpWarning = waterSafetyOrpWarningEntityId ? this._num(h.states[waterSafetyOrpWarningEntityId]?.state) : null;
		const waterSafetyOrpCritical = waterSafetyOrpCriticalEntityId ? this._num(h.states[waterSafetyOrpCriticalEntityId]?.state) : null;
		const waterSafetyPhMin = waterSafetyPhMinEntityId ? this._num(h.states[waterSafetyPhMinEntityId]?.state) : null;
		const waterSafetyPhMax = waterSafetyPhMaxEntityId ? this._num(h.states[waterSafetyPhMaxEntityId]?.state) : null;
		const waterSafetyStatusLabel = this._waterSafetyStatusLabel(waterSafetyStatus);
		const waterSafetyReasonLabel = this._waterSafetyReasonLabel(waterSafetyReason);
		const salt = saltEntityId ? this._num(h.states[saltEntityId]?.state) : null;
		const saltAddStateObj = saltAddEntityId ? h.states[saltAddEntityId] : null;
		const saltAddNum = saltAddStateObj ? this._num(saltAddStateObj.state) : null;
		const saltAddUnit = saltAddStateObj?.attributes?.unit_of_measurement || 'g';
		const tds = tdsEntityId ? this._num(h.states[tdsEntityId]?.state) : null;
		const alkalinityEntityId = c.alkalinity_entity || this._derivedEntities?.alkalinity_entity || null;
		const alkalinityStatusEntityId = c.alkalinity_status_entity || this._derivedEntities?.alkalinity_status_entity || null;
		const alkalinityActionEntityId = c.alkalinity_action_entity || this._derivedEntities?.alkalinity_action_entity || null;
		const alkalinityTargetEntityId = c.alkalinity_target_entity || this._derivedEntities?.alkalinity_target_entity || null;
		const alkalinityTotalDoseEntityId = c.alkalinity_total_dose_entity || this._derivedEntities?.alkalinity_total_dose_entity || null;
		const alkalinityStepDoseEntityId = c.alkalinity_step_dose_entity || this._derivedEntities?.alkalinity_step_dose_entity || null;
		const alkalinityStepsEntityId = c.alkalinity_steps_entity || this._derivedEntities?.alkalinity_steps_entity || null;
		const alkalinityWaitEntityId = c.alkalinity_wait_entity || this._derivedEntities?.alkalinity_wait_entity || null;
		const alkalinityWaterChangeEntityId = c.alkalinity_water_change_entity || this._derivedEntities?.alkalinity_water_change_entity || null;
		const alkalinity = alkalinityEntityId ? this._num(h.states[alkalinityEntityId]?.state) : null;
		const alkalinityStatus = alkalinityStatusEntityId ? (h.states[alkalinityStatusEntityId]?.state || null) : null;
		const alkalinityStatusLabel = alkalinityStatus ? this._alkalinityStatusLabel(alkalinityStatus) : null;
		const alkalinityAction = alkalinityActionEntityId ? (h.states[alkalinityActionEntityId]?.state || null) : null;
		const alkalinityActionLabel = alkalinityAction ? this._alkalinityActionLabel(alkalinityAction) : null;
		const alkalinityTarget = alkalinityTargetEntityId ? this._num(h.states[alkalinityTargetEntityId]?.state) : null;
		const alkalinityTotalDose = alkalinityTotalDoseEntityId ? this._num(h.states[alkalinityTotalDoseEntityId]?.state) : null;
		const alkalinityStepDose = alkalinityStepDoseEntityId ? this._num(h.states[alkalinityStepDoseEntityId]?.state) : null;
		const alkalinitySteps = alkalinityStepsEntityId ? this._num(h.states[alkalinityStepsEntityId]?.state) : null;
		const alkalinityWait = alkalinityWaitEntityId ? this._num(h.states[alkalinityWaitEntityId]?.state) : null;
		const alkalinityWaterChangePercent = alkalinityWaterChangeEntityId ? this._num(h.states[alkalinityWaterChangeEntityId]?.state) : null;

		// TDS assessment and recommended water change: prefer backend-provided values (entities or attributes),
		// otherwise fall back to local computation.
		let tdsAssessment = null;
		let waterChangePercent = 0;
		let waterChangeLiters = null;

		const tdsAssessmentEntityId = c.tds_assessment_entity || this._derivedEntities?.tds_assessment_entity;
		const waterChangePercentEntityId = c.water_change_percent_entity || this._derivedEntities?.water_change_percent_entity;
		const waterChangeLitersEntityId = c.water_change_liters_entity || this._derivedEntities?.water_change_liters_entity;

		// 1) Try configured/derived backend sensors
		if (tdsAssessmentEntityId && h.states[tdsAssessmentEntityId]) {
			tdsAssessment = h.states[tdsAssessmentEntityId].state;
		}
		if (waterChangePercentEntityId && h.states[waterChangePercentEntityId]) {
			waterChangePercent = this._num(h.states[waterChangePercentEntityId].state) || 0;
		}
		if (waterChangeLitersEntityId && h.states[waterChangeLitersEntityId]) {
			waterChangeLiters = this._num(h.states[waterChangeLitersEntityId].state) || null;
		}

		// 2) Fallback: check attributes on the TDS sensor (common integration pattern)
		if ((tds == null || tdsAssessment == null) && tdsEntityId && h.states[tdsEntityId]) {
			const attrs = h.states[tdsEntityId].attributes || {};
			if (!tdsAssessment && attrs.assessment) tdsAssessment = attrs.assessment;
			if ((!waterChangePercent || waterChangePercent === 0) && attrs.recommended_water_change_percent) {
				waterChangePercent = this._num(attrs.recommended_water_change_percent) || 0;
			}
			if (!waterChangeLiters && attrs.recommended_water_change_liters) {
				waterChangeLiters = this._num(attrs.recommended_water_change_liters) || null;
			}
		}

		// 3) Final fallback: local heuristic based on numeric TDS value
		if ((tds != null) && (tdsAssessment == null) && (waterChangePercent === 0) && !waterChangeLiters) {
			if (tds <= 500) {
				tdsAssessment = 'Gut';
				waterChangePercent = 0;
			} else if (tds <= 1000) {
				tdsAssessment = 'Erhöht';
				waterChangePercent = 0;
			} else if (tds <= 1500) {
				tdsAssessment = 'Hoch';
				waterChangePercent = 20; // empfehlen 20% Wasser wechseln
			} else {
				tdsAssessment = 'Sehr hoch';
				waterChangePercent = 50; // empfehlen 50% Wasser wechseln
			}
			if (waterChangePercent > 0 && Number.isFinite(Number(c.pool_volume_l))) {
				waterChangeLiters = Math.round((Number(c.pool_volume_l) * waterChangePercent) / 100);
			}
		}

		// If percent provided but liters missing, compute liters if pool_volume_l set
		if ((waterChangePercent > 0) && (!waterChangeLiters) && Number.isFinite(Number(c.pool_volume_l))) {
			waterChangeLiters = Math.round((Number(c.pool_volume_l) * waterChangePercent) / 100);
		}
		
		const phPlusStateObj = c.ph_plus_entity ? h.states[c.ph_plus_entity] : null;
		const phPlusNum = phPlusStateObj ? this._num(phPlusStateObj.state) : null;
		const phPlusUnit = phPlusStateObj?.attributes?.unit_of_measurement || 'g';
		
		const phMinusStateObj = c.ph_minus_entity ? h.states[c.ph_minus_entity] : null;
		const phMinusNum = phMinusStateObj ? this._num(phMinusStateObj.state) : null;
		const phMinusUnit = phMinusStateObj?.attributes?.unit_of_measurement || 'g';
		
		const chlorDoseStateObj = c.chlor_dose_entity ? h.states[c.chlor_dose_entity] : null;
		const chlorDoseNum = chlorDoseStateObj ? this._num(chlorDoseStateObj.state) : null;
		const chlorDoseUnit = chlorDoseStateObj?.attributes?.unit_of_measurement || 'Messlöffel';

		const nextStartMins = c.next_start_entity ? this._num(h.states[c.next_start_entity]?.state) : null;
		const nextFilterMins = c.next_filter_in ? this._num(h.states[c.next_filter_in]?.state) : null;
		const nextEventStart = c.next_event_entity ? h.states[c.next_event_entity]?.state : null;
		const nextEventEnd = c.next_event_end_entity ? h.states[c.next_event_end_entity]?.state : null;
		const nextEventSummary = c.next_event_summary_entity ? h.states[c.next_event_summary_entity]?.state : null;
		const nextEventSummaryEntityId = c.next_event_summary_entity || null;
		const nextEventEndEntityId = c.next_event_end_entity || null;
		const eventRainProbabilityEntityId = c.event_rain_probability_entity || this._derivedEntities?.event_rain_probability_entity || null;
		const eventRainBlockedEntityId = c.event_rain_blocked_entity || this._derivedEntities?.event_rain_blocked_entity || null;
		const eventRainProbability = eventRainProbabilityEntityId ? this._num(h.states[eventRainProbabilityEntityId]?.state) : null;
		const eventRainBlocked = eventRainBlockedEntityId ? this._isOn(h.states[eventRainBlockedEntityId]) : false;
		const sensorHealthProblemEntityId = c.sensor_health_problem_entity || this._derivedEntities?.sensor_health_problem_entity || null;
		const sensorHealthStatusEntityId = c.sensor_health_status_entity || this._derivedEntities?.sensor_health_status_entity || null;
		const sensorHealthMessageEntityId = c.sensor_health_message_entity || this._derivedEntities?.sensor_health_message_entity || null;
		const sensorHealthEsp32EntityId = c.sensor_health_esp32_reachable_entity || this._derivedEntities?.sensor_health_esp32_reachable_entity || null;
		const sensorHealthWaterSensorEntityId = c.sensor_health_water_sensor_reachable_entity || this._derivedEntities?.sensor_health_water_sensor_reachable_entity || null;
		const sensorHealthProblem = sensorHealthProblemEntityId ? this._isOn(h.states[sensorHealthProblemEntityId]) : false;
		const sensorHealthStatus = sensorHealthStatusEntityId ? (h.states[sensorHealthStatusEntityId]?.state || null) : null;
		const sensorHealthMessage = sensorHealthMessageEntityId ? (h.states[sensorHealthMessageEntityId]?.state || null) : null;
		const sensorHealthLabel = this._sensorHealthLabel(sensorHealthMessage || sensorHealthStatus, sensorHealthProblem);
		const sensorHealthMoreInfoEntityId = sensorHealthProblemEntityId || sensorHealthMessageEntityId || sensorHealthStatusEntityId || sensorHealthWaterSensorEntityId || sensorHealthEsp32EntityId || null;

		const dialAngle = this._calcDial(current ?? tc.min_temp, tc.min_temp, tc.max_temp);
		const targetAngle = this._calcDial(targetBase ?? current ?? tc.min_temp, tc.min_temp, tc.max_temp);
		const effectiveTargetAngle = this._calcDial(targetEffective ?? targetBase ?? current ?? tc.min_temp, tc.min_temp, tc.max_temp);

		const bathingEta = bathingState.eta;
		const filterEta = filterState.eta;
		const chlorEta = chlorState.eta;
		const pauseEta = pauseState.eta;
		const frostEta = frostState?.eta;
		// Dauer: bevorzugt vom Timer-Sensor (duration_minutes), sonst ggf. alte Duration-Entities, sonst DEFAULTS.
		const bathingMaxMins = this._num(bathingState.duration_minutes) ?? (c.bathing_duration_entity ? this._num(h.states[c.bathing_duration_entity]?.state) : null);
		const filterMaxMins = this._num(filterState.duration_minutes) ?? (c.filter_duration_entity ? this._num(h.states[c.filter_duration_entity]?.state) : null);
		const chlorMaxMins = this._num(chlorState.duration_minutes) ?? (c.chlorine_duration_entity ? this._num(h.states[c.chlorine_duration_entity]?.state) : null);
		const pauseMaxMins = this._num(pauseState.duration_minutes) ?? (c.pause_duration_entity ? this._num(h.states[c.pause_duration_entity]?.state) : null);
		const frostMaxMins = this._num(frostState?.duration_minutes) ?? null;
		// Progress = verbleibender Anteil
		const bathingProgress = bathingEta != null ? this._clamp(bathingEta / (bathingMaxMins || bathingEta || c.bathing_max_mins), 0, 1) : 0;
		const filterProgress = filterEta != null ? this._clamp(filterEta / (filterMaxMins || filterEta || c.filter_max_mins), 0, 1) : 0;
		const chlorProgress = chlorEta != null ? this._clamp(chlorEta / (chlorMaxMins || chlorEta || c.chlor_max_mins), 0, 1) : 0;
		const pauseProgress = pauseEta != null ? this._clamp(pauseEta / (pauseMaxMins || pauseEta || c.pause_max_mins), 0, 1) : 0;
		const frostProgress = frostEta != null ? this._clamp(frostEta / (frostMaxMins || frostEta || 1), 0, 1) : 0;

		const pillClass = maintenanceActive ? "active" : (bathingState.active || filterState.active || chlorState.active) ? "active" : pauseState.active ? "warn" : frost ? "on" : "";
		const statusText = this._getStatusText(hvac, hvacAction, maintenanceActive, bathingState.active, filterState.active, chlorState.active, pauseState.active);

		return {
			// Entity IDs (for HA more-info popups)
			climateEntityId: climate?.entity_id || c.climate_entity,
			targetBaseEntityId,
			targetEffectiveEntityId,
			targetOffsetEntityId,
			dynamicTargetProfileEntityId,
			maintenanceEntityId: maintenanceEntityId,
			awayEntityId: awayEntityId,
			awayStartButtonEntityId,
			awayStopButtonEntityId,
			powerSavingActiveEntityId,
			powerSavingAvailableEntityId,
			heatReasonEntityId: heatReasonEntityId,
			runReasonEntityId: runReasonEntityId,
			runCreditSourceEntityId,
			runCreditMinutesEntityId,
			filterCreditMinutesEntityId,
			filterMissingMinutesEntityId,
			frostCreditMinutesEntityId,
			frostCreditShiftMinutesEntityId,
			sanitizerModeEntityId,
			mainSwitchOnEntityId,
			pumpSwitchOnEntityId,
			auxHeatingSwitchOnEntityId,
			phEntityId: c.ph_entity || null,
			chlorEntityId: c.chlorine_value_entity || null,
			sanitizerProductEntityId,
			saltEntityId: saltEntityId || null,
			saltAddEntityId: saltAddEntityId,
			tdsEntityId: tdsEntityId || null,
			alkalinityEntityId,
			alkalinityStatusEntityId,
			alkalinityActionEntityId,
			alkalinityTargetEntityId,
			alkalinityTotalDoseEntityId,
			alkalinityStepDoseEntityId,
			alkalinityStepsEntityId,
			alkalinityWaitEntityId,
			alkalinityWaterChangeEntityId,
			waterSafetyRiskEntityId,
			waterSafetyStatusEntityId,
			waterSafetyReasonEntityId,
			frostEntityId: c.frost_entity || null,
			quietEntityId: c.quiet_entity || null,
			pvAllowsEntityId: c.pv_entity || null,
			pvPowerEntityId: pvPowerEntityId,
			outdoorTempEntityId,
			nextFrostMinsEntityId,
			mainPowerEntityId: mainPowerEntityId,
			auxPowerEntityId: auxPowerEntityId,
			eventRainProbabilityEntityId,
			eventRainBlockedEntityId,
			sensorHealthProblemEntityId,
			sensorHealthStatusEntityId,
			sensorHealthMessageEntityId,
			sensorHealthEsp32EntityId,
			sensorHealthWaterSensorEntityId,
			sensorHealthMoreInfoEntityId,
			shouldMainOnEntityId,
			shouldPumpOnEntityId,
			shouldAuxOnEntityId,
			powerEntityId: c.power_entity || null,
			powerMoreInfoEntityId,
			phPlusEntityId: c.ph_plus_entity || null,
			phMinusEntityId: c.ph_minus_entity || null,
			chlorDoseEntityId: c.chlor_dose_entity || null,
			waterChangePercentEntityId,
			waterChangeLitersEntityId,
			tdsAssessmentEntityId: tdsAssessmentEntityId || null,

			maintenanceActive,
			awayActive,
			powerSavingActive,
			powerSavingAvailable,
			powerSavingStage,
			heatReason,
			runReason,
			runCreditSource,
			runCreditMinutes,
			filterCreditMinutes,
			filterMissingMinutes,
			frostCreditMinutes,
			frostCreditShiftMinutes,
			mainSwitchOn,
			pumpSwitchOn,
			auxHeatingSwitchOn,
			shouldMainOn,
			shouldPumpOn,
			shouldAuxOn,
			poolVisualOn,
			current,
			target: targetBase,
			targetBase,
			targetEffective,
			targetOffset,
			dynamicTargetProfile,
			hvac, hvacAction, climateOff, auxOn,
			bathingState, filterState, chlorState, pauseState,
			frost, quiet, pvAllows,
			outdoorTemp,
			nextFrostMins,
			mainPower, auxPower, powerVal,
			displayPower, powerTooltip,
			ph, chlor, salt, saltAddNum, saltAddUnit, tds,
			alkalinity,
			alkalinityStatus,
			alkalinityStatusLabel,
			alkalinityAction,
			alkalinityActionLabel,
			alkalinityTarget,
			alkalinityTotalDose,
			alkalinityStepDose,
			alkalinitySteps,
			alkalinityWait,
			alkalinityWaterChangePercent,
			sanitizerMode,
			sanitizerModeLabel,
			sanitizerProduct,
			sanitizerProductLabel,
			waterSafetyRisk,
			waterSafetyStatus,
			waterSafetyReason,
			waterSafetyOrpWarning,
			waterSafetyOrpCritical,
			waterSafetyPhMin,
			waterSafetyPhMax,
			waterSafetyStatusLabel,
			waterSafetyReasonLabel,
			tdsAssessment, waterChangePercent, waterChangeLiters,
			phPlusNum, phPlusUnit, phMinusNum, phMinusUnit, chlorDoseNum, chlorDoseUnit,
			nextStartMins, nextFilterMins, nextEventStart, nextEventEnd, nextEventSummary,
			eventRainProbability, eventRainBlocked,
			sensorHealthProblem,
			sensorHealthStatus,
			sensorHealthMessage,
			sensorHealthLabel,
			nextStartMinsEntityId: c.next_start_entity || null,
			nextFilterMinsEntityId: c.next_filter_in || null,
			nextEventEntityId: c.next_event_entity || null,
			nextEventSummaryEntityId,
			nextEventEndEntityId,
			effectiveMinTemp: tc.min_temp,
			effectiveMaxTemp: tc.max_temp,
			effectiveStep: tc.step,
			dialAngle, targetAngle, effectiveTargetAngle,
			bathingEta, filterEta, chlorEta, pauseEta, frostEta,
			bathingMaxMins, filterMaxMins, chlorMaxMins, pauseMaxMins, frostMaxMins,
			bathingProgress, filterProgress, chlorProgress, pauseProgress, frostProgress,
			frostState,
			pillClass, statusText
		};
	}

	_effectiveTempConfig() {
		const c = this._config || DEFAULTS;
		const climateEntityId = this._renderData?.climateEntityId || c.climate_entity || this._derivedEntities?.climate_entity;
		const climate = climateEntityId ? this._hass?.states?.[climateEntityId] : null;
		const a = climate?.attributes || {};
		const min_temp = this._num(a.min_temp) ?? Number(c.min_temp);
		const max_temp = this._num(a.max_temp) ?? Number(c.max_temp);
		const step = (
			this._num(a.target_temp_step) ??
			this._num(a.target_temperature_step) ??
			Number(c.step || 0.5)
		);
		return {
			min_temp: Number.isFinite(min_temp) ? min_temp : Number(DEFAULTS.min_temp),
			max_temp: Number.isFinite(max_temp) ? max_temp : Number(DEFAULTS.max_temp),
			step: Number.isFinite(step) && step > 0 ? step : Number(DEFAULTS.step),
		};
	}

	// ========================================
	// MODULAR: Styles
	// ========================================
	_getStyles() {
		return `<style>
			:host {
				display: block;
				--pc-surface: var(--ha-card-background, var(--card-background-color, #fff));
				--pc-border: var(--divider-color, #d0d7de);
				--pc-muted: var(--secondary-text-color, #666);
			}
			.hidden { display: none !important; }
			[data-more-info] { cursor: pointer; }
			ha-card { padding: 16px; background: var(--pc-surface); color: var(--primary-text-color); container-type: inline-size; }
			* { box-sizing: border-box; }
			.block-loading { display: grid; gap: 10px; margin-top: 8px; }
			.loading-line { height: 12px; border-radius: 999px; background: linear-gradient(90deg, color-mix(in srgb, var(--pc-border) 75%, transparent 25%) 20%, color-mix(in srgb, var(--pc-border) 45%, transparent 55%) 50%, color-mix(in srgb, var(--pc-border) 75%, transparent 25%) 80%); background-size: 250% 100%; animation: pc-loading 1.1s linear infinite; }
			.loading-line.w70 { width: 70%; }
			.loading-line.w60 { width: 60%; }
			.loading-line.w50 { width: 50%; }
			@keyframes pc-loading { 0% { background-position: 100% 0; } 100% { background-position: -100% 0; } }
			.header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; font-family: "Montserrat", "Segoe UI", sans-serif; }
			.header-actions { display: flex; align-items: center; gap: 10px; }
			.header-actions .action-btn { padding: 8px 10px; font-size: 12px; }
			.title { font-size: 18px; font-weight: 600; letter-spacing: 0.3px; }
			.maintenance-mode { border: 1px solid #f3c2a2; border-radius: 12px; padding: 12px 14px; background: color-mix(in srgb, var(--pc-surface) 90%, #f3c2a2 10%); margin: 0 0 12px 0; }
			.maintenance-mode-title { font-weight: 700; color: #c0392b; }
			.maintenance-mode-text { margin-top: 4px; color: #8a3b32; font-weight: 500; }
			.pill { padding: 4px 10px; border-radius: 999px; font-size: 12px; font-weight: 600; text-transform: uppercase; background: color-mix(in srgb, var(--pc-surface) 85%, var(--pc-border) 15%); color: var(--primary-text-color); }
			.pill.on { background: #d0f0d0; color: #0f6b2f; }
			.pill.warn { background: #ffe5d5; color: #b44; }
			.pill.active { background: #8a3b32; color: #fff; }
			
			.content-grid { display: grid; grid-template-columns: 1fr; gap: 20px; }
			/* Fallback (viewport-basiert), falls Container Queries fehlen */
			@media (min-width: 501px) { .content-grid { grid-template-columns: 1fr 1fr; } }
			/* Card-basiert (Home Assistant Layout): reagiert auf Kartenbreite, nicht Viewport */
			@container (min-width: 520px) { .content-grid { grid-template-columns: 1fr 1fr; } }
			@container (min-width: 850px) {
				.content-grid { grid-template-columns: 1.35fr 0.65fr; gap: 24px; }
				.dial { max-width: 380px; }
				/* right-column removed: layout now single-column or controlled by content-grid */
			}
			
			.dial-container { display: grid; place-items: center; }
			.dial { position: relative; aspect-ratio: 1 / 1; width: 100%; max-width: 280px; display: grid; place-items: center; }
			.dial.disabled { opacity: 0.6; }
			.ring { width: 100%; height: 100%; border-radius: 50%; position: relative; display: grid; place-items: center; padding: 20px; }
			
			/* SVG Ring */
			.ring-svg { position: absolute; width: 100%; height: 100%; }
			.ring-track { fill: none; stroke: color-mix(in srgb, var(--pc-border) 70%, transparent 30%); stroke-width: 8; stroke-linecap: round; }
			.ring-progress { fill: none; stroke: var(--accent, #8a3b32); stroke-width: 8; stroke-linecap: round; }
			.ring-target { fill: none; stroke: var(--target-accent, rgba(138,59,50,0.3)); stroke-width: 8; stroke-linecap: round; }
			.ring-effective { fill: none; stroke: var(--effective-accent, rgba(138,59,50,0.65)); stroke-width: 6; stroke-linecap: round; }
			.ring-highlight { fill: none; stroke: var(--accent, #8a3b32); stroke-width: 10; stroke-linecap: round; opacity: 0.4; }
			.ring-dot-current { fill: var(--accent, #8a3b32); }
			.ring-dot-target { fill: var(--pc-surface); stroke: var(--pc-border); stroke-width: 2; cursor: grab; pointer-events: all; }
			.ring-dot-target:active { cursor: grabbing; }
			.ring-dot-effective { fill: var(--effective-accent, rgba(138,59,50,0.65)); stroke: var(--pc-surface); stroke-width: 1; cursor: help; pointer-events: all; }
			
			.ring::after { content: ""; width: 100%; height: 100%; border-radius: 50%; background: radial-gradient(circle at 50% 50%, var(--pc-surface) 68%, transparent 69%); }
			
			/* Power badge: keep inside ring (avoid overlapping arc on small screens) */
			.power-top { position: absolute; top: 10%; left: 50%; transform: translateX(-50%); z-index: 2; }
			.power-pill { display: inline-flex; align-items: center; gap: 6px; padding: 2px 8px; border-radius: 999px; font-size: 11px; font-weight: 700; background: color-mix(in srgb, var(--pc-surface) 92%, transparent 8%); border: 1px solid var(--pc-border); color: var(--primary-text-color); }
			.status-icons { position: absolute; top: 22%; left: 50%; transform: translateX(-50%); display: flex; gap: 12px; align-items: center; z-index: 1; }
			.status-icon { width: 32px; height: 32px; border-radius: 50%; background: color-mix(in srgb, var(--pc-surface) 85%, var(--pc-border) 15%); display: grid; place-items: center; border: 2px solid var(--pc-border); opacity: 0.35; transition: all 200ms ease; }
			.status-icon.active { background: #8a3b32; color: #fff; border-color: #8a3b32; opacity: 1; box-shadow: 0 2px 8px rgba(138,59,50,0.3); }
			.status-icon.stage1.active { background: #2a7fdb; border-color: #2a7fdb; box-shadow: 0 2px 8px rgba(42,127,219,0.3); }
			.status-icon.stage2.active { background: #27ae60; border-color: #27ae60; box-shadow: 0 2px 8px rgba(39,174,96,0.3); }
			.status-icon.frost.active { background: #2a7fdb; border-color: #2a7fdb; box-shadow: 0 2px 8px rgba(42,127,219,0.3); }
			.status-icon.rain.active { background: #2a7fdb; border-color: #2a7fdb; box-shadow: 0 2px 8px rgba(42,127,219,0.3); }
			.status-icon.warn.active { background: #c0392b; border-color: #c0392b; box-shadow: 0 2px 8px rgba(192,57,43,0.3); }
			.status-icon ha-icon { --mdc-icon-size: 18px; }
			
			.dial-core { position: absolute; top: 57.5%; left: 50%; transform: translate(-50%, -50%); display: grid; gap: 6px; place-items: center; text-align: center; z-index: 1; }
			.temp-current { font-size: 42px; font-weight: 700; line-height: 1; }
			.divider { width: 80px; height: 2px; background: var(--pc-border); margin: 4px 0; }
			.temp-target-row { display: grid; grid-template-columns: 1fr auto 1fr; column-gap: 10px; align-items: center; width: 160px; font-size: 16px; color: var(--secondary-text-color); }
			.temp-target-left { justify-self: start; display: grid; grid-template-rows: auto auto; row-gap: 2px; align-items: start; text-align: left; line-height: 1.05; }
			.temp-target-mid { justify-self: center; display: grid; place-items: center; opacity: 0.9; }
			.temp-target-right { justify-self: end; }
			.temp-target-left, .temp-target-right { font-weight: 600; white-space: nowrap; }
			.target-main { font-weight: 700; }
			.target-offset { font-size: 11px; font-weight: 600; color: var(--offset-accent, #8a3b32); }
			.temp-target-row ha-icon { --mdc-icon-size: 18px; }

			.switch-icons-row { display: flex; gap: 10px; align-items: center; justify-content: center; margin-top: 6px; }
			.switch-icon { width: 26px; height: 26px; border-radius: 50%; background: color-mix(in srgb, var(--pc-surface) 85%, var(--pc-border) 15%); display: grid; place-items: center; border: 2px solid var(--pc-border); opacity: 0.45; transition: all 200ms ease; }
			.switch-icon.active { background: var(--accent, #8a3b32); color: #fff; border-color: var(--accent, #8a3b32); opacity: 1; box-shadow: 0 2px 8px rgba(0,0,0,0.12); }
			.switch-icon ha-icon { --mdc-icon-size: 16px; }
			
			[data-role="pc-dial-timer-host"] { position: absolute; left: 50%; bottom: 8%; transform: translateX(-50%); width: 40%; max-width: 134px; z-index: 2; pointer-events: none; }
			[data-role="pc-power-saving-reason"] { position: absolute; left: 50%; bottom: 1.5%; transform: translateX(-50%); width: 74%; max-width: 240px; z-index: 2; text-align: center; margin-top: 0; line-height: 1.15; }
			.dial-timer { position: relative; margin: 0; width: 100%; z-index: 1; }
			.dial-timer.idle .timer-bar,
			.dial-timer.idle .timer-text { visibility: hidden; }
			.timer-bar { height: 4px; background: color-mix(in srgb, var(--pc-border) 70%, transparent 30%); border-radius: 999px; overflow: hidden; position: relative; }
			.timer-fill { height: 100%; border-radius: inherit; transition: width 300ms ease; }
			.timer-text { font-size: 11px; color: var(--pc-muted); margin-top: 2px; text-align: center; }
			.credit-row { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; margin-top: 10px; }
			.credit-pill { padding: 4px 8px; border-radius: 999px; font-size: 11px; font-weight: 700; color: var(--primary-text-color); background: color-mix(in srgb, var(--pc-surface) 92%, var(--pc-border) 8%); border: 1px solid var(--pc-border); }

			/* right-column styles removed (no dedicated right column in markup) */
			
			.action-buttons { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; margin-top: 12px; max-width: 300px; }
			.action-btn { min-height: 42px; padding: 9px 10px; border-radius: 10px; border: 2px solid var(--pc-border); background: var(--pc-surface); cursor: pointer; transition: all 150ms ease; font-weight: 600; display: flex; align-items: center; justify-content: center; gap: 8px; }
			.action-btn:hover { box-shadow: 0 4px 12px rgba(0,0,0,0.1); transform: translateY(-1px); border-color: #8a3b32; }
			.action-btn.active { background: #8a3b32; color: #fff; border-color: #8a3b32; }
			.action-btn.power-saving.active { background: #27ae60; border-color: #27ae60; }
			.action-btn.maintenance.active { background: #c0392b; border-color: #c0392b; }
			.action-btn.away.active { background: #6c5ce7; border-color: #6c5ce7; }
			.action-btn.filter.active { background: #2a7fdb; border-color: #2a7fdb; }
			.action-btn.chlorine.active { background: #27ae60; border-color: #27ae60; }
			.action-btn.aux.active { background: #c0392b; border-color: #c0392b; }
			.action-btn.dynamic-target.active { background: #1f8e7a; border-color: #1f8e7a; }
			.action-btn:disabled { opacity: 0.45; cursor: not-allowed; box-shadow: none; transform: none; border-color: var(--pc-border); }
			.action-btn:disabled:hover { box-shadow: none; transform: none; border-color: var(--pc-border); }
			.action-btn ha-icon { --mdc-icon-size: 20px; }
			
			.temp-controls { display: grid; grid-template-columns: repeat(2, 56px); gap: 12px; margin-top: 12px; }
			.temp-btn { height: 56px; border-radius: 50%; border: 2px solid var(--pc-border); background: var(--pc-surface); font-size: 24px; font-weight: 700; cursor: pointer; transition: all 150ms ease; }
			.temp-btn:hover { box-shadow: 0 6px 14px rgba(0,0,0,0.1); transform: scale(1.05); border-color: #8a3b32; }
			.temp-btn:disabled { opacity: 0.45; cursor: not-allowed; box-shadow: none; transform: none; border-color: var(--pc-border); }
			.temp-btn:disabled:hover { box-shadow: none; transform: none; border-color: var(--pc-border); }
			
			
			.quality { border: 1px solid var(--pc-border); border-radius: 12px; padding: 16px; background: var(--pc-surface); display: grid; gap: 20px; }
			.section-title { font-weight: 700; font-size: 14px; text-transform: uppercase; letter-spacing: 0.04em; color: var(--pc-muted); margin-bottom: 8px; }
			
			.scale-container { position: relative; }
			.scale-title-row { display: flex; align-items: baseline; gap: 8px; margin-bottom: 8px; }
			.scale-title { font-weight: 600; }
			.scale-value { font-weight: 700; color: var(--primary-text-color); }
			.scale-bar { height: 50px; border-radius: 10px; position: relative; overflow: visible; }
			.scale-marker-line { position: absolute; top: 0; bottom: 0; width: 2px; background: #0b132b; transform: translateX(-50%); z-index: 1; }
			.ph-bar { background: linear-gradient(90deg, #d7263d 0%, #e45a2a 7%, #fbb13c 14%, #f6d32b 21%, #8bd448 35%, #27ae60 50%, #1abc9c 65%, #1c9ed8 78%, #2a7fdb 85%, #5c4ac7 100%); }
			.chlor-bar { background: linear-gradient(90deg, #d7263d 0%, #d7263d 30%, #f5a524 45%, #1bbc63 60%, #1bbc63 80%, #f5a524 90%, #d7263d 100%); }
			.salt-bar { background: linear-gradient(90deg, #e6f7ff 0%, #7fd1ff 50%, #0a84ff 100%); }
			.tds-bar { background: linear-gradient(90deg, #2ecc71 0%, #f1c40f 50%, #e74c3c 100%); }
			.scale-tick { position: absolute; bottom: 0; width: 2px; background: rgba(255,255,255,0.4); height: 50%; pointer-events: none; }
			.scale-tick.major { height: 70%; background: rgba(255,255,255,0.6); width: 3px; }
			.scale-tick.minor { height: 30%; background: rgba(255,255,255,0.3); width: 1px; }
			
			.scale-labels { display: flex; justify-content: space-between; margin-top: 6px; font-size: 11px; color: var(--pc-muted); font-weight: 600; }
			/* Absolute-positioned labels (used for pH 0-14 to avoid 2-digit misalignment) */
			.scale-labels-abs { position: relative; height: 14px; margin-top: 6px; font-size: 11px; color: var(--pc-muted); font-weight: 600; }
			.scale-label-abs { position: absolute; bottom: 0; transform: translateX(-50%); white-space: nowrap; }
			.scale-label-abs.first { transform: translateX(0); }
			.scale-label-abs.last { transform: translateX(-100%); }
			.scale-threshold { position: absolute; top: 0; bottom: 0; width: 2px; transform: translateX(-50%); z-index: 2; pointer-events: none; }
			.scale-threshold.warning { background: #f9a825; }
			.scale-threshold.critical { background: #c62828; width: 3px; }
			.scale-threshold-legend { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 6px; font-size: 11px; font-weight: 700; }
			.scale-threshold-legend .warning { color: #a85d00; }
			.scale-threshold-legend .critical { color: #c62828; }
			/* Marker sollen im Balken sitzen (nicht über der Überschrift). */
			.scale-marker { position: absolute; top: 8px; transform: translateX(-50%); z-index: 1; }
			.marker-value { background: #0b132b; color: #fff; padding: 6px 10px; border-radius: 8px; font-weight: 700; font-size: 13px; white-space: nowrap; position: relative; }
			.marker-value::after { content: ""; position: absolute; bottom: -8px; left: 50%; transform: translateX(-50%); width: 0; height: 0; border-left: 5px solid transparent; border-right: 5px solid transparent; border-top: 10px solid #0b132b; }
			@container (max-width: 520px) {
				/* Schmal: Dial-UI leicht kompakter, Marker weiterhin im Balken. */
				.temp-current { font-size: 38px; }
				.status-icons { top: 22%; gap: 10px; }
				.power-top { top: 10%; }
				.power-pill { font-size: 10px; padding: 2px 7px; }
				.status-icon { width: 26px; height: 26px; }
				.status-icon ha-icon { --mdc-icon-size: 16px; }
				.dial-core { top: 59%; }
				[data-role="pc-dial-timer-host"] { bottom: 7%; width: 44%; max-width: 120px; }
				[data-role="pc-power-saving-reason"] { bottom: 1%; width: 78%; max-width: 220px; font-size: 10.5px; }
				.scale-marker { top: 6px; }
				.marker-value { padding: 5px 8px; font-size: 12px; }
				.marker-value::after { bottom: -7px; border-left-width: 4px; border-right-width: 4px; border-top-width: 9px; }
			}
			.info-badge { padding: 8px 12px; border-radius: 10px; background: color-mix(in srgb, var(--pc-surface) 85%, var(--pc-border) 15%); font-size: 13px; border: 1px solid var(--pc-border); font-weight: 500; }
			.info-badge.ok { background: color-mix(in srgb, var(--pc-surface) 82%, #2e7d32 18%); border-color: color-mix(in srgb, var(--pc-border) 45%, #2e7d32 55%); color: var(--primary-text-color); }
			.info-badge.water-safety.warning { background: color-mix(in srgb, var(--pc-surface) 82%, #f9a825 18%); border-color: color-mix(in srgb, var(--pc-border) 40%, #f9a825 60%); }
			.info-badge.water-safety.critical { background: color-mix(in srgb, var(--pc-surface) 82%, #c62828 18%); border-color: color-mix(in srgb, var(--pc-border) 40%, #c62828 60%); }
			
			.maintenance { border: 1px solid #f3c2a2; border-radius: 12px; padding: 16px; background: color-mix(in srgb, var(--pc-surface) 90%, #f3c2a2 10%); margin-top: 16px; }
			.maintenance .section-title { color: #c0392b; }
			.maintenance-items { display: grid; gap: 12px; margin-top: 12px; }
			.maintenance-item { display: flex; gap: 12px; align-items: center; padding: 12px; border-radius: 10px; background: var(--pc-surface); border: 1px solid #f3c2a2; }
			.maintenance-item.ok { background: color-mix(in srgb, var(--pc-surface) 88%, #2e7d32 12%); border-color: color-mix(in srgb, var(--pc-border) 35%, #2e7d32 65%); }
			.maintenance-item ha-icon { --mdc-icon-size: 24px; color: #c0392b; }
			.maintenance-item.ok ha-icon { color: #2e7d32; }
			.maintenance-item.water-safety.warning { background: color-mix(in srgb, var(--pc-surface) 86%, #f9a825 14%); border-color: color-mix(in srgb, var(--pc-border) 35%, #f9a825 65%); }
			.maintenance-item.water-safety.critical { background: color-mix(in srgb, var(--pc-surface) 86%, #c62828 14%); border-color: color-mix(in srgb, var(--pc-border) 35%, #c62828 65%); }
			.maintenance-item.water-safety.warning ha-icon, .maintenance-item.water-safety.warning .maintenance-label, .maintenance-item.water-safety.warning .maintenance-value { color: #b26a00; }
			.maintenance-item.water-safety.critical ha-icon, .maintenance-item.water-safety.critical .maintenance-label, .maintenance-item.water-safety.critical .maintenance-value { color: #c62828; }
			.maintenance-text { flex: 1; }
			.maintenance-label { font-weight: 600; color: #8a3b32; }
			.maintenance-value { font-size: 18px; font-weight: 700; color: #c0392b; margin-top: 2px; }
			.maintenance-item.ok .maintenance-label, .maintenance-item.ok .maintenance-value { color: #2e7d32; }
			
			.calendar { border: 1px solid var(--pc-border); border-radius: 12px; padding: 16px; background: var(--pc-surface); display: grid; gap: 10px; margin-top: 16px; }
			.event { padding: 10px 12px; border-radius: 10px; background: color-mix(in srgb, var(--pc-surface) 92%, var(--pc-border) 8%); border: 1px solid var(--pc-border); display: flex; justify-content: space-between; align-items: center; gap: 8px; }
			.event-title { font-weight: 500; }
			.event-time { color: var(--pc-muted); font-size: 13px; }
			
			.next-start { background: color-mix(in srgb, var(--pc-surface) 90%, #b8e3b8 10%); border: 1px solid #b8e3b8; padding: 12px; border-radius: 10px; margin-top: 16px; display: flex; justify-content: space-between; align-items: center; }
			.next-start-label { font-weight: 600; color: #0f6b2f; }
			.next-start-time { color: #0f6b2f; font-size: 14px; }

			/* Upcoming rows: align title | value like a table */
			.next-rows { display: grid; gap: 8px; }
			.next-row { display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 12px; }
			.next-row-title { font-weight: 700; }
			.next-row-value { color: var(--secondary-text-color); font-weight: 700; white-space: nowrap; }

			.pv-legend { display:flex; flex-wrap:wrap; gap:8px 12px; align-items:center; margin-top:10px; font-size:12px; color: var(--secondary-text-color); }
			.pv-legend-item { display:inline-flex; align-items:center; gap:6px; }
			.pv-legend-dot { width:14px; height:8px; border-radius:999px; display:inline-block; }
			.pv-legend-dot-pv-group { background:#2e7d32; }
			.pv-legend-dot-pool-load { background:#8a3b32; }
			.pv-legend-dot-house { background:#1e88e5; }
			.pv-legend-dot-surplus { background:#26a69a; }
			.pv-legend-dot-thresholds { background: repeating-linear-gradient(90deg, #2e7d32 0 6px, #6a1b9a 6px 12px); }
			.pv-legend-dot-zone-off { background: rgba(244,67,54,0.85); }
			.pv-legend-dot-zone-stage1 { background: rgba(255,193,7,0.9); }
			.pv-legend-dot-zone-stage2 { background: rgba(76,175,80,0.9); }
		</style>`;
	}

	// ========================================
	// MODULAR: Linke Spalte (Dial + Controls)
	// ========================================
	_formatCountdown(lang, mins) {
		const m0 = this._num(mins);
		if (m0 == null) return { text: "", title: "" };
		const m = Math.max(0, Math.round(m0));
		if (m <= 0) return { text: _t(lang, "ui.now_short"), title: "" };

		const inShort = _t(lang, "ui.in_short");
		const dShort = _t(lang, "ui.days_short");
		const hShort = _t(lang, "ui.hours_short");
		const minShort = _t(lang, "ui.minutes_short");

		const days = Math.floor(m / (24 * 60));
		const hours = Math.floor((m % (24 * 60)) / 60);
		const minutes = m % 60;

		let parts = [];
		if (days > 0) {
			parts.push(`${days} ${dShort}`);
			if (hours > 0) parts.push(`${hours} ${hShort}`);
		} else if (hours > 0) {
			parts.push(`${hours} ${hShort}`);
			// Show minutes only for shorter horizons to keep it readable.
			if (hours < 6 && minutes > 0) parts.push(`${minutes} ${minShort}`);
		} else {
			parts.push(`${minutes} ${minShort}`);
		}

		return { text: `${inShort} ${parts.join(" ")}`.trim(), title: this._absoluteTimeFromMinutes(m) };
	}

	_absoluteTimeFromMinutes(mins) {
		try {
			const m = this._num(mins);
			if (m == null || m <= 0) return "";
			const locale = this._hass?.locale?.language || this._hass?.language || undefined;
			const dt = new Date(Date.now() + Math.round(m) * 60000);
			if (Number.isNaN(dt.getTime())) return "";
			return dt.toLocaleString(locale, {
				weekday: "short",
				day: "2-digit",
				month: "2-digit",
				hour: "2-digit",
				minute: "2-digit",
			});
		} catch (_e) {
			return "";
		}
	}

	// ========================================
	// Block Renderers (single-block mode)
	// ========================================

	_renderControllerBlock(d, c) {
		const lang = _langFromHass(this._hass);
		const { disabled, showAwayButton, showPowerSavingButton, showAuxButton, showDynamicTargetButton } = this._getControllerViewFlags(d, c);
		const showBlueRiiotReadButton = Boolean(c.blueriiot_read_button);
		const powerSavingReasonText = this._powerSavingReasonText(d);
		const { finalBathDur, finalFilterDur, finalChlorDur, pauseDur } = this._getControllerDurations(d, c);
		const rainPct = Number.isFinite(Number(d.eventRainProbability)) ? Math.round(Number(d.eventRainProbability)) : 0;
		const rainTooltip = _t(lang, "tooltips.rain", { pct: rainPct });
		const rainInfo = _t(lang, "ui.event_rain_blocked", { pct: rainPct });
		const pvStageLabel = d.powerSavingActive
			? (d.powerSavingStage === 2
				? _t(lang, "ui.pv_stage2")
				: d.powerSavingStage === 1
					? _t(lang, "ui.pv_stage1")
					: _t(lang, "ui.pv_off"))
			: null;
		const pvTitle = d.powerSavingActive ? `${_t(lang, "ui.pv")}: ${pvStageLabel}` : _t(lang, "ui.pv");
		const pvClass = d.powerSavingActive
			? (d.powerSavingStage === 2 ? "active stage2" : d.powerSavingStage === 1 ? "active stage1" : "")
			: (d.pvAllows ? "active" : "");
		const accent = d.poolVisualOn ? "#c0392b" : "#9aa4ad";
		const targetAccent = d.poolVisualOn ? "#c0392b" : "#9aa4ad";
		const effectiveAccent = d.poolVisualOn ? "#8a3b32" : "#59636e";
		return `<div class="dial-container" data-role="pc-controller-root">
				<div class="dial ${disabled ? "disabled" : ""}" style="--accent:${accent}; --target-accent:${targetAccent}; --effective-accent:${effectiveAccent}; --offset-accent:${effectiveAccent}" data-dial data-role="pc-dial">
					<div class="ring">
						<div class="power-top" data-role="pc-power-top" ${d.powerTooltip ? `title="${d.powerTooltip}"` : ''} ${d.powerMoreInfoEntityId ? `data-more-info="${d.powerMoreInfoEntityId}"` : ''}>
							<span class="power-pill" data-role="pc-power-pill" style="${d.displayPower !== null ? "" : "display:none;"}">${d.displayPower !== null ? `${d.displayPower}W` : ""}</span>
						</div>
						<!-- SVG Ring mit 270° Arc (Öffnung bei 6 Uhr) -->
						<svg class="ring-svg" data-role="pc-ring-svg" viewBox="0 0 100 100">
							${this._renderDialSvgMarkup(d)}
						</svg>
						<div class="status-icons">
							<div class="status-icon frost ${d.frost ? "active" : ""}" data-role="pc-status-frost" title="${_t(lang, "ui.frost")}" ${(d.frostEntityId || d.runReasonEntityId) ? `data-more-info="${d.frostEntityId || d.runReasonEntityId}"` : ''}>
								<ha-icon icon="mdi:snowflake"></ha-icon>
							</div>
							<div class="status-icon ${d.quiet ? "active" : ""}" data-role="pc-status-quiet" title="${_t(lang, "ui.quiet")}" ${d.quietEntityId ? `data-more-info="${d.quietEntityId}"` : ''}>
								<ha-icon icon="mdi:power-sleep"></ha-icon>
							</div>
							<div class="status-icon ${pvClass}" data-role="pc-status-pv" title="${pvTitle}" ${(d.pvPowerEntityId || d.pvAllowsEntityId) ? `data-more-info="${d.pvPowerEntityId || d.pvAllowsEntityId}"` : ''}>
								<ha-icon icon="mdi:solar-power"></ha-icon>
							</div>
							<div class="status-icon rain ${d.eventRainBlocked ? "active" : ""}" data-role="pc-status-rain" title="${rainTooltip}" ${(d.eventRainBlockedEntityId || d.eventRainProbabilityEntityId) ? `data-more-info="${d.eventRainBlockedEntityId || d.eventRainProbabilityEntityId}"` : ''}>
								<ha-icon icon="mdi:weather-rainy"></ha-icon>
							</div>
							<div class="status-icon warn ${d.sensorHealthProblem ? "active" : ""}" data-role="pc-status-sensor-health" title="${d.sensorHealthLabel || _t(lang, "ui.sensor_health_ok")}" ${d.sensorHealthMoreInfoEntityId ? `data-more-info="${d.sensorHealthMoreInfoEntityId}"` : ''}>
								<ha-icon icon="mdi:access-point-network-off"></ha-icon>
							</div>
						</div>
					</div>
					<div class="dial-core">
						<div class="temp-current" data-role="pc-temp-current" ${d.climateEntityId ? `data-more-info="${d.climateEntityId}"` : ''}>${d.current != null ? d.current.toFixed(1) : "–"}<span style="font-size:0.55em">°C</span></div>
						<div class="divider"></div>
						<div class="temp-target-row">
							<span class="temp-target-left" data-role="pc-temp-target" ${d.climateEntityId ? `data-more-info="${d.climateEntityId}"` : ''}>${this._renderTargetWithOffset(d)}</span>
							<span class="temp-target-mid" data-role="pc-temp-mid">${this._renderStatusMidIcon(d)}</span>
							<span class="temp-target-right" data-role="pc-temp-outdoor" ${d.outdoorTempEntityId ? `data-more-info="${d.outdoorTempEntityId}"` : ''}>${d.outdoorTemp != null ? `${d.outdoorTemp.toFixed(1)}°C` : ''}</span>
						</div>
						<div class="switch-icons-row">
							<div class="switch-icon ${d.mainSwitchOn ? "active" : ""}" data-role="pc-switch-main" title="${_t(lang, "ui.main_switch")}" ${d.mainSwitchOnEntityId ? `data-more-info="${d.mainSwitchOnEntityId}"` : ""}>
								<ha-icon icon="mdi:power-plug"></ha-icon>
							</div>
							<div class="switch-icon ${d.pumpSwitchOn ? "active" : ""}" data-role="pc-switch-pump" title="${_t(lang, "ui.pump_switch")}" ${d.pumpSwitchOnEntityId ? `data-more-info="${d.pumpSwitchOnEntityId}"` : ""}>
								<ha-icon icon="mdi:pump"></ha-icon>
							</div>
							${showAuxButton ? `<div class="switch-icon ${d.auxHeatingSwitchOn ? "active" : ""}" data-role="pc-switch-aux" title="${_t(lang, "ui.aux_heater_switch")}" ${d.auxHeatingSwitchOnEntityId ? `data-more-info="${d.auxHeatingSwitchOnEntityId}"` : ""}>
								<ha-icon icon="mdi:fire"></ha-icon>
							</div>` : ''}
						</div>
					</div>
					<div data-role="pc-dial-timer-host">${this._renderDialTimer(d)}</div>
					<div class="timer-text" data-role="pc-power-saving-reason" style="font-weight:600; ${powerSavingReasonText ? "" : "display:none;"}" ${(d.powerSavingAvailableEntityId || d.runReasonEntityId || d.heatReasonEntityId) ? `data-more-info="${d.powerSavingAvailableEntityId || d.runReasonEntityId || d.heatReasonEntityId}"` : ""}>${powerSavingReasonText || ""}</div>
				</div>
				<div class="temp-controls">
					<button class="temp-btn" data-action="dec" ${disabled ? "disabled" : ""}>−</button>
					<button class="temp-btn" data-action="inc" ${disabled ? "disabled" : ""}>+</button>
				</div>
				<div class="action-buttons">
					${showPowerSavingButton ? `<button class="action-btn power-saving ${d.powerSavingActive ? "active" : ""}" data-action="power-saving-toggle" ${disabled ? "disabled" : ""} title="${d.powerSavingActive ? _t(lang, "tooltips.power_saving.active") : _t(lang, "tooltips.power_saving.inactive")}"><ha-icon icon="mdi:leaf"></ha-icon><span>${_t(lang, "actions.power_saving")}</span></button>` : ""}
					${showAwayButton ? `<button class="action-btn away ${d.awayActive ? "active" : ""}" data-action="away-toggle" ${disabled ? "disabled" : ""} title="${d.awayActive ? _t(lang, "tooltips.away.active") : _t(lang, "tooltips.away.inactive")}"><ha-icon icon="mdi:home-export-outline"></ha-icon><span>${_t(lang, "actions.away")}</span></button>` : ""}
					${showBlueRiiotReadButton ? `<button class="action-btn ${d.blueriiotReadPending ? "active" : ""}" data-action="blueriiot-read" ${disabled ? "disabled" : ""} title="${_t(lang, "tooltips.read_blueriiot")}"><ha-icon icon="mdi:bluetooth-connect"></ha-icon><span>${_t(lang, "actions.read_blueriiot")}</span></button>` : ""}
					<button class="action-btn ${d.bathingState.active ? "active" : ""}" data-mode="bathing" data-duration="${finalBathDur}" data-start="${c.bathing_start || ""}" data-stop="${c.bathing_stop || ""}" data-active="${d.bathingState.active}" ${disabled ? "disabled" : ""} title="${d.bathingState.active ? _t(lang, 'tooltips.bathing.active', { mins: (d.bathingEta != null ? d.bathingEta : finalBathDur) }) : _t(lang, 'tooltips.bathing.inactive', { mins: finalBathDur })}">
						<ha-icon icon="mdi:pool"></ha-icon><span>${_t(lang, "actions.bathing")}</span>
					</button>
					<button class="action-btn filter ${d.filterState.active ? "active" : ""}" data-mode="filter" data-duration="${finalFilterDur}" data-start="${c.filter_start || ""}" data-stop="${c.filter_stop || ""}" data-active="${d.filterState.active}" ${disabled ? "disabled" : ""} title="${d.filterState.active ? _t(lang, 'tooltips.filter.active', { mins: (d.filterEta != null ? d.filterEta : finalFilterDur) }) : _t(lang, 'tooltips.filter.inactive', { mins: finalFilterDur })}">
						<ha-icon icon="mdi:rotate-right"></ha-icon><span>${_t(lang, "actions.filter")}</span>
					</button>
					<button class="action-btn chlorine ${d.chlorState.active ? "active" : ""}" data-mode="chlorine" data-duration="${finalChlorDur}" data-start="${c.chlorine_start || ""}" data-stop="${c.chlorine_stop || ""}" data-active="${d.chlorState.active}" ${disabled ? "disabled" : ""} title="${d.chlorState.active ? _t(lang, 'tooltips.chlorine.active', { mins: (d.chlorEta != null ? d.chlorEta : finalChlorDur) }) : _t(lang, 'tooltips.chlorine.inactive', { mins: finalChlorDur })}">
						<ha-icon icon="mdi:fan"></ha-icon><span>${_t(lang, "actions.chlorine")}</span>
					</button>
					<button class="action-btn ${d.pauseState.active ? "active" : ""}" data-mode="pause" data-duration="${pauseDur}" data-start="${c.pause_start || ""}" data-stop="${c.pause_stop || ""}" data-active="${d.pauseState.active}" ${disabled ? "disabled" : ""} title="${d.pauseState.active ? _t(lang, 'tooltips.pause.active', { mins: (d.pauseEta != null ? d.pauseEta : pauseDur) }) : _t(lang, 'tooltips.pause.inactive', { mins: pauseDur })}">
						<ha-icon icon="mdi:pause-circle"></ha-icon><span>${_t(lang, "actions.pause")}</span>
					</button>
					${showAuxButton ? `<button class="action-btn aux ${d.auxOn ? "active" : ""}" data-action="aux-toggle" ${disabled ? "disabled" : ""} title="${d.auxOn ? _t(lang, 'tooltips.aux.active') : _t(lang, 'tooltips.aux.inactive')}"><ha-icon icon="mdi:fire"></ha-icon><span>${_t(lang, "ui.additional_heater")}</span></button>` : ""}
					${showDynamicTargetButton ? `<button class="action-btn dynamic-target ${this._isDynamicTargetActive(d.dynamicTargetProfile) ? "active" : ""}" data-action="dynamic-target-toggle" ${disabled ? "disabled" : ""} title="${this._isDynamicTargetActive(d.dynamicTargetProfile) ? _t(lang, 'tooltips.dynamic_target.active') : _t(lang, 'tooltips.dynamic_target.inactive')}"><ha-icon icon="mdi:thermometer-auto"></ha-icon><span>${_t(lang, "actions.dynamic_target")}</span></button>` : ""}
				</div>
			</div>`;
	}

	_renderWaterqualityBlock(d, c) {
		const lang = _langFromHass(this._hass);
		const phValueText = d.ph != null ? `${d.ph.toFixed(2)}` : "–";
		const chlorValueText = d.chlor != null ? `${d.chlor.toFixed(0)} mV` : "–";
		const saltValueText = d.salt != null ? `${d.salt.toFixed(2)} g/L (${(d.salt * 0.1).toFixed(2)}%)` : "–";
		const tdsValueText = d.tds != null ? `${d.tds.toFixed(0)} ppm` : "–";
		const alkValueText = d.alkalinity != null
			? `${d.alkalinity.toFixed(0)} ppm${d.alkalinityStatusLabel ? ` · ${d.alkalinityStatusLabel}` : ""}`
			: "–";
		const settings = this._getWaterqualitySettings(d, c);
		const phScale = this._renderWaterqualityScale({
			entityId: d.phEntityId,
			title: _t(lang, "ui.ph"),
			value: d.ph,
			valueText: phValueText,
			wrapRole: "pc-wq-ph-wrap",
			markerRole: "pc-wq-ph-marker",
			valueRole: "pc-wq-ph-value",
			barClass: "ph-bar",
			min: settings.phMin,
			max: settings.phMax,
			decimals: 1,
			thresholds: [
				{ value: settings.phWarningMin, kind: "warning", label: _t(lang, "ui.ph_warning_lower") },
				{ value: settings.phWarningMax, kind: "warning", label: _t(lang, "ui.ph_warning_upper") },
			],
		});
		const orpScale = this._renderWaterqualityScale({
			entityId: d.chlorEntityId,
			title: _t(lang, "ui.chlorine"),
			value: d.chlor,
			valueText: chlorValueText,
			wrapRole: "pc-wq-chlor-wrap",
			markerRole: "pc-wq-chlor-marker",
			valueRole: "pc-wq-chlor-value",
			barClass: "chlor-bar",
			barStyle: `background: ${this._getOrpGradient(settings.orpMin, settings.orpMax, settings.orpCritical, settings.orpWarning)};`,
			min: settings.orpMin,
			max: settings.orpMax,
			thresholds: [
				{ value: settings.orpCritical, kind: "critical", label: _t(lang, "ui.critical_short") },
				{ value: settings.orpWarning, kind: "warning", label: _t(lang, "ui.warning_short") },
			],
		});
		const hintsHtml = this._renderWaterqualityHints(d, c, lang);
		return `<div class="quality" data-role="pc-waterquality-root">
				${d.sanitizerModeLabel ? `<div class="info-badge" data-role="pc-wq-sanitizer" ${(d.sanitizerProductEntityId || d.sanitizerModeEntityId) ? `data-more-info="${d.sanitizerProductEntityId || d.sanitizerModeEntityId}"` : ''}>${_t(lang, "ui.sanitizer")}: ${d.sanitizerModeLabel}${d.sanitizerProductLabel ? ` · ${_t(lang, "ui.sanitizer_product")}: ${d.sanitizerProductLabel}` : ""}</div>` : ""}
				${settings.showPh ? phScale : ""}
				${settings.showOrp ? orpScale : ""}
				
				${settings.showSalt ? `
				<div class="scale-container" ${d.saltEntityId ? `data-more-info="${d.saltEntityId}"` : ''}>
					<div class="scale-title-row" title="${saltValueText}">
						<div class="scale-title">${_t(lang, "ui.salt")}</div>
						<div class="scale-value" data-role="pc-wq-salt-value">${saltValueText}</div>
					</div>
					<div style="position: relative;" data-role="pc-wq-salt-wrap" title="${saltValueText}">
						<div class="scale-marker-line" data-role="pc-wq-salt-marker" style="left: ${this._pct(d.salt, 0, 10)}%"></div>
						<div class="scale-bar salt-bar">
							${[0,2.5,5,7.5,10].map((n, i) => `<div class="scale-tick major" style="left: ${(i / 4) * 100}%"></div>`).join("")}
						</div>
					</div>
					<div class="scale-labels">
						<span>0</span><span>2.5</span><span>5</span><span>7.5</span><span>10</span>
					</div>
					<div class="scale-labels" style="margin-top:6px; font-size:11px; color:#666;">
						<span>0%</span><span>0.25%</span><span>0.50%</span><span>0.75%</span><span>1.00%</span>
					</div>
				</div>` : ""}

				${settings.showTds ? `
				<div class="scale-container" ${d.tdsEntityId ? `data-more-info="${d.tdsEntityId}"` : ''}>
					<div class="scale-title-row" title="${tdsValueText}">
						<div class="scale-title">${_t(lang, "ui.tds")}</div>
						<div class="scale-value" data-role="pc-wq-tds-value">${tdsValueText}</div>
					</div>
					<div style="position: relative;" data-role="pc-wq-tds-wrap" title="${tdsValueText}">
						<div class="scale-marker-line" data-role="pc-wq-tds-marker" style="left: ${this._pct(d.tds, 0, 2000)}%"></div>
						<div class="scale-bar tds-bar">
							${[0,500,1000,1500,2000].map((n, i) => `<div class="scale-tick major" style="left: ${(i / 4) * 100}%"></div>`).join("")}
						</div>
					</div>
					<div class="scale-labels">
						<span>0</span><span>500</span><span>1000</span><span>1500</span><span>2000</span>
					</div>
				</div>` : ""}

				${settings.showAlkalinity ? `<div class="scale-container" ${(d.alkalinityEntityId || d.alkalinityStatusEntityId) ? `data-more-info="${d.alkalinityEntityId || d.alkalinityStatusEntityId}"` : ''}>
					<div class="scale-title-row" title="${alkValueText}">
						<div class="scale-title">${_t(lang, "ui.alkalinity")}</div>
						<div class="scale-value" data-role="pc-wq-alk-value">${alkValueText}</div>
					</div>
					<div style="position: relative;" data-role="pc-wq-alk-wrap" title="${alkValueText}">
						<div class="scale-marker-line" data-role="pc-wq-alk-marker" style="${d.alkalinity != null ? `left: ${this._pct(d.alkalinity, 0, 240)}%` : "display:none;"}"></div>
						<div class="scale-bar tds-bar">
							${[0,60,120,180,240].map((n, i) => `<div class="scale-tick major" style="left: ${(i / 4) * 100}%"></div>`).join("")}
						</div>
					</div>
					<div class="scale-labels">
						<span>0</span><span>60</span><span>120</span><span>180</span><span>240</span>
					</div>
				</div>` : ""}
				<div data-role="pc-wq-hints-host">${hintsHtml}</div>
		</div>`;
	}

	_renderCalendarBlock(d, c) {
        const lang = _langFromHass(this._hass);
		const nextStart = d.nextStartMins;
		const nextFilter = d.nextFilterMins;
		const nextFrost = d.nextFrostMins;
		const rainPct = Number.isFinite(Number(d.eventRainProbability)) ? Math.round(Number(d.eventRainProbability)) : 0;
		const rainInfo = _t(lang, "ui.event_rain_blocked", { pct: rainPct });
		const nextEventSummaryBase = d.nextEventSummary || _t(lang, "ui.scheduled_start");
		const nextEventSummary = d.eventRainBlocked ? `${nextEventSummaryBase} — ${rainInfo}` : nextEventSummaryBase;
		const nextEvent = d.nextEventStart ? this._formatEventTime(d.nextEventStart, d.nextEventEnd) : null;
		// Tooltip titles: use the absolute datetime strings when available
		const nextEventTitle = d.nextEventStart ? this._formatEventTime(d.nextEventStart, d.nextEventEnd) : '';
		const nextStartInfo = nextStart != null ? this._formatCountdown(lang, nextStart) : null;
		const nextStartText = nextStartInfo ? nextStartInfo.text : '–';
		const nextStartTitle = nextStartInfo ? nextStartInfo.title : '';
		const showNextFrost = !!d.frost && nextFrost != null && Number(nextFrost) > 0;
		const creditLines = [];
		const creditSourceLabel = d.runCreditSource ? this._creditSourceLabel(d.runCreditSource) : null;
		if (Number.isFinite(Number(d.runCreditMinutes)) && d.runCreditMinutes > 0 && creditSourceLabel) {
			creditLines.push({
				label: `${_t(lang, "ui.credit_label")}: ${creditSourceLabel}`,
				value: `+${d.runCreditMinutes} min`,
				entityId: d.runCreditMinutesEntityId,
			});
		}
		if (Number.isFinite(Number(d.filterCreditMinutes)) && d.filterCreditMinutes > 0) {
			creditLines.push({
				label: _t(lang, "ui.credit_filter_label"),
				value: `${d.filterCreditMinutes} min`,
				entityId: d.filterCreditMinutesEntityId,
			});
		}
		if (Number.isFinite(Number(d.frostCreditMinutes)) && d.frostCreditMinutes > 0) {
			creditLines.push({
				label: _t(lang, "ui.credit_frost_label"),
				value: `${d.frostCreditMinutes} min`,
				entityId: d.frostCreditMinutesEntityId,
			});
		}
		if (Number.isFinite(Number(d.frostCreditShiftMinutes)) && d.frostCreditShiftMinutes > 0) {
			creditLines.push({
				label: _t(lang, "ui.credit_shift_label"),
				value: `${d.frostCreditShiftMinutes} min`,
				entityId: d.frostCreditShiftMinutesEntityId,
			});
		}
		const nextFrostInfo = showNextFrost ? this._formatCountdown(lang, nextFrost) : null;
		const nextFrostText = nextFrostInfo ? nextFrostInfo.text : '–';
		const nextFrostTitle = nextFrostInfo ? nextFrostInfo.title : '';

		const rows = [];
		if (nextEvent) {
			const nextEventEntityId = d.nextEventEntityId || d.nextEventSummaryEntityId || d.nextEventEndEntityId || d.eventRainBlockedEntityId || d.eventRainProbabilityEntityId;
			rows.push({
				label: nextEventSummary,
				value: nextEvent,
				title: nextEventTitle,
				entityId: nextEventEntityId,
			});
		}
		rows.push({
			label: _t(lang, "ui.next_event"),
			value: nextStartText,
			title: nextStartTitle,
			entityId: d.nextStartMinsEntityId,
		});
		if (nextFilter != null) {
			const nf = this._formatCountdown(lang, nextFilter);
			rows.push({
				label: _t(lang, "ui.next_filter_cycle"),
				value: nf.text,
				title: nf.title,
				entityId: d.nextFilterMinsEntityId,
			});
		}
		if (showNextFrost) {
			rows.push({
				label: _t(lang, "ui.next_frost_cycle"),
				value: nextFrostText,
				title: nextFrostTitle,
				entityId: d.nextFrostMinsEntityId,
			});
		}
		creditLines.forEach((line) => rows.push({
			label: line.label,
			value: line.value,
			title: "",
			entityId: line.entityId,
		}));

		const rowsHtml = rows.length
			? `<div class="next-rows" style="margin-top:8px;">
				${rows
					.map((row) => `<div class="next-row" ${row.entityId ? `data-more-info="${row.entityId}"` : ''} ${row.title ? `title=\"${row.title}\"` : ''}><div class="next-row-title">${row.label}</div><div class="next-row-value">${row.value}</div></div>`)
					.join("")}
			</div>`
			: '';
		return `<div class="calendar-block">
			<div class="section-title">${_t(lang, "ui.calendar_title")}</div>
			${rowsHtml}
		</div>`;
	}

	_renderMaintenanceBlock(d, c) {
        const lang = _langFromHass(this._hass);
		const saltAddDisplay = (d.saltAddNum != null && d.saltAddNum > 0)
			? (d.saltAddNum >= 1000 ? `${Math.round(d.saltAddNum)} ${d.saltAddUnit} (${(d.saltAddNum / 1000).toFixed(2)} kg)` : `${Math.round(d.saltAddNum)} ${d.saltAddUnit}`)
			: null;
		const alkalinityEntityForInfo = d.alkalinityActionEntityId || d.alkalinityEntityId || d.alkalinityStatusEntityId || null;
		const alkalinityDoseLine = (d.alkalinityStepDose != null && d.alkalinityStepDose > 0)
			? `${Math.round(d.alkalinityStepDose)} g`
			: (d.alkalinityTotalDose != null && d.alkalinityTotalDose > 0 ? `${Math.round(d.alkalinityTotalDose)} g` : null);
		const alkalinityStepsLine = (d.alkalinitySteps != null && d.alkalinitySteps > 1)
			? `${d.alkalinitySteps}`
			: null;
		const alkalinityWaitLine = (d.alkalinityWait != null && d.alkalinityWait > 0)
			? `${d.alkalinityWait} min`
			: null;
		const items = [];
		const waterSafetyEntityForInfo = d.waterSafetyRiskEntityId || d.waterSafetyStatusEntityId || d.waterSafetyReasonEntityId || d.chlorEntityId || d.phEntityId || null;
		const waterSafetyStatus = String(d.waterSafetyStatus || "").toLowerCase();
		const waterSafetyMessage = this._waterSafetyMessage(d);
		if (waterSafetyMessage && (waterSafetyStatus === "critical" || waterSafetyStatus === "warning" || d.waterSafetyRisk)) {
			const waterSafetyIcon = waterSafetyStatus === "critical" ? "mdi:alert-octagon" : "mdi:alert";
			items.unshift(`<div class="maintenance-item water-safety ${waterSafetyStatus}" ${waterSafetyEntityForInfo ? `data-more-info="${waterSafetyEntityForInfo}"` : ""}><ha-icon icon="${waterSafetyIcon}"></ha-icon><div class="maintenance-text"><div class="maintenance-label">${_t(lang, "ui.water_quality")}</div><div class="maintenance-value">${waterSafetyMessage}</div></div></div>`);
		} else if (waterSafetyStatus === "ok") {
			items.push(`<div class="maintenance-item ok" ${waterSafetyEntityForInfo ? `data-more-info="${waterSafetyEntityForInfo}"` : ""}><ha-icon icon="mdi:check-decagram"></ha-icon><div class="maintenance-text"><div class="maintenance-label">${_t(lang, "ui.water_quality")}</div><div class="maintenance-value">${_t(lang, "ui.water_safety_ok")}</div></div></div>`);
		}
		if (d.alkalinityAction && d.alkalinityAction !== "none" && d.alkalinityActionLabel) {
			let actionValue = d.alkalinityActionLabel;
			if (d.alkalinityAction === "raise_stepwise" || d.alkalinityAction === "lower_stepwise") {
				const parts = [];
				if (alkalinityDoseLine) parts.push(`${_t(lang, "ui.dose_step")}: ${alkalinityDoseLine}`);
				if (alkalinityStepsLine) parts.push(`${_t(lang, "ui.dose_steps")}: ${alkalinityStepsLine}`);
				if (alkalinityWaitLine) parts.push(`${_t(lang, "ui.wait_before_retest")}: ${alkalinityWaitLine}`);
				if (d.alkalinityTarget != null) parts.push(`${Math.round(d.alkalinityTarget)} ppm`);
				actionValue = parts.length ? `${actionValue} — ${parts.join(" · ")}` : actionValue;
			}
			if (d.alkalinityAction === "water_change_then_adjust") {
				const parts = [];
				if (d.alkalinityWaterChangePercent != null && d.alkalinityWaterChangePercent > 0) {
					parts.push(`${_t(lang, "ui.water_change_before_adjust")}: ${d.alkalinityWaterChangePercent}%`);
				}
				if (d.alkalinityTarget != null) parts.push(`${Math.round(d.alkalinityTarget)} ppm`);
				actionValue = parts.length ? `${actionValue} — ${parts.join(" · ")}` : actionValue;
			}
			items.push(`<div class="maintenance-item" ${alkalinityEntityForInfo ? `data-more-info="${alkalinityEntityForInfo}"` : ""}><ha-icon icon="mdi:beaker-check"></ha-icon><div class="maintenance-text"><div class="maintenance-label">${_t(lang, "ui.alkalinity")}</div><div class="maintenance-value">${actionValue}</div></div></div>`);
		}
		if (d.phPlusNum && d.phPlusNum > 0) items.push(`<div class="maintenance-item" ${d.phPlusEntityId ? `data-more-info="${d.phPlusEntityId}"` : ""}><ha-icon icon="mdi:ph"></ha-icon><div class="maintenance-text"><div class="maintenance-label">${_t(lang, "ui.add_ph_plus")}</div><div class="maintenance-value">${d.phPlusNum} ${d.phPlusUnit}</div></div></div>`);
		if (saltAddDisplay) items.push(`<div class="maintenance-item" ${d.saltAddEntityId ? `data-more-info="${d.saltAddEntityId}"` : ""}><ha-icon icon="mdi:shaker"></ha-icon><div class="maintenance-text"><div class="maintenance-label">${_t(lang, "ui.add_salt")}</div><div class="maintenance-value">${saltAddDisplay}</div></div></div>`);
		if (d.waterChangePercent && d.waterChangePercent > 0) {
			const waterChangeEntityId = d.waterChangePercentEntityId || d.waterChangeLitersEntityId || d.tdsAssessmentEntityId || d.tdsEntityId;
			items.push(`<div class="maintenance-item" ${waterChangeEntityId ? `data-more-info="${waterChangeEntityId}"` : ""}><ha-icon icon="mdi:water"></ha-icon><div class="maintenance-text"><div class="maintenance-label">${_t(lang, "ui.change_water")}</div><div class="maintenance-value">${d.waterChangePercent}%${d.waterChangeLiters ? ` — ${d.waterChangeLiters} L` : ''}</div></div></div>`);
		}
		if (d.phMinusNum && d.phMinusNum > 0) items.push(`<div class="maintenance-item" ${d.phMinusEntityId ? `data-more-info="${d.phMinusEntityId}"` : ""}><ha-icon icon="mdi:ph"></ha-icon><div class="maintenance-text"><div class="maintenance-label">${_t(lang, "ui.add_ph_minus")}</div><div class="maintenance-value">${d.phMinusNum} ${d.phMinusUnit}</div></div></div>`);
		if (d.chlorDoseNum && d.chlorDoseNum > 0) items.push(`<div class="maintenance-item" ${d.chlorDoseEntityId ? `data-more-info="${d.chlorDoseEntityId}"` : ""}><ha-icon icon="mdi:beaker"></ha-icon><div class="maintenance-text"><div class="maintenance-label">${_t(lang, "ui.add_chlorine")}</div><div class="maintenance-value">${d.chlorDoseNum} ${d.chlorDoseUnit}</div></div></div>`);
		if (d.sensorHealthProblem) items.unshift(`<div class="maintenance-item" ${d.sensorHealthMoreInfoEntityId ? `data-more-info="${d.sensorHealthMoreInfoEntityId}"` : ""}><ha-icon icon="mdi:access-point-network-off"></ha-icon><div class="maintenance-text"><div class="maintenance-label">${_t(lang, "ui.sensor_health_title")}</div><div class="maintenance-value">${d.sensorHealthLabel || _t(lang, "ui.sensor_health_unknown")}</div></div></div>`);
		if (items.length === 0) items.push(`<div class="maintenance-item" ${d.maintenanceEntityId ? `data-more-info="${d.maintenanceEntityId}"` : ""}><div class="maintenance-text"><div class="maintenance-label">${_t(lang, "ui.maintenance")}</div><div class="maintenance-value">${_t(lang, "ui.no_actions_needed") || '—'}</div></div></div>`);

		return `<div class="maintenance-block">
			<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
				<div class="section-title">${_t(lang, "ui.maintenance")}</div>
				<button class="action-btn maintenance ${d.maintenanceActive ? "active" : ""}" data-action="maintenance-toggle" title="${_t(lang, "actions.maintenance")}">
					<ha-icon icon="mdi:tools"></ha-icon><span>${_t(lang, "actions.maintenance")}</span>
				</button>
			</div>
			<div class="maintenance-items">${items.join('')}</div>
		</div>`;
	}

	_renderCostBlock(d, c) {
		const lang = _langFromHass(this._hass);
		const view = (c.cost_view || DEFAULTS.cost_view || "day").toString().trim();
		const costEntities = this._getCostEntities(view);
		const hasAny = !!(costEntities.cost || costEntities.net);
		if (!hasAny) {
			return `<div class="info-badge">${_t(lang, "ui.cost_missing")}</div>`;
		}
		const debugEnabled = !!c.debug_cost;
		const debugBlock = debugEnabled ? `
			<div class="info-badge" data-cost-debug style="margin-top:10px;font-family:monospace;white-space:pre-wrap;line-height:1.35;">
				${this._formatCostDebug(view, costEntities)}
			</div>
			<div style="margin-top:8px;display:flex;gap:8px;">
				<button class="action-btn" data-action="cost-debug-refresh">Debug: Graph neu zeichnen</button>
			</div>
		` : "";
		if (view === "dynamic") {
			return `<div class="cost-block">
				<div class="section-title">${_t(lang, "ui.cost_title")}</div>
				<div class="cost-dynamic-picker" data-cost-picker></div>
				<div class="cost-graph"
					data-cost-graph
					data-view="${view}"
					data-cost-entity="${costEntities.cost || ""}"
					data-net-entity="${costEntities.net || ""}"></div>
				${debugBlock}
			</div>`;
		}
		return `<div class="cost-block">
			<div class="section-title">${_t(lang, "ui.cost_title")}</div>
			<div class="cost-graph"
				data-cost-graph
				data-view="${view}"
				data-cost-entity="${costEntities.cost || ""}"
				data-net-entity="${costEntities.net || ""}"></div>
			${debugBlock}
		</div>`;
	}

	_renderPvBlock(d, c) {
		const smoothedEntity = c.pv_smoothed_entity || "";
		const poolLoadEntity = this._resolvePreferredPowerEntity(c, this._derivedEntities || {}) || "";
		const houseLoadEntity = c.pv_house_load_entity || "";
		const surplusEntity = c.pv_surplus_for_pool_entity || "";
		const pumpThresholdEntity = c.power_saving_pump_threshold_entity || "";
		const auxThresholdEntity = c.power_saving_aux_threshold_entity || "";
		const range = (c.pv_timerange || DEFAULTS.pv_timerange || "day").toString().trim();
		const showPv = c.pv_show_pv !== false;
		const showPoolLoad = c.pv_show_pool_load !== false;
		const showHouseLoad = c.pv_show_house_load !== false;
		const showSurplus = c.pv_show_surplus !== false;
		const showPumpThreshold = c.pv_show_pump_threshold !== false;
		const showAuxThreshold = c.pv_show_aux_threshold !== false;

		const hasAny = !!(
			smoothedEntity || poolLoadEntity || houseLoadEntity || surplusEntity || pumpThresholdEntity || auxThresholdEntity
		);
		if (!hasAny) {
			return `<div class="info-badge">PV-/Stromsparen-Sensoren nicht gefunden</div>`;
		}

		return `<div class="pv-block">
			<div class="cost-graph pv-graph"
				data-pv-graph
				data-pv-range="${range}"
				data-show-pv="${showPv ? "1" : "0"}"
				data-show-pool-load="${showPoolLoad ? "1" : "0"}"
				data-show-house-load="${showHouseLoad ? "1" : "0"}"
				data-show-surplus="${showSurplus ? "1" : "0"}"
				data-show-pump-threshold="${showPumpThreshold ? "1" : "0"}"
				data-show-aux-threshold="${showAuxThreshold ? "1" : "0"}"
				data-pv-smoothed-entity="${smoothedEntity}"
				data-pool-load-entity="${poolLoadEntity}"
				data-pv-house-load-entity="${houseLoadEntity}"
				data-pv-surplus-entity="${surplusEntity}"
				data-pump-threshold-entity="${pumpThresholdEntity}"
				data-aux-threshold-entity="${auxThresholdEntity}"></div>
			${this._renderPvLegend(d, c)}
		</div>`;
	}

	_renderPvLegend(d, c) {
		const hass = this._hass;
		const num = (entityId) => {
			if (!entityId || !hass?.states?.[entityId]) return null;
			return this._num(hass.states[entityId].state);
		};
		const fmtW = (value) => (value == null ? "n/v" : `${value.toLocaleString("de-DE", { maximumFractionDigits: 1 })} W`);

		const showPv = c.pv_show_pv !== false;
		const showPoolLoad = c.pv_show_pool_load !== false;
		const showHouseLoad = c.pv_show_house_load !== false;
		const showSurplus = c.pv_show_surplus !== false;
		const showPumpThreshold = c.pv_show_pump_threshold !== false;
		const showAuxThreshold = c.pv_show_aux_threshold !== false;

		const legendPvGroup = c.pv_legend_show_pv_group !== false;
		const legendPoolLoad = c.pv_legend_show_pool_load !== false;
		const legendHouse = c.pv_legend_show_house_load !== false;
		const legendSurplus = c.pv_legend_show_surplus !== false;
		const legendThresholds = c.pv_legend_show_thresholds !== false;

		const smoothedEntity = c.pv_smoothed_entity || "";
		const poolLoadEntity = this._resolvePreferredPowerEntity(c, this._derivedEntities || {}) || "";
		const houseLoadEntity = c.pv_house_load_entity || "";
		const surplusEntity = c.pv_surplus_for_pool_entity || "";
		const pumpThresholdEntity = c.power_saving_pump_threshold_entity || "";
		const auxThresholdEntity = c.power_saving_aux_threshold_entity || "";

		const pvNow = num(smoothedEntity);
		const poolLoadNow = num(poolLoadEntity);
		const houseNow = num(houseLoadEntity);
		const surplusNow = num(surplusEntity);
		const pumpThreshold = num(pumpThresholdEntity);
		const auxThreshold = num(auxThresholdEntity);

		const lang = _langFromHass(this._hass);
		const labels = {
			de: {
				pv: "PV",
				pool_load: "Pool-Last",
				house_load: "Hauslast",
				surplus: "PV Überschuss Pool",
				off: "Aus",
				stage1: "Stufe 1 (Pumpe)",
				stage2: "Stufe 2 (Zusatz)",
				below: "unter",
				from: "ab",
			},
			en: {
				pv: "PV",
				pool_load: "Pool load",
				house_load: "House load",
				surplus: "PV surplus pool",
				off: "Off",
				stage1: "Stage 1 (Pump)",
				stage2: "Stage 2 (Aux)",
				below: "below",
				from: "from",
			},
		};
		const L = labels[lang] || labels.en;

		const items = [];
		if (legendPvGroup && showPv) {
			items.push(`<div class="pv-legend-item" ${smoothedEntity ? `data-more-info="${smoothedEntity}"` : ""}><span class="pv-legend-dot pv-legend-dot-pv-group"></span><span>${L.pv}: <strong>${fmtW(pvNow)}</strong></span></div>`);
		}
		if (legendPoolLoad && showPoolLoad) {
			const poolValue = (poolLoadNow != null) ? poolLoadNow : (Number.isFinite(Number(d?.displayPower)) ? Number(d.displayPower) : null);
			const poolEntityId = poolLoadEntity || d?.powerEntityId || d?.powerMoreInfoEntityId || "";
			items.push(`<div class="pv-legend-item" ${poolEntityId ? `data-more-info="${poolEntityId}"` : ""}><span class="pv-legend-dot pv-legend-dot-pool-load"></span><span>${L.pool_load}: <strong>${fmtW(poolValue)}</strong></span></div>`);
		}
		if (legendHouse && showHouseLoad) {
			items.push(`<div class="pv-legend-item" ${houseLoadEntity ? `data-more-info="${houseLoadEntity}"` : ""}><span class="pv-legend-dot pv-legend-dot-house"></span><span>${L.house_load}: <strong>${fmtW(houseNow)}</strong></span></div>`);
		}
		if (legendSurplus && showSurplus) {
			items.push(`<div class="pv-legend-item" ${surplusEntity ? `data-more-info="${surplusEntity}"` : ""}><span class="pv-legend-dot pv-legend-dot-surplus"></span><span>${L.surplus}: <strong>${fmtW(surplusNow)}</strong></span></div>`);
		}
		if (legendThresholds) {
			if (showPumpThreshold && Number.isFinite(pumpThreshold) && pumpThreshold > 0) {
				items.push(`<div class="pv-legend-item" ${pumpThresholdEntity ? `data-more-info="${pumpThresholdEntity}"` : ""}><span class="pv-legend-dot pv-legend-dot-zone-off"></span><span>${L.off}: ${L.below} <strong>${fmtW(pumpThreshold)}</strong></span></div>`);
				if (showAuxThreshold && Number.isFinite(auxThreshold) && auxThreshold > pumpThreshold) {
					items.push(`<div class="pv-legend-item" ${pumpThresholdEntity ? `data-more-info="${pumpThresholdEntity}"` : ""}><span class="pv-legend-dot pv-legend-dot-zone-stage1"></span><span>${L.stage1}: ${L.from} <strong>${fmtW(pumpThreshold)}</strong></span></div>`);
					items.push(`<div class="pv-legend-item" ${auxThresholdEntity ? `data-more-info="${auxThresholdEntity}"` : ""}><span class="pv-legend-dot pv-legend-dot-zone-stage2"></span><span>${L.stage2}: ${L.from} <strong>${fmtW(auxThreshold)}</strong></span></div>`);
				} else {
					items.push(`<div class="pv-legend-item" ${pumpThresholdEntity ? `data-more-info="${pumpThresholdEntity}"` : ""}><span class="pv-legend-dot pv-legend-dot-zone-stage1"></span><span>${L.stage1}: ${L.from} <strong>${fmtW(pumpThreshold)}</strong></span></div>`);
				}
			} else if (showAuxThreshold && Number.isFinite(auxThreshold) && auxThreshold > 0) {
				items.push(`<div class="pv-legend-item" ${auxThresholdEntity ? `data-more-info="${auxThresholdEntity}"` : ""}><span class="pv-legend-dot pv-legend-dot-zone-off"></span><span>${L.off}: ${L.below} <strong>${fmtW(auxThreshold)}</strong></span></div>`);
				items.push(`<div class="pv-legend-item" ${auxThresholdEntity ? `data-more-info="${auxThresholdEntity}"` : ""}><span class="pv-legend-dot pv-legend-dot-zone-stage2"></span><span>${L.stage2}: ${L.from} <strong>${fmtW(auxThreshold)}</strong></span></div>`);
			}
		}

		if (!items.length) return "";
		return `<div class="pv-legend">${items.join("")}</div>`;
	}

	/**
	 * Baut das Target-Objekt für Service-Calls, unterstützt sowohl entity_id als auch device_id.
	 */
	_buildTargetObject() {
		// device_id kann im Config oder Derived Entities liegen
		const deviceId = this._config?.device_id || this._derivedEntities?.device_id || null;
		const entityId = this._config?.climate_entity || this._derivedEntities?.climate_entity || null;
		if (deviceId) {
			return { target: { device_id: deviceId } };
		}
		if (entityId) {
			return { target: { entity_id: entityId } };
		}
		// Fallback: leeres Objekt, damit der Service nicht crasht
		return { target: {} };
	}


	// ========================================
	// Event Handlers
	// ========================================
	_attachHandlers() {
		const maintenanceActive = !!this._renderData?.maintenanceActive;
		this._ensureMoreInfoDelegation();
		this._ensureActionDelegation();

		// const powerTopDiv = this.shadowRoot.querySelector('.power-top');

		// if (powerTopDiv) {
		// 	// 1. Cursor setzen
		// 	powerTopDiv.style.cursor = "pointer";

		// 	// 2. Bestehenden Listener entfernen (verhindert doppelte Trigger, falls die Methode mehrfach läuft)
		// 	powerTopDiv.onclick = null; 

		// 	// 3. Den Click-Listener hinzufügen
		// 	powerTopDiv.onclick = (event) => {
		// 		event.stopPropagation();
				
		// 		// Daten sicher extrahieren
		// 		const d = this._renderData || {};
		// 		// const entities = [d.mainPowerEntityId, d.auxPowerEntityId].filter(Boolean);
		// 		// Sicherstellen, dass wir nur echte Strings in der Liste haben
		// 		const entities = [d.mainPowerEntityId, d.auxPowerEntityId]
		// 			.filter(id => id && typeof id === 'string');

		// 		if (entities.length === 0) {
		// 			console.warn("Keine Entitäten für das Power-History-Popup gefunden.");
		// 			return;
		// 		}

		// 		// 4. Die Popup-Funktion aufrufen
		// 		showHistoryPopup(
		// 			powerTopDiv, 
		// 			this._hass, 
		// 			entities,
		// 			24, 
		// 			'Power history'
		// 		);
		// 	};
		// }

		// Dial: Target-Temperatur per Klick/Drag am Ring setzen (ähnlich HA Climate Card)
		const dial = this.shadowRoot.querySelector("[data-dial]");
		if (dial && dial.dataset.pcPointerBound !== "1") {
			dial.dataset.pcPointerBound = "1";
			dial.style.cursor = "default";
			const onPointerDown = (ev) => {
				if (!this._hass || !this._config) return;
				if (maintenanceActive) return;
				// Nur primäre Taste/Touch
				if (ev.pointerType === "mouse" && ev.button !== 0) return;
				// Nur wenn auf dem Soll-Knubbel gedrückt wurde.
				const rect = dial.getBoundingClientRect();
				if (!this._isPointerOnTargetHandle(ev.clientX, ev.clientY, rect)) return;
				this._isDraggingDial = true;
				dial.style.cursor = "grabbing";
				dial.setPointerCapture?.(ev.pointerId);
				this._updateDialPreviewFromPointer(ev);
			};
			const onPointerMove = (ev) => {
				const rect = dial.getBoundingClientRect();
				if (!this._isDraggingDial) {
					dial.style.cursor = this._isPointerOnTargetHandle(ev.clientX, ev.clientY, rect) ? "grab" : "default";
					return;
				}
				this._updateDialPreviewFromPointer(ev);
			};
			const onPointerUp = (ev) => {
				if (!this._isDraggingDial) return;
				this._isDraggingDial = false;
				dial.releasePointerCapture?.(ev.pointerId);
				const rect = dial.getBoundingClientRect();
				dial.style.cursor = this._isPointerOnTargetHandle(ev.clientX, ev.clientY, rect) ? "grab" : "default";
				this._commitDialTargetIfAny();
			};
			const onPointerLeave = () => {
				if (!this._isDraggingDial) dial.style.cursor = "default";
			};
			dial.addEventListener("pointerdown", onPointerDown);
			dial.addEventListener("pointermove", onPointerMove);
			dial.addEventListener("pointerup", onPointerUp);
			dial.addEventListener("pointercancel", onPointerUp);
			dial.addEventListener("pointerleave", onPointerLeave);
		}
	}

	_ensureMoreInfoDelegation() {
		if (!this.shadowRoot || this._moreInfoDelegationBound) return;
		this._moreInfoDelegationBound = true;
		this.shadowRoot.addEventListener("pointerdown", (ev) => {
			if (!(ev.target instanceof Element)) return;
			if (ev.target.closest("[data-more-info]")) {
				ev.stopPropagation();
			}
		});
		this.shadowRoot.addEventListener("click", (ev) => {
			if (!(ev.target instanceof Element)) return;
			const el = ev.target.closest("[data-more-info]");
			if (!el) return;
			ev.stopPropagation();
			const entityId = el.getAttribute("data-more-info");
			if (entityId) this._openMoreInfo(entityId);
		});
	}

	_ensureActionDelegation() {
		if (!this.shadowRoot || this._actionDelegationBound) return;
		this._actionDelegationBound = true;
		this.shadowRoot.addEventListener("click", (ev) => {
			if (!(ev.target instanceof Element)) return;
			const target = ev.target;
			const maintenanceActive = !!this._renderData?.maintenanceActive;
			const eff = this._withDerivedConfig(this._config || {});

			const actionEl = target.closest("[data-action]");
			if (actionEl) {
				if (actionEl.disabled || !this._hass) return;
				const action = actionEl.getAttribute("data-action");
				if (action === "cost-debug-refresh") {
					ev.stopPropagation();
					try {
						const graphHost = this.shadowRoot?.querySelector("[data-cost-graph]");
						if (graphHost) graphHost.removeAttribute("data-rendered-key");
					} catch (_e) {}
					setTimeout(() => this._attachCostGraph(), 0);
					return;
				}
				if (action === "blueriiot-read") {
					ev.stopPropagation();
					this._readBlueRiiot(eff);
					return;
				}
				if (action === "maintenance-toggle") {
					ev.stopPropagation();
					const svc = maintenanceActive ? "stop_maintenance" : "start_maintenance";
					if (this._hasService("pool_controller", svc)) {
						this._runOptimisticAction("maintenance", !maintenanceActive, () => this._hass.callService("pool_controller", svc, this._buildTargetObject()));
						return;
					}
					const climateEntityId = this._renderData?.climateEntityId || this._config?.climate_entity;
					this._runOptimisticAction("maintenance", !maintenanceActive, () => this._hass.callService("climate", "set_hvac_mode", {
						entity_id: climateEntityId,
						hvac_mode: maintenanceActive ? "heat" : "off",
					}));
					return;
				}
				if (action === "away-toggle") {
					ev.stopPropagation();
					const isAway = !!this._renderData?.awayActive;
					const svc = isAway ? "stop_away" : "start_away";
					if (this._hasService("pool_controller", svc)) {
						this._runOptimisticAction("away", !isAway, () => this._hass.callService("pool_controller", svc, this._buildTargetObject()));
						return;
					}
					if (isAway && eff.away_stop_button) {
						this._triggerEntity(eff.away_stop_button, true);
						return;
					}
					if (!isAway && eff.away_start_button) {
						this._triggerEntity(eff.away_start_button, true);
						return;
					}
					const climateEntityId = this._renderData?.climateEntityId || this._config?.climate_entity;
					this._runOptimisticAction("away", !isAway, () => this._hass.callService("climate", "set_preset_mode", {
						entity_id: climateEntityId,
						preset_mode: isAway ? "Auto" : "Abwesend",
					}));
					return;
				}
				if (action === "power-saving-toggle") {
					ev.stopPropagation();
					const isActive = !!this._renderData?.powerSavingActive;
					const svc = isActive ? "stop_power_saving" : "start_power_saving";
					if (this._hasService("pool_controller", svc)) {
						this._runOptimisticAction("power-saving", !isActive, () => this._hass.callService("pool_controller", svc, this._buildTargetObject()));
						return;
					}
					const climateEntityId = this._renderData?.climateEntityId || this._config?.climate_entity;
					this._runOptimisticAction("power-saving", !isActive, () => this._hass.callService("climate", "set_preset_mode", {
						entity_id: climateEntityId,
						preset_mode: isActive ? "Auto" : "Stromsparen",
					}));
					return;
				}
				if (action === "aux-toggle") {
					ev.stopPropagation();
					if (maintenanceActive) return;
					const entity = eff.aux_entity;
					if (entity) {
						const isOn = this._isOn(this._hass.states[entity]);
						this._runOptimisticAction("aux", !isOn, () => this._triggerEntity(entity, !isOn));
						try { this._requestBackendEntityRefresh(eff); } catch (_e) {}
					}
					return;
				}
				if (action === "dynamic-target-toggle") {
					ev.stopPropagation();
					if (maintenanceActive) return;
					const isActive = this._isDynamicTargetActive(this._renderData?.dynamicTargetProfile);
					if (this._hasService("pool_controller", "set_dynamic_target")) {
						this._runOptimisticAction("dynamic-target", !isActive, () => this._hass.callService("pool_controller", "set_dynamic_target", {
							...this._buildTargetObject(),
							enabled: !isActive,
						}));
						try { this._requestBackendEntityRefresh(eff); } catch (_e) {}
					}
					return;
				}
			}

			const tempBtn = target.closest(".temp-btn");
			if (tempBtn) {
				if (tempBtn.disabled || maintenanceActive || !this._hass) return;
				const tc = this._effectiveTempConfig();
				const step = Number(tc.step || 0.5);
				const climateEntityId = this._renderData?.climateEntityId || this._config?.climate_entity;
				const climate = climateEntityId ? this._hass.states[climateEntityId] : null;
				const pendingTarget = this._optimisticActions?.get("temperature");
				const currentTarget = (
					pendingTarget?.expiresAt > Date.now() && Number.isFinite(Number(pendingTarget.value))
				)
					? Number(pendingTarget.value)
					: (this._num(climate?.attributes?.temperature) ?? this._num(climate?.attributes?.target_temp) ?? tc.min_temp);
				const next = tempBtn.dataset.action === "inc" ? currentTarget + step : currentTarget - step;
				const newTemp = this._clamp(Math.round(next / step) * step, tc.min_temp, tc.max_temp);
				this._runOptimisticAction("temperature", newTemp, () => this._hass.callService("climate", "set_temperature", { entity_id: climateEntityId, temperature: newTemp }));
				return;
			}

			const actionBtn = target.closest(".action-btn");
			if (actionBtn) {
				if (actionBtn.disabled) return;
				if (actionBtn.dataset.action === "maintenance-toggle" || actionBtn.dataset.action === "away-toggle" || actionBtn.dataset.action === "power-saving-toggle" || actionBtn.dataset.action === "aux-toggle" || actionBtn.dataset.action === "dynamic-target-toggle") return;
				if (maintenanceActive) return;
				const mode = actionBtn.dataset.mode;
				const duration = Number(actionBtn.dataset.duration);
				const active = actionBtn.dataset.active === "true";
				const start = actionBtn.dataset.start;
				const stop = actionBtn.dataset.stop;
				if (mode && this._hasService("pool_controller", active ? `stop_${mode}` : `start_${mode}`)) {
					const svc = active ? `stop_${mode}` : `start_${mode}`;
					const targetObj = this._buildTargetObject();
					const data = active ? targetObj : { ...targetObj, duration_minutes: Number.isFinite(duration) ? duration : undefined };
					this._runOptimisticAction(`mode:${mode}`, !active, () => this._hass.callService("pool_controller", svc, data));
					try { this._requestBackendEntityRefresh(eff); } catch (_e) {}
					return;
				}
				if (active && stop) {
					this._runOptimisticAction(`mode:${mode}`, false, () => this._triggerEntity(stop, false));
					try { this._requestBackendEntityRefresh(eff); } catch (_e) {}
				} else if (!active && start) {
					this._runOptimisticAction(`mode:${mode}`, true, () => this._triggerEntity(start, true));
					try { this._requestBackendEntityRefresh(eff); } catch (_e) {}
				} else if (active && mode && this._hasService("pool_controller", `stop_${mode}`)) {
					this._runOptimisticAction(`mode:${mode}`, false, () => this._hass.callService("pool_controller", `stop_${mode}`, this._buildTargetObject()));
					try { this._requestBackendEntityRefresh(eff); } catch (_e) {}
				}
				return;
			}

		});
	}

	_stopCostHistory() {
		this._costGeneration = null;
		this._costUnsubscribe?.();
		this._costUnsubscribe = null;
		this._refreshCostLive = null;
		this._costRequest = null;
	}

	disconnectedCallback() {
		this._stopCostHistory();
		this.shadowRoot?.querySelector("[data-cost-graph]")?.removeAttribute("data-rendered-key");
	}

	async _attachCostGraph() {
		const host = this.shadowRoot?.querySelector("[data-cost-graph]");
		if (!host) {
			this._stopCostHistory();
			return;
		}
		const { view, costEntity: cost, netEntity: net } = host.dataset;
		if (!cost && !net) return;
		const key = [view, cost, net].join("|");
		const pickerHost = this.shadowRoot.querySelector("[data-cost-picker]");
		if (host.dataset.renderedKey === key) {
			if (pickerHost?.firstElementChild) pickerHost.firstElementChild.hass = this._hass;
			if (this._refreshCostLive) this._refreshCostLive();
			else if (host.firstElementChild) host.firstElementChild.hass = this._hass;
			return;
		}
		this._stopCostHistory();
		host.dataset.renderedKey = key;
		host.replaceChildren();
		const lang = _langFromHass(this._hass);
		const entities = [];
		if (net) entities.push({ entity: net, name: _t(lang, "ui.cost_variant_net") });
		if (cost) entities.push({ entity: cost, name: _t(lang, "ui.cost_variant_gross") });
		const generation = this._costGeneration = {};
		const current = () => host.isConnected && host.dataset.renderedKey === key && generation === this._costGeneration;
		const debug = fields => {
			this._costDebugState = { ...this._costDebugState, key, view, cost, net, ...fields };
			this._updateCostDebugPanel(view, { cost, net });
		};
		const fail = error => {
			if (!current()) return;
			this._stopCostHistory();
			debug({ phase: "graph_failed", lastError: String(error) });
			host.textContent = _t(lang, "ui.cost_error");
			host.removeAttribute("data-rendered-key");
		};
		try {
			const helpers = await window.loadCardHelpers();
			if (!current()) return;
			debug({ helpersOk: true, phase: "helpers" });
			if (view === "day") {
				const card = await helpers.createCardElement({ type: "history-graph", hours_to_show: 24, entities });
				if (!current()) return;
				card.hass = this._hass;
				host.replaceChildren(card);
				debug({ phase: "graph", graphCreated: true });
				return;
			}

			// Loading HA's graph card also registers its native statistics-chart.
			await helpers.createCardElement({ type: "statistics-graph", entities });
			await customElements.whenDefined("hui-statistics-graph-card");
			// Some HA builds split the chart into the editor's lazy chunk.
			if (!customElements.get("statistics-chart")) {
				await customElements.get("hui-statistics-graph-card").getConfigElement();
			}
			if (!customElements.get("statistics-chart")) throw new Error("Missing statistics-chart");
			if (!current()) return;
			const chart = document.createElement("statistics-chart");
			const note = document.createElement("small");
			const card = document.createElement("ha-card");
			card.style.padding = "16px";
			card.append(chart, note);
			host.append(card);
			const calendar = costCalendar(this._hass.config.time_zone);
			const ids = entities.map(item => item.entity);
			const names = Object.fromEntries(entities.map(item => [item.entity, item.name]));
			Object.assign(chart, { hass: this._hass, names, chartType: "bar", metadata: {},
				unit: this._hass.states[ids[0]]?.attributes?.unit_of_measurement || "€", isLoadingData: true });

			let refreshRange;
			const load = async ({ start, end }) => {
				if (!current()) return;
				const request = this._costRequest = {};
				this._refreshCostLive = null;
				try {
					const from = +start;
					const to = +(end || new Date());
					const daySpan = (Date.parse(calendar.day(to)) - Date.parse(calendar.day(from))) / 86400000;
					const period = daySpan >= 35 ? "month" : daySpan < 3 ? "hour" : "day";
					chart.isLoadingData = true;
					note.textContent = "";
					const rows = await this._hass.callWS({
						type: "recorder/statistics_during_period", statistic_ids: ids, types: ["state"],
						start_time: start.toISOString(), end_time: new Date(to).toISOString(),
						period: period === "hour" ? "hour" : "day",
					});
					if (!current() || request !== this._costRequest) return;
					const draw = () => {
						const now = Date.now();
						const statisticsData = {};
						const gaps = new Set();
						for (const id of ids) {
							if (period === "hour") {
								statisticsData[id] = rows[id] || [];
								continue;
							}
							const live = parseFloat(this._hass.states[id]?.state);
							const result = costSeries(rows[id] || [], period, calendar, from, to, now, live);
							statisticsData[id] = result.statistics;
							for (const month of result.missing) gaps.add(month);
						}
						// Supply calculated interval costs as "change" so the chart
						// doesn't append the raw live daily state as an extra bar.
						Object.assign(chart, { hass: this._hass, period, startTime: start, endTime: new Date(to),
							statTypes: period === "hour" ? ["state"] : ["change"],
							statisticsData, isLoadingData: false });
						note.textContent = gaps.size ? _t(lang, "ui.cost_gaps", { months: [...gaps].sort().join(", ") }) : "";
					};
					draw();
					const loadedDay = calendar.day(Date.now());
					this._refreshCostLive = () => {
						const now = Date.now();
						if (calendar.day(now) !== loadedDay) {
							if (refreshRange) refreshRange();
							else load({ start, end });
						}
						else if (period !== "hour" && from <= now && now <= to) draw();
					};
					debug({ phase: "graph", graphCreated: true, lastGraphRefresh: new Date().toISOString() });
				} catch (error) {
					if (request === this._costRequest) fail(error);
				}
			};
			if (view !== "dynamic") {
				refreshRange = () => {
					const first = new Date(calendar.day(Date.now()) + "T00:00:00Z");
					const days = view === "week" ? 7 : 30;
					if (view === "year") first.setUTCMonth(first.getUTCMonth() - 11, 1);
					else first.setUTCDate(first.getUTCDate() - days + 1);
					const start = new Date(calendar.midnight(first.toISOString().slice(0, 10)));
					if (view === "year") first.setUTCMonth(first.getUTCMonth() + 12);
					else first.setUTCDate(first.getUTCDate() + days);
					const end = new Date(calendar.midnight(first.toISOString().slice(0, 10)) - 1);
					load({ start, end });
				};
				refreshRange();
				const timer = setInterval(refreshRange, 3600000);
				this._costUnsubscribe = () => clearInterval(timer);
				return;
			}
			// Subscribe to the same collection as the native picker. It publishes
			// both date changes and hourly refreshes, including local midnight.
			const collectionKey = "energy_date_selection";
			const picker = await helpers.createCardElement({ type: "energy-date-selection", collection_key: collectionKey });
			if (!current()) return;
			picker.hass = this._hass;
			pickerHost.replaceChildren(picker);
			await customElements.whenDefined("hui-energy-date-selection-card");
			await picker.updateComplete;
			await picker.shadowRoot?.querySelector("hui-energy-period-selector")?.updateComplete;
			if (!current()) return;
			const collection = this._hass.connection["_" + collectionKey];
			if (!collection?.subscribe) throw new Error("Missing energy date collection");
			this._costUnsubscribe = collection.subscribe(load);
			debug({ pickerCreated: true });
		} catch (error) {
			fail(error);
		}
	}

	async _attachPvGraph() {
		const host = this.shadowRoot?.querySelector("[data-pv-graph]");
		if (!host) return;
		const range = host.getAttribute("data-pv-range") || "day";
		const showPv = host.getAttribute("data-show-pv") !== "0";
		const showPoolLoad = host.getAttribute("data-show-pool-load") !== "0";
		const showHouseLoad = host.getAttribute("data-show-house-load") !== "0";
		const showSurplus = host.getAttribute("data-show-surplus") !== "0";
		const showPumpThreshold = host.getAttribute("data-show-pump-threshold") !== "0";
		const showAuxThreshold = host.getAttribute("data-show-aux-threshold") !== "0";

		const smoothedEntity = host.getAttribute("data-pv-smoothed-entity") || "";
		const poolLoadEntity = host.getAttribute("data-pool-load-entity") || "";
		const houseLoadEntity = host.getAttribute("data-pv-house-load-entity") || "";
		const surplusEntity = host.getAttribute("data-pv-surplus-entity") || "";
		const pumpThresholdEntity = host.getAttribute("data-pump-threshold-entity") || "";
		const auxThresholdEntity = host.getAttribute("data-aux-threshold-entity") || "";
		const eff = this._withDerivedConfig(this._config || {});
		const powerSavingActiveEntityId = eff?.power_saving_active_entity || null;
		const powerSavingActive = powerSavingActiveEntityId ? this._isOn(this._hass?.states?.[powerSavingActiveEntityId]) : false;

		const key = [
			range,
			powerSavingActive ? "ps-on" : "ps-off",
			showPv ? "1" : "0",
			showPoolLoad ? "1" : "0",
			showHouseLoad ? "1" : "0",
			showSurplus ? "1" : "0",
			showPumpThreshold ? "1" : "0",
			showAuxThreshold ? "1" : "0",
			smoothedEntity,
			poolLoadEntity,
			houseLoadEntity,
			surplusEntity,
			pumpThresholdEntity,
			auxThresholdEntity,
		].join("|");

		if (!key.replace(/\|/g, "")) return;

		if (host.getAttribute("data-rendered-key") === key) {
			const existingCard = host.querySelector(":scope > *");
			if (existingCard) {
				try { existingCard.hass = this._hass; } catch (_e) {}
			}
			return;
		}

		host.setAttribute("data-rendered-key", key);
		host.innerHTML = "";

		let helpers;
		try {
			helpers = await window.loadCardHelpers();
		} catch (_e) {
			host.innerHTML = `<div class="info-badge">ApexCharts-Helfer konnten nicht geladen werden</div>`;
			return;
		}

		const series = [];
		if (showPv && smoothedEntity) {
			series.push({ entity: smoothedEntity, name: "PV", color: "#2e7d32", stroke_width: 3, opacity: 0.8 });
		}
		if (showPoolLoad && poolLoadEntity) {
			series.push({ entity: poolLoadEntity, name: "Pool Last", color: "#8a3b32", stroke_width: 2, opacity: 0.85, curve: "stepline" });
		}
		if (showHouseLoad && houseLoadEntity) {
			series.push({ entity: houseLoadEntity, name: "Hauslast", color: "#1565c0", stroke_width: 2, opacity: 0.85 });
		}
		if (showSurplus && surplusEntity) {
			series.push({ entity: surplusEntity, name: "PV Überschuss Pool", color: "#00897b", stroke_width: 2, opacity: 0.7 });
		}
		if (showPumpThreshold && pumpThresholdEntity) {
			series.push({ entity: pumpThresholdEntity, name: "Stromsparen Schwelle Pumpe", color: "#2e7d32", stroke_width: 2, opacity: 0.9, stroke_dash: 6 });
		}
		if (showAuxThreshold && auxThresholdEntity) {
			series.push({ entity: auxThresholdEntity, name: "Stromsparen Schwelle Zusatzheizung", color: "#6a1b9a", stroke_width: 2, opacity: 0.95, stroke_dash: 6 });
		}

		if (!series.length) return;

		const stateNum = (entityId) => {
			if (!entityId || !this._hass?.states?.[entityId]) return null;
			return this._num(this._hass.states[entityId].state);
		};

		const pumpThreshold = stateNum(pumpThresholdEntity);
		const auxThreshold = stateNum(auxThresholdEntity);
		const valueCandidates = [
			stateNum(smoothedEntity),
			stateNum(poolLoadEntity),
			stateNum(houseLoadEntity),
			stateNum(surplusEntity),
			pumpThreshold,
			auxThreshold,
		].filter((v) => Number.isFinite(v) && v >= 0);
		const maxCandidate = valueCandidates.length ? Math.max(...valueCandidates) : null;
		const highestThreshold = [pumpThreshold, auxThreshold].filter((v) => Number.isFinite(v) && v > 0).reduce((acc, cur) => Math.max(acc, cur), 0);
		const bandMax = Number.isFinite(maxCandidate) ? Math.max(maxCandidate * 1.1, highestThreshold * 1.1) : null;
		const yaxisZones = [];
		if (Number.isFinite(bandMax) && bandMax > 0) {
			const pump = Number.isFinite(pumpThreshold) && pumpThreshold > 0 ? pumpThreshold : null;
			const aux = Number.isFinite(auxThreshold) && auxThreshold > 0 ? auxThreshold : null;
			if (pump != null) {
				yaxisZones.push({ y: 0, y2: Math.min(pump, bandMax), fillColor: "rgba(244,67,54,0.08)", opacity: 1 });
				if (aux != null && aux > pump) {
					yaxisZones.push({ y: pump, y2: Math.min(aux, bandMax), fillColor: "rgba(255,193,7,0.08)", opacity: 1 });
					yaxisZones.push({ y: aux, y2: bandMax, fillColor: "rgba(76,175,80,0.06)", opacity: 1 });
				} else {
					yaxisZones.push({ y: pump, y2: bandMax, fillColor: "rgba(255,193,7,0.08)", opacity: 1 });
				}
			} else if (aux != null) {
				yaxisZones.push({ y: 0, y2: Math.min(aux, bandMax), fillColor: "rgba(244,67,54,0.08)", opacity: 1 });
				yaxisZones.push({ y: aux, y2: bandMax, fillColor: "rgba(76,175,80,0.06)", opacity: 1 });
			}
		}

		const cardConfig = {
			type: "custom:apexcharts-card",
			graph_span: "24h",
			cache: false,
			update_interval: "10min",
			yaxis: [{ min: 0 }],
			apex_config: {
				legend: {
					show: false,
				},
				annotations: {
					yaxis: yaxisZones,
				},
			},
			series,
		};

		if (range === "day") {
			cardConfig.graph_span = "24h";
			cardConfig.span = { start: "day" };
		} else if (range === "h4") {
			cardConfig.graph_span = "4h";
		} else if (range === "h12") {
			cardConfig.graph_span = "12h";
		} else if (range === "h24") {
			cardConfig.graph_span = "24h";
		} else if (range === "h48") {
			cardConfig.graph_span = "48h";
		} else if (range === "d7") {
			cardConfig.graph_span = "7d";
		}

		try {
			const cardElement = await helpers.createCardElement(cardConfig);
			cardElement.hass = this._hass;
			host.appendChild(cardElement);
		} catch (_e) {
			host.innerHTML = `<div class="info-badge">ApexCharts-Karte nicht verfügbar (bitte custom:apexcharts-card installieren)</div>`;
		}
	}

	_openMoreInfo(entityId) {
		if (!entityId) return;
		const ev = new CustomEvent("hass-more-info", {
			detail: { entityId },
			bubbles: true,
			composed: true,
		});

		// Primary: dispatch from this card element.
		this.dispatchEvent(ev);

		// Extra robustness: also dispatch from the HA root element (some wrappers/listeners are finicky).
		try {
			const haRoot = document.querySelector("home-assistant");
			haRoot?.dispatchEvent?.(ev);
		} catch (_e) {
			// ignore
		}

		// Fallback: setting moreInfoEntityId is commonly supported.
		try {
			if (this._hass && ("moreInfoEntityId" in this._hass)) {
				this._hass.moreInfoEntityId = entityId;
			}
		} catch (_e) {
			// ignore
		}
		try {
			const haRoot = document.querySelector("home-assistant");
			if (haRoot?.hass && ("moreInfoEntityId" in haRoot.hass)) {
				haRoot.hass.moreInfoEntityId = entityId;
			}
		} catch (_e) {
			// ignore
		}
	}

	_triggerEntity(entityId, turnOn = true) {
		if (!entityId || !this._hass) return;
		const [domain] = entityId.split(".");
		if (domain === "button") {
			return this._hass.callService("button", "press", { entity_id: entityId });
		}
		if (domain === "switch") {
			return this._hass.callService("switch", turnOn ? "turn_on" : "turn_off", { entity_id: entityId });
		}
		if (domain === "input_boolean") {
			return this._hass.callService("input_boolean", turnOn ? "turn_on" : "turn_off", { entity_id: entityId });
		}
		return this._hass.callService("homeassistant", turnOn ? "turn_on" : "turn_off", { entity_id: entityId });
	}

	async _readBlueRiiot(config) {
		if (this._blueriiotReadPending) return;
		this._blueriiotReadPending = true;
		this._render();
		try {
			// Both backend paths await the measurement and coordinator refresh.
			if (config.blueriiot_read_button) {
				await this._triggerEntity(config.blueriiot_read_button, true);
			} else if (this._hasService("pool_controller", "read_blueriiot")) {
				await this._hass.callService("pool_controller", "read_blueriiot", this._buildTargetObject());
			}
		} catch (_e) {
			// A failed request has finished too; release the active state for a retry.
		} finally {
			this._blueriiotReadPending = false;
			this._render();
		}
	}

	_runOptimisticAction(key, value, execute, timeout = 12000) {
		if (!this._optimisticActions) this._optimisticActions = new Map();
		const expiresAt = Date.now() + timeout;
		this._optimisticActions.set(key, { value, expiresAt });
		this._render();
		window.setTimeout(() => {
			const pending = this._optimisticActions?.get(key);
			if (pending && pending.expiresAt <= Date.now()) {
				this._optimisticActions.delete(key);
				this._render();
			}
		}, timeout + 50);
		try {
			Promise.resolve(execute()).catch(() => {
				this._optimisticActions?.delete(key);
				this._render();
			});
		} catch (_e) {
			this._optimisticActions.delete(key);
			this._render();
		}
	}

	_applyOptimisticActions(data) {
		data = { ...data, blueriiotReadPending: !!this._blueriiotReadPending };
		const pendingActions = this._optimisticActions;
		if (!pendingActions?.size) return data;
		const next = { ...data };
		const states = {
			maintenance: () => next.maintenanceActive,
			away: () => next.awayActive,
			"power-saving": () => next.powerSavingActive,
			aux: () => next.auxOn,
			"dynamic-target": () => this._isDynamicTargetActive(next.dynamicTargetProfile),
			"mode:bathing": () => next.bathingState.active,
			"mode:filter": () => next.filterState.active,
			"mode:chlorine": () => next.chlorState.active,
			"mode:pause": () => next.pauseState.active,
			temperature: () => next.targetBase,
		};
		for (const [key, pending] of pendingActions) {
			if (pending.expiresAt <= Date.now()) {
				pendingActions.delete(key);
				continue;
			}
			const current = states[key]?.();
			if (current === pending.value) {
				pendingActions.delete(key);
				continue;
			}
			switch (key) {
				case "maintenance": next.maintenanceActive = pending.value; break;
				case "away": next.awayActive = pending.value; break;
				case "power-saving": next.powerSavingActive = pending.value; break;
				case "aux": next.auxOn = pending.value; break;
				case "dynamic-target": next.dynamicTargetProfile = pending.value ? "optimistic" : "off"; break;
				case "mode:bathing": next.bathingState = { ...next.bathingState, active: pending.value }; break;
				case "mode:filter": next.filterState = { ...next.filterState, active: pending.value }; break;
				case "mode:chlorine": next.chlorState = { ...next.chlorState, active: pending.value }; break;
				case "mode:pause": next.pauseState = { ...next.pauseState, active: pending.value }; break;
				case "temperature": {
					const targetOffset = Number.isFinite(Number(next.targetOffset))
						? Number(next.targetOffset)
						: (Number(next.targetEffective) - Number(next.targetBase) || 0);
					const tempConfig = this._effectiveTempConfig();
					next.target = pending.value;
					next.targetBase = pending.value;
					next.targetEffective = pending.value + targetOffset;
					next.targetAngle = this._calcDial(pending.value, tempConfig.min_temp, tempConfig.max_temp);
					next.effectiveTargetAngle = this._calcDial(next.targetEffective, tempConfig.min_temp, tempConfig.max_temp);
					break;
				}
			}
		}
		return next;
	}

	_hasService(domain, service) {
		const services = this._hass?.services;
		return !!(services && services[domain] && services[domain][service]);
	}

	_formatCostDebug(view, costEntities) {
		const d = this._costDebugState || {};
		const cost = costEntities?.cost || d.cost || "-";
		const net = costEntities?.net || d.net || "-";
		return [
			"cost-debug",
			`view=${view || d.view || "-"}`,
			`cost=${cost}`,
			`net=${net}`,
			`key=${d.key || "-"}`,
			`renderedKey=${d.renderedKey || "-"}`,
			`phase=${d.phase || "-"}`,
			`helpersOk=${d.helpersOk === undefined ? "-" : String(!!d.helpersOk)}`,
			`pickerCreated=${d.pickerCreated === undefined ? "-" : String(!!d.pickerCreated)}`,
			`graphCreated=${d.graphCreated === undefined ? "-" : String(!!d.graphCreated)}`,
			`lastPickerEvent=${d.lastPickerEvent || "-"}`,
			`lastPickerAt=${d.lastPickerAt || "-"}`,
			`lastGraphRefresh=${d.lastGraphRefresh || "-"}`,
			`lastError=${d.lastError || "-"}`,
		].join("\n");
	}

	_updateCostDebugPanel(view, costEntities) {
		try {
			const el = this.shadowRoot?.querySelector("[data-cost-debug]");
			if (!el) return;
			el.textContent = this._formatCostDebug(view, costEntities);
		} catch (_e) {
			// ignore
		}
	}

	_requestBackendEntityRefresh(eff) {
		if (!this._hass || !eff) return;
		const ids = [
			eff.climate_entity,
			eff.away_entity,
			eff.main_switch_on_entity,
			eff.pump_switch_on_entity,
			eff.aux_heating_switch_on_entity,
			eff.manual_timer_entity,
			eff.auto_filter_timer_entity,
			eff.pause_timer_entity,
			eff.should_main_on_entity,
			eff.should_pump_on_entity,
			eff.should_aux_on_entity,
		].filter(Boolean);
		ids.forEach((eid) => {
			try {
				this._hass.callService("homeassistant", "update_entity", { entity_id: eid });
			} catch (e) {
				// best-effort: ignore errors
			}
		});
	}

	_getStatusText(hvac, hvacAction, maintenance, bathing, filtering, chlorinating, paused) {
		const lang = _langFromHass(this._hass);
		if (maintenance) return _t(lang, "status.maintenance");
		if (this._renderData?.awayActive) return _t(lang, "status.away");
		if (this._renderData?.powerSavingActive) return _t(lang, "status.power_saving");
		if (paused) return _t(lang, "status.pause");
		if (bathing) return _t(lang, "status.bathing");
		if (chlorinating) return _t(lang, "status.chlorine");
		if (filtering) return _t(lang, "status.filter");
		if (hvacAction === "heating" || hvacAction === "heat") return _t(lang, "status.heating");
		if (hvacAction === "idle") return _t(lang, "status.idle");
		if (hvac === "off") return _t(lang, "status.off");
		return hvac || "–";
	}

	_sensorHealthLabel(code, problem) {
		const lang = _langFromHass(this._hass);
		const normalized = String(code || "").toLowerCase();
		if (normalized === "esp32_and_water_sensor_unreachable") return _t(lang, "ui.sensor_health_both_unreachable");
		if (normalized === "esp32_unreachable") return _t(lang, "ui.sensor_health_esp32_unreachable");
		if (normalized === "water_sensor_unreachable") return _t(lang, "ui.sensor_health_water_sensor_unreachable");
		if (normalized === "ok") return _t(lang, "ui.sensor_health_ok");
		if (normalized === "unknown" || normalized === "not_configured") return _t(lang, "ui.sensor_health_unknown");
		return problem ? _t(lang, "ui.sensor_health_title") : _t(lang, "ui.sensor_health_ok");
	}

	_waterSafetyStatusLabel(status) {
		const lang = _langFromHass(this._hass);
		const normalized = String(status || "").toLowerCase();
		if (normalized === "critical") return _t(lang, "ui.water_safety_critical");
		if (normalized === "warning") return _t(lang, "ui.water_safety_warning");
		if (normalized === "ok") return _t(lang, "ui.water_safety_ok");
		return null;
	}

	_waterSafetyReasonLabel(reason) {
		const lang = _langFromHass(this._hass);
		const normalized = String(reason || "").toLowerCase();
		if (normalized === "very_low_orp") return _t(lang, "ui.water_safety_reason_very_low_orp");
		if (normalized === "high_ph_low_orp") return _t(lang, "ui.water_safety_reason_high_ph_low_orp");
		if (normalized === "low_orp") return _t(lang, "ui.water_safety_reason_low_orp");
		if (normalized === "ph_out_of_range") return _t(lang, "ui.water_safety_reason_ph_out_of_range");
		return null;
	}

	_waterSafetyMessage(d) {
		const status = String(d?.waterSafetyStatus || "").toLowerCase();
		if (!status || status === "unknown") return "";
		const label = d.waterSafetyStatusLabel || this._waterSafetyStatusLabel(status);
		const reason = d.waterSafetyReasonLabel || this._waterSafetyReasonLabel(d.waterSafetyReason);
		if (status === "ok") return label || "";
		return reason ? `${label}: ${reason}` : (label || "");
	}

	_powerSavingReasonText(d) {
		if (!d?.powerSavingActive) return "";
		const lang = _langFromHass(this._hass);
		const labels = {
			de: {
				head: "Stromsparen",
				stage2: "Stufe 2 (Zusatzheizung)",
				stage1: "Stufe 1 (Pumpe)",
				no_heat_demand: "aus – kein Heizbedarf",
				sensors_missing: "wartet – Sensorwerte fehlen",
				quiet: "wartet – Ruhezeit aktiv",
				away: "wartet – Abwesend aktiv",
				pause: "wartet – Pause aktiv",
				maintenance: "wartet – Wartung aktiv",
				waiting: "wartet – PV unter Schwellwert",
			},
			en: {
				head: "Power saving",
				stage2: "Stage 2 (Aux heater)",
				stage1: "Stage 1 (Pump)",
				no_heat_demand: "off – no heat demand",
				sensors_missing: "waiting – missing live sensor values",
				quiet: "waiting – quiet hours active",
				away: "waiting – away mode active",
				pause: "waiting – pause active",
				maintenance: "waiting – maintenance active",
				waiting: "waiting – PV below threshold",
			},
		};
		const L = labels[lang] || labels.en;
		const heatReasonNorm = String(d.heatReason || "").toLowerCase();
		const compareTarget = Number.isFinite(Number(d.targetEffective))
			? Number(d.targetEffective)
			: (Number.isFinite(Number(d.targetBase)) ? Number(d.targetBase) : Number(d.target));
		const noHeatDemand = (
			(d.current != null)
			&& (compareTarget != null)
			&& Number.isFinite(Number(d.current))
			&& Number.isFinite(Number(compareTarget))
			&& Number(d.current) >= Number(compareTarget)
		);
		const noHeatDemandByReason = (
			d.powerSavingAvailable
			&& !d.maintenanceActive
			&& !d.pauseState?.active
			&& !d.awayActive
			&& !d.quiet
			&& Number(d.powerSavingStage || 0) === 0
			&& heatReasonNorm === "off"
		);
		let detail = L.waiting;
		if (!d.powerSavingAvailable) detail = L.sensors_missing;
		else if (d.maintenanceActive) detail = L.maintenance;
		else if (d.pauseState?.active) detail = L.pause;
		else if (d.awayActive) detail = L.away;
		else if (d.quiet) detail = L.quiet;
		else if (noHeatDemand || noHeatDemandByReason) detail = L.no_heat_demand;
		else if (d.powerSavingStage === 2) detail = L.stage2;
		else if (d.powerSavingStage === 1) detail = L.stage1;
		return `${L.head}: ${detail}`;
	}

	_heatReasonLabel(reason) {
		const lang = _langFromHass(this._hass);
		const r = String(reason || "").toLowerCase();
		const labels = {
			de: {
				off: "Aus",
				disabled: "Deaktiviert",
				bathing: "Baden",
				chlorine: "Chloren",
				filter: "Filtern",
				preheat: "Vorheizen (Kalender)",
				power_saving: "Stromsparen",
				pv: "PV-Überschuss",
				thermostat: "Thermostat",
			},
			en: {
				off: "Off",
				disabled: "Disabled",
				bathing: "Bathing",
				chlorine: "Chlorine",
				filter: "Filter",
				preheat: "Preheat (calendar)",
				power_saving: "Power saving",
				pv: "PV surplus",
				thermostat: "Thermostat",
			},
			es: {
				off: "Apagado",
				disabled: "Desactivado",
				bathing: "Baño",
				chlorine: "Cloro",
				filter: "Filtrar",
				preheat: "Precalentar (calendario)",
				power_saving: "Ahorro energético",
				pv: "Excedente FV",
				thermostat: "Termostato",
			},
			fr: {
				off: "Arrêt",
				disabled: "Désactivé",
				bathing: "Bain",
				chlorine: "Chlore",
				filter: "Filtrer",
				preheat: "Préchauffage (calendrier)",
				power_saving: "Économie d'énergie",
				pv: "Surplus PV",
				thermostat: "Thermostat",
			},
		};
		return labels?.[lang]?.[r] || r || null;
	}

	_sanitizerModeLabel(mode) {
		const lang = _langFromHass(this._hass);
		const m = String(mode || "").toLowerCase();
		if (m === "chlorine") return _t(lang, "ui.sanitizer_chlorine");
		if (m === "saltwater") return _t(lang, "ui.sanitizer_saltwater");
		if (m === "mixed") return _t(lang, "ui.sanitizer_mixed");
		return m || null;
	}

	_sanitizerProductLabel(product) {
		const lang = _langFromHass(this._hass);
		const p = String(product || "").toLowerCase();
		if (!p) return null;
		if (p === "dichlor") return _t(lang, "ui.sanitizer_product_dichlor");
		if (p === "trichlor") return _t(lang, "ui.sanitizer_product_trichlor");
		if (p === "cal_hypo") return _t(lang, "ui.sanitizer_product_cal_hypo");
		if (p === "liquid_chlorine") return _t(lang, "ui.sanitizer_product_liquid_chlorine");
		if (p === "salt_cell") return _t(lang, "ui.sanitizer_product_salt_cell");
		if (p === "other") return _t(lang, "ui.sanitizer_product_other");
		return p;
	}

	_alkalinityStatusLabel(status) {
		const lang = _langFromHass(this._hass);
		const s = String(status || "").toLowerCase();
		const labels = {
			de: { unknown: "Unbekannt", very_low: "Sehr niedrig", low: "Niedrig", optimal: "Optimal", high: "Hoch", critical_high: "Kritisch hoch" },
			en: { unknown: "Unknown", very_low: "Very low", low: "Low", optimal: "Optimal", high: "High", critical_high: "Critical high" },
			es: { unknown: "Desconocido", very_low: "Muy bajo", low: "Bajo", optimal: "Óptimo", high: "Alto", critical_high: "Crítico alto" },
			fr: { unknown: "Inconnu", very_low: "Très bas", low: "Bas", optimal: "Optimal", high: "Élevé", critical_high: "Critique élevé" },
		};
		return labels?.[lang]?.[s] || labels.en[s] || s || null;
	}

	_alkalinityActionLabel(action) {
		const lang = _langFromHass(this._hass);
		const a = String(action || "").toLowerCase();
		if (a === "measure_first") return _t(lang, "ui.action_measure_first");
		if (a === "none") return _t(lang, "ui.action_none");
		if (a === "raise_bicarbonate") return _t(lang, "ui.action_raise_bicarbonate");
		if (a === "lower_ph_minus") return _t(lang, "ui.action_lower_ph_minus");
		if (a === "water_change_then_adjust") return _t(lang, "ui.action_water_change_then_adjust");
		return a || null;
	}

	_runReasonLabel(reason) {
		const lang = _langFromHass(this._hass);
		const r = String(reason || "").toLowerCase();
		const labels = {
			de: {
				maintenance: "Wartung",
				pause: "Pause",
				bathing: "Baden",
				chlorine: "Chloren",
				filter: "Filtern",
				preheat: "Vorheizen (Kalender)",
				power_saving: "Stromsparen",
				pv: "PV-Überschuss",
				frost: "Frostschutz",
				idle: "Leerlauf",
			},
			en: {
				maintenance: "Maintenance",
				pause: "Pause",
				bathing: "Bathing",
				chlorine: "Chlorine",
				filter: "Filtering",
				preheat: "Preheat (calendar)",
				power_saving: "Power saving",
				pv: "PV surplus",
				frost: "Frost protection",
				idle: "Idle",
			},
			es: {
				maintenance: "Mantenimiento",
				pause: "Pausa",
				bathing: "Baño",
				chlorine: "Cloro",
				filter: "Filtrar",
				preheat: "Precalentar (calendario)",
				power_saving: "Ahorro energético",
				pv: "Excedente FV",
				frost: "Protección contra heladas",
				idle: "Inactivo",
			},
			fr: {
				maintenance: "Maintenance",
				pause: "Pause",
				bathing: "Bain",
				chlorine: "Chlore",
				filter: "Filtration",
				preheat: "Préchauffage (calendrier)",
				power_saving: "Économie d'énergie",
				pv: "Surplus PV",
				frost: "Protection antigel",
				idle: "Inactif",
			},
		};
		return labels?.[lang]?.[r] || r || null;
	}

	_creditSourceLabel(source) {
		const s = String(source || "").toLowerCase();
		if (!s) return null;
		if (s === "thermostat") return this._heatReasonLabel("thermostat");
		return this._runReasonLabel(s) || this._heatReasonLabel(s) || s;
	}

	_renderStatusMidIcon(d) {
		const title = d.statusText || "";
		const lang = _langFromHass(this._hass);
		const heatReason = String(d.heatReason || "").toLowerCase();
		const runReason = String(d.runReason || "").toLowerCase();

		// Choose what to display:
		// - if the backend explicitly says heating is disabled -> show that
		// - else if heating has a specific reason (pv/preheat/bathing/...) -> show heat reason
		// - else if the pool is running for a reason (filter/chlorine/...) -> show run reason
		const showKey = (heatReason === "disabled")
			? "disabled"
			: (heatReason && heatReason !== "off")
				? heatReason
				: (runReason && runReason !== "idle")
					? runReason
					: "";
		const isHeatKey = (heatReason === "disabled") || (heatReason && heatReason !== "off" && showKey === heatReason);

		const label = isHeatKey ? this._heatReasonLabel(showKey) : this._runReasonLabel(showKey);
		const heatPrefix = {
			de: "Heizgrund",
			en: "Heat reason",
			es: "Motivo de calefacción",
			fr: "Raison de chauffe",
		}[lang] || "Heat reason";
		const runPrefix = {
			de: "Grund",
			en: "Reason",
			es: "Motivo",
			fr: "Raison",
		}[lang] || "Reason";
		const tip = label ? `${isHeatKey ? heatPrefix : runPrefix}: ${label}` : title;
		const moreInfoEntityId = (d.heatReasonEntityId && isHeatKey)
			? d.heatReasonEntityId
			: (d.runReasonEntityId && !isHeatKey)
				? d.runReasonEntityId
				: (d.runReasonEntityId || d.heatReasonEntityId || d.climateEntityId || null);
		const moreInfo = moreInfoEntityId ? `data-more-info="${moreInfoEntityId}"` : "";

		if (showKey) {
			if (showKey === "pv") return `<span ${moreInfo}><ha-icon icon="mdi:solar-power" title="${tip}"></ha-icon></span>`;
			if (showKey === "power_saving") return `<span ${moreInfo}><ha-icon icon="mdi:leaf" title="${tip}"></ha-icon></span>`;
			if (showKey === "preheat") return `<span ${moreInfo}><ha-icon icon="mdi:calendar-clock" title="${tip}"></ha-icon></span>`;
			if (showKey === "bathing") return `<span ${moreInfo}><ha-icon icon="mdi:pool" title="${tip}"></ha-icon></span>`;
			if (showKey === "chlorine") return `<span ${moreInfo}><ha-icon icon="mdi:fan" title="${tip}"></ha-icon></span>`;
			if (showKey === "filter") return `<span ${moreInfo}><ha-icon icon="mdi:rotate-right" title="${tip}"></ha-icon></span>`;
			if (showKey === "pause") return `<span ${moreInfo}><ha-icon icon="mdi:pause-circle" title="${tip}"></ha-icon></span>`;
			if (showKey === "frost") return `<span ${moreInfo}><ha-icon icon="mdi:snowflake" title="${tip}"></ha-icon></span>`;
			if (showKey === "maintenance") return `<span ${moreInfo}><ha-icon icon="mdi:tools" title="${tip}"></ha-icon></span>`;
			if (showKey === "disabled") return `<span ${moreInfo}><ha-icon icon="mdi:radiator-off" title="${tip}"></ha-icon></span>`;
			// Unknown value: show radiator with the raw label.
			return `<span ${moreInfo}><ha-icon icon="mdi:radiator" title="${tip}"></ha-icon></span>`;
		}

		// Legacy fallback: infer from UI state (still clickable; fallback to climate entity)
		if (d.pauseState?.active) return `<span ${moreInfo}><ha-icon icon="mdi:pause-circle" title="${title}" style="color:#e67e22"></ha-icon></span>`;
		if (d.bathingState?.active) return `<span ${moreInfo}><ha-icon icon="mdi:pool" title="${title}" style="color:#8a3b32"></ha-icon></span>`;
		if (d.chlorState?.active) return `<span ${moreInfo}><ha-icon icon="mdi:fan" title="${title}" style="color:#27ae60"></ha-icon></span>`;
		if (d.filterState?.active) return `<span ${moreInfo}><ha-icon icon="mdi:rotate-right" title="${title}" style="color:#2a7fdb"></ha-icon></span>`;
		if (d.hvacAction === "heating" || d.hvacAction === "heat") return `<span ${moreInfo}><ha-icon icon="mdi:radiator" title="${title}" style="color:#c0392b"></ha-icon></span>`;
		if (d.hvac === "off") return `<span ${moreInfo}><ha-icon icon="mdi:power" title="${title}" style="color:var(--secondary-text-color)"></ha-icon></span>`;
		return `<span ${moreInfo}><ha-icon icon="mdi:thermometer" title="${title}" style="color:var(--secondary-text-color)"></ha-icon></span>`;
	}

	_renderDialTimer(d) {
		const lang = _langFromHass(this._hass);
		const buildBar = (pct, gradient, label, mins) => `
			<div class="timer-bar"><div class="timer-fill" style="width: ${pct}%; background: ${gradient};"></div></div>
			<div class="timer-text">${label}: ${mins} min</div>`;
		let inner = "";
		let hasVisibleTimer = false;
		if (d.frostState?.active && d.frostEta != null) {
			hasVisibleTimer = true;
			inner = buildBar(d.frostProgress * 100, 'linear-gradient(90deg, #2a7fdb, #5c4ac7)', _t(lang, "ui.frost"), d.frostEta);
		} else if (d.bathingState?.active && d.bathingEta != null) {
			hasVisibleTimer = true;
			inner = buildBar(d.bathingProgress * 100, 'linear-gradient(90deg, #8a3b32, #c0392b)', _t(lang, "actions.bathing"), d.bathingEta);
		} else if (d.filterState?.active && d.filterEta != null) {
			hasVisibleTimer = true;
			inner = buildBar(d.filterProgress * 100, 'linear-gradient(90deg, #2a7fdb, #3498db)', _t(lang, "actions.filter"), d.filterEta);
		} else if (d.chlorState?.active && d.chlorEta != null) {
			hasVisibleTimer = true;
			inner = buildBar(d.chlorProgress * 100, 'linear-gradient(90deg, #27ae60, #2ecc71)', _t(lang, "actions.chlorine"), d.chlorEta);
		} else if (d.chlorState?.active) {
			hasVisibleTimer = true;
			inner = `<div class="timer-text" style="font-weight: 600; color: #27ae60;">${_t(lang, "dial.chlorine_active")}</div>`;
		} else if (d.pauseState?.active && d.pauseEta != null) {
			hasVisibleTimer = true;
			inner = buildBar(d.pauseProgress * 100, 'linear-gradient(90deg, #e67e22, #f39c12)', _t(lang, "actions.pause"), d.pauseEta);
		} else {
			inner = "";
		}

		if (!hasVisibleTimer) {
			return `<div class="dial-timer idle" aria-hidden="true"><div class="timer-bar"><div class="timer-fill" style="width: 0%; background: transparent;"></div></div><div class="timer-text">&nbsp;</div></div>`;
		}
		return `<div class="dial-timer">${inner}</div>`;
	}

	_formatEventTime(startTs, endTs) {
		if (!startTs) return "";
		const locale = this._hass?.locale?.language || this._hass?.language || undefined;
		const start = new Date(startTs);
		if (isNaN(start.getTime())) {
			return endTs && endTs !== startTs ? `${startTs} - ${endTs}` : startTs;
		}
		const startStr = start.toLocaleString(locale, { weekday: "short", day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
		if (!endTs) return startStr;
		const end = new Date(endTs);
		if (isNaN(end.getTime())) return `${startStr} - ${endTs}`;
		const endStr = end.toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit" });
		return `${startStr} - ${endStr}`;
	}

	_modeState(h, entity, untilEntity, fallbackActiveEntity) {
		const now = Date.now();
		let active = false;
		let eta = null;
		if (entity && h.states[entity]) {
			active = this._isOn(h.states[entity]);
		}
		if (!active && fallbackActiveEntity && h.states[fallbackActiveEntity]) {
			active = this._isOn(h.states[fallbackActiveEntity]);
		}
		if (untilEntity && h.states[untilEntity]?.state) {
			const ts = new Date(h.states[untilEntity].state).getTime();
			if (!Number.isNaN(ts) && ts > now) {
				active = true;
				eta = Math.max(0, Math.round((ts - now) / 60000));
			}
		}
		return { active, eta };
	}

	_simpleTimerState(h, timerEntity) {
		if (!timerEntity || !h.states[timerEntity]) return { active: false, eta: null, duration_minutes: null };
		const st = h.states[timerEntity];
		const eta = this._num(st.state);
		const duration = this._num(st.attributes?.duration_minutes);
		const activeAttr = st.attributes?.active;
		const active = (activeAttr === true || activeAttr === "true") || (eta != null && eta > 0);
		return { active, eta: (eta != null ? Math.max(0, Math.round(eta)) : null), duration_minutes: duration };
	}

	_manualTimerState(h, timerEntity, expectedType) {
		if (!timerEntity || !h.states[timerEntity]) return { active: false, eta: null, duration_minutes: null };
		const st = h.states[timerEntity];
		const eta = this._num(st.state);
		const duration = this._num(st.attributes?.duration_minutes);
		const type = st.attributes?.type;
		const activeAttr = st.attributes?.active;
		const activeBase = (activeAttr === true || activeAttr === "true") || (eta != null && eta > 0);
		const active = activeBase && (!expectedType || type === expectedType);
		return { active, eta: (active && eta != null ? Math.max(0, Math.round(eta)) : null), duration_minutes: duration, type };
	}

	_calcDial(val, min, max) {
		const pct = this._clamp((val - min) / (max - min), 0, 1);
		return Math.round(pct * 270);
	}

	_arcPath(cx, cy, r, startDeg, sweepDeg) {
		const sweep = Number(sweepDeg);
		if (!Number.isFinite(sweep) || sweep === 0) return "";
		const startRad = (startDeg * Math.PI) / 180;
		const endRad = ((startDeg + sweep) * Math.PI) / 180;
		const x1 = cx + r * Math.cos(startRad);
		const y1 = cy + r * Math.sin(startRad);
		const x2 = cx + r * Math.cos(endRad);
		const y2 = cy + r * Math.sin(endRad);
		const largeArc = Math.abs(sweep) > 180 ? 1 : 0;
		const sweepFlag = sweep >= 0 ? 1 : 0;
		return `M ${x1} ${y1} A ${r} ${r} 0 ${largeArc} ${sweepFlag} ${x2} ${y2}`;
	}

	_num(v) {
		if (v == null || v === '') return null;
		let str = String(v).trim();
		str = str.replace(/[a-zA-Z°%]+/g, '').trim();
		str = str.replace(',', '.');
		const n = Number(str);
		return Number.isFinite(n) ? n : null;
	}

	_clamp(v, a, b) {
		return Math.min(Math.max(v, a), b);
	}

	_isOn(stateObj) {
		if (!stateObj) return false;
		return stateObj.state === "on" || stateObj.state === "heat" || stateObj.state === "heating";
	}

	_pct(val, min, max) {
		return this._clamp(((val - min) / (max - min)) * 100, 0, 100);
	}

	_getEntityIdsForContent(content, c) {
		const ids = [];
		const push = (...vals) => {
			vals.filter(Boolean).forEach((v) => ids.push(v));
		};
		const view = (c?.cost_view || DEFAULTS.cost_view || "day").toString().trim();
		switch (content) {
			case "pv":
				push(
						c?.power_saving_active_entity,
					c?.pv_smoothed_entity,
					c?.pv_power_entity,
					c?.power_entity,
					c?.pv_house_load_entity,
					c?.pv_surplus_for_pool_entity,
					c?.power_saving_pump_threshold_entity,
					c?.power_saving_aux_threshold_entity,
				);
				break;
			case "controller":
				push(
					c?.climate_entity,
						c?.away_entity,
					c?.power_saving_active_entity,
					c?.power_saving_available_entity,
					c?.outdoor_temp_entity,
					c?.maintenance_entity,
					c?.sensor_health_problem_entity,
					c?.sensor_health_status_entity,
					c?.sensor_health_message_entity,
					c?.sensor_health_esp32_reachable_entity,
					c?.sensor_health_water_sensor_reachable_entity,
					c?.heat_reason_entity,
					c?.run_reason_entity,
					c?.run_credit_source_entity,
					c?.run_credit_minutes_entity,
					c?.filter_credit_minutes_entity,
					c?.filter_missing_minutes_entity,
					c?.frost_credit_minutes_entity,
					c?.frost_credit_shift_minutes_entity,
					c?.sanitizer_mode_entity,
					c?.main_switch_on_entity,
					c?.pump_switch_on_entity,
					c?.aux_heating_switch_on_entity,
					c?.should_main_on_entity,
					c?.should_pump_on_entity,
					c?.should_aux_on_entity,
					c?.manual_timer_entity,
					c?.auto_filter_timer_entity,
					c?.pause_timer_entity,
					c?.frost_timer_entity,
					c?.bathing_entity,
					c?.bathing_until,
					c?.bathing_active_binary,
					c?.filter_entity,
					c?.filter_until,
					c?.next_filter_in,
					c?.chlorine_entity,
					c?.chlorine_until,
					c?.chlorine_active_entity,
					c?.pause_entity,
					c?.pause_until,
					c?.pause_active_entity,
					c?.frost_entity,
					c?.quiet_entity,
					c?.pv_entity,
					c?.pv_power_entity,
					c?.main_power_entity,
					c?.aux_power_entity,
					c?.power_entity,
					c?.event_rain_probability_entity,
					c?.event_rain_blocked_entity,
					c?.next_start_entity,
					c?.next_event_entity,
					c?.next_event_end_entity,
					c?.next_event_summary_entity,
				);
				break;
			case "calendar":
				push(
					c?.next_start_entity,
					c?.next_event_entity,
					c?.next_event_end_entity,
					c?.next_event_summary_entity,
					c?.next_filter_in,
					c?.next_frost_mins_entity,
					c?.run_credit_source_entity,
					c?.run_credit_minutes_entity,
					c?.filter_credit_minutes_entity,
					c?.frost_credit_minutes_entity,
					c?.frost_credit_shift_minutes_entity,
					c?.event_rain_probability_entity,
					c?.event_rain_blocked_entity,
					c?.frost_entity,
				);
				break;
			case "waterquality":
				push(
					c?.sanitizer_mode_entity,
					c?.sanitizer_product_entity,
					c?.ph_entity,
					c?.chlorine_value_entity,
					c?.salt_entity,
					c?.salt_add_entity,
					c?.tds_entity,
					c?.tds_assessment_entity,
					c?.water_safety_risk_entity,
					c?.water_safety_status_entity,
					c?.water_safety_reason_entity,
					c?.water_safety_orp_warning_entity,
					c?.water_safety_orp_critical_entity,
					c?.water_safety_ph_min_entity,
					c?.water_safety_ph_max_entity,
					this._derivedEntities?.water_safety_orp_warning_entity,
					this._derivedEntities?.water_safety_orp_critical_entity,
					this._derivedEntities?.water_safety_ph_min_entity,
					this._derivedEntities?.water_safety_ph_max_entity,
					c?.water_change_percent_entity,
					c?.water_change_liters_entity,
					c?.alkalinity_entity,
					c?.alkalinity_status_entity,
					c?.alkalinity_action_entity,
					c?.alkalinity_target_entity,
					c?.alkalinity_total_dose_entity,
					c?.alkalinity_step_dose_entity,
					c?.alkalinity_steps_entity,
					c?.alkalinity_wait_entity,
					c?.alkalinity_water_change_entity,
					c?.ph_plus_entity,
					c?.ph_minus_entity,
					c?.chlor_dose_entity,
				);
				break;
			case "maintenance":
				push(
					c?.maintenance_entity,
					c?.sensor_health_problem_entity,
					c?.sensor_health_status_entity,
					c?.sensor_health_message_entity,
					c?.sensor_health_esp32_reachable_entity,
					c?.sensor_health_water_sensor_reachable_entity,
					c?.sanitizer_mode_entity,
					c?.sanitizer_product_entity,
					c?.ph_entity,
					c?.chlorine_value_entity,
					c?.salt_entity,
					c?.salt_add_entity,
					c?.tds_entity,
					c?.tds_assessment_entity,
					c?.water_safety_risk_entity,
					c?.water_safety_status_entity,
					c?.water_safety_reason_entity,
					c?.water_change_percent_entity,
					c?.water_change_liters_entity,
					c?.alkalinity_entity,
					c?.alkalinity_status_entity,
					c?.alkalinity_action_entity,
					c?.alkalinity_target_entity,
					c?.alkalinity_total_dose_entity,
					c?.alkalinity_step_dose_entity,
					c?.alkalinity_steps_entity,
					c?.alkalinity_wait_entity,
					c?.alkalinity_water_change_entity,
					c?.ph_plus_entity,
					c?.ph_minus_entity,
					c?.chlor_dose_entity,
				);
				break;
			case "cost": {
				const costEntities = this._getCostEntities(view);
				push(costEntities.cost, costEntities.net);
				break;
			}
			default:
				break;
		}
		return Array.from(new Set(ids));
	}

	_hasRelevantChanges(oldHass, newHass, excludeEntityIds = null) {
		if (!this._config) return true;
		const exclude = excludeEntityIds instanceof Set
			? excludeEntityIds
			: new Set(Array.isArray(excludeEntityIds) ? excludeEntityIds : []);
		
		const relevantEntities = [
			this._config.climate_entity,
			this._config.away_entity,
			this._config.power_saving_active_entity,
			this._config.power_saving_available_entity,
			this._config.outdoor_temp_entity,
			this._config.next_frost_mins_entity,
			this._config.maintenance_entity,
			this._config.sensor_health_problem_entity,
			this._config.sensor_health_status_entity,
			this._config.sensor_health_message_entity,
			this._config.sensor_health_esp32_reachable_entity,
			this._config.sensor_health_water_sensor_reachable_entity,
			this._config.heat_reason_entity,
			this._config.run_reason_entity,
			this._config.run_credit_source_entity,
			this._config.run_credit_minutes_entity,
			this._config.filter_credit_minutes_entity,
			this._config.filter_missing_minutes_entity,
			this._config.frost_credit_minutes_entity,
			this._config.frost_credit_shift_minutes_entity,
			this._config.sanitizer_mode_entity,
			this._config.aux_entity,
			this._config.manual_timer_entity,
			this._config.auto_filter_timer_entity,
			this._config.pause_timer_entity,
			// Physische Schalter-Status-Entities explizit aufnehmen:
			this._config.main_switch_on_entity,
			this._config.pump_switch_on_entity,
			this._config.aux_heating_switch_on_entity,
			// Legacy timer model (backward compatible)
			this._config.bathing_entity,
			this._config.bathing_until,
			this._config.bathing_active_binary,
			this._config.filter_entity,
			this._config.filter_until,
			this._config.next_filter_in,
			this._config.chlorine_entity,
			this._config.chlorine_until,
			this._config.chlorine_active_entity,
			this._config.pause_entity,
			this._config.pause_until,
			this._config.pause_active_entity,
			this._config.frost_entity,
			this._config.quiet_entity,
			this._config.pv_entity,
			this._config.pv_power_entity,
			this._config.pv_smoothed_entity,
			this._config.pv_house_load_entity,
			this._config.pv_surplus_for_pool_entity,
			this._config.power_saving_pump_threshold_entity,
			this._config.power_saving_aux_threshold_entity,
			this._config.should_main_on_entity,
			this._config.should_pump_on_entity,
			this._config.should_aux_on_entity,
			this._config.main_power_entity,
			this._config.aux_power_entity,
			this._config.power_entity,
			this._config.ph_entity,
			this._config.chlorine_value_entity,
			this._config.salt_entity,
			this._config.salt_add_entity,
			this._config.tds_entity,
			this._config.tds_assessment_entity,
			this._config.water_change_percent_entity,
			this._config.water_change_liters_entity,
			this._config.ph_plus_entity,
			this._config.ph_minus_entity,
			this._config.chlor_dose_entity,
			this._config.next_start_entity,
			this._config.next_event_entity,
			this._config.next_event_end_entity,
			this._config.next_event_summary_entity,
			this._config.event_rain_probability_entity,
			this._config.event_rain_blocked_entity,
			// Costs (derived sensors)
			this._config.cost_entity_daily,
			this._config.cost_net_entity_daily,
			this._config.cost_entity_monthly,
			this._config.cost_net_entity_monthly,
			this._config.cost_entity_yearly,
			this._config.cost_net_entity_yearly,
		].filter(Boolean).filter((id) => !exclude.has(id));

		const derived = this._derivedEntities ? Object.values(this._derivedEntities).filter(Boolean).filter((id) => !exclude.has(id)) : [];
		const allRelevant = relevantEntities.concat(derived);
		
		return allRelevant.some(entityId => {
			const oldState = oldHass.states[entityId];
			const newState = newHass.states[entityId];
			// Optional / nicht vorhandene Entities sollen keine Dauer-Re-Renders auslösen.
			if (!oldState && !newState) return false;
			if (!oldState || !newState) return true;
			return this._stateSig(entityId, oldState) !== this._stateSig(entityId, newState);
		});
	}

	_stateSig(entityId, st) {
		if (!st) return "";
		const [domain] = String(entityId).split(".");
		const a = st.attributes || {};
		const sig = { s: st.state };
		if (domain === "climate") {
			sig.a = {
				current_temperature: a.current_temperature,
				temperature: a.temperature,
				target_temp: a.target_temp,
				max_temp: a.max_temp,
				hvac_action: a.hvac_action,
				friendly_name: a.friendly_name,
			};
		} else if (domain === "sensor" && String(entityId).includes("timer_mins")) {
			sig.a = { active: a.active, duration_minutes: a.duration_minutes, type: a.type };
		} else if (domain === "sensor" && (String(entityId).endsWith("_heat_reason") || String(entityId).endsWith("_run_reason"))) {
			sig.a = { friendly_name: a.friendly_name };
		}
		return JSON.stringify(sig);
	}

	_getCostEntities(view) {
		const d = this._derivedEntities || {};
		const c = this._config || {};
		const dailyCost = c.cost_entity_daily || d.energy_cost_daily_entity || null;
		const dailyNet = c.cost_net_entity_daily || d.energy_cost_net_daily_entity || null;
		// Historical bars must never use legacy monthly totals with carry-over.
		return { cost: dailyCost, net: dailyNet };
	}

	_updateDialPreviewFromPointer(ev) {
		if (!this._hass || !this._config) return;
		const dial = this.shadowRoot?.querySelector("[data-dial]");
		if (!dial) return;
		const rect = dial.getBoundingClientRect();
		const tc = this._effectiveTempConfig();
		const progress = this._dialProgressFromClientXY(ev.clientX, ev.clientY, rect);
		if (progress == null) return;
		const temp = this._tempFromDialProgress(progress, tc.min_temp, tc.max_temp, tc.step);
		this._dialDragTemp = temp;
		this._updateDialPreview(temp);
	}

	_commitDialTargetIfAny() {
		if (!this._hass || !this._config) return;
		if (this._dialDragTemp == null) return;
		const newTemp = this._dialDragTemp;
		this._dialDragTemp = null;
		const climateEntityId = this._renderData?.climateEntityId || this._config?.climate_entity;
		this._runOptimisticAction("temperature", newTemp, () => this._hass.callService("climate", "set_temperature", {
			entity_id: climateEntityId,
			temperature: newTemp,
		}));
	}

	_dialProgressFromClientXY(clientX, clientY, rect) {
		if (!rect || !Number.isFinite(rect.width) || rect.width <= 0) return null;
		const cx = rect.left + rect.width / 2;
		const cy = rect.top + rect.height / 2;
		const dx = clientX - cx;
		const dy = clientY - cy;
		let deg = (Math.atan2(dy, dx) * 180) / Math.PI; // -180..180
		deg = (deg + 360) % 360; // 0..359 (0°=3 Uhr, 90°=6 Uhr)
		// Arc: Start 135°, Sweep 270° bis 45° (Gap 45°..135°)
		if (deg > 45 && deg < 135) {
			// Im Gap: zum nächstgelegenen Ende snappen
			return (deg < 90) ? 270 : 0;
		}
		// Map 135..360 -> 0..225, 0..45 -> 225..270
		return (deg >= 135) ? (deg - 135) : (225 + deg);
	}

	_isPointerOnTargetHandle(clientX, clientY, rect) {
		if (!rect || !Number.isFinite(rect.width) || rect.width <= 0) return false;
		const targetAngle = Number(this._renderData?.targetAngle);
		if (!Number.isFinite(targetAngle)) return false;
		const outer = Math.min(rect.width, rect.height) / 2;
		if (outer <= 0) return false;
		const cx = rect.left + rect.width / 2;
		const cy = rect.top + rect.height / 2;
		const radius = outer * 0.88;
		const theta = (135 + targetAngle) * Math.PI / 180;
		const tx = cx + radius * Math.cos(theta);
		const ty = cy + radius * Math.sin(theta);
		const dist = Math.hypot(clientX - tx, clientY - ty);
		const hitRadius = Math.max(10, outer * 0.09);
		return dist <= hitRadius;
	}

	_isPointerOnDialRing(clientX, clientY, rect) {
		if (!rect || !Number.isFinite(rect.width) || rect.width <= 0) return false;
		const cx = rect.left + rect.width / 2;
		const cy = rect.top + rect.height / 2;
		const dx = clientX - cx;
		const dy = clientY - cy;
		const r = Math.sqrt(dx * dx + dy * dy);
		const outer = Math.min(rect.width, rect.height) / 2;
		if (outer <= 0) return false;
		const ratio = r / outer;
		// Ring sits close to the outer edge (SVG radius 44 in a 100x100 box => ~0.88 of outer radius).
		// Use a tolerant band so it feels natural across sizes.
		return ratio >= 0.72 && ratio <= 1.02;
	}

	_tempFromDialProgress(progress, min, max, step) {
		const pct = this._clamp(progress / 270, 0, 1);
		let t = min + pct * (max - min);
		const s = Number(step) || 0.5;
		t = Math.round(t / s) * s;
		// 0.1er Floating-Fehler sauber machen
		t = Math.round(t * 10) / 10;
		return this._clamp(t, min, max);
	}

	_resolvePreferredPowerEntity(config = {}, derived = {}) {
		const states = this._hass?.states || {};
		const stateIds = Object.keys(states || {});
		const c = config || {};
		const d = derived || {};
		const invalid = new Set([
			c.pv_power_entity,
			d.pv_power_entity,
			c.pv_smoothed_entity,
			d.pv_smoothed_entity,
		].filter(Boolean));

		const climateEntity = c.climate_entity || d.climate_entity || "";
		let climateSlug = "";
		if (typeof climateEntity === "string" && climateEntity.includes(".")) {
			climateSlug = climateEntity.split(".")[1] || "";
		}

		const probes = [];
		if (climateSlug) {
			probes.push(`sensor.${climateSlug}_pool_leistung_gesamt`);
			probes.push(`sensor.${climateSlug}_power`);
		}

		const mainCandidate = d.main_power_entity || c.main_power_entity || "";
		if (typeof mainCandidate === "string" && mainCandidate.startsWith("sensor.")) {
			const base = mainCandidate.slice("sensor.".length);
			const m = base.match(/^(.*)_netz_leistung$/);
			if (m && m[1]) {
				probes.unshift(`sensor.${m[1]}_pool_leistung_gesamt`);
			}
		}

		const globalTotal = stateIds.find((entityId) => /_pool_leistung_gesamt$/i.test(entityId));
		if (globalTotal && !invalid.has(globalTotal)) return globalTotal;

		for (const probe of probes) {
			if (probe && !invalid.has(probe) && states[probe]) return probe;
		}

		const candidates = [
			...probes,
			d.power_entity,
			c.power_entity,
			d.main_power_entity,
			c.main_power_entity,
			d.aux_power_entity,
			c.aux_power_entity,
		].filter(Boolean);

		const unique = [...new Set(candidates)];
		const existing = unique.find((entityId) => !invalid.has(entityId) && !!states[entityId]);
		if (existing) return existing;
		return unique.find((entityId) => !invalid.has(entityId)) || null;
	}

	_updateDialPreview(newTemp) {
		const tc = this._effectiveTempConfig();
		const min = Number(tc.min_temp);
		const max = Number(tc.max_temp);
		const progress = 270 * this._clamp((newTemp - min) / (max - min), 0, 1);
		const angle = 135 + progress;
		const dot = this.shadowRoot?.querySelector("circle.ring-dot-target");
		if (dot) {
			const cx = 50 + 44 * Math.cos(angle * Math.PI / 180);
			const cy = 50 + 44 * Math.sin(angle * Math.PI / 180);
			dot.setAttribute("cx", String(cx));
			dot.setAttribute("cy", String(cy));
		}
		const label = this.shadowRoot?.querySelector(".temp-target-left");
		if (label) {
			const previewData = {
				...(this._renderData || {}),
				target: Number(newTemp),
				targetBase: Number(newTemp),
			};
			label.innerHTML = this._renderTargetWithOffset(previewData);
		}
	}

	_withDerivedConfig(c) {
		const d = this._derivedEntities || {};
		const prefer = (key) => {
			const v = c?.[key];
			if (v == null) return d[key] ?? v;
			if (typeof v === 'string' && v.trim() === '') return d[key] ?? v;
			return v;
		};

		return {
			...c,
			climate_entity: prefer('climate_entity'),
			device_id: prefer('device_id'),
			away_entity: prefer('away_entity'),
			power_saving_active_entity: prefer('power_saving_active_entity'),
			power_saving_available_entity: prefer('power_saving_available_entity'),
			away_start_button: prefer('away_start_button'),
			away_stop_button: prefer('away_stop_button'),
			blueriiot_read_button: prefer('blueriiot_read_button'),
			outdoor_temp_entity: prefer('outdoor_temp_entity'),
			next_frost_mins_entity: prefer('next_frost_mins_entity'),
			sanitizer_mode_entity: prefer('sanitizer_mode_entity'),
			main_switch_on_entity: prefer('main_switch_on_entity'),
			pump_switch_on_entity: prefer('pump_switch_on_entity'),
			aux_heating_switch_on_entity: prefer('aux_heating_switch_on_entity'),
			should_main_on_entity: prefer('should_main_on_entity'),
			should_pump_on_entity: prefer('should_pump_on_entity'),
			should_aux_on_entity: prefer('should_aux_on_entity'),
			maintenance_entity: prefer('maintenance_entity'),
			sensor_health_problem_entity: prefer('sensor_health_problem_entity'),
			sensor_health_status_entity: prefer('sensor_health_status_entity'),
			sensor_health_message_entity: prefer('sensor_health_message_entity'),
			sensor_health_esp32_reachable_entity: prefer('sensor_health_esp32_reachable_entity'),
			sensor_health_water_sensor_reachable_entity: prefer('sensor_health_water_sensor_reachable_entity'),
			heat_reason_entity: prefer('heat_reason_entity'),
			run_reason_entity: prefer('run_reason_entity'),
			run_credit_source_entity: prefer('run_credit_source_entity'),
			run_credit_minutes_entity: prefer('run_credit_minutes_entity'),
			filter_credit_minutes_entity: prefer('filter_credit_minutes_entity'),
			filter_missing_minutes_entity: prefer('filter_missing_minutes_entity'),
			frost_credit_minutes_entity: prefer('frost_credit_minutes_entity'),
			frost_credit_shift_minutes_entity: prefer('frost_credit_shift_minutes_entity'),
			manual_timer_entity: prefer('manual_timer_entity'),
			auto_filter_timer_entity: prefer('auto_filter_timer_entity'),
			pause_timer_entity: prefer('pause_timer_entity'),
			aux_entity: prefer('aux_entity'),
			aux_binary: prefer('aux_binary'),
			bathing_entity: prefer('bathing_entity'),
			bathing_start: prefer('bathing_start'),
			bathing_stop: prefer('bathing_stop'),
			bathing_until: prefer('bathing_until'),
			bathing_active_binary: prefer('bathing_active_binary'),
			filter_entity: prefer('filter_entity'),
			filter_start: prefer('filter_start'),
			filter_stop: prefer('filter_stop'),
			filter_until: prefer('filter_until'),
			next_filter_in: prefer('next_filter_in'),
			chlorine_entity: prefer('chlorine_entity'),
			chlorine_start: prefer('chlorine_start'),
			chlorine_stop: prefer('chlorine_stop'),
			chlorine_until: prefer('chlorine_until'),
			chlorine_active_entity: prefer('chlorine_active_entity'),
			pause_entity: prefer('pause_entity'),
			pause_start: prefer('pause_start'),
			pause_stop: prefer('pause_stop'),
			pause_until: prefer('pause_until'),
			pause_active_entity: prefer('pause_active_entity'),
			frost_entity: prefer('frost_entity'),
			quiet_entity: prefer('quiet_entity'),
			pv_entity: prefer('pv_entity'),
			pv_power_entity: prefer('pv_power_entity'),
			pv_smoothed_entity: prefer('pv_smoothed_entity'),
			pv_house_load_entity: prefer('pv_house_load_entity'),
			pv_surplus_for_pool_entity: prefer('pv_surplus_for_pool_entity'),
			power_saving_pump_threshold_entity: prefer('power_saving_pump_threshold_entity'),
			power_saving_aux_threshold_entity: prefer('power_saving_aux_threshold_entity'),
			main_power_entity: prefer('main_power_entity'),
			aux_power_entity: prefer('aux_power_entity'),
			power_entity: this._resolvePreferredPowerEntity(c, d),
			ph_entity: prefer('ph_entity'),
			chlorine_value_entity: prefer('chlorine_value_entity'),
			sanitizer_product_entity: prefer('sanitizer_product_entity'),
			// Config duration sensors
			filter_duration_entity: prefer('filter_duration_entity'),
			chlorine_duration_entity: prefer('chlorine_duration_entity'),
			bathing_duration_entity: prefer('bathing_duration_entity'),
			salt_entity: prefer('salt_entity'),
			salt_add_entity: prefer('salt_add_entity'),
			tds_entity: prefer('tds_entity'),
			tds_assessment_entity: prefer('tds_assessment_entity'),
			water_safety_risk_entity: prefer('water_safety_risk_entity'),
			water_safety_status_entity: prefer('water_safety_status_entity'),
			water_safety_reason_entity: prefer('water_safety_reason_entity'),
			water_safety_orp_warning_entity: prefer('water_safety_orp_warning_entity'),
			water_safety_orp_critical_entity: prefer('water_safety_orp_critical_entity'),
			water_safety_ph_min_entity: prefer('water_safety_ph_min_entity'),
			water_safety_ph_max_entity: prefer('water_safety_ph_max_entity'),
			water_change_percent_entity: prefer('water_change_percent_entity'),
			water_change_liters_entity: prefer('water_change_liters_entity'),
			alkalinity_entity: prefer('alkalinity_entity'),
			alkalinity_status_entity: prefer('alkalinity_status_entity'),
			alkalinity_action_entity: prefer('alkalinity_action_entity'),
			alkalinity_target_entity: prefer('alkalinity_target_entity'),
			alkalinity_total_dose_entity: prefer('alkalinity_total_dose_entity'),
			alkalinity_step_dose_entity: prefer('alkalinity_step_dose_entity'),
			alkalinity_steps_entity: prefer('alkalinity_steps_entity'),
			alkalinity_wait_entity: prefer('alkalinity_wait_entity'),
			alkalinity_water_change_entity: prefer('alkalinity_water_change_entity'),
			ph_plus_entity: prefer('ph_plus_entity'),
			ph_minus_entity: prefer('ph_minus_entity'),
			chlor_dose_entity: prefer('chlor_dose_entity'),
			next_start_entity: prefer('next_start_entity'),
			next_event_entity: prefer('next_event_entity'),
			next_event_end_entity: prefer('next_event_end_entity'),
			next_event_summary_entity: prefer('next_event_summary_entity'),
			event_rain_probability_entity: prefer('event_rain_probability_entity'),
			event_rain_blocked_entity: prefer('event_rain_blocked_entity'),
		};
	}

	async _getEntityRegistry() {
		if (!this._registry && this._hass) {
			this._registry = await this._hass.callWS({ type: "config/entity_registry/list" });
		}
		return this._registry || [];
	}

	_pickEntity(entries, domain, suffixes = []) {
		const list = Array.isArray(suffixes) ? suffixes.filter(Boolean) : [];
		const aliasTokens = {
			pv_smoothed: ["pv_geglattet"],
			pv_surplus_for_pool: ["pv_uberschuss_fur_pool"],
			power_saving_pump_threshold: ["stromsparen_schwelle_pumpe"],
			power_saving_aux_threshold: ["stromsparen_schwelle_zusatzheizung"],
		};
		for (const suffix of list) {
			const hit = entries.find((e) => e.entity_id?.startsWith(`${domain}.`) && e.unique_id?.endsWith(`_${suffix}`));
			if (hit?.entity_id) return hit.entity_id;
		}
		for (const suffix of list) {
			const tokens = [String(suffix).toLowerCase(), ...(aliasTokens[String(suffix)] || [])];
			const hit = entries.find((e) => {
				if (!e.entity_id?.startsWith(`${domain}.`)) return false;
				const entityId = String(e.entity_id || "").toLowerCase();
				const name = String(e.name || e.original_name || "").toLowerCase();
				return tokens.some((token) => entityId.includes(token) || name.includes(token));
			});
			if (hit?.entity_id) return hit.entity_id;
		}
		return null;
	}

	_pickEntityExactSuffix(entries, domain, suffixes = []) {
		const list = Array.isArray(suffixes) ? suffixes.filter(Boolean) : [];
		for (const suffix of list) {
			const hit = entries.find((e) => e.entity_id?.startsWith(`${domain}.`) && e.unique_id?.endsWith(`_${suffix}`));
			if (hit?.entity_id) return hit.entity_id;
		}
		return null;
	}

	async _ensureDerivedEntities() {
		if (!this._hass || (!this._config?.climate_entity && !this._config?.device_id)) return;
		if (
			this._derivedEntities
			&& this._derivedForClimate === this._config?.climate_entity
			&& this._derivedForDevice === this._config?.device_id
		) {
			return;
		}

		let reg = [];
		try {
			reg = await this._getEntityRegistry();
		} catch (e) {
			return;
		}
		let selected = reg.find((r) => r.entity_id === this._config?.climate_entity);
		if (!selected && this._config?.device_id) {
			selected = reg.find(
				(r) =>
					r.device_id === this._config.device_id
					&& r.platform === "pool_controller"
					&& r.entity_id?.startsWith("climate.")
			);
		}
		if (!selected?.config_entry_id) return;
		const ceid = selected.config_entry_id;
		const entries = reg.filter((r) => r.config_entry_id === ceid && r.platform === "pool_controller");

		this._derivedEntities = {
			device_id: selected.device_id || this._config?.device_id || null,
			target_temp_base_entity: this._pickEntity(entries, "sensor", ["target_temp_base"]) || null,
			target_temp_effective_entity: this._pickEntity(entries, "sensor", ["target_temp_effective"]) || null,
			target_temp_offset_entity: this._pickEntity(entries, "sensor", ["target_temp_offset"]) || null,
			dynamic_target_profile_entity: this._pickEntity(entries, "sensor", ["dynamic_target_profile"]) || null,
			outdoor_temp_entity: this._pickEntity(entries, "sensor", ["outdoor_temp"]) || null,
			next_frost_mins_entity: this._pickEntity(entries, "sensor", ["next_frost_mins"]) || null,
			sanitizer_mode_entity: this._pickEntity(entries, "sensor", ["sanitizer_mode"]) || null,
			away_entity: this._pickEntity(entries, "binary_sensor", ["away_active"]) || null,
			power_saving_active_entity: this._pickEntity(entries, "binary_sensor", ["power_saving_active"]) || null,
			power_saving_available_entity: this._pickEntity(entries, "binary_sensor", ["power_saving_available"]) || null,
			// Physical switch states (mirrors)
			main_switch_on_entity: this._pickEntity(entries, "binary_sensor", ["main_switch_on"]) || null,
			pump_switch_on_entity: this._pickEntity(entries, "binary_sensor", ["pump_switch_on"]) || null,
			aux_heating_switch_on_entity: this._pickEntity(entries, "binary_sensor", ["aux_heating_switch_on"]) || null,

			// Desired/should states exposed by the backend
			should_main_on_entity: this._pickEntity(entries, "binary_sensor", ["should_main_on"]) || null,
			should_pump_on_entity: this._pickEntity(entries, "binary_sensor", ["should_pump_on"]) || null,
			should_aux_on_entity: this._pickEntity(entries, "binary_sensor", ["should_aux_on", "should_aux_heating_on", "should_aux"]) || null,

			// Maintenance (hard lockout)
			maintenance_entity: this._pickEntity(entries, "binary_sensor", ["maintenance_active"]) || null,
			sensor_health_problem_entity: this._pickEntity(entries, "binary_sensor", ["sensor_health_problem"]) || null,
			sensor_health_esp32_reachable_entity: this._pickEntity(entries, "binary_sensor", ["sensor_health_esp32_reachable"]) || null,
			sensor_health_water_sensor_reachable_entity: this._pickEntity(entries, "binary_sensor", ["sensor_health_water_sensor_reachable"]) || null,
			sensor_health_status_entity: this._pickEntity(entries, "sensor", ["sensor_health_status"]) || null,
			sensor_health_message_entity: this._pickEntity(entries, "sensor", ["sensor_health_message"]) || null,
			away_start_button: this._pickEntity(entries, "button", ["away_start"]) || null,
			away_stop_button: this._pickEntity(entries, "button", ["away_stop"]) || null,
			blueriiot_read_button: this._pickEntity(entries, "button", ["read_blueriiot"]) || null,

			// Transparency
			heat_reason_entity: this._pickEntity(entries, "sensor", ["heat_reason"]) || null,
			run_reason_entity: this._pickEntity(entries, "sensor", ["run_reason"]) || null,
			run_credit_source_entity: this._pickEntity(entries, "sensor", ["run_credit_source"]) || null,
			run_credit_minutes_entity: this._pickEntity(entries, "sensor", ["run_credit_minutes"]) || null,
			filter_credit_minutes_entity: this._pickEntity(entries, "sensor", ["filter_credit_minutes"]) || null,
			filter_missing_minutes_entity: this._pickEntity(entries, "sensor", ["filter_missing_minutes"]) || null,
			frost_credit_minutes_entity: this._pickEntity(entries, "sensor", ["frost_credit_minutes"]) || null,
			frost_credit_shift_minutes_entity: this._pickEntity(entries, "sensor", ["frost_credit_shift_minutes"]) || null,

			// New v2 timers (minutes sensor)
			manual_timer_entity: this._pickEntity(entries, "sensor", ["manual_timer_mins"]) || null,
			auto_filter_timer_entity: this._pickEntity(entries, "sensor", ["auto_filter_timer_mins"]) || null,
			pause_timer_entity: this._pickEntity(entries, "sensor", ["pause_timer_mins"]) || null,
            // Frost-Timer (analog zu den anderen Timern)
            frost_timer_entity: this._pickEntity(entries, "sensor", ["frost_timer_mins"]) || null,

			// Core / controls
			climate_entity: this._pickEntity(entries, "climate", ["climate"]) || null,
			aux_entity: this._pickEntity(entries, "switch", ["aux_allowed", "aux"]) || null,
			// Binary sensor indicating an aux heater is configured (picked by unique_id suffix)
			aux_binary: this._pickEntity(entries, "binary_sensor", ["aux_present", "aux_configured", "aux"]) || null,
			bathing_entity: this._pickEntity(entries, "switch", ["bathing"]) || null,
			bathing_start: this._pickEntity(entries, "button", ["bath_60", "bath_30"]) || null,
			bathing_stop: this._pickEntity(entries, "button", ["bath_stop"]) || null,
			bathing_until: this._pickEntity(entries, "sensor", ["bathing_until"]) || null,
			bathing_active_binary: this._pickEntity(entries, "binary_sensor", ["is_bathing"]) || null,
			filter_entity: this._pickEntity(entries, "binary_sensor", ["filter_active"]) || null,
			filter_start: this._pickEntity(entries, "button", ["filter_30", "filter_60"]) || null,
			filter_stop: this._pickEntity(entries, "button", ["filter_stop"]) || null,
			filter_until: this._pickEntity(entries, "sensor", ["filter_until"]) || null,
			next_filter_in: this._pickEntity(entries, "sensor", ["next_filter_mins"]) || null,
			chlorine_entity: this._pickEntity(entries, "binary_sensor", ["is_quick_chlor"]) || null,
			chlorine_start: this._pickEntity(entries, "button", ["chlorine_5", "quick_chlor"]) || null,
			chlorine_stop: this._pickEntity(entries, "button", ["quick_chlor_stop"]) || null,
			chlorine_until: this._pickEntity(entries, "sensor", ["quick_chlorine_until"]) || null,
			chlorine_active_entity: this._pickEntity(entries, "binary_sensor", ["is_quick_chlor"]) || null,
			pause_entity: this._pickEntity(entries, "binary_sensor", ["is_paused"]) || null,
			pause_start: this._pickEntity(entries, "button", ["pause_60", "pause_30"]) || null,
			pause_stop: this._pickEntity(entries, "button", ["pause_stop"]) || null,
			pause_until: this._pickEntity(entries, "sensor", ["pause_until"]) || null,
			pause_active_entity: this._pickEntity(entries, "binary_sensor", ["is_paused"]) || null,

			// Status
			frost_entity: this._pickEntity(entries, "binary_sensor", ["frost_danger"]) || null,
			quiet_entity: this._pickEntity(entries, "binary_sensor", ["in_quiet"]) || null,
			pv_entity: this._pickEntity(entries, "binary_sensor", ["pv_allows"]) || null,

			// Power
			pv_power_entity: this._pickEntity(entries, "sensor", ["pv_power"]) || null,
			pv_smoothed_entity: this._pickEntity(entries, "sensor", ["pv_smoothed"]) || null,
			pv_house_load_entity: this._pickEntity(entries, "sensor", ["pv_house_load"]) || null,
			pv_surplus_for_pool_entity: this._pickEntity(entries, "sensor", ["pv_surplus_for_pool"]) || null,
			power_saving_pump_threshold_entity: this._pickEntity(entries, "sensor", ["power_saving_pump_threshold"]) || null,
			power_saving_aux_threshold_entity: this._pickEntity(entries, "sensor", ["power_saving_aux_threshold"]) || null,
			main_power_entity: this._pickEntity(entries, "sensor", ["main_power"]) || null,
			aux_power_entity: this._pickEntity(entries, "sensor", ["aux_power"]) || null,
			power_entity: this._pickEntityExactSuffix(entries, "sensor", ["power"]) || null,

			// Water quality
			ph_entity: this._pickEntity(entries, "sensor", ["ph_val"]) || null,
			chlorine_value_entity: this._pickEntity(entries, "sensor", ["chlor_val"]) || null,
			sanitizer_product_entity: this._pickEntity(entries, "sensor", ["sanitizer_product"]) || null,
			salt_entity: this._pickEntity(entries, "sensor", ["salt_val", "salt"]) || null,
			salt_add_entity: this._pickEntity(entries, "sensor", ["salt_add_g"]) || null,
			tds_entity: this._pickEntity(entries, "sensor", ["tds_effective", "tds_val", "tds", "tds_ppm"]) || null,
			tds_assessment_entity: this._pickEntity(entries, "sensor", ["tds_status", "tds_assessment", "tds_state"]) || null,
			water_safety_risk_entity: this._pickEntity(entries, "binary_sensor", ["water_safety_risk"]) || null,
			water_safety_status_entity: this._pickEntity(entries, "sensor", ["water_safety_status"]) || null,
			water_safety_reason_entity: this._pickEntity(entries, "sensor", ["water_safety_reason"]) || null,
			water_safety_orp_warning_entity: this._pickEntity(entries, "sensor", ["water_safety_orp_warning_mv"]) || null,
			water_safety_orp_critical_entity: this._pickEntity(entries, "sensor", ["water_safety_orp_critical_mv"]) || null,
			water_safety_ph_min_entity: this._pickEntity(entries, "sensor", ["water_safety_ph_min"]) || null,
			water_safety_ph_max_entity: this._pickEntity(entries, "sensor", ["water_safety_ph_max"]) || null,
			water_change_liters_entity: this._pickEntity(entries, "sensor", ["tds_water_change_liters", "water_change_liters"]) || null,
			water_change_percent_entity: this._pickEntity(entries, "sensor", ["tds_water_change_percent", "water_change_percent"]) || null,
			alkalinity_entity: this._pickEntity(entries, "sensor", ["alkalinity_estimated_ppm"]) || null,
			alkalinity_status_entity: this._pickEntity(entries, "sensor", ["alkalinity_status"]) || null,
			alkalinity_action_entity: this._pickEntity(entries, "sensor", ["alkalinity_action"]) || null,
			alkalinity_target_entity: this._pickEntity(entries, "sensor", ["alkalinity_target_ppm"]) || null,
			alkalinity_total_dose_entity: this._pickEntity(entries, "sensor", ["alkalinity_total_dose_g"]) || null,
			alkalinity_step_dose_entity: this._pickEntity(entries, "sensor", ["alkalinity_step_dose_g"]) || null,
			alkalinity_steps_entity: this._pickEntity(entries, "sensor", ["alkalinity_steps"]) || null,
			alkalinity_wait_entity: this._pickEntity(entries, "sensor", ["alkalinity_wait_minutes"]) || null,
			alkalinity_water_change_entity: this._pickEntity(entries, "sensor", ["alkalinity_water_change_percent"]) || null,
			ph_plus_entity: this._pickEntity(entries, "sensor", ["ph_plus_g"]) || null,
			ph_minus_entity: this._pickEntity(entries, "sensor", ["ph_minus_g"]) || null,
			chlor_dose_entity: this._pickEntity(entries, "sensor", ["chlor_spoons"]) || null,

			// Upcoming event
			next_start_entity: this._pickEntity(entries, "sensor", ["next_start_mins"]) || null,
			next_event_entity: this._pickEntity(entries, "sensor", ["next_event"]) || null,
			next_event_end_entity: this._pickEntity(entries, "sensor", ["next_event_end"]) || null,
			next_event_summary_entity: this._pickEntity(entries, "sensor", ["next_event_summary"]) || null,
			event_rain_probability_entity: this._pickEntity(entries, "sensor", ["event_rain_probability"]) || null,
			event_rain_blocked_entity: this._pickEntity(entries, "binary_sensor", ["event_rain_blocked"]) || null,

			// Costs (daily/monthly/yearly, net + gross)
			energy_cost_daily_entity: this._pickEntity(entries, "sensor", ["energy_cost_daily"]) || null,
			energy_cost_net_daily_entity: this._pickEntity(entries, "sensor", ["energy_cost_net_daily"]) || null,
			energy_cost_monthly_entity: this._pickEntity(entries, "sensor", ["energy_cost_monthly"]) || null,
			energy_cost_net_monthly_entity: this._pickEntity(entries, "sensor", ["energy_cost_net_monthly"]) || null,
			energy_cost_yearly_entity: this._pickEntity(entries, "sensor", ["energy_cost_yearly"]) || null,
			energy_cost_net_yearly_entity: this._pickEntity(entries, "sensor", ["energy_cost_net_yearly"]) || null,

			// Config value sensors (configured durations)
			filter_duration_entity: this._pickEntity(entries, "sensor", ["config_filter_minutes", "filter_minutes_config", "filter_minutes"]) || null,
			chlorine_duration_entity: this._pickEntity(entries, "sensor", ["config_chlorine_minutes", "chlorine_duration", "chlorine_minutes"]) || null,
			bathing_duration_entity: this._pickEntity(entries, "sensor", ["config_bathing_minutes", "bathing_minutes"]) || null,
		};
		this._derivedForClimate = selected.entity_id || this._config?.climate_entity;
		this._derivedForDevice = selected.device_id || this._config?.device_id;
	}

	_renderError(msg) {
		this.shadowRoot.innerHTML = `<ha-card><div style="padding:16px;color:var(--error-color)">${msg}</div></ha-card>`;
	}
}

class PoolControllerCardEditor extends HTMLElement {
	set hass(hass) {
		this._hass = hass;
		this._lang = _langFromHass(hass);
		if (!this._initialized) {
			this._render();
			this._initialized = true;
		} else {
			const picker = this.shadowRoot?.querySelector("#controller");
			if (picker && this._hass) {
				picker.hass = this._hass;
			}
		}
	}

	setConfig(config) {
		this._config = { ...DEFAULTS, ...config };
		this._initialized = false;
		this._render();
	}

	get value() {
		return this._config;
	}

	_render() {
		if (!this.shadowRoot) this.attachShadow({ mode: "open" });
		const c = this._config || DEFAULTS;
		const lang = this._lang || _langFromHass(this._hass);
		this.shadowRoot.innerHTML = `
		<style>
			:host { display:block; }
			.wrapper { display:grid; gap:12px; padding:12px; }
			.row { display:grid; gap:6px; }
			label { font-weight:600; }
			.grid2 { display:grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap:10px; }
			.box { border:1px solid #d0d7de; border-radius:10px; padding:10px; background:#fff; }
			button { border:1px solid #d0d7de; border-radius:8px; padding:8px 10px; cursor:pointer; background:#fff; font-weight:600; }
		</style>
		<div class="wrapper">
			<div class="row">
				<label>${_t(lang, "editor.select_controller")}</label>
				<select id="controller-select" style="padding:8px; border:1px solid #d0d7de; border-radius:8px; background:#fff;">
					<option value="">${_t(lang, "editor.please_choose")}</option>
				</select>
			</div>
			<div class="row">
				<label>${_t(lang, "editor.content")}</label>
				<select id="content-select" style="padding:8px; border:1px solid #d0d7de; border-radius:8px; background:#fff;">
					<option value="controller">${_t(lang, "editor.content_options.controller")}</option>
					<option value="calendar">${_t(lang, "editor.content_options.calendar")}</option>
					<option value="waterquality">${_t(lang, "editor.content_options.waterquality")}</option>
					<option value="maintenance">${_t(lang, "editor.content_options.maintenance")}</option>
					<option value="cost">${_t(lang, "editor.content_options.cost")}</option>
					<option value="pv">${_t(lang, "editor.content_options.pv")}</option>
				</select>
			</div>
			<div class="row" id="cost-view-row" style="display:none;">
				<label>${_t(lang, "editor.cost_view")}</label>
				<select id="cost-view-select" style="padding:8px; border:1px solid #d0d7de; border-radius:8px; background:#fff;">
					<option value="dynamic">${_t(lang, "ui.cost_view_dynamic")}</option>
					<option value="day">${_t(lang, "ui.cost_view_day")}</option>
					<option value="week">${_t(lang, "ui.cost_view_week")}</option>
					<option value="month">${_t(lang, "ui.cost_view_month")}</option>
					<option value="year">${_t(lang, "ui.cost_view_year")}</option>
				</select>
			</div>
			<div class="row" id="cost-debug-row" style="display:none;">
				<label>${_t(lang, "editor.cost_debug")}</label>
				<label style="display:flex;align-items:center;gap:8px;">
					<input id="cost-debug-toggle" type="checkbox" />
					<span>${_t(lang, "editor.cost_debug")}</span>
				</label>
			</div>
			<div class="row" id="waterquality-bars-row" style="display:none;">
				<label>${_t(lang, "editor.waterquality_bars")}</label>
				<div class="grid2">
					<label style="display:flex;align-items:center;gap:8px;"><input id="waterquality-show-ph" type="checkbox" /><span>${_t(lang, "editor.waterquality_show_ph")}</span></label>
					<label style="display:flex;align-items:center;gap:8px;"><input id="waterquality-show-orp" type="checkbox" /><span>${_t(lang, "editor.waterquality_show_orp")}</span></label>
					<label style="display:flex;align-items:center;gap:8px;"><input id="waterquality-show-salt" type="checkbox" /><span>${_t(lang, "editor.waterquality_show_salt")}</span></label>
					<label style="display:flex;align-items:center;gap:8px;"><input id="waterquality-show-tds" type="checkbox" /><span>${_t(lang, "editor.waterquality_show_tds")}</span></label>
					<label style="display:flex;align-items:center;gap:8px;"><input id="waterquality-show-alkalinity" type="checkbox" /><span>${_t(lang, "editor.waterquality_show_alkalinity")}</span></label>
				</div>
			</div>
			<div class="row" id="waterquality-ranges-row" style="display:none;">
				<label>${_t(lang, "editor.waterquality_ranges")}</label>
				<div class="grid2">
					<label class="row">${_t(lang, "editor.waterquality_ph_min")}<input id="waterquality-ph-min" type="number" min="0" max="14" step="0.1" /></label>
					<label class="row">${_t(lang, "editor.waterquality_ph_max")}<input id="waterquality-ph-max" type="number" min="0" max="14" step="0.1" /></label>
					<label class="row">${_t(lang, "editor.waterquality_orp_min")}<input id="waterquality-orp-min" type="number" min="0" max="2000" step="10" /></label>
					<label class="row">${_t(lang, "editor.waterquality_orp_max")}<input id="waterquality-orp-max" type="number" min="0" max="2000" step="10" /></label>
				</div>
			</div>
			<div class="row" id="pv-range-row" style="display:none;">
				<label>${_t(lang, "editor.pv_timerange")}</label>
				<select id="pv-range-select" style="padding:8px; border:1px solid #d0d7de; border-radius:8px; background:#fff;">
					<option value="day">${_t(lang, "editor.pv_timerange_options.day")}</option>
					<option value="h4">${_t(lang, "editor.pv_timerange_options.h4")}</option>
					<option value="h12">${_t(lang, "editor.pv_timerange_options.h12")}</option>
					<option value="h24">${_t(lang, "editor.pv_timerange_options.h24")}</option>
					<option value="h48">${_t(lang, "editor.pv_timerange_options.h48")}</option>
					<option value="d7">${_t(lang, "editor.pv_timerange_options.d7")}</option>
				</select>
			</div>
			<div class="row" id="pv-series-row" style="display:none;">
				<label>${_t(lang, "editor.pv_series")}</label>
				<div class="grid2">
					<label style="display:flex;align-items:center;gap:8px;"><input id="pv-show-pv" type="checkbox" /><span>${_t(lang, "editor.pv_show_pv")}</span></label>
					<label style="display:flex;align-items:center;gap:8px;"><input id="pv-show-pool-load" type="checkbox" /><span>${_t(lang, "editor.pv_show_pool_load")}</span></label>
					<label style="display:flex;align-items:center;gap:8px;"><input id="pv-show-house-load" type="checkbox" /><span>${_t(lang, "editor.pv_show_house_load")}</span></label>
					<label style="display:flex;align-items:center;gap:8px;"><input id="pv-show-surplus" type="checkbox" /><span>${_t(lang, "editor.pv_show_surplus")}</span></label>
					<label style="display:flex;align-items:center;gap:8px;"><input id="pv-show-pump-threshold" type="checkbox" /><span>${_t(lang, "editor.pv_show_pump_threshold")}</span></label>
					<label style="display:flex;align-items:center;gap:8px;"><input id="pv-show-aux-threshold" type="checkbox" /><span>${_t(lang, "editor.pv_show_aux_threshold")}</span></label>
				</div>
			</div>
			<div class="row" id="pv-legend-row" style="display:none;">
				<label>${_t(lang, "editor.pv_legend")}</label>
				<div class="grid2">
					<label style="display:flex;align-items:center;gap:8px;"><input id="pv-legend-show-pv-group" type="checkbox" /><span>${_t(lang, "editor.pv_legend_show_pv_group")}</span></label>
					<label style="display:flex;align-items:center;gap:8px;"><input id="pv-legend-show-pool-load" type="checkbox" /><span>${_t(lang, "editor.pv_legend_show_pool_load")}</span></label>
					<label style="display:flex;align-items:center;gap:8px;"><input id="pv-legend-show-house-load" type="checkbox" /><span>${_t(lang, "editor.pv_legend_show_house_load")}</span></label>
					<label style="display:flex;align-items:center;gap:8px;"><input id="pv-legend-show-surplus" type="checkbox" /><span>${_t(lang, "editor.pv_legend_show_surplus")}</span></label>
					<label style="display:flex;align-items:center;gap:8px;"><input id="pv-legend-show-thresholds" type="checkbox" /><span>${_t(lang, "editor.pv_legend_show_thresholds")}</span></label>
				</div>
			</div>
			<div class="row" id="pv-copy-row" style="display:none;">
				<button id="pv-copy-btn" type="button">${_t(lang, "editor.copy_pv_apex_config")}</button>
				<div id="pv-copy-status" style="font-size:12px;color:#666;"></div>
			</div>
		</div>`;

		this._populateControllerSelect();

		// No extra inputs to bind (device + content only)

	}

	async _populateControllerSelect() {
		if (!this._hass) return;
		const select = this.shadowRoot.querySelector("#controller-select");
		if (!select) return;
		const lang = this._lang || _langFromHass(this._hass);

		const reg = await this._getEntityRegistry();
		const poolControllers = reg.filter((r) => 
			r.platform === "pool_controller" && 
			r.entity_id.startsWith("climate.")
		);

		select.innerHTML = `<option value="">${_t(lang, "editor.please_choose")}</option>`;
		let selectedEntityId = this._config?.climate_entity || null;
		if (!selectedEntityId && this._config?.device_id) {
			const match = poolControllers.find((entity) => entity.device_id === this._config.device_id);
			selectedEntityId = match?.entity_id || null;
		}
		poolControllers.forEach((entity) => {
			const state = this._hass.states[entity.entity_id];
			const name = state?.attributes?.friendly_name || entity.entity_id;
			const option = document.createElement("option");
			option.value = entity.entity_id;
			option.textContent = name;
			if (entity.entity_id === selectedEntityId) {
				option.selected = true;
			}
			select.appendChild(option);
		});

		if (poolControllers.length === 1 && !this._config?.climate_entity && !this._config?.device_id) {
			const first = poolControllers[0];
			select.value = first.entity_id;
			const patch = first.device_id ? { device_id: first.device_id } : { climate_entity: first.entity_id };
			this._updateConfig(patch);
		}

		// Use `onchange` to avoid stacking multiple anonymous listeners across re-renders.
		select.onchange = (ev) => {
			const val = ev.target.value;
			if (val) {
				const entry = poolControllers.find((entity) => entity.entity_id === val);
				const patch = entry?.device_id ? { device_id: entry.device_id } : { climate_entity: val };
				this._updateConfig(patch);
			}
		};



		// Populate content select (controller/calendar/waterquality/maintenance)
		try {
			const contentSelect = this.shadowRoot.querySelector('#content-select');
				if (contentSelect) {
				const opts = (I18N[lang] && I18N[lang].editor && I18N[lang].editor.content_options) || (I18N.de && I18N.de.editor && I18N.de.editor.content_options) || {};
				// ensure current value
				if (this._config && this._config.content) contentSelect.value = this._config.content;
				const costRow = this.shadowRoot.querySelector('#cost-view-row');
				const costDebugRow = this.shadowRoot.querySelector('#cost-debug-row');
				const costSelect = this.shadowRoot.querySelector('#cost-view-select');
				const costDebugToggle = this.shadowRoot.querySelector('#cost-debug-toggle');
				const waterqualityBarsRow = this.shadowRoot.querySelector('#waterquality-bars-row');
				const waterqualityRangesRow = this.shadowRoot.querySelector('#waterquality-ranges-row');
				const waterqualityShowPh = this.shadowRoot.querySelector('#waterquality-show-ph');
				const waterqualityShowOrp = this.shadowRoot.querySelector('#waterquality-show-orp');
				const waterqualityShowSalt = this.shadowRoot.querySelector('#waterquality-show-salt');
				const waterqualityShowTds = this.shadowRoot.querySelector('#waterquality-show-tds');
				const waterqualityShowAlkalinity = this.shadowRoot.querySelector('#waterquality-show-alkalinity');
				const waterqualityPhMin = this.shadowRoot.querySelector('#waterquality-ph-min');
				const waterqualityPhMax = this.shadowRoot.querySelector('#waterquality-ph-max');
				const waterqualityOrpMin = this.shadowRoot.querySelector('#waterquality-orp-min');
				const waterqualityOrpMax = this.shadowRoot.querySelector('#waterquality-orp-max');
				const pvRangeRow = this.shadowRoot.querySelector('#pv-range-row');
				const pvSeriesRow = this.shadowRoot.querySelector('#pv-series-row');
				const pvLegendRow = this.shadowRoot.querySelector('#pv-legend-row');
				const pvCopyRow = this.shadowRoot.querySelector('#pv-copy-row');
				const pvRangeSelect = this.shadowRoot.querySelector('#pv-range-select');
				const pvShowPv = this.shadowRoot.querySelector('#pv-show-pv');
				const pvShowPoolLoad = this.shadowRoot.querySelector('#pv-show-pool-load');
				const pvShowHouseLoad = this.shadowRoot.querySelector('#pv-show-house-load');
				const pvShowSurplus = this.shadowRoot.querySelector('#pv-show-surplus');
				const pvShowPumpThreshold = this.shadowRoot.querySelector('#pv-show-pump-threshold');
				const pvShowAuxThreshold = this.shadowRoot.querySelector('#pv-show-aux-threshold');
				const pvLegendShowPvGroup = this.shadowRoot.querySelector('#pv-legend-show-pv-group');
				const pvLegendShowPoolLoad = this.shadowRoot.querySelector('#pv-legend-show-pool-load');
				const pvLegendShowHouseLoad = this.shadowRoot.querySelector('#pv-legend-show-house-load');
				const pvLegendShowSurplus = this.shadowRoot.querySelector('#pv-legend-show-surplus');
				const pvLegendShowThresholds = this.shadowRoot.querySelector('#pv-legend-show-thresholds');
				const pvCopyBtn = this.shadowRoot.querySelector('#pv-copy-btn');
				const pvCopyStatus = this.shadowRoot.querySelector('#pv-copy-status');
				if (costSelect && this._config && this._config.cost_view) costSelect.value = this._config.cost_view;
				if (costDebugToggle) costDebugToggle.checked = !!this._config?.debug_cost;
				if (waterqualityShowPh) waterqualityShowPh.checked = this._config?.waterquality_show_ph !== false;
				if (waterqualityShowOrp) waterqualityShowOrp.checked = this._config?.waterquality_show_orp !== false;
				if (waterqualityShowSalt) waterqualityShowSalt.checked = this._config?.waterquality_show_salt !== false;
				if (waterqualityShowTds) waterqualityShowTds.checked = this._config?.waterquality_show_tds !== false;
				if (waterqualityShowAlkalinity) waterqualityShowAlkalinity.checked = this._config?.waterquality_show_alkalinity !== false;
				if (waterqualityPhMin) waterqualityPhMin.value = String(this._config?.waterquality_ph_min ?? DEFAULTS.waterquality_ph_min);
				if (waterqualityPhMax) waterqualityPhMax.value = String(this._config?.waterquality_ph_max ?? DEFAULTS.waterquality_ph_max);
				if (waterqualityOrpMin) waterqualityOrpMin.value = String(this._config?.waterquality_orp_min ?? DEFAULTS.waterquality_orp_min);
				if (waterqualityOrpMax) waterqualityOrpMax.value = String(this._config?.waterquality_orp_max ?? DEFAULTS.waterquality_orp_max);
				if (pvRangeSelect) pvRangeSelect.value = (this._config?.pv_timerange || DEFAULTS.pv_timerange);
				if (pvShowPv) pvShowPv.checked = this._config?.pv_show_pv !== false;
				if (pvShowPoolLoad) pvShowPoolLoad.checked = this._config?.pv_show_pool_load !== false;
				if (pvShowHouseLoad) pvShowHouseLoad.checked = this._config?.pv_show_house_load !== false;
				if (pvShowSurplus) pvShowSurplus.checked = this._config?.pv_show_surplus !== false;
				if (pvShowPumpThreshold) pvShowPumpThreshold.checked = this._config?.pv_show_pump_threshold !== false;
				if (pvShowAuxThreshold) pvShowAuxThreshold.checked = this._config?.pv_show_aux_threshold !== false;
				if (pvLegendShowPvGroup) pvLegendShowPvGroup.checked = this._config?.pv_legend_show_pv_group !== false;
				if (pvLegendShowPoolLoad) pvLegendShowPoolLoad.checked = this._config?.pv_legend_show_pool_load !== false;
				if (pvLegendShowHouseLoad) pvLegendShowHouseLoad.checked = this._config?.pv_legend_show_house_load !== false;
				if (pvLegendShowSurplus) pvLegendShowSurplus.checked = this._config?.pv_legend_show_surplus !== false;
				if (pvLegendShowThresholds) pvLegendShowThresholds.checked = this._config?.pv_legend_show_thresholds !== false;
				const toggleExtraRows = (val) => {
					if (costRow) costRow.style.display = (val === 'cost') ? 'grid' : 'none';
					if (costDebugRow) costDebugRow.style.display = (val === 'cost') ? 'grid' : 'none';
					if (waterqualityBarsRow) waterqualityBarsRow.style.display = (val === 'waterquality') ? 'grid' : 'none';
					if (waterqualityRangesRow) waterqualityRangesRow.style.display = (val === 'waterquality') ? 'grid' : 'none';
					if (pvRangeRow) pvRangeRow.style.display = (val === 'pv') ? 'grid' : 'none';
					if (pvSeriesRow) pvSeriesRow.style.display = (val === 'pv') ? 'grid' : 'none';
					if (pvLegendRow) pvLegendRow.style.display = (val === 'pv') ? 'grid' : 'none';
					if (pvCopyRow) pvCopyRow.style.display = (val === 'pv') ? 'grid' : 'none';
				};
				toggleExtraRows(this._config?.content || 'controller');
				if ((this._config?.content || 'controller') === 'pv') {
					this._refreshPvDerivedEntitiesForEditor();
				}
				// Assign onchange to avoid duplicate listeners when re-rendering the editor
				contentSelect.onchange = (e) => {
					const val = e.target.value;
					toggleExtraRows(val);
					if (val === 'pv') this._refreshPvDerivedEntitiesForEditor();
					this._updateConfig({ content: val });
				};
				if (costSelect) {
					costSelect.onchange = (e) => { this._updateConfig({ cost_view: e.target.value }); };
				}
				if (costDebugToggle) {
					costDebugToggle.onchange = (e) => { this._updateConfig({ debug_cost: !!e.target.checked }); };
				}
				if (waterqualityShowPh) waterqualityShowPh.onchange = (e) => this._updateConfig({ waterquality_show_ph: !!e.target.checked });
				if (waterqualityShowOrp) waterqualityShowOrp.onchange = (e) => this._updateConfig({ waterquality_show_orp: !!e.target.checked });
				if (waterqualityShowSalt) waterqualityShowSalt.onchange = (e) => this._updateConfig({ waterquality_show_salt: !!e.target.checked });
				if (waterqualityShowTds) waterqualityShowTds.onchange = (e) => this._updateConfig({ waterquality_show_tds: !!e.target.checked });
				if (waterqualityShowAlkalinity) waterqualityShowAlkalinity.onchange = (e) => this._updateConfig({ waterquality_show_alkalinity: !!e.target.checked });
				const updateWaterqualityNumber = (key, input) => {
					if (!input) return;
					input.onchange = () => {
						const value = Number(input.value);
						if (Number.isFinite(value)) this._updateConfig({ [key]: value });
					};
				};
				updateWaterqualityNumber('waterquality_ph_min', waterqualityPhMin);
				updateWaterqualityNumber('waterquality_ph_max', waterqualityPhMax);
				updateWaterqualityNumber('waterquality_orp_min', waterqualityOrpMin);
				updateWaterqualityNumber('waterquality_orp_max', waterqualityOrpMax);
				if (pvRangeSelect) {
					pvRangeSelect.onchange = (e) => { this._updateConfig({ pv_timerange: e.target.value }); };
				}
				if (pvShowPv) {
					pvShowPv.onchange = (e) => { this._updateConfig({ pv_show_pv: !!e.target.checked }); };
				}
				if (pvShowPoolLoad) {
					pvShowPoolLoad.onchange = (e) => { this._updateConfig({ pv_show_pool_load: !!e.target.checked }); };
				}
				if (pvShowHouseLoad) {
					pvShowHouseLoad.onchange = (e) => { this._updateConfig({ pv_show_house_load: !!e.target.checked }); };
				}
				if (pvShowSurplus) {
					pvShowSurplus.onchange = (e) => { this._updateConfig({ pv_show_surplus: !!e.target.checked }); };
				}
				if (pvShowPumpThreshold) {
					pvShowPumpThreshold.onchange = (e) => { this._updateConfig({ pv_show_pump_threshold: !!e.target.checked }); };
				}
				if (pvShowAuxThreshold) {
					pvShowAuxThreshold.onchange = (e) => { this._updateConfig({ pv_show_aux_threshold: !!e.target.checked }); };
				}
				if (pvLegendShowPvGroup) {
					pvLegendShowPvGroup.onchange = (e) => { this._updateConfig({ pv_legend_show_pv_group: !!e.target.checked }); };
				}
				if (pvLegendShowPoolLoad) {
					pvLegendShowPoolLoad.onchange = (e) => { this._updateConfig({ pv_legend_show_pool_load: !!e.target.checked }); };
				}
				if (pvLegendShowHouseLoad) {
					pvLegendShowHouseLoad.onchange = (e) => { this._updateConfig({ pv_legend_show_house_load: !!e.target.checked }); };
				}
				if (pvLegendShowSurplus) {
					pvLegendShowSurplus.onchange = (e) => { this._updateConfig({ pv_legend_show_surplus: !!e.target.checked }); };
				}
				if (pvLegendShowThresholds) {
					pvLegendShowThresholds.onchange = (e) => { this._updateConfig({ pv_legend_show_thresholds: !!e.target.checked }); };
				}
				if (pvCopyBtn) {
					pvCopyBtn.onclick = async () => {
						const result = await this._copyPvApexConfig();
						if (pvCopyStatus) {
							pvCopyStatus.textContent = result.message || (result.ok
								? _t(lang, "editor.copy_pv_apex_success")
								: _t(lang, "editor.copy_pv_apex_failed"));
						}
					};
				}
				// update option labels if localized map available
				for (const key of ['controller','calendar','waterquality','maintenance','cost','pv']) {
					const opt = contentSelect.querySelector(`option[value="${key}"]`);
					if (opt && opts && opts[key]) opt.textContent = opts[key];
				}
			}
		} catch (_e) {
			// ignore
		}

		// Note: do not add an internal 'config-changed' listener here — the host
		// will call `setConfig()` when config changes. Avoid redundant re-renders.
	}

	async _getEntityRegistry() {
		if (!this._registry) {
			this._registry = await this._hass.callWS({ type: "config/entity_registry/list" });
		}
		return this._registry;
	}

	_pickEntity(entries, domain, suffixes = []) {
		const list = Array.isArray(suffixes) ? suffixes.filter(Boolean) : [];
		const aliasTokens = {
			pv_smoothed: ["pv_geglattet"],
			pv_surplus_for_pool: ["pv_uberschuss_fur_pool"],
			power_saving_pump_threshold: ["stromsparen_schwelle_pumpe"],
			power_saving_aux_threshold: ["stromsparen_schwelle_zusatzheizung"],
		};
		for (const suffix of list) {
			const hit = entries.find((e) => e.entity_id?.startsWith(`${domain}.`) && e.unique_id?.endsWith(`_${suffix}`));
			if (hit?.entity_id) return hit.entity_id;
		}
		for (const suffix of list) {
			const tokens = [String(suffix).toLowerCase(), ...(aliasTokens[String(suffix)] || [])];
			const hit = entries.find((e) => {
				if (!e.entity_id?.startsWith(`${domain}.`)) return false;
				const entityId = String(e.entity_id || "").toLowerCase();
				const name = String(e.name || e.original_name || "").toLowerCase();
				return tokens.some((token) => entityId.includes(token) || name.includes(token));
			});
			if (hit?.entity_id) return hit.entity_id;
		}
		return null;
	}

	_pickEntityExactSuffix(entries, domain, suffixes = []) {
		const list = Array.isArray(suffixes) ? suffixes.filter(Boolean) : [];
		for (const suffix of list) {
			const hit = entries.find((e) => e.entity_id?.startsWith(`${domain}.`) && e.unique_id?.endsWith(`_${suffix}`));
			if (hit?.entity_id) return hit.entity_id;
		}
		return null;
	}

	_resolvePreferredPowerEntity(config = {}, derived = {}) {
		const states = this._hass?.states || {};
		const stateIds = Object.keys(states || {});
		const c = config || {};
		const d = derived || {};
		const invalid = new Set([
			c.pv_power_entity,
			d.pv_power_entity,
			c.pv_smoothed_entity,
			d.pv_smoothed_entity,
		].filter(Boolean));

		const climateEntity = c.climate_entity || d.climate_entity || "";
		let climateSlug = "";
		if (typeof climateEntity === "string" && climateEntity.includes(".")) {
			climateSlug = climateEntity.split(".")[1] || "";
		}

		const probes = [];
		if (climateSlug) {
			probes.push(`sensor.${climateSlug}_pool_leistung_gesamt`);
			probes.push(`sensor.${climateSlug}_power`);
		}

		const mainCandidate = d.main_power_entity || c.main_power_entity || "";
		if (typeof mainCandidate === "string" && mainCandidate.startsWith("sensor.")) {
			const base = mainCandidate.slice("sensor.".length);
			const m = base.match(/^(.*)_netz_leistung$/);
			if (m && m[1]) {
				probes.unshift(`sensor.${m[1]}_pool_leistung_gesamt`);
			}
		}

		const globalTotal = stateIds.find((entityId) => /_pool_leistung_gesamt$/i.test(entityId));
		if (globalTotal && !invalid.has(globalTotal)) return globalTotal;

		for (const probe of probes) {
			if (probe && !invalid.has(probe) && states[probe]) return probe;
		}

		const candidates = [
			...probes,
			d.power_entity,
			c.power_entity,
			d.main_power_entity,
			c.main_power_entity,
			d.aux_power_entity,
			c.aux_power_entity,
		].filter(Boolean);

		const unique = [...new Set(candidates)];
		const existing = unique.find((entityId) => !invalid.has(entityId) && !!states[entityId]);
		if (existing) return existing;
		return unique.find((entityId) => !invalid.has(entityId)) || null;
	}

	async _derivePvEntitiesForEditor() {
		if (!this._hass) return {};
		const reg = await this._getEntityRegistry();
		const poolControllers = reg.filter((r) =>
			r.platform === "pool_controller" &&
			r.entity_id.startsWith("climate.")
		);

		let selected = null;
		if (this._config?.climate_entity) {
			selected = poolControllers.find((entity) => entity.entity_id === this._config.climate_entity) || null;
		}
		if (!selected && this._config?.device_id) {
			selected = poolControllers.find((entity) => entity.device_id === this._config.device_id) || null;
		}
		if (!selected?.config_entry_id) {
			this._pvDerivedEditorEntities = {};
			return {};
		}

		const entries = reg.filter((r) => r.config_entry_id === selected.config_entry_id && r.platform === "pool_controller");
		const derived = {
			power_saving_active_entity: this._pickEntity(entries, "binary_sensor", ["power_saving_active"]) || null,
			pv_power_entity: this._pickEntity(entries, "sensor", ["pv_power"]) || null,
			main_power_entity: this._pickEntity(entries, "sensor", ["main_power"]) || null,
			aux_power_entity: this._pickEntity(entries, "sensor", ["aux_power"]) || null,
			power_entity: this._pickEntityExactSuffix(entries, "sensor", ["power"]) || null,
			pv_smoothed_entity: this._pickEntity(entries, "sensor", ["pv_smoothed"]) || null,
			pv_house_load_entity: this._pickEntity(entries, "sensor", ["pv_house_load"]) || null,
			pv_surplus_for_pool_entity: this._pickEntity(entries, "sensor", ["pv_surplus_for_pool"]) || null,
			power_saving_pump_threshold_entity: this._pickEntity(entries, "sensor", ["power_saving_pump_threshold"]) || null,
			power_saving_aux_threshold_entity: this._pickEntity(entries, "sensor", ["power_saving_aux_threshold"]) || null,
		};
		this._pvDerivedEditorEntities = derived;
		return derived;
	}

	_refreshPvDerivedEntitiesForEditor() {
		this._derivePvEntitiesForEditor().catch(() => {});
	}

	_buildPvApexConfigForClipboard() {
		const merged = { ...DEFAULTS, ...(this._config || {}) };
		const derived = this._pvDerivedEditorEntities || {};

		const smoothedEntity = merged.pv_smoothed_entity || derived.pv_smoothed_entity || "";
		const poolLoadEntity = this._resolvePreferredPowerEntity(merged, derived) || "";
		const houseLoadEntity = merged.pv_house_load_entity || derived.pv_house_load_entity || "";
		const surplusEntity = merged.pv_surplus_for_pool_entity || derived.pv_surplus_for_pool_entity || "";
		const pumpThresholdEntity = merged.power_saving_pump_threshold_entity || derived.power_saving_pump_threshold_entity || "";
		const auxThresholdEntity = merged.power_saving_aux_threshold_entity || derived.power_saving_aux_threshold_entity || "";
		const showPv = merged.pv_show_pv !== false;
		const showPoolLoad = merged.pv_show_pool_load !== false;
		const showHouseLoad = merged.pv_show_house_load !== false;
		const showSurplus = merged.pv_show_surplus !== false;
		const showPumpThreshold = merged.pv_show_pump_threshold !== false;
		const showAuxThreshold = merged.pv_show_aux_threshold !== false;

		const series = [];
		if (showPv && smoothedEntity) series.push({ entity: smoothedEntity, name: "PV", color: "#2e7d32", stroke_width: 3, opacity: 0.8 });
		if (showPoolLoad && poolLoadEntity) series.push({ entity: poolLoadEntity, name: "Pool Last", color: "#8a3b32", stroke_width: 2, opacity: 0.85, curve: "stepline" });
		if (showHouseLoad && houseLoadEntity) series.push({ entity: houseLoadEntity, name: "Hauslast", color: "#1565c0", stroke_width: 2, opacity: 0.85 });
		if (showSurplus && surplusEntity) series.push({ entity: surplusEntity, name: "PV Überschuss Pool", color: "#00897b", stroke_width: 2, opacity: 0.7 });
		if (showPumpThreshold && pumpThresholdEntity) series.push({ entity: pumpThresholdEntity, name: "Stromsparen Schwelle Pumpe", color: "#2e7d32", stroke_width: 2, opacity: 0.9, stroke_dash: 6 });
		if (showAuxThreshold && auxThresholdEntity) series.push({ entity: auxThresholdEntity, name: "Stromsparen Schwelle Zusatzheizung", color: "#6a1b9a", stroke_width: 2, opacity: 0.95, stroke_dash: 6 });

		const stateNum = (entityId) => {
			if (!entityId || !this._hass?.states?.[entityId]) return null;
			return this._num(this._hass.states[entityId].state);
		};
		const pumpThreshold = stateNum(pumpThresholdEntity);
		const auxThreshold = stateNum(auxThresholdEntity);
		const valueCandidates = [
			stateNum(smoothedEntity),
			stateNum(poolLoadEntity),
			stateNum(houseLoadEntity),
			stateNum(surplusEntity),
			pumpThreshold,
			auxThreshold,
		].filter((v) => Number.isFinite(v) && v >= 0);
		const maxCandidate = valueCandidates.length ? Math.max(...valueCandidates) : null;
		const highestThreshold = [pumpThreshold, auxThreshold].filter((v) => Number.isFinite(v) && v > 0).reduce((acc, cur) => Math.max(acc, cur), 0);
		const bandMax = Number.isFinite(maxCandidate) ? Math.max(maxCandidate * 1.1, highestThreshold * 1.1) : null;
		const yaxisZones = [];
		if (Number.isFinite(bandMax) && bandMax > 0) {
			const pump = Number.isFinite(pumpThreshold) && pumpThreshold > 0 ? pumpThreshold : null;
			const aux = Number.isFinite(auxThreshold) && auxThreshold > 0 ? auxThreshold : null;
			if (pump != null) {
				yaxisZones.push({ y: 0, y2: Math.min(pump, bandMax), fillColor: "rgba(244,67,54,0.08)", opacity: 1 });
				if (aux != null && aux > pump) {
					yaxisZones.push({ y: pump, y2: Math.min(aux, bandMax), fillColor: "rgba(255,193,7,0.08)", opacity: 1 });
					yaxisZones.push({ y: aux, y2: bandMax, fillColor: "rgba(76,175,80,0.06)", opacity: 1 });
				} else {
					yaxisZones.push({ y: pump, y2: bandMax, fillColor: "rgba(255,193,7,0.08)", opacity: 1 });
				}
			} else if (aux != null) {
				yaxisZones.push({ y: 0, y2: Math.min(aux, bandMax), fillColor: "rgba(244,67,54,0.08)", opacity: 1 });
				yaxisZones.push({ y: aux, y2: bandMax, fillColor: "rgba(76,175,80,0.06)", opacity: 1 });
			}
		}

		const cardConfig = {
			type: "custom:apexcharts-card",
			graph_span: "24h",
			cache: false,
			update_interval: "10min",
			yaxis: [{ min: 0 }],
			apex_config: {
				legend: {
					show: false,
				},
				annotations: {
					yaxis: yaxisZones,
				},
			},
			series,
		};

		const range = (merged.pv_timerange || DEFAULTS.pv_timerange || "day").toString().trim();
		if (range === "day") {
			cardConfig.graph_span = "24h";
			cardConfig.span = { start: "day" };
		} else if (range === "h4") {
			cardConfig.graph_span = "4h";
		} else if (range === "h12") {
			cardConfig.graph_span = "12h";
		} else if (range === "h24") {
			cardConfig.graph_span = "24h";
		} else if (range === "h48") {
			cardConfig.graph_span = "48h";
		} else if (range === "d7") {
			cardConfig.graph_span = "7d";
		}

		return cardConfig;
	}

	async _copyPvApexConfig() {
		const config = this._buildPvApexConfigForClipboard();
		const payload = JSON.stringify(config, null, 2);
		const diagnostics = {
			secureContext: !!window.isSecureContext,
			hasClipboardWrite: !!navigator?.clipboard?.writeText,
			hasClipboardRead: !!navigator?.clipboard?.readText,
			permissionWrite: "unknown",
		};
		const resolvePermissionState = async () => {
			try {
				if (navigator?.permissions?.query) {
					const p = await navigator.permissions.query({ name: "clipboard-write" });
					diagnostics.permissionWrite = p?.state || "unknown";
				}
			} catch (_e) {
				// ignore: not supported in all browsers/webviews
			}
		};

		const verifyClipboard = async () => {
			if (!navigator?.clipboard?.readText) return false;
			try {
				const current = await navigator.clipboard.readText();
				return current === payload;
			} catch (_e) {
				return false;
			}
		};

		const openManualFallback = () => {
			try {
				window.prompt("Copy PV Apex config manually:", payload);
			} catch (_e) {
				// ignore
			}
		};

		const tryLegacyCopy = async () => {
			try {
				const ta = document.createElement("textarea");
				ta.value = payload;
				ta.setAttribute("readonly", "");
				ta.style.position = "fixed";
				ta.style.top = "0";
				ta.style.left = "0";
				ta.style.opacity = "0";
				document.body.appendChild(ta);
				ta.focus();
				ta.select();
				ta.setSelectionRange(0, ta.value.length);
				const copied = document.execCommand("copy");
				document.body.removeChild(ta);
				if (!copied) return false;

				if (diagnostics.hasClipboardRead) {
					return await verifyClipboard();
				}
				return true;
			} catch (_e) {
				return false;
			}
		};

		let writeError = null;
		try {
			if (navigator?.clipboard?.writeText) {
				await navigator.clipboard.writeText(payload);
				if (!diagnostics.hasClipboardRead || await verifyClipboard()) {
					return { ok: true, message: "Apex config copied to clipboard." };
				}
			}
		} catch (e) {
			writeError = e;
		}

		if (await tryLegacyCopy()) {
			return { ok: true, message: "Apex config copied to clipboard." };
		}

		await resolvePermissionState();
		const errName = writeError?.name || "Error";
		const errMsg = writeError?.message || "unknown";
		openManualFallback();
		return {
			ok: false,
			message: `Clipboard blocked (${errName}: ${errMsg}; secure=${diagnostics.secureContext}, perm=${diagnostics.permissionWrite}). Manual copy dialog opened.`,
		};
	}

	_num(v) {
		if (v == null || v === '') return null;
		let str = String(v).trim();
		str = str.replace(/[a-zA-Z°%]+/g, '').trim();
		str = str.replace(',', '.');
		const n = Number(str);
		return Number.isFinite(n) ? n : null;
	}

	_isOn(stateObj) {
		if (!stateObj) return false;
		return stateObj.state === "on" || stateObj.state === "heat" || stateObj.state === "heating";
	}

	_updateConfig(patch, renderOnly = false) {
		const merged = { ...DEFAULTS, ...this._config, ...patch };
		const next = {
			type: merged.type || `custom:${CARD_TYPE}`,
			content: merged.content ?? DEFAULTS.content,
			cost_view: merged.cost_view ?? DEFAULTS.cost_view,
			debug_cost: merged.debug_cost ?? DEFAULTS.debug_cost,
			pv_timerange: merged.pv_timerange ?? DEFAULTS.pv_timerange,
			pv_show_pv: merged.pv_show_pv ?? DEFAULTS.pv_show_pv,
			pv_show_pool_load: merged.pv_show_pool_load ?? DEFAULTS.pv_show_pool_load,
			pv_show_house_load: merged.pv_show_house_load ?? DEFAULTS.pv_show_house_load,
			pv_show_surplus: merged.pv_show_surplus ?? DEFAULTS.pv_show_surplus,
			pv_show_pump_threshold: merged.pv_show_pump_threshold ?? DEFAULTS.pv_show_pump_threshold,
			pv_show_aux_threshold: merged.pv_show_aux_threshold ?? DEFAULTS.pv_show_aux_threshold,
			pv_legend_show_pv_group: merged.pv_legend_show_pv_group ?? DEFAULTS.pv_legend_show_pv_group,
			pv_legend_show_pool_load: merged.pv_legend_show_pool_load ?? DEFAULTS.pv_legend_show_pool_load,
			pv_legend_show_house_load: merged.pv_legend_show_house_load ?? DEFAULTS.pv_legend_show_house_load,
			pv_legend_show_surplus: merged.pv_legend_show_surplus ?? DEFAULTS.pv_legend_show_surplus,
			pv_legend_show_thresholds: merged.pv_legend_show_thresholds ?? DEFAULTS.pv_legend_show_thresholds,
			waterquality_show_ph: merged.waterquality_show_ph ?? DEFAULTS.waterquality_show_ph,
			waterquality_show_orp: merged.waterquality_show_orp ?? DEFAULTS.waterquality_show_orp,
			waterquality_show_salt: merged.waterquality_show_salt ?? DEFAULTS.waterquality_show_salt,
			waterquality_show_tds: merged.waterquality_show_tds ?? DEFAULTS.waterquality_show_tds,
			waterquality_show_alkalinity: merged.waterquality_show_alkalinity ?? DEFAULTS.waterquality_show_alkalinity,
			waterquality_ph_min: merged.waterquality_ph_min ?? DEFAULTS.waterquality_ph_min,
			waterquality_ph_max: merged.waterquality_ph_max ?? DEFAULTS.waterquality_ph_max,
			waterquality_orp_min: merged.waterquality_orp_min ?? DEFAULTS.waterquality_orp_min,
			waterquality_orp_max: merged.waterquality_orp_max ?? DEFAULTS.waterquality_orp_max,
		};
		if (merged.device_id) {
			next.device_id = merged.device_id;
		} else if (merged.climate_entity) {
			next.climate_entity = merged.climate_entity;
		}
		this._config = next;
		if (!renderOnly) {
			this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config } }));
		}
	}
}

customElements.define(`${CARD_TYPE}-editor`, PoolControllerCardEditor);
customElements.define(`${CARD_TYPE}-card`, PoolControllerCard);

window.customCards = window.customCards || [];
window.customCards.push({
	type: CARD_TYPE,
	name: "Pool Controller",
	description: `Whirlpool/Pool Steuerung ohne iFrame. (v${VERSION})`,
});

class PoolControllerCardWrapper extends HTMLElement {
	setConfig(config) {
		this._config = config;
	}
	
	set hass(hass) {
		if (!this._card) {
			this._card = document.createElement(`${CARD_TYPE}-card`);
			this._card.setConfig(this._config);
			this.appendChild(this._card);
		}
		this._card.hass = hass;
	}
	
	static getConfigElement() {
		return document.createElement(`${CARD_TYPE}-editor`);
	}
	
	static getStubConfig() {
		return {
			type: `custom:${CARD_TYPE}`,
			content: DEFAULTS.content,
			cost_view: DEFAULTS.cost_view,
		};
	}
}

window.customElements.define(CARD_TYPE, PoolControllerCardWrapper);
