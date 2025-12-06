import { useState, useEffect } from "react";
import "./index.css";
function App() {
  const [data, setData] = useState([]);
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState(0);
  const [count, setCount] = useState(0);
  const [editId, setEditId] = useState(null);

  // get
  const getData = () => {
    fetch("http://localhost:3000/get_All_data")
      .then((res) => res.json())
      .then((info) => setData(info))
      .catch((error) => console.log(error.message));
  };

  // delete
  const deleteData = (id) => {
    
    fetch("http://localhost:3000/delete_data/" + id, {
      method: "DELETE",
        headers: {
        "Content-type": "application/json",
      },
    })
      .then((res) => res.json())
      .then((info) => {
        alert(info.message);
        getData();
      })
      .catch((error) => console.log(error.message));
  };

  //add
  const addData = (event) => {
    event.preventDefault();
    fetch("http://localhost:3000/get_All_data", {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify({
        title,
        price,
        count,
      }),
    })
      .then((res) => res.json())
      .then((info) => {
        alert(info.message);
        getData();
      })
      .catch((error) => console.log(error.message));
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <div className="container">
      <h1 className="mt-5 mb-5">Add data</h1>
      <form className="mt-5  py-5" onSubmit={addData}>
        <input
          type="text"
          className="form-control mb-3"
          placehoder="title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="number"
          className="form-control mb-3"
          placehoder="price..."
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <input
          type="number"
          className="form-control mb-3"
          placehoder="count..."
          value={count}
          onChange={(e) => setCount(e.target.value)}
        />
        <button className="btn btn-primary" type="submit">
          Send
        </button>
      </form>
      <h1>Data list</h1>

      <table className="table  mb-5 pb-5">
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">Title</th>
            <th scope="col">Price</th>
            <th scope="col">Count</th>
            <th scope="col">Update</th>
            <th scope="col">Delete</th>
          </tr>
        </thead>
      <tbody>
          {data.map((item, index) => (
            <tr scope="row" key={index} className="tr">
              <th>{index + 1}</th>
              <td>title:{item.title}</td>
              <td>price:{item.price}</td>
              <td>count:{item.count}</td>
              <td>
                <button className="btn btn-warning">edit</button>
              </td>
              <td>
                <button className="btn btn-danger" onClick={() => deleteData(item.id)}>delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
