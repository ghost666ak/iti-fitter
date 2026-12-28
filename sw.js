const CACHE_NAME = "iti-fitter-pwa-v54";
const MEDIA_CACHE_NAME = "iti-fitter-media-v1";

const CORE_ASSETS = [
  "./",
  "./index.html",
  "./styles/main.css",
  "./app.js",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./data/icons.js",
  "./data/syllabus.js",
  "./data/diagrams.js",
  "./data/notes_tt_1.js",
  "./data/notes_tt_2.js",
  "./data/notes_core.js",
  "./data/notes_y2_practical.js",
  "./data/notes_y2_core.js",
  "./data/flashcards.js",
  "./data/quizzes.js",
  "./data/official_aitt_sets.js",
  "./data/pyq_bank.js",
  "./images/diagrams/outside_micrometer.jpg",
  "./images/diagrams/nimi_micrometer_parts.png",
  "./images/diagrams/nimi_micrometer_graduations.png",
  "./images/diagrams/nimi_micrometer_exploded.png",
  "./images/diagrams/nimi_micrometer_split_nut.png",
  "./images/diagrams/nimi_micrometer_c_spanner.png",
  "./images/diagrams/nimi_inside_micrometer_parts.png",
  "./images/diagrams/nimi_inside_deep_bore.png",
  "./images/diagrams/nimi_depth_micrometer.png",
  "./images/diagrams/nimi_depth_reading.png",
  "./images/diagrams/nimi_digital_micrometer.png",
  "./images/diagrams/nimi_vernier_micrometer.png",
  "./images/diagrams/nimi_screw_thread_micrometer.png",
  "./images/diagrams/nimi_interchangeable_anvils.png",
  "./images/diagrams/nimi_three_wire_method.png",
  "./images/diagrams/nimi_surface_plate.png",
  "./images/diagrams/nimi_surface_plate_3pt.png",
  "./images/diagrams/nimi_angle_plate_plain.png",
  "./images/diagrams/nimi_angle_plate_slotted.png",
  "./images/diagrams/nimi_angle_plate_box.png",
  "./images/diagrams/nimi_adjustable_parallels.png",
  "./images/diagrams/nimi_parallels_use.png",
  "./images/diagrams/nimi_scriber.png",
  "./images/diagrams/nimi_divider.png",
  "./images/diagrams/nimi_trammel.png",
  "./images/diagrams/nimi_punches.png",
  "./images/diagrams/nimi_witness_marks.png",
  "./images/diagrams/nimi_v_blocks.png",
  "./images/diagrams/nimi_v_block_clamp.png",
  "./images/diagrams/nimi_try_square.png",
  "./images/diagrams/nimi_surface_gauge_universal.png",
  "./images/diagrams/nimi_surface_gauge_lathe.png",
  "./images/diagrams/nimi_combination_set.png",
  "./images/diagrams/nimi_vernier_height_gauge.png",
  "./images/diagrams/nimi_offset_scriber.png",
  "./images/diagrams/nimi_vernier_bevel_protractor.png",
  "./images/diagrams/nimi_bevel_protractor_lc.png",
  "./images/diagrams/nimi_bevel_acute_reading.png",
  "./images/diagrams/nimi_bevel_obtuse_reading.png",
  "./images/diagrams/nimi_dti_plunger.png",
  "./images/diagrams/nimi_dti_lever.png",
  "./images/diagrams/nimi_bench_vice_parts.png",
  "./images/diagrams/nimi_vice_quick_release.png",
  "./images/diagrams/nimi_vice_pipe.png",
  "./images/diagrams/nimi_vice_hand.png",
  "./images/diagrams/nimi_vice_pin.png",
  "./images/diagrams/nimi_vice_toolmaker.png",
  "./images/diagrams/nimi_vice_leg.png",
  "./images/diagrams/nimi_file_parts.png",
  "./images/diagrams/nimi_file_single_cut.png",
  "./images/diagrams/nimi_file_double_cut.png",
  "./images/diagrams/nimi_file_rasp_cut.png",
  "./images/diagrams/nimi_file_curved_cut.png",
  "./images/diagrams/nimi_file_hand_safe_edge.png",
  "./images/diagrams/nimi_needle_files.png",
  "./images/diagrams/nimi_file_riffler.png",
  "./images/diagrams/nimi_file_mill_saw.png",
  "./images/diagrams/nimi_file_tinker.png",
  "./images/diagrams/nimi_file_card.png",
  "./images/diagrams/nimi_file_brass_strip.png",
  "./images/diagrams/nimi_file_convexity.png",
  "./images/diagrams/nimi_hacksaw_frame.png",
  "./images/diagrams/nimi_hacksaw_blade.png",
  "./images/diagrams/nimi_hacksaw_staggered_set.png",
  "./images/diagrams/nimi_hacksaw_wave_set.png",
  "./images/diagrams/nimi_chisel_parts.png",
  "./images/diagrams/nimi_chisel_flat_crosscut.png",
  "./images/diagrams/nimi_chisel_halfround.png",
  "./images/diagrams/nimi_chisel_diamond.png",
  "./images/diagrams/nimi_chisel_angles.png",
  "./images/diagrams/nimi_hammer_parts.png",
  "./images/diagrams/nimi_hammer_peins.png",
  "./images/diagrams/nimi_hammer_wedge.png",
  "./images/diagrams/nimi_metal_structure.png",
  "./images/diagrams/nimi_metal_fusibility.png",
  "./images/diagrams/nimi_metal_ductility.png",
  "./images/diagrams/nimi_metal_malleability.png",
  "./images/diagrams/nimi_metal_hardness.png",
  "./images/diagrams/nimi_metal_brittleness.png",
  "./images/diagrams/nimi_metal_tenacity.png",
  "./images/diagrams/nimi_metal_elasticity.png",
  "./images/diagrams/nimi_blast_furnace.png",
  "./images/diagrams/nimi_blast_furnace_plant.png",
  "./images/diagrams/nimi_wrought_iron_structure.png",
  "./images/diagrams/nimi_puddling_furnace.png",
  "./images/diagrams/nimi_lead_battery.png",
  "./images/diagrams/nimi_soft_solder.png",
  "./images/diagrams/nimi_swg.png",
  "./images/diagrams/nimi_tinmans_l_square.png",
  "./images/diagrams/nimi_snips_straight.png",
  "./images/diagrams/nimi_snips_bent.png",
  "./images/diagrams/nimi_mallets.png",
  "./images/diagrams/nimi_stake_hatchet.png",
  "./images/diagrams/nimi_stake_halfmoon.png",
  "./images/diagrams/nimi_stake_bick_iron.png",
  "./images/diagrams/nimi_stake_creasing.png",
  "./images/diagrams/nimi_stake_horse.png",
  "./images/diagrams/nimi_groover_tool.png",
  "./images/diagrams/nimi_seam_grooved.png",
  "./images/diagrams/nimi_seam_pittsburgh.png",
  "./images/diagrams/nimi_seam_dovetail.png",
  "./images/diagrams/nimi_seam_locked_grooved.png",
  "./images/diagrams/nimi_single_hem.png",
  "./images/diagrams/nimi_solder_eutectic.png",
  "./images/diagrams/nimi_soft_soldering_process.png",
  "./images/diagrams/nimi_silver_brazing.png",
  "./images/diagrams/nimi_rivet_parts.png",
  "./images/diagrams/nimi_rivet_snap_head.png",
  "./images/diagrams/nimi_rivet_countersunk.png",
  "./images/diagrams/nimi_rivet_bifurcated.png",
  "./images/diagrams/nimi_rivet_zigzag.png",
  "./images/diagrams/nimi_rivet_spacing.png",
  "./images/diagrams/nimi_rivet_gaping.png",
  "./images/diagrams/nimi_rivet_buckling.png",
  "./images/diagrams/nimi_rivet_set_dolly.png",
  "./images/diagrams/nimi_rivet_snap_tool.png",
  "./images/diagrams/nimi_rivet_caulking.png",
  "./images/diagrams/nimi_rivet_combined_set.png",
  "./images/diagrams/nimi_rivet_fullering.png",
  "./images/diagrams/vernier_caliper.jpg",
  "./images/diagrams/marking_tools.jpg",
  "./images/diagrams/basic_fitting_tools.jpg",
  "./images/diagrams/welding_flames_arc.jpg",
  "./images/diagrams/twist_drill.jpg",
  "./images/diagrams/centre_lathe.jpg",
  "./images/diagrams/engineering_drawing_chart.jpg"
];

