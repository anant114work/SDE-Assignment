const mergeTimeRanges = (ranges, threshold) => {
  if (!ranges || ranges.length === 0) return [];
  
  const sorted = ranges.slice().sort((a, b) => a[0] - b[0]);
  const merged = [sorted[0]];
  
  for (let i = 1; i < sorted.length; i++) {
    const current = sorted[i];
    const last = merged[merged.length - 1];
    
    if (current[0] <= last[1] || current[0] - last[1] <= threshold) {
      last[1] = Math.max(last[1], current[1]);
    } else {
      merged.push(current);
    }
  }
  
  return merged;
};

module.exports = {
  mergeTimeRanges
};