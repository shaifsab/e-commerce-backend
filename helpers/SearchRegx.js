// Function to escape special characters for MongoDB regex
function SearchRegx(text) {
  return text.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&"); // Escape regex special characters
}

module.exports = SearchRegx;
