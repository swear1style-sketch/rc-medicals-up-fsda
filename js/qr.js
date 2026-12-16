/**
 * Pure JavaScript ISO/IEC 18004 QR Code Generator (Byte Mode, ECC Level M)
 * Renders a crisp, zero-dependency, scannable SVG QR code for counter standees & inspection cards.
 */
(function (global) {
  "use strict";

  // Galois Field GF(256) with primitive polynomial 0x11d (x^8 + x^4 + x^3 + x^2 + 1)
  const EXP = new Uint8Array(512);
  const LOG = new Uint8Array(256);
  let x = 1;
  for (let i = 0; i < 255; i++) {
    EXP[i] = x;
    LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return EXP[LOG[a] + LOG[b]];
  }

  function rsGeneratorPoly(deg) {
    let poly = [1];
    for (let i = 0; i < deg; i++) {
      const next = new Array(poly.length + 1).fill(0);
      const factor = EXP[i];
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], factor);
      }
      poly = next;
    }
    return poly;
  }

  function rsComputeEC(data, ecCount) {
    const gen = rsGeneratorPoly(ecCount);
    const res = new Uint8Array(data.length + ecCount);
    res.set(data);
    for (let i = 0; i < data.length; i++) {
      const coef = res[i];
      if (coef !== 0) {
        for (let j = 0; j < gen.length; j++) {
          res[i + j] ^= gfMul(gen[j], coef);
        }
      }
    }
    return res.slice(data.length);
  }

  // Version specs for ECC Level M (versions 1..5, single-block / two-block)
  // [version, totalDataCodewords, ecPerBlock, blocks]
  const VERSION_SPECS = [
    null,
    { v: 1, data: 16, ec: 10, blocks: 1, align: [] },
    { v: 2, data: 28, ec: 16, blocks: 1, align: [6, 18] },
    { v: 3, data: 44, ec: 26, blocks: 1, align: [6, 22] },
    { v: 4, data: 64, ec: 18, blocks: 2, align: [6, 26] },
    { v: 5, data: 86, ec: 24, blocks: 2, align: [6, 30] }
  ];

  function encodeData(text) {
    const bytes = new TextEncoder().encode(text);
    // Pick smallest version (1..5) that fits in Byte mode (4 bit mode + 8 bit len + 8*n data + 4 bit terminator)
    let spec = null;
    for (let v = 1; v <= 5; v++) {
      const capBits = VERSION_SPECS[v].data * 8;
      if (12 + bytes.length * 8 <= capBits) {
        spec = VERSION_SPECS[v];
        break;
      }
    }
    if (!spec) throw new Error("QR payload too long for v1-v5");

    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
    };

    // Mode 0100 (Byte)
    pushBits(0b0100, 4);
    pushBits(bytes.length, 8);
    for (const b of bytes) pushBits(b, 8);

    const totalBits = spec.data * 8;
    const term = Math.min(4, totalBits - bits.length);
    pushBits(0, term);
    while (bits.length % 8 !== 0) bits.push(0);

    const dataBytes = [];
    for (let i = 0; i < bits.length; i += 8) {
      let byte = 0;
      for (let j = 0; j < 8; j++) byte = (byte << 1) | bits[i + j];
      dataBytes.push(byte);
    }
    const pads = [0xec, 0x11];
    let p = 0;
    while (dataBytes.length < spec.data) {
      dataBytes.push(pads[p % 2]);
      p++;
    }

    // Split into blocks & compute ECC
    const blockLen = spec.data / spec.blocks;
    const dataBlocks = [];
    const ecBlocks = [];
    for (let b = 0; b < spec.blocks; b++) {
      const slice = Uint8Array.from(dataBytes.slice(b * blockLen, (b + 1) * blockLen));
      dataBlocks.push(slice);
      ecBlocks.push(rsComputeEC(slice, spec.ec));
    }

    // Interleave
    const finalBytes = [];
    for (let i = 0; i < blockLen; i++) {
      for (let b = 0; b < spec.blocks; b++) finalBytes.push(dataBlocks[b][i]);
    }
    for (let i = 0; i < spec.ec; i++) {
      for (let b = 0; b < spec.blocks; b++) finalBytes.push(ecBlocks[b][i]);
    }
    return { spec, finalBytes };
  }

  function buildMatrix(text) {
    const { spec, finalBytes } = encodeData(text);
    const size = spec.v * 4 + 17;
    const mat = Array.from({ length: size }, () => new Int8Array(size).fill(-1));
    const reserved = Array.from({ length: size }, () => new Uint8Array(size));

    const setMod = (r, c, val, isFunc = true) => {
      if (r < 0 || c < 0 || r >= size || c >= size) return;
      mat[r][c] = val ? 1 : 0;
      if (isFunc) reserved[r][c] = 1;
    };

    const drawFinder = (r0, c0) => {
      for (let r = -1; r <= 7; r++) {
        for (let c = -1; c <= 7; c++) {
          const rr = r0 + r;
          const cc = c0 + c;
          if (rr < 0 || cc < 0 || rr >= size || cc >= size) continue;
          const inOuter = r >= 0 && r <= 6 && c >= 0 && c <= 6;
          const onBorder = r === 0 || r === 6 || c === 0 || c === 6;
          const inCore = r >= 2 && r <= 4 && c >= 2 && c <= 4;
          setMod(rr, cc, inOuter && (onBorder || inCore), true);
        }
      }
    };

    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    // Alignment patterns
    if (spec.align.length >= 2) {
      const coords = spec.align;
      for (const ar of coords) {
        for (const ac of coords) {
          if (
            (ar <= 8 && ac <= 8) ||
            (ar <= 8 && ac >= size - 9) ||
            (ar >= size - 9 && ac <= 8)
          ) {
            continue;
          }
          for (let dr = -2; dr <= 2; dr++) {
            for (let dc = -2; dc <= 2; dc++) {
              const dark = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
              setMod(ar + dr, ac + dc, dark, true);
            }
          }
        }
      }
    }

    // Timing patterns
    for (let i = 8; i < size - 8; i++) {
      setMod(6, i, i % 2 === 0, true);
      setMod(i, 6, i % 2 === 0, true);
    }

    // Dark module + reserve format info areas
    setMod(size - 8, 8, 1, true);
    for (let i = 0; i <= 8; i++) {
      if (i !== 6) {
        reserved[8][i] = 1;
        reserved[i][8] = 1;
      }
    }
    for (let i = size - 8; i < size; i++) {
      reserved[8][i] = 1;
      reserved[i][8] = 1;
    }

    // Convert bytes to bit stream
    const bitStream = [];
    for (const byte of finalBytes) {
      for (let i = 7; i >= 0; i--) bitStream.push((byte >> i) & 1);
    }

    // Place data bits in zig-zag
    let bitIdx = 0;
    let dirUp = true;
    for (let col = size - 1; col > 0; col -= 2) {
      if (col === 6) col--;
      for (let rowStep = 0; rowStep < size; rowStep++) {
        const r = dirUp ? size - 1 - rowStep : rowStep;
        for (let dx = 0; dx < 2; dx++) {
          const c = col - dx;
          if (!reserved[r][c]) {
            const bit = bitIdx < bitStream.length ? bitStream[bitIdx++] : 0;
            mat[r][c] = bit;
          }
        }
      }
      dirUp = !dirUp;
    }

    // Apply Mask 0: (r + c) % 2 === 0, and write Format Info for ECC M (00) + Mask 0 (000)
    // ECC M (00) + Mask 000 = 00000 -> BCH(15,5) + mask 101010000010010 = 101010000010010 (0x5412)
    // Wait: let's compute exact 15-bit BCH format string for (ecc=00, mask=000..111) and pick best penalty!
    const computeFormatBits = (maskId) => {
      const data5 = (0b00 << 3) | maskId; // ECC M = 00
      let rem = data5 << 10;
      const poly = 0b10100110111;
      for (let i = 14; i >= 10; i--) {
        if ((rem >> i) & 1) rem ^= poly << (i - 10);
      }
      return ((data5 << 10) | rem) ^ 0b101010000010010;
    };

    const maskFn = [
      (r, c) => (r + c) % 2 === 0,
      (r, c) => r % 2 === 0,
      (r, c) => c % 3 === 0,
      (r, c) => (r + c) % 3 === 0,
      (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
      (r, c) => ((r * c) % 2) + ((r * c) % 3) === 0,
      (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0,
      (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0
    ];

    let bestMat = null;
    let bestScore = Infinity;

    for (let m = 0; m < 8; m++) {
      const cand = mat.map((row) => Int8Array.from(row));
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          if (!reserved[r][c] && maskFn[m](r, c)) cand[r][c] ^= 1;
        }
      }
      const fmt = computeFormatBits(m);
      // Place format bits
      for (let i = 0; i < 6; i++) {
        const bit = (fmt >> i) & 1;
        cand[i][8] = bit;
        cand[8][size - 1 - i] = bit;
      }
      cand[7][8] = (fmt >> 6) & 1;
      cand[8][size - 7] = (fmt >> 6) & 1;
      cand[8][8] = (fmt >> 7) & 1;
      cand[8][size - 8] = (fmt >> 7) & 1;
      cand[8][7] = (fmt >> 8) & 1;
      cand[size - 7][8] = (fmt >> 8) & 1;
      for (let i = 9; i < 15; i++) {
        const bit = (fmt >> i) & 1;
        cand[8][14 - i] = bit;
        cand[size - 15 + i][8] = bit;
      }

      // Simple penalty evaluation (rule 1 + rule 4)
      let score = 0;
      let darkCount = 0;
      for (let r = 0; r < size; r++) {
        let runR = 1;
        let runC = 1;
        for (let c = 0; c < size; c++) {
          if (cand[r][c]) darkCount++;
          if (c > 0) {
            if (cand[r][c] === cand[r][c - 1]) runR++;
            else {
              if (runR >= 5) score += 3 + (runR - 5);
              runR = 1;
            }
            if (cand[c][r] === cand[c - 1][r]) runC++;
            else {
              if (runC >= 5) score += 3 + (runC - 5);
              runC = 1;
            }
          }
        }
        if (runR >= 5) score += 3 + (runR - 5);
        if (runC >= 5) score += 3 + (runC - 5);
      }
      const pct = Math.abs((darkCount * 100) / (size * size) - 50);
      score += Math.floor(pct / 5) * 10;

      if (score < bestScore) {
        bestScore = score;
        bestMat = cand;
      }
    }

    return { size, matrix: bestMat };
  }

  function renderQRSVG(text, opts = {}) {
    const { size, matrix } = buildMatrix(text);
    const quiet = opts.quiet ?? 2;
    const total = size + quiet * 2;
    const fg = opts.fg || "#132A21";
    const bg = opts.bg || "#FFFFFF";
    const label = opts.ariaLabel || `QR Code for ${text}`;

    let pathD = "";
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (matrix[r][c]) {
          pathD += `M${c + quiet},${r + quiet}h1v1h-1z`;
        }
      }
    }

    return `<svg viewBox="0 0 ${total} ${total}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}" shape-rendering="crispEdges"><rect width="${total}" height="${total}" fill="${bg}"/><path d="${pathD}" fill="${fg}"/></svg>`;
  }

  global.RC_QR = { renderQRSVG };
})(window);
