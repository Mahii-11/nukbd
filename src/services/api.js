const BASE_URL = "https://nukapi.bdtechdemo.online/api";

// 🔹 Base Normalizer (Strip Wrappers)
const normalizeData = (res) => {
  if (res === null || res === undefined) return null;
  if (res?.data?.data && res?.data?.meta) {
    return { items: res.data.data, meta: res.data.meta, links: res.data.links };
  }
  if (res?.data?.data !== undefined) return res.data.data;
  if (res?.data !== undefined) return res.data;
  return res;
};

// 🔹 GET Response Cache (memory + sessionStorage) + in-flight request dedupe
const CACHE_TTL = 60 * 1000; // 1 minute (short so admin edits show up quickly)
const STORAGE_PREFIX = "nuk-api-cache:";
const memoryCache = new Map(); // url -> { time, json }
const inflight = new Map(); // url -> Promise<json>

const readStored = (url) => {
  try {
    const raw = sessionStorage.getItem(STORAGE_PREFIX + url);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const writeStored = (url, entry) => {
  try {
    sessionStorage.setItem(STORAGE_PREFIX + url, JSON.stringify(entry));
  } catch {
    // storage full / unavailable — ignore
  }
};

const getCached = (url) => {
  let entry = memoryCache.get(url);
  if (!entry) {
    entry = readStored(url);
    if (entry) memoryCache.set(url, entry);
  }
  return entry && Date.now() - entry.time < CACHE_TTL ? entry.json : null;
};

const requestJson = async (url, reqOptions) => {
  const res = await fetch(url, reqOptions);

  if (!res.ok) {
    let message = "Something went wrong";
    try {
      const errorData = await res.json();
      message = errorData?.message || errorData?.error || message;
    } catch (e) {
      console.error("Error parsing error response:", e);
    }
    throw new Error(message);
  }
  return res.json();
};

const getJson = (url, reqOptions) => {
  const cached = getCached(url);
  if (cached) return Promise.resolve(cached);

  if (inflight.has(url)) return inflight.get(url);

  const promise = requestJson(url, reqOptions)
    .then((json) => {
      const entry = { time: Date.now(), json };
      memoryCache.set(url, entry);
      writeStored(url, entry);
      return json;
    })
    .finally(() => inflight.delete(url));

  inflight.set(url, promise);
  return promise;
};

// Warm the cache in the background (e.g. on link hover / app start)
export const prefetch = (fns) => {
  fns.forEach((fn) => fn().catch(() => {}));
};

// 🔹 Universal Fetch Function
// options.key → backend যদি { slides: [...] } এর মতো নামকরা key-তে ডেটা পাঠায়, সেই key বের করে আনবে
export const fetchData = async (endpoint, options = {}, isSingle = false) => {
  const { method = "GET", body, headers = {}, raw = false, isFormData = false, key } = options;

  const reqHeaders = isFormData
    ? { ...headers }
    : { "Content-Type": "application/json", ...headers };

  const url = `${BASE_URL}${endpoint}`;
  const reqOptions = {
    method,
    headers: reqHeaders,
    body: body ? (isFormData ? body : JSON.stringify(body)) : undefined,
  };

  // Only GET requests are cached; POST (forms) always hit the network
  const json = method === "GET" ? await getJson(url, reqOptions) : await requestJson(url, reqOptions);
  if (raw) return json;

  const normalized = normalizeData(json);
  const data = key ? normalized?.[key] : normalized;

  // isSingle থাকলে সবসময় Single Object (বা null) দেবে
  if (isSingle) {
    return Array.isArray(data) ? data[0] || null : data ?? null;
  }

  // লিস্ট টাইপ ডেটা Object হয়ে এলেও Array গ্যারান্টি করবে
  return Array.isArray(data) ? data : data ? [data] : [];
};

// 🔹 API Endpoints
export const getHeroSlides = () => fetchData("/hero-slider-data", { key: "slides" });

export const getWelcomeStory = () => fetchData("/welcome-story-data", {}, true);

export const getDirectorMessage = () => fetchData("/director-message-data", {}, true);

export const getImpactStats = () => fetchData("/impact-stats-data", { key: "stats" });

export const getNukPrograms = () => fetchData("/nuk-programs-data");

// detail endpoint-এর বানান "nuk-program-data" (program, s ছাড়া); slug না পেলে 404 দেয়
export const getNukProgram = (slug) => fetchData(`/nuk-program-data/${encodeURIComponent(slug)}`, {}, true);

export const getNews = () => fetchData("/news-data");

// Footer-এর ঠিকানা column; "name" field-এ আসলে ঠিকানা থাকে
export const getHospitals = () => fetchData("/hospital-data", { key: "hospitals" });

// site setting: logo, contact, ঠিকানা
export const getSettings = () => fetchData("/setting-data", { key: "setting" }, true);

// TopBar ও Footer-এর social link; status 1 = active
export const getSocialLinks = async () => {
  const list = await fetchData("/social-list");
  return list.filter((s) => s.status === 1 && s.link);
};

// tender / ToR notice; backend নতুনটা আগে পাঠায়
export const getNotices = () => fetchData("/notice-data", { key: "notices" });

// serial অনুযায়ী সাজানো PDF তালিকা (annual report, brochure)
const getSortedList = async (endpoint, key) => {
  const list = await fetchData(endpoint, { key });
  return [...list].sort((a, b) => a.serial - b.serial);
};

// backend-এ endpoint ও key-র বানান "anual" (একটা n) — তাই এভাবেই রাখা হয়েছে
export const getAnnualReports = () => getSortedList("/anual-report-data", "anual_reports");

export const getBrochures = () => getSortedList("/brochure-data", "brochures");

export const getVideos = () => getSortedList("/video-gallery-data", "videos");

// category-র "id"-ই slug
export const getGalleryCategories = () => fetchData("/gallery-categories", { key: "categories" });

export const getGalleryPhotos = (slug) => fetchData(`/gallery-category?slug=${encodeURIComponent(slug)}`, { key: "items" });

// slug দিয়ে detail endpoint না আসা পর্যন্ত cached list থেকে slug মিলিয়ে নেওয়া হচ্ছে
// ফেরত দেয়: { item, prev, next } — prev/next = তালিকার আগের/পরের লেখা (না থাকলে null)
export const getNewsDetails = async (slug) => {
  const list = await getNews();
  const index = list.findIndex((item) => item.slug === slug);
  if (index === -1) return { item: null, prev: null, next: null };
  return { item: list[index], prev: list[index - 1] || null, next: list[index + 1] || null };
};

// API-তে slug নেই, তাই title থেকে বানানো হয় (header menu-র link-এর সাথে মেলে)
const slugify = (title) =>
  (title || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const getNetworks = async () => {
  const list = await fetchData("/network-data", { key: "networks" });
  return list.map((n) => ({ ...n, slug: slugify(n.title) }));
};

// 🔹 Form Submission Helper (FormData)
const toFormData = (data) => {
  if (data instanceof FormData) return data;
  const formData = new FormData();
  Object.keys(data).forEach((k) => {
    if (data[k] !== undefined && data[k] !== null) formData.append(k, data[k]);
  });
  return formData;
};

export const submitForm = (endpoint, data) =>
  fetchData(endpoint, { method: "POST", body: toFormData(data), isFormData: true, raw: true });
