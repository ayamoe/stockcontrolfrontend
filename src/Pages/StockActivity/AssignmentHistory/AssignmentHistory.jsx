import Table from "../../../Components/Common/Table/Table";
import { getFields } from "../../../Services/ProductService/config/fieldConfig";
import { manualData } from "../../manualdata";
import { useState } from "react";
import AddItemButton from "../../../Components/Common/Button/AddItemButton";
import { useNavigate } from "react-router-dom";
export default function AssignmentHistory(){
    const navigate=useNavigate();
    const fields = getFields("assignment");
     const [product, setProduct] = useState(
            manualData["AssignmentHisotory"] || []
        );
    return(
        <div>
            <Table data={product} fields={fields} pagename="Assignment"/>
            <AddItemButton onOpen={()=>(navigate("/assignmentform"))} BtnName="Assign From"/>
        </div>
    )
}