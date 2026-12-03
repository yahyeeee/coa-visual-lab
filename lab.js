const binary = (value, width = 8) => value.toString(2).padStart(width, '0');
const signed = (byte) => byte >= 128 ? byte - 256 : byte;

function addBytes(a, b) {
  const sum = a + b;
  const stored = sum % 256;
  const signedSum = signed(a) + signed(b);
  return {
    sum,
    stored,
    carry: Math.floor(sum / 256),
    overflow: signedSum < -128 || signedSum > 127,
  };
}

function byteFrom(id) {
  const input = document.getElementById(id);
  return input.validity.valid ? input.valueAsNumber : null;
}

function results(entries) {
  return '<dl>' + entries.map(([label, value]) => '<dt>' + label + '</dt><dd>' + value + '</dd>').join('') + '</dl>';
}

function bitBreakdown(a, b) {
  let carry = 0;
  const rows = [];
  for (let bit = 0; bit < 8; bit++) {
    const left = (a >> bit) & 1;
    const right = (b >> bit) & 1;
    const subtotal = left + right + carry;
    const nextCarry = subtotal >> 1;
    rows.push([bit, left, right, carry, subtotal & 1, nextCarry]);
    carry = nextCarry;
  }
  return '<table><caption>Addition from the least significant bit</caption><thead><tr>' +
    ['Bit', 'A', 'B', 'Carry in', 'Stored', 'Carry out'].map((title) => '<th scope="col">' + title + '</th>').join('') +
    '</tr></thead><tbody>' + rows.map(([bit, ...cells]) => '<tr><th scope="row">' + bit + '</th>' +
    cells.map((cell) => '<td>' + cell + '</td>').join('') + '</tr>').join('') + '</tbody></table>';
}

function render() {
  const value = byteFrom('value');
  const a = byteFrom('a');
  const b = byteFrom('b');
  const message = '<p>Enter a whole number from 0 to 255 in each field.</p>';
  document.getElementById('interpretation').innerHTML = value === null ? message : results([
    ['Binary', binary(value)],
    ['Hexadecimal', '0x' + value.toString(16).toUpperCase().padStart(2, '0')],
    ['Unsigned decimal', value],
    ['Signed decimal', signed(value)],
  ]);
  const output = document.getElementById('result');
  if (a === null || b === null) {
    output.innerHTML = message;
    return;
  }
  const { sum, stored, carry, overflow } = addBytes(a, b);
  output.innerHTML = results([
    ['Full 9-bit sum', binary(sum, 9)],
    ['Stored byte', binary(stored)],
    ['Carry-out', carry],
    ['Signed overflow', overflow ? 'Yes' : 'No'],
  ]) + bitBreakdown(a, b);
}

if (typeof document !== 'undefined') {
  document.querySelectorAll('input').forEach((input) => input.addEventListener('input', render));
  render();
}

if (typeof module !== "undefined") module.exports = { binary, signed, addBytes };
