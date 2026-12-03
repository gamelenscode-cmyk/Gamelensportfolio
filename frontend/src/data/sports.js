import { Circle, Gamepad2, Radar, Wind } from 'lucide-react';

// Single source of truth for the four sports GameLens covers. The hero, Features pages,
// Sports & Pricing section, Product Video section and the contact form all read from here.
//
// `image` is a real photo when we have one; otherwise it is null and the UI draws a
// brand-colored gradient tile with the sport's icon.
//
// Demo videos live in public/videos/<id>/ (see the README.txt in each folder). Set `video`
// to the file name once a clip is added and it plays automatically.

export const sports = [
  {
    id: 'pickleball',
    name: 'Pickleball',
    title: 'Pickleball Intelligence Platform',
    subtitle: 'Smart Match Intelligence',
    image: require('@/assets/images/pickleball.jpeg'),
    features: ['Rally Analysis', 'Shot Tracking', 'Court Heatmaps', 'Player Positioning', 'Match Statistics', 'AI Performance Insights'],
    icon: Circle,
    color: '#22C55E',
    description: "Our Pickleball Intelligence Platform brings AI-powered match intelligence to one of the world's fastest-growing sports. It delivers advanced player tracking, rally analysis, shot recognition, and real-time performance insights for clubs, academies, tournaments, and recreational players.",
    bestFor: 'Clubs, community courts, tournaments and academies',
    earlyAccess: true,
    earlyAccessNote: 'Be among the first clubs and organizations to experience Pickleball Intelligence.',
    liveStats: [{ l: 'Accuracy', v: '95%' }, { l: 'Latency', v: '12ms' }, { l: 'Confidence', v: '98.2%' }],
    steps: [
      { title: 'Cameras cover the court', text: 'Fixed cameras mounted around the court capture the full playing area, including the kitchen line and baselines.' },
      { title: 'AI tracks ball and players', text: 'Computer vision follows the ball and every player frame by frame, even during fast dinking exchanges.' },
      { title: 'Rallies and shots are understood', text: 'The system recognises serves, dinks, drives and volleys, counts rally length, and flags faults such as kitchen violations.' },
      { title: 'Insights reach players and coaches', text: 'Scores, heatmaps, shot stats and auto-cut highlights appear on the dashboard and mobile app after every match.' },
    ],
    video: null, // e.g. 'demo.mp4' once added to public/videos/pickleball/
  },
  {
    id: 'padel',
    name: 'Padel',
    title: 'Padel Intelligence Platform',
    subtitle: 'Court-Wide AI Vision',
    image: null,
    features: ['Ball & Glass Tracking', 'Shot Classification', 'Rally Heatmaps', 'Player Movement Analysis', 'Match Statistics', 'AI Performance Insights'],
    icon: Gamepad2,
    color: '#8B5CF6',
    description: 'Our Padel Intelligence Platform is designed for the enclosed, fast-rebound nature of padel courts. It tracks the ball off the glass and walls, classifies shots, and maps rallies in real time, giving clubs and players professional-grade insight into every match.',
    bestFor: 'Padel clubs, academies and multi-court venues',
    earlyAccess: true,
    earlyAccessNote: 'Request priority access for your padel club or academy.',
    liveStats: [{ l: 'Accuracy', v: '94%' }, { l: 'Latency', v: '14ms' }, { l: 'Confidence', v: '97.8%' }],
    steps: [
      { title: 'Cameras see the whole enclosure', text: 'Cameras are placed to cover the court, the glass and the back walls so no rebound goes unseen.' },
      { title: 'AI follows every bounce', text: 'The ball is tracked through wall and glass rebounds, with the court geometry modelled so each bounce is placed correctly.' },
      { title: 'Shots and points are classified', text: 'Bandejas, smashes, lobs and volleys are recognised, and points are scored from the ball path and bounce rules.' },
      { title: 'Clubs get live stats and replays', text: 'Heatmaps, rally length, shot mix and highlight clips are ready on the dashboard and can be shown on a venue screen.' },
    ],
    video: 'padel.webm',
  },
  {
    id: 'tennis',
    name: 'Tennis',
    title: 'Tennis Intelligence Platform',
    subtitle: 'Hawk-Eye Precision',
    image: require('@/assets/images/tennis.jfif'),
    features: ['Ball Tracking', 'Line Detection', 'Serve Speed', 'Bounce Prediction', 'Smart Replay', 'Court Analytics'],
    icon: Radar,
    color: '#FF9A3C',
    description: 'Our Tennis Intelligence Platform combines AI-powered line calling, ball tracking, stroke recognition, player movement analysis, and performance insights for academies, clubs and tournaments.',
    bestFor: 'Tennis academies, clubs and tournaments',
    earlyAccess: true,
    earlyAccessNote: 'Request priority access for your academy or organization.',
    liveStats: [{ l: 'Accuracy', v: '96%' }, { l: 'Latency', v: '10ms' }, { l: 'Confidence', v: '98.6%' }],
    steps: [
      { title: 'Synchronised cameras on the court', text: 'High-frame-rate cameras are mounted so every line and the full ball flight stay in view.' },
      { title: 'Ball and lines are tracked', text: 'AI follows the ball in 3D and compares each bounce with the calibrated court lines.' },
      { title: 'Calls are made instantly', text: 'In or out, serve speed, fault and bounce calls are produced in milliseconds, with a replay to back each one.' },
      { title: 'Players and coaches review the match', text: 'Stroke stats, movement heatmaps and match reports are available straight after play.' },
    ],
    video: 'tennis.mp4',
  },
  {
    id: 'badminton',
    name: 'Badminton',
    title: 'Badminton Intelligence Platform',
    subtitle: 'Shuttle-Speed Tracking',
    image: null,
    features: ['Shuttle Tracking', 'Line Calling', 'Smash Speed', 'Court Coverage Heatmaps', 'Rally Analysis', 'AI Performance Insights'],
    icon: Wind,
    color: '#4FC3F7',
    description: 'Our Badminton Intelligence Platform is built to keep up with the fastest racket sport in the world, tracking the shuttle at high frame rates for line calls, smash speed, and full-court player coverage analytics.',
    bestFor: 'Badminton academies, clubs and tournament halls',
    earlyAccess: true,
    earlyAccessNote: 'Be among the first academies and clubs to experience Badminton Intelligence.',
    liveStats: [{ l: 'Accuracy', v: '95%' }, { l: 'Latency', v: '9ms' }, { l: 'Confidence', v: '98.1%' }],
    steps: [
      { title: 'Cameras watch the full court', text: 'Overhead and side cameras capture the court at a high frame rate to follow the shuttle at smash speeds.' },
      { title: 'AI locks onto the shuttle', text: 'A model tuned for small, fast objects tracks the shuttle and both players through every rally.' },
      { title: 'Lines, smashes and rallies are measured', text: 'The system calls in/out, measures smash speed and records shot types and rally length.' },
      { title: 'Coaches see where games are won', text: 'Court-coverage heatmaps, shot stats and highlights are ready for review on the dashboard and app.' },
    ],
    video: 'badminton.mp4',
  },
];

export const getSportById = (id) => sports.find((s) => s.id === id) || sports[0];
