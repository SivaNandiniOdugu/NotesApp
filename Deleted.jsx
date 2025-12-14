import {useLocation} from 'react-router-dom';

function Deleted(){
const location=useLocation();
const deletedNotes=location.state?.deletedNotes||[];

return(<>
<h2>Deleted Notes</h2>
<p>Deleted Notes will appear Here!!</p>
<ol>
    {deletedNotes.map((note,index)=>
    (<li key={index}>{note}</li>)
    )}
</ol>
</>)
}
export default Deleted