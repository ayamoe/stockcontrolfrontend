import Table from "../../../Components/Common/Table/Table";
import { useAuth } from "../../../Hooks/useAuth";
import { getActivityLog } from "../../../Services/ActivityLogService";
import { getFields } from "../../../Services/config/fieldConfig";
import { useState ,useEffect} from "react";


export default function ActivityLog(){
    const fields = getFields("activity");
    const {token}=useAuth();
     const [product, setProduct] = useState(
           
        );
           useEffect(()=>{
        const getProducts=async()=>{
            const data =await getActivityLog();
            console.log(data)
            setProduct(data)
        }
        getProducts();
    },[token])
    return(
        <div>
            <Table data={product} fields={fields} pagename="activitylog" assignItem={false} edit={false} isDirectItem={true}/>
          
        </div>
    )
}