
function Filters({
  searchTerm,
  setSearchTerm,
  selectedCategory,
  setSelectedCategory,
  startDate,
  setStartDate,
  endDate,
  setEndDate,
}) {
  return (
    <section className="panel filters-panel">
      <div className="section-heading">
        <div>
          <h3>Search & Filters</h3>
          <p className="muted">
            Find your expenses easily.
          </p>
        </div>
      </div>

      <div className="filters-grid">

        <div className="form-group">
          <label>Search Expense</label>
          <input
            type="text"
            placeholder="Search by title..."
            value={searchTerm}
            onChange={(e) =>
              setSearchTerm(e.target.value)
            }
          />
        </div>

        <div className="form-group">
          <label>Category</label>
          <select
            value={selectedCategory}
            onChange={(e) =>
              setSelectedCategory(e.target.value)
            }
          >
            <option value="All">All Categories</option>
            <option value="Food">Food</option>
            <option value="Travel">Travel</option>
            <option value="Shopping">Shopping</option>
            <option value="Bills">Bills</option>
            <option value="Entertainment">Entertainment</option>
            <option value="Others">Others</option>
          </select>
        </div>

        <div className="form-group">
          <label> Date</label>
          <input
            type="date"
            value={startDate}
            onChange={(e) =>
              setStartDate(e.target.value)
            }
          />
        </div>


      </div>
    </section>
  );
}

export default Filters;
