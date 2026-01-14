import React, { Component } from "react";
import GifList from "./components/GifList";
import GiftsSearch from "./components/GiftsSearch";
import Modal from "./components/Modal";
import SplashScreen from "./components/SplashScreen"; 
import styled from "styled-components";

const API_KEY = "FbrAMa51eREfZmA2ck57sxAQzE7WhyHE";
const PER_PAGE = 15;

const Container = styled.div`
  width: 100%;
  max-width: 900px;
  margin: 0 auto;
  padding: 20px;
`;

const buttonStyle = {
  padding: "12px 20px",
  border: "none",
  borderRadius: "8px",
  background: "linear-gradient(135deg, #4facfe, #00f2fe)",
  color: "#fff",
  fontWeight: 600,
  cursor: "pointer",
  transition: "background 0.3s ease, transform 0.2s ease",
};



export default class App extends Component {
  state = {
    showSplash: true,
    query: "coding",
    gifs: [],
    page: 0,
    loading: false,
    totalHits: 0,
    modalImage: null,
  };

  componentDidMount() {
    this.fetchGifs();
  }

  fetchGifs = async () => {
    const { query, page } = this.state;
    if (!query) return;

    this.setState({ loading: true });

    try {
      const offset = page * PER_PAGE;
      const url = `https://api.giphy.com/v1/gifs/search?api_key=${API_KEY}&q=${query}&limit=${PER_PAGE}&offset=${offset}`;
      const response = await fetch(url);
      const data = await response.json();

      this.setState((prev) => {
        const merged = [...prev.gifs, ...data.data];
        const unique = merged.filter(
          (gif, idx, arr) => arr.findIndex((g) => g.id === gif.id) === idx
        );

        return {
          gifs: unique,
          totalHits: data.pagination.total_count,
        };
      });
    } catch (err) {
      console.log(err);
    } finally {
      this.setState({ loading: false });
    }
  };

  handleSearch = (query) => {
    this.setState(
      {
        query,
        page: 0,
        gifs: [],
      },
      this.fetchGifs
    );
  };

  handleLoadMore = () => {
    this.setState(
      (prev) => ({ page: prev.page + 1 }),
      this.fetchGifs
    );
  };

  openModal = (src) => {
    this.setState({ modalImage: src });
  };

  closeModal = () => {
    this.setState({ modalImage: null });
  };

  hideSplash = () => {
    this.setState({ showSplash: false });
  };

  render() {
    const { showSplash, gifs, loading, totalHits, modalImage } = this.state;

    const showLoadMore =
      gifs.length > 0 &&
      !loading &&
      gifs.length < totalHits &&
      gifs.length % PER_PAGE === 0;

  
    if (showSplash) {
      return <SplashScreen onFinish={this.hideSplash} />;
    }


    return (
      <Container>
        <h1 style={{ color: "#fff" }}>GIF Finder</h1>

        <GiftsSearch onSubmit={this.handleSearch} />

        <GifList gifs={gifs} onItemClick={this.openModal} />

        {loading && <p>Loading...</p>}

        {showLoadMore && (
          <button style={buttonStyle} onClick={this.handleLoadMore}>
            Load More
          </button>
        )}

        {modalImage && <Modal src={modalImage} onClose={this.closeModal} />}
      </Container>
    );
  }
}
