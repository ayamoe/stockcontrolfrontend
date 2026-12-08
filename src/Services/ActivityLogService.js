const API_URL=import.meta.env.VITE_API_URL;
export const getActivityLog=async(token)=> {
    const response = await fetch(`${API_URL}/activitylog`,{
        method : "GET",
        headers : {
            "Authorization" : `Bearer ${token}`
        }
    })
   
    const data =await response.json();
    
    if(!response.ok){
        throw new Error(data.message || "Failed to get products");
    }
    return data;
}