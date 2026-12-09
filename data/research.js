/**
 * Research interests.
 *
 * papers  publication ids (from publications.js) that belong to this theme.
 *         They are listed under the theme as short links into the Publications section.
 */
export const research = [
  {
    title: 'Software maintenance and evolution',
    body:
      'How changes move between branches and releases, and who gets credit for them. AI coding tools ' +
      'make that record harder to read. Our SANER paper looks at what happens to AI attribution when a commit is backported.',
    papers: ['chakroborti-backports'],
  },
  {
    title: 'Language models and text',
    body:
      'Detecting bias in Bangladeshi news coverage, and spotting shilling attacks, where fake reviews written ' +
      'by an LLM are used to push a recommender system.',
    papers: ['islam-mediabias', 'islam-shilling'],
  },
  {
    title: 'Explainable machine learning',
    body:
      'Models that come with reasons for their predictions. I have used them on maternal health data ' +
      "from Bangladesh and on how injuries change a football player's market value.",
    papers: ['islam-cesarean', 'islam-football'],
  },
  {
    title: 'Vision on small devices',
    body:
      'Depth estimation from a single camera, and making it work at night on edge hardware. My thesis, ' +
      'still in progress, combines the two.',
    papers: ['shanto-depth', 'islam-liteisp'],
  },
];
