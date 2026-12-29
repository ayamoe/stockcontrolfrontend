const API_URL=import.meta.env.VITE_API_URL;

export const addRole = async(token,name) => {

}
export const getRole = async(token) => {
     const response = await fetch(`${API_URL}/role/view`,{
        method : "GET",
        headers: {
            "Authorization" : `Bearer ${token}`

        }
    })
    const data= await response.json();
    if(!response.ok){
        throw new Error(data.message || "Failed to get products");
    }
    console.log(data)
    return data;
}