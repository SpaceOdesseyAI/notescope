/**
 * My Collection — on-device only (uni storage, same key as v8).
 * Photos are saved to the app's persistent file area via uni.saveFile
 * so collection thumbnails survive app restarts (temp paths do not).
 */
export const COL_KEY = "zhibi-collection-v2";

export function loadCol() {
  try {
    const raw = uni.getStorageSync(COL_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr : [];
  } catch (e) {
    return [];
  }
}

export function saveCol(items) {
  try {
    uni.setStorageSync(COL_KEY, JSON.stringify(items));
    return true;
  } catch (e) {
    return false;
  }
}

/**
 * Add an item (deduped by item.key). The front photo is persisted with
 * uni.saveFile when a temp path is given; on failure the temp path is
 * kept as a best effort. done(ok) — ok=false when already in collection.
 */
export function addToCollection(item, frontTempPath, done) {
  const items = loadCol();
  const exists = items.some(function (x) { return x.key === item.key; });
  if (exists) {
    done(false);
    return;
  }
  const finish = function (thumb) {
    item.thumb = thumb || "";
    items.unshift(item);
    if (!saveCol(items)) {
      items.forEach(function (x, i) { if (i > 0) x.thumb = ""; });
      saveCol(items);
    }
    done(true);
  };
  if (frontTempPath) {
    try {
      uni.saveFile({
        tempFilePath: frontTempPath,
        success: function (res) { finish(res.savedFilePath); },
        fail: function () { finish(frontTempPath); },
      });
    } catch (e) {
      finish(frontTempPath);
    }
  } else {
    finish("");
  }
}

export function removeFromCollection(index) {
  const items = loadCol();
  items.splice(index, 1);
  saveCol(items);
  return items;
}

/** Total reference value = sum of midpoints of confirmed items. */
export function collectionTotals(items) {
  let total = 0;
  let confirmed = 0;
  items.forEach(function (x) {
    if (!x.unconfirmed && typeof x.mid === "number") {
      total += x.mid;
      confirmed++;
    }
  });
  return { total: total, confirmed: confirmed, count: items.length };
}

export function fmtDate(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}
