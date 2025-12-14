import React,{useState} from 'react';
import {useNavigate,Link} from 'react-router-dom';


function NotesApp({ notes, setNote, archived, setArchived, deleted, setDeleted }){
   const navigate=useNavigate();
   const[newNote,setnewNote]=useState("");
   const[pinned,setPinned]=useState(false);
   const[hovered,setHovered]=useState(false);
   const[search,setSearch]=useState("");

   
function handleInputNote(e){
      setnewNote(e.target.value)
}

function addNote(){
 if(newNote.trim()!==""){
    setNote(n=>[...n,newNote]);
    setnewNote("");
 }
}



function handleDeleteNote(index) {
  const noteToDel = notes[index];
  const updatedDeleted = [...deleted, noteToDel];

  setDeleted(updatedDeleted);
  setNote(notes.filter((_, i) => i !== index));

  navigate("/deleted", {
    state: { deletedNotes: updatedDeleted }
  });
}



function handleArchiveNote(index){
   const noteToMove = notes[index]
   const updatedArchived=[...archived, noteToMove];
   setArchived(updatedArchived);
  setNote(notes.filter((_,i)=> i!==index));
navigate("/archived",{state:{archivedNotes:updatedArchived}});
}





return(<>

<div className='header'>
  <div className='left-section'>
      <button className='menu-btn' >
         <img  className='image-size' onClick={()=> setPinned(!pinned)} src= {new URL('./assets/hamburger.png',import.meta.url).href}  />
        </button>

      <button className='Note'><img className='Note-image-size' src= {new URL('./assets/light-bulb-speech-bubble.png',import.meta.url).href  } 
       />Notes</button>   
    
   
   </div>
  <div className='middle-section'> 


   <input  type="text" className='Inputsearch'  placeholder='Search'  value={search}onChange={(e)=>setSearch(e.target.value)} />
   <button className='Search-btn'><img  className='image-size'  src= {new URL('./assets/search.png',import.meta.url).href}  /></button>

  </div>


  <div className="right-section"> 

   <img  className='image-size'
          src={new URL("./assets/setting.png",import.meta.url).href} /> 

          <img  className='image-size'
          src={new URL("./assets/refresh.png",import.meta.url).href} />  

      <img className='image-size'
          src={new URL("./assets/dots.png",import.meta.url).href} /> 
   
       <img  className='image-size'
          src={new URL("./assets/canvas.png",import.meta.url).href} /> </div>
</div>



<div className={`side-bar ${(pinned || hovered)? 'open' : ''}`}
  onMouseEnter={()=>setHovered(true)}
  onMouseLeave={()=>setHovered(false)}
>

  <div className="sidebar-item">
<button className="Note-icon" onClick={() => navigate("/")}>
  <img className='image-size'  src= {new URL('./assets/idea (1).png',import.meta.url).href  } />  
   </button>
 <span className="sidebar-text">Notes</span>
  </div>

  <div className="sidebar-item">
    <button onClick={() => navigate("/Remainder")}><img className='image-size' src= {new URL('./assets/bell.png',import.meta.url).href  } />
</button>
    <span className="sidebar-text">Reminders</span>
  </div>

  <div className="sidebar-item">
    <button onClick={() => navigate("/Edit")}><img className='image-size' src= {new URL('./assets/pen.png',import.meta.url).href  }/>  
  </button>
  <span className="sidebar-text">Edit </span>
  </div>

  <div className="sidebar-item">
    <button onClick={() => navigate("/Archived")}><img className='image-size' src= {new URL('./assets/download-file.png',import.meta.url).href  }/>
 </button>
    <span className="sidebar-text">Archive</span>
  </div>

  <div className="sidebar-item">
    <button onClick={() => navigate("/Deleted")}><img className='image-size' src= {new URL('./assets/trash.png',import.meta.url).href  } />
</button>
    <span className="sidebar-text">Trash</span>
  </div>
</div>






<div className='content-container'>
 <div className='AddNote'> <input  type="text"   placeholder='Share your thoughts'  value={newNote} onChange={handleInputNote} />
    <button  className="add-nsote-btn" onClick={addNote}>
        <img className='image-size' src= {new URL('./assets/add.png',import.meta.url).href  } /></button></div> 




   <ol >
        {notes.filter(n=> n.toLowerCase().includes(search.toLocaleLowerCase())).map((N,index)=>
        <li key={index}>
        <span className='text'>    {N}       </span>
        <button className='deletebtn' onClick={()=>handleDeleteNote(index)}><img className='image-size' src= {new URL('./assets/trash.png',import.meta.url).href  } /></button>
        <button   className='archivebtn' onClick={()=>handleArchiveNote(index)}><img className='image-size' src= {new URL('./assets/download-file.png',import.meta.url).href  }/></button>
        </li>)}
    </ol>


</div>



   

</>)

}
export default NotesApp;