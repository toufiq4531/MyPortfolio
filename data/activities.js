/**
 * Extracurricular page (extracurricular.html).
 *
 * Section ids match the old site's anchors (extracurricular.html#sports, etc.) so existing links keep working.
 * Each item: title, note (small caption), thumb (small JPEG in assets/img/certs), full (original image).
 * Content carried over from the previous version of the site.
 */
const T = 'assets/img/certs/';
const F = 'images/certificates/';

export const activities = [
  {
    id: 'international',
    title: 'International',
    intro: 'International competitions and ambassador roles.',
    items: [
      { title: 'International Computer Science Competition, Ambassador', note: 'ICSC', thumb: T + 'international/icsc.jpg', full: F + 'international/icsc.jpg' },
      { title: 'Climate Science Quarter-Finalist', note: '2023', thumb: T + 'international/climate-science-quarter-finalist-23.jpg', full: F + 'international/climate science quarter_finalist 23.jpg' },
      { title: 'Climate Science Quarter-Finalist', note: '2024', thumb: T + 'international/climate-science-quater-finalist-24.jpg', full: F + 'international/climate science quater_finalist 24.jpg' },
      { title: 'Climate Science Semi-Finalist', note: '2024', thumb: T + 'international/climate-science-semi-finalist-24.jpg', full: F + 'international/climate science SEMI_finalist 24.jpg' },
    ],
  },
  {
    id: 'awards',
    title: 'Academic honours',
    intro: "Dean's List at AIUB and other awards.",
    items: [
      { title: "Dean's List", note: 'Fall 2023/24, AIUB', thumb: T + 'awards/deans-list-fall-23-24.jpg', full: F + 'awards/deans list fall 23 24.jpg' },
      { title: "Dean's List", note: 'Spring 2023/24, AIUB', thumb: T + 'awards/deans-list-spring-23-24.jpg', full: F + 'awards/deans list spring 23 24.jpg' },
      { title: "Dean's List", note: 'Fall 2024/25, AIUB', thumb: T + 'awards/deans-list-fall-24-25.jpg', full: F + 'awards/deans list fall 24 25.jpg' },
      { title: 'Awards and medals', note: 'Photo', thumb: T + 'awards/img-0360.jpg', full: F + 'awards/IMG_0360.JPG' },
      { title: 'Awards and medals', note: 'Photo', thumb: T + 'awards/img-0364.jpg', full: F + 'awards/IMG_0364.JPG' },
    ],
  },
  {
    id: 'science-fairs',
    title: 'Science fairs',
    intro: 'School and college science fairs in Dhaka.',
    items: [
      { title: 'National Science Fest', note: 'Champion', thumb: T + 'science-fair/acc-champ.jpg', full: F + 'science fair/acc_champ.jpg' },
      { title: 'National Science Fest', note: 'Certificate', thumb: T + 'science-fair/acc.jpg', full: F + 'science fair/acc.jpg' },
      { title: 'Dhaka University Science Fest', note: 'Champion', thumb: T + 'science-fair/du-champ.jpg', full: F + 'science fair/du_champ.jpg' },
      { title: 'Dhaka University National Science Fest', note: 'Certificate', thumb: T + 'science-fair/du.jpg', full: F + 'science fair/du.jpg' },
      { title: 'Monipur High School and College Science Fest', note: '2nd prize', thumb: T + 'science-fair/mubc-2nd.jpg', full: F + 'science fair/mubc_2nd.jpg' },
      { title: 'Ideal School and College Science Fest', note: '3rd prize', thumb: T + 'science-fair/ideal-3rd.jpg', full: F + 'science fair/ideal_3rd.jpg' },
      { title: 'Mirpur Cantonment Public School and College Science Fest', note: '3rd prize', thumb: T + 'science-fair/mcpsc-3rd.jpg', full: F + 'science fair/mcpsc_3rd.jpg' },
      { title: 'Shaheed Anwar Girls College Science Fest', note: '3rd prize', thumb: T + 'science-fair/sagc.jpg', full: F + 'science fair/sagc.jpg' },
      { title: 'National Science Fest (Shomokal)', note: '3rd prize', thumb: T + 'science-fair/shomokal-3rd.jpg', full: F + 'science fair/shomokal_3rd.jpg' },
      { title: 'bKash Science Fair', note: 'Recognition', thumb: T + 'science-fair/science.jpg', full: F + 'science fair/science.jpg' },
      { title: 'BAF Shaheen College Science Fest', note: 'Participation', thumb: T + 'science-fair/baf.jpg', full: F + 'science fair/baf.jpg' },
      { title: 'Dhaka Residential Model College Science Fest', note: 'Participation', thumb: T + 'science-fair/drmc.jpg', full: F + 'science fair/drmc.jpg' },
      { title: 'Monipur High School and College Science Fest', note: '2016', thumb: T + 'science-fair/mubc16.jpg', full: F + 'science fair/mubc16.jpg' },
      { title: 'Monipur High School and College Science Fest', note: '2018', thumb: T + 'science-fair/mubc18.jpg', full: F + 'science fair/mubc18.jpg' },
    ],
  },
  {
    id: 'sports',
    title: 'Sports',
    intro: 'Basketball, handball and running.',
    items: [
      { title: 'Inter-school Basketball', note: 'Champion', thumb: T + 'sports/basketball-champ.jpg', full: F + 'sports/basketball_champ.jpg' },
      { title: 'Inter-school Handball Championship', note: '2017', thumb: T + 'sports/handball17.jpg', full: F + 'sports/handball17.jpg' },
      { title: 'Inspiring Bangladesh Marathon', note: '2024', thumb: T + 'sports/inspiring-2024-certificate-marathon.jpg', full: F + 'sports/inspiring 2024  certificate marathon.jpg' },
      { title: 'Inspiring Bangladesh Marathon', note: '2025', thumb: T + 'sports/inspiring-2025-certificate-marathon.jpg', full: F + 'sports/inspiring 2025  certificate marathon.jpg' },
      { title: 'Marathon', note: 'Participation', thumb: T + 'sports/marathon.jpg', full: F + 'sports/marathon.png' },
    ],
  },
  {
    id: 'photography',
    title: 'Photography',
    intro: 'Photography competitions and exhibitions.',
    items: [
      { title: 'Adspire Ad Making Competition', note: 'Featured photographer', thumb: T + 'photography/adspire.jpg', full: F + 'photography/adspire.jpg' },
      { title: 'AYS Photography Carnival', note: 'Photography event', thumb: T + 'photography/ays-photography-carnival.jpg', full: F + 'photography/AYS photography Carnival.png' },
      { title: 'Creative Lensation Nationals', note: 'Photography award', thumb: T + 'photography/creative-lensation-phoography.jpg', full: F + 'photography/Creative Lensation phoography.png' },
      { title: 'We, Not I Photography Exhibition', note: 'Exhibition', thumb: T + 'photography/we-not-i-photography-page-0001.jpg', full: F + 'photography/We not I photography_page-0001.jpg' },
    ],
  },
  {
    id: 'volunteer',
    title: 'Volunteering',
    intro: 'Flood relief and community work.',
    items: [
      { title: 'Flood relief in Feni', note: 'Community service', thumb: T + 'volunteer/feni-flood.jpg', full: F + 'volunteer/feni_flood.jpg' },
      { title: 'Flood relief in Feni', note: 'Community service', thumb: T + 'volunteer/feni-flood2.jpg', full: F + 'volunteer/feni_flood2.jpg' },
      { title: 'We, Not I', note: 'Volunteer', thumb: T + 'volunteer/vol-wenoti-page-0001.jpg', full: F + 'volunteer/Vol Wenoti_page-0001.jpg' },
      { title: 'AYS', note: 'Volunteer', thumb: T + 'volunteer/ays-volunteer.jpg', full: F + 'volunteer/AYS Volunteer.png' },
    ],
  },
  {
    id: 'others',
    title: 'Other',
    intro: 'Campus ambassador roles, a workshop and a thesis talk.',
    items: [
      { title: 'Three Minute Thesis competition', note: 'Participant', thumb: T + 'others/certificate-of-participation-3minutes-thesis.jpg', full: F + 'others/Certificate of Participation_3minutes_thesis.jpg' },
      { title: 'KUET Campus Ambassador', note: 'Khulna University of Engineering & Technology', thumb: T + 'others/kuet-campus-ambassedor.jpg', full: F + 'others/kuet Campus ambassedor.jpg' },
      { title: 'AYS Campus Ambassador', note: 'Ambassador', thumb: T + 'others/campus-ambassador.jpg', full: F + 'others/Campus Ambassador.png' },
      { title: 'Machine learning workshop', note: 'Completion', thumb: T + 'others/workshop.jpg', full: F + 'others/workshop.png' },
    ],
  },
];
