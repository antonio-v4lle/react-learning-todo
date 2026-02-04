import React from "react";

export class TodoItem extends React.Component {

    constructor(props) {
        super(props);
        this.handleChange = this.handleChange.bind(this);
    }

    handleChange(e) {
        this.props.onToggleTodoItem(e.target.value)
    }

    render() {
        return (
            <li key={`li-${this.props.id}`}>
                <input type="checkbox" id={`cb-${this.props.item.id}`} value={this.props.item.id} onChange={this.handleChange} />
                <label htmlFor={`cb-${this.props.item.id}`}>{this.props.item.text}</label>
            </li>
        );
    }
}