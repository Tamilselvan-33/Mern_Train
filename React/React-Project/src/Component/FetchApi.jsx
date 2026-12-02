import React , {useState , useEffect} from 'react'

function FetchApi() {
  
    const [data , setData] = useStatel;

    useEffect(()=>{
      fetch("https://dummyjson.com/carts")
      .then(response => response.json())
      .then(data => {
        console.log("Fetched Cart Data:", data);
        setData(data.carts);
      })
    } , []);

  return (
    <div>
      <h2>Cart Data</h2>
      <table className="w-full border-collapse border border-gray-300 text-left">
        <thead className="bg-gray-100 text-gray-800">
          <tr>
            <th className="border border-gray-300 px-4 py-2">thumbnail</th>
            <th className="border border-gray-300 px-4 py-2">ID</th>
            <th className="border border-gray-300 px-4 py-2">User ID</th>
            <th className="border border-gray-300 px-4 py-2">Products</th>
          </tr>
        </thead>
        <tbody>
          {data.map(cart => (
            <tr key={cart.id}>
              <td className="border border-gray-300 px-4 py-2">
                <img src={cart.thumbnail} alt={cart.title} className="w-16 h-16 object-cover" />
              </td>
              <td className="border border-gray-300 px-4 py-2">{cart.id}</td>
              <td className="border border-gray-300 px-4 py-2">{cart.userId}</td>
              <td className="border border-gray-300 px-4 py-2">
                {cart.products.map(product => (
                  <div key={product.id}>{product.title}</div>
                ))}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default FetchApi