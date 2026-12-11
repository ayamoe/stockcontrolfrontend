import "../../../css/button.css";
export default function addItemButton({onOpen,BtnName}){
   
    return(
        <button className="add-item-btn" onClick={onOpen}>
        + {BtnName}
        </button>
    )
}