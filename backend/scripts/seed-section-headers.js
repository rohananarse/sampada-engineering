'use strict';

const SECTION_HEADER_DEFAULTS = {
  portfolioLabel: 'CORE CAPABILITIES',
  portfolioTitle: 'Vision & Mission',
  portfolioDescription:
    'Our main aim is to provide quality industrial profiled dies, and make a steady progress in the field of Extrusion Dies.',
  featuresLabel: 'Our Product Range',
  featuresTitle: 'Built for Excellence',
  featuresDescription:
    'Comprehensive machinery solutions designed for precision, reliability, and maximum production efficiency',
  contactDescription:
    'Submit your technical requirements for a detailed engineering evaluation and quote within 24 hours.',
  aboutCard1Icon: 'factory',
  aboutCard1Title: 'Company Profile',
  aboutCard1Description:
    'Established in 1995, Sampada Engineering Works specializes in manufacturing precision Extrusion Profile Dies for industrial applications.',
  aboutCard2Icon: 'flag',
  aboutCard2Title: 'Our Mission',
  aboutCard2Description:
    'To provide quality industrial profiled dies and make steady progress in the field of Extrusion Dies.',
  aboutCard3Icon: 'verified',
  aboutCard3Title: 'Quality Assurance',
  aboutCard3Description:
    'We ensure every part not only meets requirements but exceeds expectations, backed by rigorous quality checks at every stage.',
};

async function seedSectionHeaders() {
  const global = await strapi.query('api::global.global').findOne({});
  if (!global) {
    console.error('No Global entry found to update.');
    return;
  }
  await strapi.query('api::global.global').update({
    where: { id: global.id },
    data: SECTION_HEADER_DEFAULTS,
  });
  console.log('Seeded homepage section header fields on Global.');
}

async function main() {
  const { createStrapi, compileStrapi } = require('@strapi/strapi');

  const appContext = await compileStrapi();
  const app = await createStrapi(appContext).load();

  app.log.level = 'error';

  try {
    await seedSectionHeaders();
  } catch (error) {
    console.error('Failed to seed section headers:', error);
  }

  await app.destroy();
  process.exit(0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
