import { useState, useEffect } from "react";

function BookForm({onAdd, onUpdate, onClose, initialData, mode = "add"}) {
  const [form, setForm] = useState({
    title: "",
    author: "",
    startDate: "",
    endDate: "",
    summary: "",
    insight: "",
  });

  useEffect(() => {
    if (initialData) {
      setForm(initialData);
    }
  }, [initialData]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (mode === "add") {
      onAdd(form);
    } else {
      onUpdate({ ...form, id: initialData.id });
    }
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>{mode === "add" ? "Add New Book" : "Edit Book"}</h2>
        <form className="form" onSubmit={handleSubmit}>
          <input
            name="title"
            placeholder="Book Title"
            value={form.title}
            onChange={handleChange}
            required
          />
          <input
            name="author"
            placeholder="Author"
            value={form.author}
            onChange={handleChange}
            required
          />
          <label>Start Date:</label>
          <input
            type="date"
            name="startDate"
            value={form.startDate}
            onChange={handleChange}
            required
          />
          <label>Finish Date:</label>
          <input
            type="date"
            name="endDate"
            value={form.endDate}
            onChange={handleChange}
            required
          />
          <textarea
            name="summary"
            placeholder="Summary"
            value={form.summary}
            onChange={handleChange}
            required
          />
          <textarea
            name="insight"
            placeholder="Insight"
            value={form.insight}
            onChange={handleChange}
            required
          />
          <div className="form-buttons">
            <button type="submit">{mode === "add" ? "Save" : "Update"}</button>

            <button type="button" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default BookForm;
