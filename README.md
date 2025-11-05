# Merge Time Ranges

Merges discontinuous time ranges within a threshold.

**Algorithm:** Sort ranges, then merge overlapping or close ranges.

**Complexity:** O(n log n) time, O(n) space

**Usage:**
```javascript
const { mergeTimeRanges } = require('./mergeTimeRanges.js');
console.log(mergeTimeRanges([[1000, 2000], [2500, 4000]], 200));
```

**Test:** `node test.js`