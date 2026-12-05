export const MIN_PAWSDAY_YEAR = 2006;
export const PAWSDAY_HELP = `Enter your pup’s birthday in YYYY.MM (2006 or later), not your human birthday.`;

export function isPawsdayValid(value) {
    return typeof value === 'string' && value.length === 7 && /^\d{4}\.(0[1-9]|1[0-2])$/.test(value)
        && Number(value.slice(0, 4)) >= MIN_PAWSDAY_YEAR;
}
