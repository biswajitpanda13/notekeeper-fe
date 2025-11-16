import React from 'react'
import { NoteContext } from '../context/NoteContext'

function Notecard({note}){
    const {deleteNote,updateNote}=useContext(NoteContext)
    const {isEditing,setIsEditing}=useState(false)
    const {editData,setEditData}=useState({
        title:note.title,
        content:note.content
    })
  return (
    <div>
      Notecard
    </div>
  )
}

export default Notecard