const MEDIA_ASSETS = [
  "./images/qbank/set1_q11.png",
  "./images/qbank/set1_q14.png",
  "./images/qbank/set1_q23.png",
  "./images/qbank/set1_q24.png",
  "./images/qbank/set1_q26.png",
  "./images/qbank/set1_q28.png",
  "./images/qbank/set1_q30.png",
  "./images/qbank/set1_q36.png",
  "./images/qbank/set1_q4.png",
  "./images/qbank/set1_q45.png",
  "./images/qbank/set1_q46.png",
  "./images/qbank/set1_q47.png",
  "./images/qbank/set1_q48.png",
  "./images/qbank/set1_q50_opt1.png",
  "./images/qbank/set1_q50_opt2.png",
  "./images/qbank/set1_q50_opt3.png",
  "./images/qbank/set1_q50_opt4.png",
  "./images/qbank/set1_q6.png",
  "./images/qbank/set1_q9.png",
  "./images/qbank/set2_q17.png",
  "./images/qbank/set2_q2.png",
  "./images/qbank/set2_q20.png",
  "./images/qbank/set2_q26.png",
  "./images/qbank/set2_q27.png",
  "./images/qbank/set2_q30.png",
  "./images/qbank/set2_q32.png",
  "./images/qbank/set2_q33.png",
  "./images/qbank/set2_q34.png",
  "./images/qbank/set2_q38.png",
  "./images/qbank/set2_q45.png",
  "./images/qbank/set2_q46.png",
  "./images/qbank/set2_q47.png",
  "./images/qbank/set2_q49_opt1.png",
  "./images/qbank/set2_q49_opt2.png",
  "./images/qbank/set2_q49_opt3.png",
  "./images/qbank/set2_q49_opt4.png",
  "./images/qbank/set2_q50.png",
  "./images/qbank/set2_q7.png",
  "./images/qbank/set3_q1.png",
  "./images/qbank/set3_q12.png",
  "./images/qbank/set3_q13.png",
  "./images/qbank/set3_q19.png",
  "./images/qbank/set3_q20.png",
  "./images/qbank/set3_q21.png",
  "./images/qbank/set3_q23.png",
  "./images/qbank/set3_q25.png",
  "./images/qbank/set3_q26.png",
  "./images/qbank/set3_q3.png",
  "./images/qbank/set3_q4.png",
  "./images/qbank/set3_q45.png",
  "./images/qbank/set3_q46.png",
  "./images/qbank/set3_q47.png",
  "./images/qbank/set3_q48.png",
  "./images/qbank/set3_q49.png",
  "./images/qbank/set3_q50_opt1.png",
  "./images/qbank/set3_q50_opt2.png",
  "./images/qbank/set3_q50_opt3.png",
  "./images/qbank/set3_q50_opt4.png",
  "./images/qbank/set3_q6.png",
  "./images/pyq/pyq_ed_q11.png",
  "./images/pyq/pyq_ed_q12.png",
  "./images/pyq/pyq_ed_q13.png",
  "./images/pyq/pyq_ed_q14.png",
  "./images/pyq/pyq_ed_q15.png",
  "./images/pyq/pyq_ed_q16.png",
  "./images/pyq/pyq_ed_q17.png",
  "./images/pyq/pyq_ed_q19.png",
  "./images/pyq/pyq_ed_q1_opt1.png",
  "./images/pyq/pyq_ed_q1_opt2.png",
  "./images/pyq/pyq_ed_q1_opt3.png",
  "./images/pyq/pyq_ed_q1_opt4.png",
  "./images/pyq/pyq_ed_q20_opt1.png",
  "./images/pyq/pyq_ed_q20_opt2.png",
  "./images/pyq/pyq_ed_q20_opt3.png",
  "./images/pyq/pyq_ed_q20_opt4.png",
  "./images/pyq/pyq_ed_q21.png",
  "./images/pyq/pyq_ed_q22.png",
  "./images/pyq/pyq_ed_q23_opt1.png",
  "./images/pyq/pyq_ed_q23_opt2.png",
  "./images/pyq/pyq_ed_q23_opt3.png",
  "./images/pyq/pyq_ed_q23_opt4.png",
  "./images/pyq/pyq_ed_q24.png",
  "./images/pyq/pyq_ed_q25.png",
  "./images/pyq/pyq_ed_q2_opt1.png",
  "./images/pyq/pyq_ed_q2_opt2.png",
  "./images/pyq/pyq_ed_q2_opt3.png",
  "./images/pyq/pyq_ed_q2_opt4.png",
  "./images/pyq/pyq_ed_q3_opt1.png",
  "./images/pyq/pyq_ed_q3_opt2.png",
  "./images/pyq/pyq_ed_q3_opt3.png",
  "./images/pyq/pyq_ed_q3_opt4.png",
  "./images/pyq/pyq_ed_q4_opt1.png",
  "./images/pyq/pyq_ed_q4_opt2.png",
  "./images/pyq/pyq_ed_q4_opt3.png",
  "./images/pyq/pyq_ed_q4_opt4.png",
  "./images/pyq/pyq_ed_q5.png",
  "./images/pyq/pyq_ed_q6.png",
  "./images/pyq/pyq_ed_q7.png",
  "./images/pyq/pyq_ed_q8_opt1.png",
  "./images/pyq/pyq_ed_q8_opt2.png",
  "./images/pyq/pyq_ed_q8_opt3.png",
  "./images/pyq/pyq_ed_q8_opt4.png",
  "./images/pyq/pyq_ed_q9.png",
  "./images/pyq/pyq_tt_q1.png",
  "./images/pyq/pyq_tt_q10.png",
  "./images/pyq/pyq_tt_q102.png",
  "./images/pyq/pyq_tt_q105.png",
  "./images/pyq/pyq_tt_q106.png",
  "./images/pyq/pyq_tt_q107.png",
  "./images/pyq/pyq_tt_q109.png",
  "./images/pyq/pyq_tt_q11.png",
  "./images/pyq/pyq_tt_q119.png",
  "./images/pyq/pyq_tt_q122.png",
  "./images/pyq/pyq_tt_q124.png",
  "./images/pyq/pyq_tt_q125.png",
  "./images/pyq/pyq_tt_q126.png",
  "./images/pyq/pyq_tt_q127.png",
  "./images/pyq/pyq_tt_q128.png",
  "./images/pyq/pyq_tt_q129.png",
  "./images/pyq/pyq_tt_q135.png",
  "./images/pyq/pyq_tt_q14.png",
  "./images/pyq/pyq_tt_q145.png",
  "./images/pyq/pyq_tt_q146.png",
  "./images/pyq/pyq_tt_q149.png",
  "./images/pyq/pyq_tt_q153.png",
  "./images/pyq/pyq_tt_q159.png",
  "./images/pyq/pyq_tt_q16.png",
  "./images/pyq/pyq_tt_q164.png",
  "./images/pyq/pyq_tt_q165.png",
  "./images/pyq/pyq_tt_q172.png",
  "./images/pyq/pyq_tt_q176.png",
  "./images/pyq/pyq_tt_q177.png",
  "./images/pyq/pyq_tt_q184.png",
  "./images/pyq/pyq_tt_q185.png",
  "./images/pyq/pyq_tt_q186.png",
  "./images/pyq/pyq_tt_q195.png",
  "./images/pyq/pyq_tt_q199.png",
  "./images/pyq/pyq_tt_q2.png",
  "./images/pyq/pyq_tt_q204.png",
  "./images/pyq/pyq_tt_q205.png",
  "./images/pyq/pyq_tt_q206.png",
  "./images/pyq/pyq_tt_q208.png",
  "./images/pyq/pyq_tt_q209.png",
  "./images/pyq/pyq_tt_q216.png",
  "./images/pyq/pyq_tt_q217.png",
  "./images/pyq/pyq_tt_q219.png",
  "./images/pyq/pyq_tt_q220.png",
  "./images/pyq/pyq_tt_q221.png",
  "./images/pyq/pyq_tt_q222.png",
  "./images/pyq/pyq_tt_q224.png",
  "./images/pyq/pyq_tt_q225.png",
  "./images/pyq/pyq_tt_q226.png",
  "./images/pyq/pyq_tt_q229.png",
  "./images/pyq/pyq_tt_q27.png",
  "./images/pyq/pyq_tt_q35.png",
  "./images/pyq/pyq_tt_q37.png",
  "./images/pyq/pyq_tt_q40.png",
  "./images/pyq/pyq_tt_q5.png",
  "./images/pyq/pyq_tt_q53.png",
  "./images/pyq/pyq_tt_q72.png",
  "./images/pyq/pyq_tt_q79.png",
  "./images/pyq/pyq_tt_q82.png",
  "./images/pyq/pyq_tt_q85.png",
  "./images/pyq/pyq_tt_q87.png",
  "./images/pyq/pyq_tt_q89.png",
  "./images/pyq/pyq_tt_q93.png",
  "./images/pyq/pyq_tt_q95.png"
];

