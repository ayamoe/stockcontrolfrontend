
const API_URL = import.meta.env.VITE_API_URL;

const api = async (endpoint, options = {}) => {
    const token = localStorage.getItem("token");

    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...(token && {
                Authorization: `Bearer ${token}`
            }),
            ...options.headers
        }
    });

    if (response.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        window.location.replace("/login");
        throw new Error("Unauthorized");
    }

    if (!response.ok) {
        const message = await response.text();
        throw new Error(message || "API request failed");
    }

    if (response.status === 204) {
        return null;
    }

    return response.json();
};

export default api;
