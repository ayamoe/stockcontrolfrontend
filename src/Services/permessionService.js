const API_URL=import.meta.env.VITE_API_URL;

export const getPermission = async(token)=>{
    const response = await fetch(`${API_URL}/permission/viewall`,{
        method : "GET",
        headers : {
             "Authorization" : `Bearer ${token}`
        }

    });
     const data= await response.json();
    if(!response.ok){
        throw new Error(data.message || "Failed to get Permission");
    }
    return data;
    
}
export const asignRolePermission = async (token,data)=>{
    console.log(data)
    const response = await fetch(`${API_URL}/auth/rolepermission`,{
        method : "POST",
        headers : {
            "Authorization" : `Bearer ${token}`,
            "Content-Type": "application/json"
        },
        body : JSON.stringify(data)
    })
    if (!response.ok) {
        throw new Error(result.message || "Failed to add products");
    }

    return "SuccessFully Assign Permission";
}