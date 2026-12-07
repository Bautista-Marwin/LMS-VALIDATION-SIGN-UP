const ListComponent = ({ data, onDelete }) => {
  return (
    <section id="listContainer">
      {data && data.length > 0 ? (
        data.map((item) => (
          <article key={item.id} className="list-item">
            <h1>{item.name}</h1>
            <p>{item.program || item.author}</p>
            {item.srcode && <small>{item.srcode}</small>}
            <button type="button" onClick={() => onDelete?.(item.id)}>Delete</button>
          </article>
        ))
      ) : (
        <p>No items found.</p>
      )}
    </section>
  );
};

export default ListComponent;