import type { FocusState } from '../types'

export const initialFocusState: FocusState = {
  user: {
    name: 'Teja Sree',
    initials: 'TS',
    email: 'tejasreemandava6@gmail.com',
    streak: 82,
    focusMinutesToday: 200,
    tasksDoneToday: 7,
    pomodorosCompleted: 0,
    focusSessions: 6,
  },
  workspaces: [
    {
      id: 'school',
      title: 'School',
      emoji: '🏫',
      tint: 'primary',
      folders: [
        {
          id: 'class-1-cs',
          title: 'Class 1 — CS',
          emoji: '💻',
          tasks: [
            { id: 'algorithms-ch-3-4', title: 'Read ch 3–4 Algorithms', priority: 'high', goalTag: '#acethissemester', done: false, dueDate: '2026-06-15', notes: 'Chapters 3–4 in CLRS textbook' },
            { id: 'complete-hw-5', title: 'Complete HW 5', priority: 'moderate', goalTag: '#acethissemester', done: false, dueDate: '2026-06-15', notes: 'Finish the remaining algorithm problems.' },
            { id: 'review-lecture-notes', title: 'Review lecture-notes', priority: 'low', goalTag: '#acethissemester', done: true, dueDate: '2026-06-13', notes: 'Review this week’s lecture notes.' },
            { id: 'send-prototype-team', title: 'Send prototype to team', priority: 'high', goalTag: '#acethissemester', done: false, dueDate: '2026-06-13', notes: 'Include the latest mobile design link.' },
          ],
        },
        {
          id: 'class-2-design',
          title: 'Class 2 — Design',
          emoji: '🎨',
          tasks: [
            { id: 'read-algorithms', title: 'Read 3 chapters — Algorithms', priority: 'moderate', goalTag: '#acethissemester', done: false, dueDate: '2026-06-15' },
            { id: 'style-guide', title: 'Update style guide colours', priority: 'low', goalTag: '#workgoal', done: true, dueDate: '2026-06-19' },
            { id: 'squad-cleanup', title: 'Finalize delete items in squad', priority: 'low', goalTag: '#fitnessgoal', done: false, dueDate: '2026-06-20' },
          ],
        },
        {
          id: 'cs-project',
          title: 'CS Project',
          emoji: '🧑‍💻',
          tasks: [
            { id: 'send-to-dev', title: 'Send prototype to dev', priority: 'high', goalTag: '#acethissemester', done: false, dueDate: '2026-06-13', notes: 'Include the mobile design link.' },
            { id: 'web-app-build', title: 'Build the web app', priority: 'moderate', done: false, dueDate: '2026-06-20' },
            { id: 'facebook-image', title: 'Get copy for the Facebook image', priority: 'low', done: false, dueDate: '2026-06-21' },
            { id: 'project-tests', title: 'Write project usability tests', priority: 'moderate', done: false, dueDate: '2026-06-22' },
            { id: 'project-presentation', title: 'Prepare project presentation', priority: 'high', done: false, dueDate: '2026-06-24' },
          ],
        },
      ],
    },
    {
      id: 'personal',
      title: 'Personal',
      emoji: '🌱',
      tint: 'low',
      folders: [
        {
          id: 'fitness',
          title: 'Fitness',
          emoji: '💪',
          tasks: [
            { id: 'gym-monday', title: 'Gym session — lower body', priority: 'moderate', goalTag: '#fitnessgoal', done: true, dueDate: '2026-06-15' },
            { id: 'meal-prep', title: 'Prep weekday lunches', priority: 'low', goalTag: '#fitnessgoal', done: false, dueDate: '2026-06-16' },
            { id: 'morning-walk', title: 'Take a 30 minute walk', priority: 'low', goalTag: '#fitnessgoal', done: false, dueDate: '2026-06-17' },
            { id: 'refill-water', title: 'Refill water bottle', priority: 'low', goalTag: '#fitnessgoal', done: true, dueDate: '2026-06-13' },
          ],
        },
        {
          id: 'reading',
          title: 'Reading',
          emoji: '📚',
          tasks: [
            { id: 'read-book', title: 'Read 30 pages', priority: 'low', goalTag: '#readinggoal', done: false, dueDate: '2026-06-17' },
            { id: 'library-return', title: 'Return library books', priority: 'moderate', goalTag: '#readinggoal', done: false, dueDate: '2026-06-18' },
            { id: 'reading-list', title: 'Update reading list', priority: 'low', goalTag: '#readinggoal', done: false, dueDate: '2026-06-19' },
            { id: 'book-notes', title: 'Organize book notes', priority: 'low', goalTag: '#readinggoal', done: true, dueDate: '2026-06-12' },
          ],
        },
      ],
    },
    {
      id: 'work',
      title: 'Work',
      emoji: '💼',
      tint: 'moderate',
      folders: [
        {
          id: 'internship',
          title: 'Internship',
          emoji: '🗂️',
          tasks: [
            { id: 'weekly-update', title: 'Send weekly update', priority: 'moderate', goalTag: '#workgoal', done: false, dueDate: '2026-06-19' },
            { id: 'team-notes', title: 'Organize team notes', priority: 'low', goalTag: '#workgoal', done: true, dueDate: '2026-06-12' },
            { id: 'standup-plan', title: 'Prepare stand-up notes', priority: 'low', goalTag: '#workgoal', done: false, dueDate: '2026-06-18' },
            { id: 'research-summary', title: 'Share research summary', priority: 'moderate', goalTag: '#workgoal', done: false, dueDate: '2026-06-20' },
            { id: 'mentor-meeting', title: 'Schedule mentor meeting', priority: 'low', goalTag: '#workgoal', done: false, dueDate: '2026-06-21' },
          ],
        },
      ],
    },
    {
      id: 'themes',
      title: 'Themes',
      emoji: '🎨',
      tint: 'high',
      folders: [
        {
          id: 'inspiration',
          title: 'Inspiration',
          emoji: '✨',
          tasks: [
            { id: 'collect-reference', title: 'Collect calm workspace references', priority: 'low', done: false },
            { id: 'save-type', title: 'Save accessible type examples', priority: 'low', done: false },
            { id: 'review-layouts', title: 'Review mobile layouts', priority: 'moderate', done: true },
          ],
        },
        {
          id: 'customization',
          title: 'Customization',
          emoji: '🖌️',
          tasks: [
            { id: 'choose-wallpaper', title: 'Choose a calm wallpaper', priority: 'low', done: false },
            { id: 'organize-icons', title: 'Organize app icons', priority: 'low', done: false },
            { id: 'update-widgets', title: 'Update home-screen widgets', priority: 'moderate', done: false },
          ],
        },
      ],
    },
  ],
  goals: [
    { id: 'ace-semester', title: 'Ace this semester', hashtag: '#acethissemester', emoji: '🎓', percent: 64 },
    { id: 'get-fit', title: 'Get fit — gym 4x/week', hashtag: '#fitnessgoal', emoji: '💪', percent: 45 },
    { id: 'work-goals', title: 'Work goals', hashtag: '#workgoal', emoji: '💼', percent: 52 },
    { id: 'read-books', title: 'Read 12 books this year', hashtag: '#readinggoal', emoji: '📚', percent: 33 },
  ],
  events: [
    { id: 'event-hw5', title: 'CS Homework 5 due', start: '2026-06-15', color: 'primary', allDay: true },
    { id: 'event-study', title: 'Study group — Algorithms', start: '2026-06-13T15:00:00', end: '2026-06-13T16:00:00', color: 'moderate' },
    { id: 'event-design', title: 'Design review meeting', start: '2026-06-18T14:00:00', end: '2026-06-18T15:00:00', color: 'low' },
    { id: 'event-planning', title: 'Course planning', start: '2026-06-03T10:00:00', end: '2026-06-03T10:30:00', color: 'primary' },
    { id: 'event-milestone', title: 'Project milestone', start: '2026-06-20', color: 'low', allDay: true },
  ],
  focusSettings: {
    durationMinutes: 25,
    appBlocking: false,
    blockedApps: ['iMessage', 'WhatsApp', 'Instagram'],
    doNotDisturb: false,
    noiseCancellation: false,
    noise: 'ocean',
  },
  focusSessionLog: [],
  preferences: {
    defaultSessionMinutes: 25,
    autoAppBlock: false,
    blockedApps: ['iMessage', 'WhatsApp', 'Instagram'],
    defaultNoise: 'pink',
    defaultPriority: 'moderate',
    endOfDayReminder: '22:00',
    autoMoveUnchecked: 'ask',
    theme: 'warm-sage',
    fontSize: 'medium',
  },
}
