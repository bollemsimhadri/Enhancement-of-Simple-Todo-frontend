// Write your code here
import {useState} from 'react'
import './index.css'

const TodoItem = props => {
  const {details, onTodoDelete, isChecked, onUpdateTitle} = props
  const {title, id, completed} = details

  const [isEditing, setIsediting] = useState(false)
  const [editedText, setEditedText] = useState(title)

  const onDelete = () => {
    onTodoDelete(id)
  }

  const onCheckboxChange = () => {
    isChecked(id)
  }

  const onChangeText = e => {
    setEditedText(e.target.value)
  }

  const onEdit = () => {
    setIsediting(true)
  }

  const onSave = () => {
    if (editedText.trim() !== '') {
      onUpdateTitle(id, editedText)
      setIsediting(false)
    }
  }

  return (
    <li className="container">
      <div>
        <div className="text-con">
          <input
            type="checkbox"
            className="check-box"
            onChange={onCheckboxChange}
            checked={completed}
          />
          {isEditing ? (
            <input
              type="text"
              value={editedText}
              className="edit-input"
              onChange={onChangeText}
            />
          ) : (
            <p className={`para ${completed ? 'strike' : ''} `}>{title}</p>
          )}
        </div>

        <div className="btn-con">
          {isEditing ? (
            <button className="save-btn" type="button" onClick={onSave}>
              Save
            </button>
          ) : (
            <button className="edit-btn" type="button" onClick={onEdit}>
              Edit
            </button>
          )}
        </div>
      </div>

      <button className="btn" type="button" onClick={onDelete}>
        Delete
      </button>
    </li>
  )
}

export default TodoItem
