import { addProduct, removeProduct, updateQuantity, addUser } from "./actions";

function App() {

  console.log(addProduct({ id: 1, name: "Milk", quantity: 2 }));
  console.log(removeProduct(1));
  console.log(updateQuantity(1, 5));
  console.log(addUser({ id: 1, name: "Ivan", age: 17 }));

  return (
    <div>
      <h1>Lab 44</h1>
      <p>Check console</p>
    </div>
  );
}

export default App;