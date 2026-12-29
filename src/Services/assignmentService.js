
const API_URL=import.meta.env.VITE_API_URL;
export const setAssignment = async (token, assignData) => {
    const response = await fetch(`${API_URL}/products/assignment`, {
        method: "POST",
        headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json"
        },
        body: JSON.stringify(assignData)
    });

    if (!response.ok) {
        throw new Error(await response.text() || "Assignment failed");
    }

    return await response.json();
};
export const getAssignment = async (token) => {
    const response = await fetch(
        `${API_URL}/products/assignment`,
        {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json"
            }
        }
    );

    if (!response.ok) {
        throw new Error("Failed to fetch assignments");
    }

    return await response.json();
};
export const getAssignmentById = async(token,id)=>{
    const response = await fetch(`${API_URL}/products/assignment/${id}`,{
        method : "GET",
        headers : {
            Authorization : `Bearer ${token}`,
            "Content-Type": "application/json"
        }
    })
       if (!response.ok) {
        throw new Error("Failed to fetch assignments");
    }

    return await response.json();
}