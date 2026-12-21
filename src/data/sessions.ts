import type { TutorSession } from '../types/tutoring';

export const sessions: TutorSession[] = [
  {
    id: 1,
    subject: 'Data Structures',
    tutor: 'Ana Cruz, BSIT 4',
    category: 'Programming',
    day: 'Mon',
    start_time: '15:00',
    end_time: '16:30',
    room: 'ICT Building, Lab 2',
    lat: 8.4542,
    lng: 124.6319,
    seats: 5,
    color: '#2563EB',
    description: 'Linked lists, stacks, queues, and trees, with worked exercises.',
  },
{
id: 2,
subject: 'Calculus 1',
tutor: 'Miguel Santos, BSCE 3',
category: 'Math',
day: 'Mon',
start_time: '15:30',
end_time: '17:00',
room: 'Science Hall, Room 201',
lat: 8.4549,
lng: 124.6325,
seats: 8,
color: '#7C3AED',
description: 'Limits, derivatives, and practice for the long exam.',

},
];

