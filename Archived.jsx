import {useLocation} from 'react-router-dom';

function Archived(){
const location=useLocation();
const archivedNotes=location.state?.archivedNotes||[];

return(<>
<h2>Archived Notes</h2>
<p>Archived Notes will appear Here!!</p>

<ol>
    {archivedNotes.map((Note,index)=>
    (<li key={index}>{Note}</li>)
    )}
</ol>
</>)
}
export default Archived