# COA Visual Lab

An interactive Computer Organization and Architecture exercise for 8-bit data representation. Open `index.html` in a browser. The lab runs offline and needs no installation.

- Enter a value from 0 to 255 to convert decimal to binary and hexadecimal.
- Read the same bits as a signed two’s-complement number. The signed 8-bit range is −128 to 127.
- Add two bytes and compare the full 9-bit result, stored byte, carry-out, and signed overflow.

## Try these in class

| Inputs | Stored byte | Carry-out | Signed overflow |
| --- | --- | --- | --- |
| 255 + 1 | 00000000 | 1 | No |
| 127 + 1 | 10000000 | 0 | Yes |
| 128 + 128 | 00000000 | 1 | Yes |

Explain why the second row signals signed overflow even though there is no carry-out. Then use the bit breakdown to trace the carry in the first row.

Compiled by Yahya A. · Dire Dawa University
