'use strict';

/**
 * The name of a machine alert in the user's language, for the messages and
 * the tile warning that list what the machine asks for. Only the names that
 * can appear there have a text (locales/*.json, group `alert`): severity
 * `error` without the ones that never block a brew and without
 * switch_off_delay_active, plus no_beans. Log lines and English texts use the
 * plain words.
 */

const { translate } = require('./i18n');

/**
 * @param {object} homey this.homey (may be undefined: the English words)
 * @param {string} name alert name as the profile has it, e.g. 'fill_water'
 * @returns {string} the translated name; an unknown name as words ("fill water")
 */
function alertName(homey, name) {
  const words = String(name).replace(/_/g, ' ');
  // One literal key per name, so that the key scan of the tests sees them.
  switch (name) {
    case 'insert_tray':
      return translate(homey, 'alert.insert_tray', undefined, words);
    case 'fill_water':
      return translate(homey, 'alert.fill_water', undefined, words);
    case 'empty_grounds':
      return translate(homey, 'alert.empty_grounds', undefined, words);
    case 'empty_tray':
      return translate(homey, 'alert.empty_tray', undefined, words);
    case 'insert_coffee_bin':
      return translate(homey, 'alert.insert_coffee_bin', undefined, words);
    case 'outlet_missing':
      return translate(homey, 'alert.outlet_missing', undefined, words);
    case 'rear_cover_missing':
      return translate(homey, 'alert.rear_cover_missing', undefined, words);
    case 'fill_system':
      return translate(homey, 'alert.fill_system', undefined, words);
    case 'close_powder_cover':
      return translate(homey, 'alert.close_powder_cover', undefined, words);
    case 'fill_powder':
      return translate(homey, 'alert.fill_powder', undefined, words);
    case 'error_status':
      return translate(homey, 'alert.error_status', undefined, words);
    case 'close_tab':
      return translate(homey, 'alert.close_tab', undefined, words);
    case 'open_tab':
      return translate(homey, 'alert.open_tab', undefined, words);
    case 'close_front_cover':
      return translate(homey, 'alert.close_front_cover', undefined, words);
    case 'please_wait':
      return translate(homey, 'alert.please_wait', undefined, words);
    case 'heating_up':
      return translate(homey, 'alert.heating_up', undefined, words);
    case 'no_beans':
      return translate(homey, 'alert.no_beans', undefined, words);
    default:
      return words;
  }
}

module.exports = { alertName };
