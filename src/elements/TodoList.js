import React from "react";
import { TodoItem } from "./TodoItem";
export class TodoList extends React.Component {

    constructor(props) {
        super(props);

        this.handleToggle = this.handleToggle.bind(this);
    }

    handleToggle(itemId) {
        this.props.onTaskComplete(itemId)
    }

    render() {
        return (
            <ul>
                {this.props.items.map(item => (<TodoItem key={`ti-${item.id}`} item={item} onToggleTodoItem={this.handleToggle} />))}
            </ul>
        );
    }
}