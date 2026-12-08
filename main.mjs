// Fastest Unique IP Counter — make.fun bounty
// u-bryanphan-fastest-unique-ip-counter-dbee9529
//
// Reads IPv4 addresses from stdin, one per line (empty lines ignored),
// prints the number of distinct addresses followed by a newline.
//
// Speed: one blocking read of stdin into a Buffer, then a single tight
// byte-scan loop. Each dotted quad is folded into a uint32 as it is
// parsed (no per-line string allocation, no split, no regex), and
// distinct addresses are kept in a Set of numbers — a 32-bit integer
// key hashes far cheaper than a 15-char string key. Output is fully
// deterministic (a single integer).
import { readFileSync, writeSync } from 'node:fs';

const buf = readFileSync(0);
const seen = new Set();
let ip = 0;        // accumulated uint32 for the current address
let octet = 0;     // current octet value
let dots = 0;      // dots seen on the current line
let digits = 0;    // digits seen in the current octet
let anyDigit = 0;  // any digit seen on the current line
let valid = 1;     // line still a well-formed dotted quad so far

for (let i = 0; i < buf.length; i++) {
  const c = buf[i];
  if (c === 10) { // '\n' — end of line
    if (anyDigit && valid && dots === 3) seen.add(((ip << 8) | octet) >>> 0);
    ip = 0; octet = 0; dots = 0; digits = 0; anyDigit = 0; valid = 1;
  } else if (c === 13) { // '\r' (CRLF) — ignore, line ends at '\n'
    // nothing
  } else if (c >= 48 && c <= 57) { // digit
    octet = octet * 10 + (c - 48);
    if (octet > 255) valid = 0;
    digits++;
    anyDigit = 1;
  } else if (c === 46) { // '.'
    if (!digits) valid = 0; // empty octet, e.g. "1..2.3" or leading dot
    ip = (ip << 8) | octet;
    octet = 0; digits = 0; dots++;
  } else {
    valid = 0; // any other byte makes the line not a plain IPv4 address
  }
}
// Last line without a trailing newline.
if (anyDigit && valid && dots === 3) seen.add(((ip << 8) | octet) >>> 0);

writeSync(1, String(seen.size) + '\n');
