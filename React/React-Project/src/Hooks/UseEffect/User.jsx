import React , {useState , useEffect} from 'react'

function User() {

    const [data, setData] = useState([]);

  useEffect(() => {
    console.log("User component Rendering");

    fetch("https://jsonplaceholder.typicode.com/users")
    .then(response => response.json())
    .then(data => {
      console.log("Fetched User Data:", data);
      setData(data);
    });


  }, []);

  return (
    <>
      <h2> Display User</h2>
        

        <div className="Table">

        <table className="w-full border-collapse border border-gray-300 text-left">
            <thead className="bg-gray-100 text-gray-800">
                <tr>
                    <th className="border border-gray-300 px-4 py-2">Id</th>
                    <th className="border border-gray-300 px-4 py-2">Name</th>
                    <th className="border border-gray-300 px-4 py-2">Email</th>
                    <th className="border border-gray-300 px-4 py-2">Phone</th>
                </tr>
            </thead>
            <tbody>
                {data.map((user) => (
                    <tr key={user.id} className="hover:bg-gray-50">
                        <td className="border border-gray-300 px-4 py-2">{user.id}</td>
                        <td className="border border-gray-300 px-4 py-2">{user.name}</td>
                        <td className="border border-gray-300 px-4 py-2">{user.email}</td>
                        <td className="border border-gray-300 px-4 py-2">{user.phone}</td>
                    </tr>
                ))}
            </tbody>
        </table>

        </div>
    </>
  )
}

export default User;