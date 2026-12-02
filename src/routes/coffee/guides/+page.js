import { getCoffeeGuideSeries, getStandaloneCoffeeGuides } from '$lib/content/coffee.js';

export function load() {
	return { series: getCoffeeGuideSeries(), standalone: getStandaloneCoffeeGuides() };
}