async function precacheMediaAssets() {
  try {
    const cache = await caches.open(MEDIA_CACHE_NAME);
    const missing = [];
    for (const url of MEDIA_ASSETS) {
      const hit = await cache.match(url, { ignoreSearch: true });
      if (!hit) missing.push(url);
    }
    const BATCH = 8;
    for (let i = 0; i < missing.length; i += BATCH) {
      const slice = missing.slice(i, i + BATCH);
      await Promise.allSettled(
        slice.map(async (url) => {
          const res = await fetch(url, { cache: "no-cache" });
          if (res && res.status === 200) {
            await cache.put(url, res);
          }
        })
      );
    }
  } catch (err) {
    console.warn("Media precache skipped:", err);
  }
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k !== CACHE_NAME && k !== MEDIA_CACHE_NAME)
            .map((k) => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "PRECACHE_MEDIA") {
    event.waitUntil(precacheMediaAssets());
  }
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const reqUrl = event.request.url || "";
  const isMedia = reqUrl.includes("/images/") || reqUrl.includes("/icons/");

  if (isMedia) {
    // Cache-First for static diagrams and icons (normalize URL key without ?t= cachebuster)
    let normalizedReq = event.request;
    try {
      const u = new URL(event.request.url);
      if (u.search) {
        u.search = "";
        normalizedReq = u.toString();
      }
    } catch {}
    event.respondWith(
      caches.match(normalizedReq, { ignoreSearch: true }).then((cached) => {
        if (cached) return cached;
        return fetch(event.request).then((response) => {
          if (!response || response.status !== 200 || response.type !== "basic") {
            return response;
          }
          const targetCache =
            reqUrl.includes("/images/qbank/") || reqUrl.includes("/images/pyq/")
              ? MEDIA_CACHE_NAME
              : CACHE_NAME;
          const copy = response.clone();
          caches.open(targetCache).then((cache) => cache.put(normalizedReq, copy));
          return response;
        });
      })
    );
    return;
  }

  // Network-First for HTML, JS, CSS and data files so updates always apply immediately
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.status === 200 && response.type === "basic") {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() =>
        caches.match(event.request, { ignoreSearch: true }).then((cached) => {
          if (cached) return cached;
          if (event.request.mode === "navigate") {
            return caches.match("./index.html");
          }
          return Response.error();
        })
      )
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
      for (const client of list) {
        if ("focus" in client) return client.focus();
      }
      if (clients.openWindow) return clients.openWindow("./");
    })
  );
});
