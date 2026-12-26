import { activities, type Activity } from '../data/activities';

const CENTRAL_ASIA = ['Kazakhstan', 'Uzbekistan', 'Kyrgyzstan', 'Tajikistan', 'Turkmenistan'];

export const groups: Record<string, Activity['kind'][]> = {
  'Talks, lectures and training': ['Keynote', 'Talk', 'Guest lecture', 'Training'],
  'Agreement signings': ['Agreement'],
  'Visits and meetings': ['Visit', 'Meeting'],
  'Awards and honours': ['Award', 'Honour'],
  'Grants': ['Grant'],
};

const inCentralAsia = (a: Activity) => CENTRAL_ASIA.some((c) => a.country.includes(c));

export const caActivities = activities.filter(inCentralAsia);

export const cities = [...new Set(caActivities.flatMap((a) => a.place.split(', ')).filter(Boolean))];
export const countries = CENTRAL_ASIA.filter((c) => caActivities.some((a) => a.country.includes(c)));
export { caInstitutions } from '../data/activities';
import { caInstitutions } from '../data/activities';
export const institutions = caInstitutions;
export const signedInstitutions = caInstitutions.filter((i) => i.relations.includes('Agreement'));

export const count = (kinds: Activity['kind'][]) => activities.filter((a) => kinds.includes(a.kind)).length;

export const years = [...new Set(activities.map((a) => a.date.slice(0, 4)))].sort().reverse();
export const firstYear = years[years.length - 1];

export { activities };
