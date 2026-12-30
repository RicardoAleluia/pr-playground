import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/ascii-table.js';

test('ascii-table', () => {
  assert.equal(run([]), ' 32      48 0    64 @    80 P    96 `   112 p\n 33 !    49 1    65 A    81 Q    97 a   113 q\n 34 "    50 2    66 B    82 R    98 b   114 r\n 35 #    51 3    67 C    83 S    99 c   115 s\n 36 $    52 4    68 D    84 T   100 d   116 t\n 37 %    53 5    69 E    85 U   101 e   117 u\n 38 &    54 6    70 F    86 V   102 f   118 v\n 39 \'    55 7    71 G    87 W   103 g   119 w\n 40 (    56 8    72 H    88 X   104 h   120 x\n 41 )    57 9    73 I    89 Y   105 i   121 y\n 42 *    58 :    74 J    90 Z   106 j   122 z\n 43 +    59 ;    75 K    91 [   107 k   123 {\n 44 ,    60 <    76 L    92 \\   108 l   124 |\n 45 -    61 =    77 M    93 ]   109 m   125 }\n 46 .    62 >    78 N    94 ^   110 n   126 ~\n 47 /    63 ?    79 O    95 _   111 o');
});
