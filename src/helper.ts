export const setPixel = (
    data: Uint8ClampedArray,
    width: number,
    x: number,
    y: number,
    r: number,
    g: number,
    b: number,
    a: number
) => {
    const i = (y * width + x) * 4;

    data[i] = r;
    data[i + 1] = g;
    data[i + 2] = b;
    data[i + 3] = a;
};
