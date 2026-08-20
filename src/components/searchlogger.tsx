import { useEffect, useState } from "react";

function SearchLogger() {
  const [searchText, setSearchText] = useState("");
  useEffect(() => {
    console.log("User is searching for:", searchText);
  }, [searchText]);

  return (
    <input
      value={searchText}
      onChange={(event) => setSearchText(event.target.value)}
      placeholder="search..."
    />
  );
}
export default SearchLogger;
