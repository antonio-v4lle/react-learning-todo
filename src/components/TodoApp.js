import React from "react";
import { TodoList } from "../elements/TodoList";

export class TodoApp extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            items: [],
            text: ''
        }
        this.handleChange = this.handleChange.bind(this);
        this.handleSubmit = this.handleSubmit.bind(this);
        this.handleTaskComplete = this.handleTaskComplete.bind(this);
    }

    handleTaskComplete(itemId) {
        let filteredItems = this.state.items.filter(function (item) {
            return item.id !== parseInt(itemId)
        })
        
        this.setState({
            items: filteredItems
        })
    }

    handleChange(e) {
        this.setState({
            text: e.target.value
        });
    }

    handleSubmit(e) {
        e.preventDefault();
        if (this.state.text.length === 0) {
            return;
        }

        const newItem = {
            id: Date.now(),
            text: this.state.text
        };

        this.setState(state => ({
            items: state.items.concat(newItem),
            text: ''
        }));
    }

    render() {
        return (
            <div>
                <TodoList items={this.state.items} onTaskComplete={this.handleTaskComplete} />
                <form onSubmit={this.handleSubmit}>
                    <input id="new-todo" type="text" value={this.state.text} onChange={this.handleChange} />
                    <button type="submit">Guardar</button>
                </form>
            </div>
        );
    }
}