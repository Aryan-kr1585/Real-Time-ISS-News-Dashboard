const ISS_API_URL = "http://api.open-notify.org/iss-now.json";
const PEOPLE_PRIMARY_URL = "http://api.open-notify.org/astros.json";
const PEOPLE_FALLBACK_URL = "https://www.howmanypeopleareinspacerightnow.com/peopleinspace.json";
const DEMO_ISS_WARNING = "Using demo ISS position because live API is unavailable.";

function getDemoISSPosition() {
  const now = Date.now();
  const timestamp = Math.floor(now / 1000);
  const orbitPeriodMs = 92.68 * 60 * 1000;
  const orbitProgress = (now % orbitPeriodMs) / orbitPeriodMs;
  const angle = orbitProgress * Math.PI * 2;
  const longitude = ((orbitProgress * 360 - 180 + 540) % 360) - 180;
  const latitude = Math.sin(angle) * 51.6;

  return {
    latitude,
    longitude,
    timestamp,
    isDemo: true,
    warning: DEMO_ISS_WARNING,
  };
}

export async function fetchISSLocation() {
  try {
    const response = await fetch(ISS_API_URL);

    if (!response.ok) {
      throw new Error(`Open Notify ISS API returned HTTP ${response.status}.`);
    }

    const data = await response.json();
    const latitude = Number(data.iss_position?.latitude);
    const longitude = Number(data.iss_position?.longitude);
    const timestamp = data.timestamp ? Number(data.timestamp) : Math.floor(Date.now() / 1000);

    if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
      throw new Error("Open Notify ISS API returned an invalid position payload.");
    }

    return {
      latitude,
      longitude,
      timestamp,
      isDemo: false,
      warning: "",
    };
  } catch (error) {
    console.error("ISS location request failed. Falling back to demo ISS position.", error);
    return getDemoISSPosition();
  }
}

function normalizePeople(data) {
  const people = Array.isArray(data.people) ? data.people : [];

  return people.map((person) => ({
    name: person.name || person.title || "Unknown crew member",
    craft: person.craft || person.location || person.issExpedition || "Space",
  }));
}

export async function fetchPeopleInSpace() {
  try {
    const response = await fetch(PEOPLE_PRIMARY_URL);

    if (!response.ok) {
      throw new Error("Open Notify people-in-space API failed.");
    }

    const data = await response.json();
    return normalizePeople(data);
  } catch {
    const fallbackResponse = await fetch(PEOPLE_FALLBACK_URL);

    if (!fallbackResponse.ok) {
      throw new Error("Unable to load people currently in space.");
    }

    const fallbackData = await fallbackResponse.json();
    return normalizePeople(fallbackData);
  }
}
