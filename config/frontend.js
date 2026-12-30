import merge from 'deepmerge';
import { common } from './common.js';

const base = {};

const development = {};

const production = {};

const active = process.env.NODE_ENV === 'production' ? production : development;

export const config = merge(merge(base, active), common);
