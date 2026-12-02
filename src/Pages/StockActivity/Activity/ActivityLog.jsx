import Table from "../../../Components/Common/Table/Table";
import { getFields } from "../../../Services/ProductService/config/fieldConfig";
import { manualData } from "../../manualdata";
import { useState } from "react";

export default function ActivityLog(){
    const fields = getFields("activity");
     const [product, setProduct] = useState(
            manualData[name] || []
        );
    return(
        <div>
            <Table data={product} fields={fields} pagename="activitylog"/>
          
        </div>
    )
}