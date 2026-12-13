const ALPHABET = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
const BASE = ALPHABET.length;

//Converts a non-negative integer to a base62 string representation.
export function encodeBase62(num) {
    if(!Number.isSafeInteger(num) || num < 0) {
        throw new RangeError('Input must be a non-negative safe integer');
    }

    // Handle the special case for 0
    if (num === 0) {
        return "0";
    }

    // Repeated divisions and remainder
    let result = '';
    while (num > 0) {
        const remainder = num % BASE;
        result = ALPHABET[remainder] + result;
        num = Math.floor(num / BASE);
    }
    return result;
}

export function decodeBase62(str) {
    if (typeof str !== 'string' || str.length === 0) {
        throw new TypeError('Input must be a non-empty string');
    }

    let result = 0;
    for(const char of str) {
        const index = ALPHABET.indexOf(char);
        if (index === -1) {
            throw new RangeError(`Invalid character '${char}' in base62 string`);
        }
        result = result * BASE + index;

        if(!Number.isSafeInteger(result)) {
            throw new RangeError('Decoded number exceeds safe integer limit');
        }
    }
    return result;
}