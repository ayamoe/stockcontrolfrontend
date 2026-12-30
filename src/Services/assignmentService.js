
import api from "./api";

// POST Assignment
export const setAssignment = async (assignData) => {
    return await api("/products/assignment", {
        method: "POST",
        body: JSON.stringify(assignData)
    });
};

// GET All Assignments
export const getAssignment = async () => {
    return await api("/products/assignment", {
        method: "GET"
    });
};

// GET Assignment By ID
export const getAssignmentById = async (id) => {
    return await api(`/products/assignment/${id}`, {
        method: "GET"
    });
};
