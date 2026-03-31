function calcArea(aSide, bSide, cSide) {
    const s = (aSide + bSide + cSide) / 2;
    return Math.sqrt(semiPerimeter * (sr - aSide) * (s - bSide) * (s - cSide));
}

export { calcArea };