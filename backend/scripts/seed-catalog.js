'use strict';

const os = require('os');
const path = require('path');
const fs = require('fs-extra');
const mime = require('mime-types');

const EXISTING_TYPE_ASSIGNMENTS = {
  'Aerospace Busbar Assemblieshjjjj': 'Product',
  'Structural Chassis Brackets': 'Product',
  'Precision Molding Inserts': 'Tool',
  'Precision Blanking Tool Sets news': 'Tool',
};

const NEW_TOOLS = [
  {
    name: 'Extrusion Profile Dies',
    slug: 'extrusion-profile-dies',
    shortDescription: 'Heavy-duty aluminum extrusion dies for industrial and architectural profiles.',
    description:
      'Heavy-duty aluminum extrusion dies engineered for industrial profile, door/window frame, and multi-cavity production runs, built for long tool life under high-tonnage press cycles.',
    materials: 'H13 Tool Steel / Nitrided Finish',
    lead_time: '5-7 weeks',
    series: 'DIE-EXT',
    icon: 'settings_suggest',
    image: 'https://picsum.photos/seed/extrusion-profile-dies/900/700',
    specs: [
      { label: 'CAVITY TYPE', value: 'SINGLE / MULTI' },
      { label: 'MAX PROFILE WIDTH', value: '320 MM' },
      { label: 'TOOL LIFE', value: '40,000+ CYCLES' },
    ],
  },
  {
    name: 'Progressive Stamping Dies',
    slug: 'progressive-stamping-dies',
    shortDescription: 'Multi-station progressive dies for high-volume sheet metal stamping.',
    description:
      'Multi-station progressive dies for high-volume sheet metal stamping with integrated pilot, forming, and trim stations, designed for automated press-line production.',
    materials: 'D2 Tool Steel / Carbide Inserts',
    lead_time: '6-8 weeks',
    series: 'DIE-PROG',
    icon: 'precision_manufacturing',
    image: 'https://picsum.photos/seed/progressive-stamping-dies/900/700',
    specs: [
      { label: 'STATIONS', value: 'UP TO 12' },
      { label: 'PRESS TONNAGE', value: '80-400T' },
      { label: 'MATERIAL THICKNESS', value: '0.5-4 MM' },
    ],
  },
  {
    name: 'CNC Fixture & Gauge Tooling',
    slug: 'cnc-fixture-gauge-tooling',
    shortDescription: 'Custom work-holding fixtures and inspection gauges for production QC.',
    description:
      'Custom work-holding fixtures and inspection gauges built to hold sub-10-micron tolerances across production batches, validated against CMM reference data.',
    materials: 'Hardened Steel / Aluminum',
    lead_time: '3-4 weeks',
    series: 'DIE-FIX',
    icon: 'straighten',
    image: 'https://picsum.photos/seed/cnc-fixture-gauge-tooling/900/700',
    specs: [
      { label: 'TOLERANCE', value: '±5 MICRON' },
      { label: 'TYPE', value: 'FIXTURE / GAUGE' },
      { label: 'VALIDATION', value: 'CMM CERTIFIED' },
    ],
  },
];

