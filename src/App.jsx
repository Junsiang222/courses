import React, { useState, useEffect } from "react";
import { fetchCourses, getSearch,getSorted,fetchCategories } from "./utils/api";
/*
  INSTRUCTION:
  - import fetchCourses, fetchCategories, fetchDifficulties, fetchPrices functions from the utils/api.js file
*/

function App() {
  /*
  INSTRUCTIONS:
  - use useState to store the data for the courses, categories, difficulties, and prices
  - use useState to store the data for the category, difficulty, price, search, and sort
  */
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [categories, setCategories] = useState([]);
  const [sort, setSort] = useState([]);
  const [price, setPrice] = useState([]);
  const [prices, setPrices] = useState([]);
  const [difficulties, setDifficulties] = useState([]);
  const [difficulty, setDifficulty] = useState([]);
  
  /*
  INSTRUCTIONS:
  - use useEffect to fetch the data for the courses using the fetchCourses function
  - use useEffect to fetch the data for the categories using the fetchCategories function
  - use useEffect to fetch the data for the difficulties using the fetchDifficulties function
  - use useEffect to fetch the data for the prices using the fetchPrices function
  */
 

  useEffect(() => {
    fetchCourses(courses, category).then((data) => {
     setCourses(data);
    });
  }, [courses, category]);


  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearch(value);
    if (value === "") {
      getGames().then((data) => {
        setCourses(data);
      });
    } else {
      getSearch(value).then((data) => {
        setCourses(data);
      });
    }
  
  };

  /* INSTRUCTION: Create functions to handle sort change */
  const handleSortChange = (newSort) => {
    setSort(newSort);
    if (newSort === "") {
      // no sorting → just get all games
      getGames().then((data) => {
        setCourses(data);
      });
    } else {
      // call your sort API
      getSorted(newSort).then((data) => {
        setCourses(data);
      });
    }
  };
  const handleGenreChange = (newGenre) => {
   setCategory(newGenre);
    /* INSTRUCTION: Update the genre state */
    if (newGenre === "all") {
      getGames().then((data) => {
        setCourses(data);
      });
    } else {
      fetchCategories(newGenre).then((data) => {
        setGames(data);
      });
    }
  };


  return (
    <div className="app">
      <h1>Top 20 Programming Courses</h1>
      {/*
      INSTRUCTIONS:
      - Add a search input for searching by title
      - Add a selector for filtering by category
      - Add a selector for filtering by difficulty
      - Add a selector for filtering by price
      - Add a selector for sorting
      */}

      <input
        type="text"
        placeholder="Search by title"
        value={search}
        onChange={handleSearchChange}
      />
      <select
            value={categories}
            onChange={(e) => handleGenreChange(e.target.value)}
          >
            <option value="all">All Genres</option>
            {categories.map((course) => (
              <option key={course} value={course}>
                {course}
              </option>
            ))}
          </select>
                   <select
            value={price}
            onChange={(e) => handleSortChange(e.target.value)}
          >
            <option value="">All prices</option>
            <option value="title">Free</option>
            <option value="rating">Paid</option>
          </select>
         <select
            value={sort}
            onChange={(e) => handleSortChange(e.target.value)}
          >
            <option value="">No Sorting</option>
            <option value="title">Sort by Title</option>
            <option value="rating">Sort by Rating</option>
          </select>
           <select
            value={difficulties}
            onChange={(e) => handleSortChange(e.target.value)}
          >
            <option value="">hard</option>
            <option value="title">easy</option>
            <option value="rating">midium</option>
          </select>
      {/*
      INSTRUCTIONS:
      - Display the courses in the following card format:
        - 3 columns in a row for desktop
        - 2 columns in a row for tablet
        - 1 column in a row for mobile
      - For each course, display the following information in the card:
        - Course category
        - Course title
        - Course difficulty
        - Course price
      - If no courses are found, display a message saying "No courses found"
      */}

      {courses.length > 0 ? (
        courses.map((course) => {
          return (
            <div key={courses

            }>
              <div>{course.title}</div>
              <div>{course.category}</div>
              <div>{course.difficulty}</div>
              <div>{course.price}</div>
            </div>
          );
        })
      ) : (
        <div>
          <div colSpan="3">No games found.</div>
        </div>
      )}
    </div>
  );
}

export default App;
