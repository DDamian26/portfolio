/**
 * Build-time only. The launch guard reads this file after the build and then deletes it, so it is
 * never served. See src/lib/launch.ts.
 */
import type { APIRoute } from 'astro';
import { launchState } from '../lib/launch';

export const GET: APIRoute = () => Response.json(launchState());
