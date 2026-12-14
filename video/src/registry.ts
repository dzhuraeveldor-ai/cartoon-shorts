export type Episode = {
id: string;
title: string;
language: ‘ru’ | ‘en’;
durationInFrames: number;
fps: number;
width: number;
height: number;
};

export const episodes: Episode[] = [
{
id: ‘moon-disappears’,
title: ‘What If the Moon Disappeared for 5 Seconds?’,
language: ‘ru’,
durationInFrames: 1800,
fps: 30,
width: 1080,
height: 1920,
},
];

export const getEpisode = (id: string): Episode | undefined =>
episodes.find((episode) => episode.id === id);
