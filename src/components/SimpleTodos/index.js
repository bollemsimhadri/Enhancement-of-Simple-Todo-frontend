import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'

import './index.css'

import TodoItem from '../TodoItem'

const initialTodosList = [
  {
    id: 1,
    title: 'Book the ticket for today evening',
    completed: false,
  },
  {
    id: 2,
    title: 'Rent the movie for tomorrow movie night',
    completed: false,
  },
  {
    id: 3,
    title: 'Confirm the slot for the yoga session tomorrow morning',
    completed: false,
  },
  {
    id: 4,
    title: 'Drop the parcel at Bloomingdale',
    completed: false,
  },
  {
    id: 5,
    title: 'Order fruits on Big Basket',
    completed: false,
  },
  {
    id: 6,
    title: 'Fix the production issue',
    completed: false,
  },
  {
    id: 7,
    title: 'Confirm my slot for Saturday Night',
    completed: false,
  },
  {
    id: 8,
    title: 'Get essentials for Sunday car wash',
    completed: false,
  },
]

// Write your code here

class SimpleTodos extends Component {
  state = {todoList: initialTodosList, text: ''}

  onTodoDelete = id => {
    const {todoList} = this.state
    const newtodo = todoList.filter(eachtoto => eachtoto.id !== id)

    this.setState({todoList: newtodo})
  }

  onInputChange = event => {
    this.setState({text: event.target.value})
  }

  isChecked = id => {
    this.setState(prev => ({
      todoList: prev.todoList.map(each =>
        each.id === id ? {...each, completed: !each.completed} : each,
      ),
    }))
  }

  addItem = () => {
    const {text, todoList} = this.state

    if (text.trim() === '') return

    const trimmedText = text.trim()
    const lastSpaceIndex = trimmedText.lastIndexOf(' ')
    let title = trimmedText
    let count = 1

    if (lastSpaceIndex !== -1) {
      const possibleCount = trimmedText.slice(lastSpaceIndex + 1)
      const parsedCount = parseInt(possibleCount)
      if (!Number.isNaN(parsedCount)) {
        count = parsedCount
        title = trimmedText.slice(0, lastSpaceIndex)
      }
    }

    const newTodos = Array.from({length: count}, () => ({
      id: uuidv4(),
      title,
      completed: false,
    }))

    this.setState({todoList: [...todoList, ...newTodos], text: ''})
  }

  onUpdateTitle = (id, newtext) => {
    this.setState(prev => ({
      todoList: prev.todoList.map(each =>
        each.id === id ? {...each, title: newtext} : each,
      ),
    }))
  }

  render() {
    const {todoList, text} = this.state
    return (
      <div className="main-container">
        <div className="card-container">
          <h1 className="heading">Simple Todos</h1>
          <div className="text-container">
            <input
              type="text"
              placeholder="Enter test here.."
              className="input-Feild"
              onChange={this.onInputChange}
              value={text}
            />
            <button type="button" className="Add-btn" onClick={this.addItem}>
              Add
            </button>
          </div>
          <ul className="todo-list">
            {todoList.map(eachtoto => (
              <TodoItem
                key={eachtoto.id}
                details={eachtoto}
                onTodoDelete={this.onTodoDelete}
                isChecked={this.isChecked}
                onUpdateTitle={this.onUpdateTitle}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default SimpleTodos
