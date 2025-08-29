import React from 'react'

const Search = ({search , setSearch}) => {
  return ( 
    <div className="search">
        <div>
            <img src="./Search-Input.png" alt="Search Icon" />
            <input type="text" placeholder="Search for movies" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            />
        </div>
   
    </div>
  )
}

export default Search;
