import React, { useState } from 'react'
import {success , z} from 'zod'
function Registration() {

    const schema = z.object({
        username: z.string().min(3, { message: "Username must be at least 3 characters long" }),
        email: z.string().email({ message: "Invalid email address" }),
    });

    const [error, setError] = useState({});

    const [formData, setFormData] = useState({
        username: "",
        email: "",
    })

    const [editingIndex, setEditingIndex] = useState(-1);

    const [users, setUsers] = useState([]);

    // console.log("Form Data:", formData);
    // console.log("Users:", users);

    function handleChange(e) {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    function handleSubmit(e) {
        e.preventDefault();

        const result = schema.safeParse(formData);
        if (!result.success) {
            setError(result.error.flatten());
            return;
        }
        setError({});
        setUsers([...users, formData]);
        // console.log("Users:", users);
    }

    function handleDelete(index) {
        const updatedUsers = []

        for(let i = 0 ; i < users.length ; i++){
            if(i !== index){
                updatedUsers.push(users[i]);
            }
        }
        setUsers(updatedUsers);
    }


    function handleEdit(index){
        console.log(index)
        const user = users[index];
        console.log(user);
        setFormData(user);
        setEditingIndex(index);

        setUsers(users);
    }

    function updateUser() {
        const updatedUsers = [...users];
        updatedUsers[editingIndex] = formData;
        setUsers(updatedUsers);
        setFormData({
            username: "",
            email: "",
        });
        setEditingIndex(-1);
    }
    return (
        <>
            <div>
                <h1>Registration Form</h1>
            </div>

            <div>
                <form className="flex flex-col gap-4 w-1/3 mx-auto" onSubmit={handleSubmit}>
                    <input type="text"
                        placeholder='Enter your name'
                        name="username"
                        value={formData.username}
                        onChange={handleChange} />
                    <br />

                    <input type="email"
                        placeholder='Enter your email'
                        name="email"
                        value={formData.email}
                        onChange={handleChange} />
                    <br />

                    <button type='submit' disabled={editingIndex !== -1} className="bg-green-500 text-white px-4 py-2 rounded">
                        Submit
                    </button>
                    <button onClick = {() => updateUser() } disabled={editingIndex === -1} className="bg-blue-500 text-white px-4 py-2 rounded">
                        Update
                    </button>
                </form>
            </div>


            <div>
                <h2>Registered Users</h2>

                <table className="w-full border-collapse border border-gray-300 text-left">
                    <thead className="bg-gray-100 text-gray-800">
                        <tr>
                            <th className="border border-gray-300 px-4 py-2">S.No</th>
                            <th className="border border-gray-300 px-4 py-2">Name</th>
                            <th className="border border-gray-300 px-4 py-2">Email</th>
                            <th className="border border-gray-300 px-4 py-2">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user, index) => (
                            <tr key={index}>
                                <td className="border border-gray-300 px-4 py-2">{index + 1}</td>
                                <td className="border border-gray-300 px-4 py-2">{user.username}</td>
                                <td className="border border-gray-300 px-4 py-2">{user.email}</td>
                                <td className="border border-gray-300 px-4 py-2">
                                    <button className="bg-red-500 text-white px-2 py-1 rounded" onClick={() => handleDelete(index)}>
                                        Delete</button>

                                    <button className="bg-blue-500 text-white px-2 py-1 rounded ml-2" onClick = {() => handleEdit(index)}>Edit</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </>
    )
}

export default Registration