const NEW_PRODUCTS = [
  {
    name: 'Extruded Aluminum Profiles',
    slug: 'extruded-aluminum-profiles',
    shortDescription: 'Finished structural and architectural aluminum profiles.',
    description:
      'Finished structural and architectural aluminum profiles produced from our in-house extrusion dies, supplied in mill, anodized, or powder-coated finish.',
    materials: '6061 / 6063 Aluminum Alloy',
    lead_time: '2-3 weeks',
    series: 'PROF-ALU',
    icon: 'view_column',
    image: 'https://picsum.photos/seed/extruded-aluminum-profiles/900/700',
    specs: [
      { label: 'FINISH', value: 'MILL / ANODIZED / POWDER' },
      { label: 'MAX LENGTH', value: '6.5 M' },
      { label: 'ALLOY', value: '6061 / 6063' },
    ],
  },
  {
    name: 'Precision Machined Housings',
    slug: 'precision-machined-housings',
    shortDescription: 'CNC-machined enclosures for sensor, control, and drive electronics.',
    description:
      'CNC-machined aluminum and steel enclosures for sensor, control, and drive-electronics packaging, finished to IP-rated sealing surfaces.',
    materials: 'Aluminum 6061 / Stainless 304',
    lead_time: '3-5 weeks',
    series: 'PROF-HSG',
    icon: 'inventory_2',
    image: 'https://picsum.photos/seed/precision-machined-housings/900/700',
    specs: [
      { label: 'TOLERANCE', value: '±0.02 MM' },
      { label: 'SEALING', value: 'IP65 / IP67' },
      { label: 'FINISH', value: 'ANODIZED / PASSIVATED' },
    ],
  },
  {
    name: 'Industrial Gearbox Components',
    slug: 'industrial-gearbox-components',
    shortDescription: 'Hardened gear sets, shafts, and housings for industrial gearboxes.',
    description:
      'Hardened and ground gear sets, shafts, and housings for heavy-duty industrial gearboxes, manufactured to AGMA quality class standards.',
    materials: 'Case-Hardened Alloy Steel',
    lead_time: '5-6 weeks',
    series: 'PROF-GBX',
    icon: 'settings',
    image: 'https://picsum.photos/seed/industrial-gearbox-components/900/700',
    specs: [
      { label: 'QUALITY CLASS', value: 'AGMA 12' },
      { label: 'HARDNESS', value: '58-62 HRC' },
      { label: 'GEAR TYPE', value: 'SPUR / HELICAL' },
    ],
  },
];

async function downloadImage(url, destPath) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to download ${url}: ${response.status}`);
  }
  const buffer = Buffer.from(await response.arrayBuffer());
  await fs.writeFile(destPath, buffer);
}

function getFileData(filePath, originalFileName) {
  const size = fs.statSync(filePath).size;
  const ext = originalFileName.split('.').pop();
  const mimeType = mime.lookup(ext || '') || 'image/jpeg';

  return {
    filepath: filePath,
    originalFileName,
    size,
    mimetype: mimeType,
  };
}

async function uploadImageFromUrl(url, name) {
  const tmpDir = os.tmpdir();
  const destPath = path.join(tmpDir, `${name}.jpg`);
  await downloadImage(url, destPath);
  const fileData = getFileData(destPath, `${name}.jpg`);

  const [uploaded] = await strapi.plugin('upload').service('upload').upload({
    files: fileData,
    data: {
      fileInfo: {
        alternativeText: name,
        caption: name,
        name,
      },
    },
  });

  await fs.remove(destPath);
  return uploaded;
}

async function reassignExistingTypes() {
  const products = await strapi.query('api::product.product').findMany({});
  for (const product of products) {
    const type = EXISTING_TYPE_ASSIGNMENTS[product.name];
    if (type) {
      await strapi.query('api::product.product').update({
        where: { id: product.id },
        data: { type },
      });
      console.log(`Updated "${product.name}" -> type: ${type}`);
    }
  }
}

async function createCatalogEntry(entry, type) {
  const image = await uploadImageFromUrl(entry.image, entry.slug);

  await strapi.documents('api::product.product').create({
    data: {
      name: entry.name,
      slug: entry.slug,
      description: entry.description,
      shortDescription: entry.shortDescription,
      materials: entry.materials,
      lead_time: entry.lead_time,
      series: entry.series,
      icon: entry.icon,
      specs: entry.specs,
      type,
      published: true,
      image,
      publishedAt: Date.now(),
    },
  });
  console.log(`Created "${entry.name}" (${type})`);
}

async function seedCatalog() {
  await reassignExistingTypes();

  for (const tool of NEW_TOOLS) {
    await createCatalogEntry(tool, 'Tool');
  }

  for (const product of NEW_PRODUCTS) {
    await createCatalogEntry(product, 'Product');
  }
}

async function main() {
  const { createStrapi, compileStrapi } = require('@strapi/strapi');

  const appContext = await compileStrapi();
  const app = await createStrapi(appContext).load();

  app.log.level = 'error';

  try {
    await seedCatalog();
  } catch (error) {
    console.error('Failed to seed catalog:', error);
  }

  await app.destroy();
  process.exit(0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
