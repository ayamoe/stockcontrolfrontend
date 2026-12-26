const API_URL=import.meta.env.VITE_API_URL;
export const getDepartment=async(token) =>{
    const response = await fetch(`${API_URL}/dept/read`,{
        method: "GET",
        headers : {
            Authorization : `Bearer ${token}`
        }
    })
    const text = await response.text();

    console.log("STATUS:", response.status);
    console.log("RAW RESPONSE:", text);

    if (!response.ok) {
        throw new Error(text || "Failed to get products");
    }

    return text ? JSON.parse(text) : null;
}
export const createDepartment= async(token,name,location) => {
    const response = await fetch(`${API_URL}/dept/create`,{
        method : "POST",
        headers : {
            Authorization : `Bearer ${token}`,
            "Content-Type" : "application/json"
        },
        body : JSON.stringify({
            name : name,
            location : location,
        })
    })
      const data= await response.json();
    if(!response.ok){
        throw new Error(data.message || "Failed to get Permission");
    }
    return data;
    
}