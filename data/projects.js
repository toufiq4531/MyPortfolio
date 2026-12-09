/**
 * Projects.
 *
 * featured  true  -> large numbered entry in the Projects section
 *           false -> compact row under "More on GitHub"
 * stack     technologies, shown as small tags
 * outcome   optional one-line result (users, accuracy, adoption...). Hidden when null.
 * links     [{ label, url }]: first link is treated as the primary one
 */
export const projects = [
  {
    title: 'Wheel Deal API',
    featured: true,
    summary:
      'A REST API for a vehicle rental service. It has endpoints for customers, vehicles and rentals, and it ' +
      'works out what a booking costs on its own, applying discounts and vouchers and validating the booking dates.',
    stack: ['C#', 'ASP.NET', 'Web API'],
    outcome: null, // TODO: optional result, if you have one
    links: [{ label: 'Code', url: 'https://github.com/toufiq4531/CarGoo_API' }],
  },
  {
    title: 'Islamic AI Chatbot',
    featured: true,
    summary:
      'A Telegram bot that answers questions about Islam and cites the Quran and the Sahih Hadith collections ' +
      'in its replies. Answers come from GPT models called through the OpenRouter API.',
    stack: ['Python', 'Telegram Bot API', 'OpenRouter', 'GPT'],
    outcome: null, // TODO: optional, e.g. number of users
    links: [{ label: 'Open in Telegram', url: 'https://t.me/islamic_chatbot' }],
  },
  {
    title: 'Real-Time Face Concentration Meter',
    featured: true,
    summary:
      'Estimates how focused someone is from an ordinary webcam. It reads facial landmarks from MediaPipe ' +
      'Face Mesh, turns them into an attention estimate, and draws a live concentration score on the video. ' +
      'I built it with e-learning and productivity tracking in mind.',
    stack: ['Python', 'OpenCV', 'MediaPipe'],
    outcome: null,
    links: [{ label: 'Code', url: 'https://github.com/toufiq4531/Face-Concentration-Meter' }],
  },
  {
    title: 'Uni Companion',
    featured: true,
    summary:
      'One platform for students, flat owners and recruiters, each with their own role. Students get job ' +
      'notifications automatically, and schedule matching helps them find work and study partners that ' +
      'fit around their classes.',
    stack: ['C#', 'ASP.NET'],
    outcome: null,
    links: [{ label: 'Code', url: 'https://github.com/toufiq4531/Uni_Companion' }],
  },
  {
    title: 'Game Arcade',
    featured: true,
    summary:
      'Browser games written from scratch: a two-player word game on a grid, Tic-Tac-Toe and Tetris. Mostly an ' +
      'exercise in game logic, with turn handling, live scoring and layouts that also work on a phone.',
    stack: ['JavaScript', 'HTML', 'CSS'],
    outcome: null,
    links: [{ label: 'Play', url: 'https://toufiq4531.github.io/Game_Arcade/' }],
  },

  // Smaller projects. These came from the previous version of this site, not from the resume.
  {
    title: 'Crime Rate Prediction System',
    featured: false,
    summary: 'Classifies areas into risk zones from user-submitted crime reports.',
    stack: ['Python', 'Machine learning'],
    links: [{ label: 'Code', url: 'https://github.com/toufiq4531/Crime_Rate_Prediction' }],
  },
  {
    title: 'Weather and AQI Dashboard',
    featured: false,
    summary: 'Live weather and air-quality readings pulled from public APIs.',
    stack: ['JavaScript', 'REST APIs'],
    links: [{ label: 'Code', url: 'https://github.com/toufiq4531/Weather-AQI' }],
  },
  {
    title: 'Java management systems',
    featured: false,
    summary: 'Hotel, airport and restaurant management apps in Java Swing with MySQL.',
    stack: ['Java', 'Swing', 'MySQL'],
    links: [{ label: 'GitHub', url: 'https://github.com/toufiq4531' }],
  },
];
