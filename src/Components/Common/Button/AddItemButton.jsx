import "../../../css/button.css";
export default function AddItemButton({onOpen,BtnName}){
   
    return(
        <button className="add-item-btn" onClick={onOpen}>
        + {BtnName}
        </button>
    )
}