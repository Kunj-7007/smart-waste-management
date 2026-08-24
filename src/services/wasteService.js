const API_BASE = "http://localhost:5000";

export const getVideoFeedUrl = () => `${API_BASE}/video_feed`;

export const fetchSystemStatus = async () => {
  try {
    const res = await fetch(`${API_BASE}/api/status`);
    if (!res.ok) throw new Error("Failed to fetch status");
    return await res.json();
  } catch (error) {
    console.warn("Backend server not reachable, using offline mode:", error.message);
    return null;
  }
};

export const startSystem = async () => {
  try {
    const res = await fetch(`${API_BASE}/api/start`, { method: "POST" });
    return await res.json();
  } catch (error) {
    console.error("Error starting system:", error);
    return { success: false, error: error.message };
  }
};

export const stopSystem = async () => {
  try {
    const res = await fetch(`${API_BASE}/api/stop`, { method: "POST" });
    return await res.json();
  } catch (error) {
    console.error("Error stopping system:", error);
    return { success: false, error: error.message };
  }
};

export const fetchRecentDetections = async () => {
  try {
    const res = await fetch(`${API_BASE}/api/detections`);
    if (!res.ok) throw new Error("Failed to fetch detections");
    const data = await res.json();
    return data.detections || [];
  } catch (error) {
    console.warn("Could not fetch live detections:", error.message);
    return [];
  }
};
