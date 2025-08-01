import React, { useEffect, useState } from "react";
import "./pagination.css";

export default function Pagination() {
  let [data, setData] = useState([]);
  let [currentPage, setCurrentPage] = useState(1);

  async function fetchData() {
    let url = "https://jsonplaceholder.typicode.com/users";

    try {
      await fetch(url)
        .then((res) => res.json())
        .then((data) => setData(data));
    } catch (error) {
      console.error(error, "error in fetching data");
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  let usersPerPage = 3;
  let totalPages = Math.ceil(data.length / usersPerPage);
  let startIndex = (currentPage-1) * usersPerPage;
  let visibleData = data.slice(startIndex, startIndex + usersPerPage);

  let handlePrev = () => {
    if(currentPage > 1){
        setCurrentPage((prev) => prev-1);
    }
  }

  let handleNext = () => {
    if(currentPage < totalPages){
        setCurrentPage((prev) => prev+1);
    }
}

  return (
    <div className="container">
      <div className="pagination">
        <ul>
          {visibleData.map((item) => (
            <li key={item.id}>
             { `NAME: ${item.name}  -   EMAIL: ${item.email}  -   PHONE: ${item.phone}`}
            </li>
          ))}
        </ul>

        <div className="btn">
          <button onClick={handlePrev} disabled={currentPage === 1}>Prev</button>
          <span>
            {currentPage} / {totalPages}
          </span>
          <button onClick={handleNext} disabled={currentPage === totalPages}>Next</button>
        </div>
      </div>
    </div>
  );
}
