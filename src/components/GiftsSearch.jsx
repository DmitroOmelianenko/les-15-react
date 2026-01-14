import React, { Component } from "react";
import styled from "styled-components";

const theme = {
  primary: "#6C63FF",
  accent: "#FF6584",
  background: "#1E1E2F",
  text: "#F5F5F5",
};

const SearchBar = styled.form`
  display: flex;
  align-items: center;
  width: 100%;
  max-width: 640px;
  background: ${theme.background};
  border-radius: 12px;
  padding: 4px;
  margin-bottom: 24px;
  box-shadow: 0 6px 20px rgba(0,0,0,0.25);
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 24px rgba(0,0,0,0.35);
  }

  input {
    flex: 1;
    padding: 12px 16px;
    border: none;
    outline: none;
    font-size: 16px;
    background: transparent;
    color: ${theme.text};
    letter-spacing: 0.5px;

    ::placeholder {
      color: #aaa;
      font-style: italic;
    }
  }

  button {
    padding: 12px 20px;
    border: none;
    border-radius: 8px;
    background: linear-gradient(135deg, ${theme.primary}, ${theme.accent});
    color: ${theme.text};
    font-weight: 600;
    cursor: pointer;
    transition: background 0.3s ease, transform 0.2s ease;

    &:hover {
      background: linear-gradient(135deg, ${theme.accent}, ${theme.primary});
      transform: scale(1.05);
    }

    &:active {
      transform: scale(0.95);
    }
  }
`;

export default class GiftsSearch extends Component {
  state = {
    query: "Тетяно, вітаємо вас вдома",
  };

  handleChange = (e) => {
    this.setState({ query: e.target.value });
  };

  handleSubmit = (e) => {
    e.preventDefault();
    this.props.onSubmit(this.state.query);
    this.setState({ query: "" });
  };

  render() {
    return (
      <SearchBar onSubmit={this.handleSubmit}>
        <input
          type="text"
          placeholder="🔍 Знайди свій GIF"
          value={this.state.query}
          onChange={this.handleChange}
        />
        <button type="submit">Пошук</button>
      </SearchBar>
    );
  }
}
