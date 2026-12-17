import axios from "axios";
import { createContext, useEffect, useState } from "react";
import { getNewsAPI, getSourceAPI } from "./api";

export const NewsContext = createContext();

const Context = ({ children }) => {
  const [news, setNews] = useState([]);
  const [category, setCategory] = useState("general");
  const [index, setIndex] = useState(1);
  const [source, setSource] = useState();
  const [darkTheme, setDarkTheme] = useState(true);

  const fetchNews = async (reset = category) => {
    try {
      const { data } = await axios.get(getNewsAPI(reset));
      setNews(data);
      setIndex(1);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchNewsFromSource = async () => {
    if (!source) return;
    try {
      const { data } = await axios.get(getSourceAPI(source));
      setNews(data);
      setIndex(1);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchNews();
  }, [category]);

  useEffect(() => {
    fetchNewsFromSource();
  }, [source]);

  return (
    <NewsContext.Provider
      value={{
        darkTheme,
        index,
        news,
        fetchNews,
        setCategory,
        setDarkTheme,
        setIndex,
        setSource,
      }}
    >
      {children}
    </NewsContext.Provider>
  );
};

export default Context;
