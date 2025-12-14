import { useLocation } from "react-router-dom";
function Edited(){
  const location=useLocation();
  const editedNotes=location.state?.editedNotes || [];
    return(<>
    <h1>Edited Notes</h1>
  <p>Edited Notes will appear Here!!</p>
    <ol>
        {editedNotes.map((index,note)=>
       (<li key={index}>{note}</li>))}
    </ol>
    </>)

}
export default Edited