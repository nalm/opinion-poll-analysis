/**
 * Calculates the Pearson correlation coefficient between two arrays of numbers.
 * @param {number[]} x 
 * @param {number[]} y 
 * @returns {number} Value between -1.0 and 1.0, or NaN
 */
export function calculatePearsonCorrelation(x, y) {
  const n = x.length;
  if (n !== y.length || n === 0) return NaN;

  const meanX = x.reduce((a, b) => a + b, 0) / n;
  const meanY = y.reduce((a, b) => a + b, 0) / n;

  let num = 0;
  let denX = 0;
  let denY = 0;

  for (let i = 0; i < n; i++) {
    const diffX = x[i] - meanX;
    const diffY = y[i] - meanY;
    num += diffX * diffY;
    denX += diffX * diffX;
    denY += diffY * diffY;
  }

  if (denX === 0 || denY === 0) return 0;

  return num / Math.sqrt(denX * denY);
}

/**
 * Provides a text description of the Pearson correlation coefficient.
 * @param {number} r 
 * @returns {object} { label, description, colorClass }
 */
export function interpretCorrelation(r) {
  if (isNaN(r)) {
    return {
      label: '분석 불가',
      description: '데이터가 충분하지 않거나 값의 변동이 없어 분석이 불가능합니다.',
      colorClass: 'text-slate-400 border-slate-500/20 bg-slate-500/5'
    };
  }
  
  const absR = Math.abs(r);
  const direction = r > 0 ? '양(+)의 상관관계' : '음(-)의 상관관계';
  
  let strength = '';
  let colorClass = '';
  
  if (absR >= 0.7) {
    strength = '매우 강한';
    colorClass = r > 0 
      ? 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5' 
      : 'text-rose-400 border-rose-500/20 bg-rose-500/5';
  } else if (absR >= 0.4) {
    strength = '뚜렷한';
    colorClass = r > 0 
      ? 'text-teal-400 border-teal-500/20 bg-teal-500/5' 
      : 'text-orange-400 border-orange-500/20 bg-orange-500/5';
  } else if (absR >= 0.2) {
    strength = '약한';
    colorClass = 'text-sky-400 border-sky-500/20 bg-sky-500/5';
  } else {
    strength = '거의 없는 (무상관)';
    colorClass = 'text-slate-400 border-slate-500/20 bg-slate-500/5';
  }
  
  return {
    label: `${strength} ${direction}`,
    description: `두 변수의 상관계수(r)는 ${r.toFixed(3)}입니다. 이는 한 쪽 변수가 증가할 때 다른 쪽 변수가 ${r > 0 ? '증가' : '감소'}하는 경향성이 ${strength} 수준임을 의미합니다.`,
    colorClass
  };
}
