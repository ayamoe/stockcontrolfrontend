const API_URL=import.meta.env.VITE_API_URL;
export const getUsers=async(token , user)=>{
    const response = await fetch(`${API_URL}/auth/${user}`,{
        method : "GET",
        headers: {
            "Authorization" : `Bearer ${token}`

        }
    })
    const data= await response.json();
    if(!response.ok){
        throw new Error(data.message || "Failed to get products");
    }
    return data;
}
export const addUsers =async(token,data)=>{
   console.log(data)
    const response = await fetch (`${API_URL}/login/register`,{
        method : "POST",
        headers : {
            "Authorization" : `Bearer ${token}`,
            "Content-Type": "application/json"
        },
        body : JSON.stringify({         
                name: data.name,
                username: data.username,
                password: data.password,
                requestRole : {
                    name: data.role,
                }
            })
    })
    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Failed to add products");
    }

    return result;

}