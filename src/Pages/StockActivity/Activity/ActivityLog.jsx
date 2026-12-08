import Table from "../../../Components/Common/Table/Table";
import { useAuth } from "../../../Hooks/useAuth";
import { getActivityLog } from "../../../Services/ActivityLogService";
import { getFields } from "../../../Services/config/fieldConfig";
import { manualData } from "../../manualdata";
import { useState ,useEffect} from "react";


export default function ActivityLog(){
    const fields = getFields("activity");
    const {token}=useAuth();
     const [product, setProduct] = useState(
            manualData[name] || []
        );
           useEffect(()=>{
        const getProducts=async()=>{
            const data =await getActivityLog(token);
            console.log(data)
            setProduct(data)
        }
        getProducts();
    },[token])
    return(
        <div>
            <Table data={product} fields={fields} pagename="activitylog"/>
          
        </div>
    )
}