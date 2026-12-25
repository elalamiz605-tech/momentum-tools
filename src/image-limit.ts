// Reject oversized common image headers before allocating a decoded bitmap.
// The decoder and a second pixel check remain authoritative for all formats.
export async function checkDimensions(file: File) {
  const data = new DataView(await file.slice(0, 65536).arrayBuffer());
  if (data.byteLength < 30) throw Error();
  const check = (w: number, h: number) => {
    if (w * h > 32_000_000 || Math.max(w, h) > 32767) throw RangeError();
  };
  if (data.getUint32(0) === 0x89504e47) {
    check(data.getUint32(16), data.getUint32(20));
  } else if (data.getUint32(8) === 0x57454250) {
    switch (data.getUint32(12)) {
      case 0x56503858:
        check(
          1 + (data.getUint32(24, true) & 0xffffff),
          1 + (data.getUint32(26, true) >>> 8),
        );
        break;
      case 0x56503820:
        check(
          data.getUint16(26, true) & 16383,
          data.getUint16(28, true) & 16383,
        );
        break;
      case 0x5650384c: {
        const dims = data.getUint32(21, true);
        check(1 + (dims & 16383), 1 + ((dims >>> 14) & 16383));
        break;
      }
    }
  } else if (data.getUint16(0) === 0xffd8) {
    let p = 2;
    while (p + 9 <= data.byteLength && data.getUint8(p) === 255) {
      const code = data.getUint8(p + 1);
      if (code === 0xda || code === 0xd9) break;
      if ([0xc0, 0xc1, 0xc2, 0xc3].includes(code)) {
        check(data.getUint16(p + 7), data.getUint16(p + 5));
        break;
      }
      p += 2 + data.getUint16(p + 2);
    }
  }
}
