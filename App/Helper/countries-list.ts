/*
 *   File : countries-list.ts
 *   Description : countries list for phone country code selection
 *   Author URI : https://evoqins.com
 *   Version : v1.1
 */

export type CountryItem = {
  id: number;
  country_code: string;
  country_dial_code: string;
  country_name: string;
  flag_image: string;
};

// eslint-disable-next-line @typescript-eslint/no-var-requires
const COUNTRIES: CountryItem[] = require('./countries-list.json');
export default COUNTRIES;
