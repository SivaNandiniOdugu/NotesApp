import {Routes,Route,Link} from 'react-router-dom';
import { useState } from 'react';
import NotesApp from "./NotesApp.jsx";
import Archived from './Archived.jsx';
import Deleted from './Deleted.jsx';
import Remainder from './Remainder.jsx';
import Edited from './Edit.jsx';
//import FeedbackSystem from './CodeReview';

function App() {


  const[notes,setNote]=useState(["hii"]);
  const [archived, setArchived] = useState([]);
  const[deleted,setDeleted]=useState([]);

  return(
    <div>
<Routes>
  <Route  path="/"  element={<NotesApp 
     notes={notes}
    setNote={setNote}
    setArchived={setArchived}
    archived={archived}
    setDeleted={setDeleted}
    deleted={deleted}

  
  
  />}/>
  
  <Route  path="/Archived"  element={<Archived/>}/>
  <Route path= "/Deleted" element={<Deleted/>} />
  <Route  path="/Remainder"  element={<Remainder/>}/>
  <Route  path="/Edit"  element={<Edited/>}/>
  <Route  path="/Archived"  element={<Archived/>}/>


 

</Routes>
    </div>
   
  );
}
export default App;








/*
import Home from "./pages/Home.jsx";
import Book from "./pages/Book.jsx";
import BookList from "./pages/BookList.jsx" ;
import NewBook from './pages/NewBook.jsx';
import NotFound from './pages/NotFound.jsx';


function App(){
 return(<>
<nav>
  <ul>
    <li><Link to="/">Home</Link></li><br/>
    <li><Link to="/BookList">BookList</Link></li><br/>
    <li><Link to="/Book">Book</Link></li>
    <li><Link to="/NewBook">NewBook</Link></li>
    <li><Link to="/NotFound">NotFound</Link></li>



  </ul>
</nav>

<Routes>
  <Route path="/" element={<Home/>}/>
  <Route path="/BookList" element={<BookList/>}/>
  <Route path="/Book"> 
    <Route index element={<Book/>}/>
  <Route path=":id" element={<Book/>}/>
   <Route path="new" element={<NewBook/>}/>


  </Route>

{ <Route path="/Book/:id" element={<Book/>}/> 
  <Route path="/Book/new" element={<NewBook/>}/>   }
  <Route path="*" element={<NotFound/>}/> 
</Routes>



   </>)
}
export default App





<Routes>
  <Route  path="/"  element={<NotesApp/>}/>
  
  <Route  path="/Archived"  element={<Archived/>}/>

 

</Routes>
*/


















/*
function App() {

  return(
    <div>
      <nav>
        <Link to="/">Home</Link> <br/>
        <Link to="/about">About</Link>

      </nav>
 <Routes>
      <Route path="/" element={<Home/>}/>

      <Route path="/about" element={<About/>}/>
    </Routes>
    </div>
   
  );
}
export default App;





import NQueens from "./masterNqueens";
//import  Stopwatch from "./Timer.jsx";

function App() {
  return(
    <div>
      
       <NQueens size={4}/>
    </div>
   
  )
}
export default App;

import ToDoList from "./To_Do_List.jsx" 

 function App(){
   return(<ToDoList/>); 
    } 
  export default App


  import Digital from "./DigitalClock.jsx"
  function App(){
  return(<Digital/>);
  }
  export default App






  
import Stopwatch from './Stopwatch.jsx';


function App() {
  return(
    <div>
      <Stopwatch/>
    </div>
   
  )
}
export default App;




*/