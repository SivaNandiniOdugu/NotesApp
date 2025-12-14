import {useLocation} from 'react-router-dom';

function Remainder(){
const location=useLocation();
const remainderNotes=location.state?.remainderNotes||[];

return(<>
<h2>Remainders:</h2>
<p>Remainders will appear Here</p>
<ol>
    {remainderNotes.map((note,index)=>
    (<li key={index}>{note}</li>)
    )}
</ol>
</>)
}
export default Remainder