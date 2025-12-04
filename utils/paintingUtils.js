const applySearch = (paintings, searchTerm) => {
  if (!searchTerm) return paintings;
  return paintings.filter(
    (painting) =>
      painting.title.toLowerCase().includes(searchTerm) ||
      painting.artist.toLowerCase().includes(searchTerm) ||
      painting.description.toLowerCase().includes(searchTerm)
  );
};

const applyFilters = (paintings, filters) => {
  let result = [...paintings];

  if (filters.genre) {
    const genreTerm = filters.genre.toLowerCase();
    result = result.filter((p) =>
      p.genre.some((g) => g.toLowerCase().includes(genreTerm))
    );
  }

  if (filters.artist) {
    const artistTerm = filters.artist.toLowerCase();
    result = result.filter((p) => p.artist.toLowerCase().includes(artistTerm));
  }

  if (filters.minYear) {
    result = result.filter((p) => p.year >= parseInt(filters.minYear));
  }
  if (filters.maxYear) {
    result = result.filter((p) => p.year <= parseInt(filters.maxYear));
  }

  if (filters.minPrice) {
    result = result.filter((p) => p.price >= parseFloat(filters.minPrice));
  }
  if (filters.maxPrice) {
    result = result.filter((p) => p.price <= parseFloat(filters.maxPrice));
  }

if (filters.featured !== undefined) {
    const value = filters.featured.toString().toLowerCase();
    result = result.filter(p =>
        p.featured !== undefined && p.featured.toString().toLowerCase() === value
    );
}


  return result;
};

const applySorting = (paintings, sortBy, sortOrder = "asc") => {
  if (!sortBy) return paintings;
  const order = sortOrder === "desc" ? -1 : 1;

  return paintings.sort((a, b) => {
    const valA = sortBy.split(".").reduce((obj, key) => obj?.[key], a);
    const valB = sortBy.split(".").reduce((obj, key) => obj?.[key], b);

    if (valA < valB) return -1 * order;
    if (valA > valB) return 1 * order;
    return 0;
  });
};

const applyPagination = (paintings, page, limit) => {
  const pageNum = parseInt(page);
  const limitNum = parseInt(limit);
  const startIndex = (pageNum - 1) * limitNum;
  const endIndex = startIndex + limitNum;

  return {
    data: paintings.slice(startIndex, endIndex), // картины на текущей странице
    pagination: {
      currentPage: pageNum,
      totalPages: Math.ceil(paintings.length / limitNum),
      itemsPerPage: limitNum,
      totalItems: paintings.length,
      hasNextPage: pageNum < Math.ceil(paintings.length / limitNum),
      hasPrevPage: pageNum > 1,
    },
  };
};

module.exports = {
  applySearch,
  applyFilters,
  applySorting,
  applyPagination,
};
