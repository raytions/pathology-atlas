import type { APIRoute } from 'astro';
import { loadCatalog, url } from '../lib/catalog';
import {
  ACCESS_METHOD,
  ANNOTATION_GRANULARITY,
  DATA_UNITS,
  INPUT_GRANULARITY,
  METHOD_CATEGORY,
  OUTPUT_GRANULARITY,
  STAINS,
  WEIGHTS_AVAILABILITY,
} from '../lib/vocab';

export const GET: APIRoute = async () => {
  const catalog = await loadCatalog();

  const payload = {
    schema_version: 1,
    generated_at: new Date().toISOString().slice(0, 10),
    counts: {
      organs: catalog.organs.length,
      diseases: catalog.diseases.length,
      tasks: catalog.tasks.length,
      datasets: catalog.datasets.length,
      methods: catalog.methods.length,
    },
    organs: catalog.organs.map((o) => ({
      id: o.id,
      title: o.data.title,
      tagline: o.data.tagline,
      summary: o.data.summary,
      href: url.organ(o.id),
      last_verified: o.data.last_verified ?? null,
    })),
    diseases: catalog.diseases.map((d) => ({
      id: d.id,
      title: d.data.title,
      synonyms: d.data.synonyms,
      organs: d.data.organs,
      summary: d.data.summary,
      href: url.disease(d.id),
      last_verified: d.data.last_verified ?? null,
    })),
    tasks: catalog.tasks.map((t) => ({
      id: t.id,
      title: t.data.title,
      scope: t.data.scope,
      organs: t.data.organs,
      diseases: t.data.diseases,
      broader: t.data.broader,
      prediction_target: t.data.prediction_target ?? null,
      summary: t.data.summary,
      href: url.task(t.id),
      last_verified: t.data.last_verified ?? null,
    })),
    datasets: catalog.datasets.map((ds) => ({
      id: ds.id,
      title: ds.data.title,
      aliases: ds.data.aliases,
      summary: ds.data.summary,
      organs: ds.data.organs,
      diseases: ds.data.diseases,
      tasks: ds.data.tasks,
      stains: ds.data.stains.map((s) => STAINS[s]),
      data_units: ds.data.data_units.map((u) => DATA_UNITS[u]),
      annotation_granularity: ds.data.annotation_granularity.map((a) => ANNOTATION_GRANULARITY[a]),
      scale: {
        patients: ds.data.scale.patients?.value ?? null,
        slides: ds.data.scale.slides?.value ?? null,
        rois: ds.data.scale.rois?.value ?? null,
        patches: ds.data.scale.patches?.value ?? null,
        centers: ds.data.scale.centers?.value ?? null,
        storage: ds.data.scale.storage?.value ?? null,
      },
      access_method: ds.data.access ? ACCESS_METHOD[ds.data.access.method] : null,
      license: ds.data.terms?.license ?? null,
      derived_from: ds.data.derived_from?.dataset ?? null,
      official_url: ds.data.official_url ?? null,
      href: url.dataset(ds.id),
      last_verified: ds.data.last_verified ?? null,
    })),
    methods: catalog.methods.map((m) => ({
      id: m.id,
      title: m.data.title,
      short_name: m.data.short_name ?? m.data.title,
      summary: m.data.summary,
      category: m.data.category,
      category_label: METHOD_CATEGORY[m.data.category],
      year: m.data.year ?? null,
      venue: m.data.venue?.value ?? null,
      tasks: m.data.tasks,
      organs: m.data.organs,
      input_granularity: m.data.input_granularity.map((x) => INPUT_GRANULARITY[x]),
      output_granularity: m.data.output_granularity.map((x) => OUTPUT_GRANULARITY[x]),
      code_url: m.data.code?.url ?? null,
      code_license: m.data.code?.license ?? null,
      weights_availability: m.data.weights ? WEIGHTS_AVAILABILITY[m.data.weights.availability] : null,
      weights_availability_key: m.data.weights?.availability ?? null,
      weights_url: m.data.weights?.url ?? null,
      weights_license: m.data.weights?.license ?? null,
      related_methods: m.data.related_methods.map((r) => ({
        method: r.method,
        relation: r.relation,
      })),
      datasets: catalog.relations(m).map((r) => ({
        dataset: r.dataset,
        use: r.use,
        task: r.task ?? null,
      })),
      href: url.method(m.id),
      last_verified: m.data.last_verified ?? null,
    })),
  };

  return new Response(JSON.stringify(payload, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
