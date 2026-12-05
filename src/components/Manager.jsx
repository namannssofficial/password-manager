
import React, { useRef, useState, useEffect } from "react";
import { v4 as uuidv4 } from 'uuid';
import { ToastContainer, toast, Bounce } from 'react-toastify'; // Import Bounce
import 'react-toastify/dist/ReactToastify.css'; // Import Toastify styles

const Manager = () => {
  const Raf = useRef(null); // Ref for the image
  const passwordInputRef = useRef(null); // Ref for the password input
  const [from, setfrom] = useState({ Website: "", Username: "", Password: "" });
  const [passwordArr, setpasswordArr] = useState([]);
  const [editIndex, setEditIndex] = useState(null); // Track the row being edited
  const [editData, setEditData] = useState({ Website: "", Username: "", Password: "" }); // Store edited data
  const getPassword = async () => {
    let req = await fetch("http://localhost:3000/")
    let passwords = await req.json()
    console.log(passwords);
    setpasswordArr(passwords);
  }
  useEffect(() => {
    getPassword();
  }, []);

  const myShowPass = () => {
    if (passwordInputRef.current && Raf.current) {
      // Ensure both refs are not null
      if (Raf.current.src.includes("hidden.png")) {
        passwordInputRef.current.type = "text"; // Change input type to text
        Raf.current.src = "src/assets/view.png"; // Change image to view icon
      } else {
        passwordInputRef.current.type = "password"; // Change input type to password
        Raf.current.src = "src/assets/hidden.png"; // Change image to hidden icon
      }
    }
  };

  const copyToClipboard = (text) => {
    console.log(text);
    toast(`Copied ${text} to your clipboard!`, {
      position: "bottom-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
      transition: Bounce, // Use the imported Bounce transition
    });
    navigator.clipboard.writeText(text);
  };

  const deletePassword = async (index) => {
    const passwordToDelete = passwordArr[index];
  
    const updatedPasswords = passwordArr.filter((_, i) => i !== index);
    setpasswordArr(updatedPasswords);
  
    await fetch("http://localhost:3000/", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: passwordToDelete._id }), // ✅ Send _id!
    });
  
    toast("Password deleted successfully!", {
      position: "bottom-right",
      autoClose: 5000,
      theme: "dark",
      transition: Bounce,
    });
  };

  const SavePassOP = async () => {
    const newEntry = { id: uuidv4(), ...from };
  
    setpasswordArr([...passwordArr, newEntry]);
  
    await fetch("http://localhost:3000/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newEntry), // ✅ Send full object!
    });
  
    setfrom({ Website: "", Username: "", Password: "" }); // Clear form
  };
  

  const handleChange = (e) => {
    setfrom({ ...from, [e.target.name]: e.target.value });
  };

  const startEditing = (index) => {
    setEditIndex(index);
    setEditData(passwordArr[index]); // Load the current row's data into editData
  };

  const saveEdit = async (index) => {
    const updatedPasswords = [...passwordArr];
    const updatedItem = { ...editData };
  
    updatedPasswords[index] = updatedItem;
    setpasswordArr(updatedPasswords);
  
    await fetch("http://localhost:3000/", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: updatedItem._id,
        Website: updatedItem.Website,
        Username: updatedItem.Username,
        Password: updatedItem.Password
      })
    });
  
    setEditIndex(null);
  
    toast("Password updated successfully!", {
      position: "bottom-right",
      autoClose: 5000,
      theme: "dark",
      transition: Bounce,
    });
  
    await getPassword(); // Refresh from DB if you want
  };

  const handleEditChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  return (
    <>
      <ToastContainer
        position="bottom-left"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
        transition={Bounce} // Use the imported Bounce transition
      />
      <div className="container mx-auto my-10 p-5 max-w-5xl">
        <div className="m-4 mb-10 flex flex-col md:flex-row items-center justify-between">
          <div className="flex text-[rgb(183,180,255)] text-xl md:text-3xl font-extrabold tracking-wide">
            <p className="text-[#8882ff]">{"<"}</p>
            {"Pass"}
            <p className="text-[#8882ff]">{"OP/>"}</p>
          </div>
          <p className="text-sm md:text-lg font-semibold text-[rgb(183,180,255)] mt-4 md:mt-0">
            Secure your passwords easily with PassOP – safe, simple, and reliable!
          </p>
        </div>
        <div className="text-gray-500 flex flex-col gap-5 p4 space-y-4">
          {/* Input Fields */}
          <input
            value={from.Website}
            onChange={handleChange}
            className="rounded-md bg-[#e6e0ff] text-gray-700 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#6c63ff] transition duration-300 p-2 shadow-md w-full"
            type="text"
            name="Website"
            placeholder="Enter website URL"
          />
          <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-6">
            <input
              value={from.Username}
              onChange={handleChange}
              className="rounded-md w-full bg-[#e6e0ff] text-gray-700 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#6c63ff] transition duration-300 p-2 shadow-md"
              type="text"
              placeholder="Enter username"
              name="Username"
            />
            <div className="relative w-full">
              <input
                value={from.Password}
                onChange={handleChange}
                ref={passwordInputRef}
                name="Password"
                className="rounded-md w-full bg-[#e6e0ff] text-gray-700 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#6c63ff] transition duration-300 p-2 shadow-md"
                type="Password"
                placeholder="Enter password"
              />
              <span
                onClick={myShowPass}
                className="absolute inset-y-0 right-0 flex items-center pr-3 cursor-pointer"
              >
                <img
                  ref={Raf}
                  src="src/assets/hidden.png"
                  alt="Toggle visibility"
                  width={25}
                />
              </span>
            </div>
          </div>

          {/* Button */}
          <div className="flex justify-center items-center my-10">
            <button
              onClick={SavePassOP}
              className="flex w-fit p-3 rounded-lg justify-center items-center text-white font-semibold shadow-md bg-gradient-to-r from-[#6c63ff] to-[#8882ff] hover:from-[#8882ff] hover:to-[#6c63ff] hover:shadow-lg transition-all duration-300 relative group"
            >
              <span className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#6c63ff] to-[#8882ff] blur-md opacity-0 group-hover:opacity-100 transition duration-300"></span>
              <span className="relative flex items-center font-bold gap-2 ">
                <lord-icon
                  src="https://cdn.lordicon.com/jgnvfzqg.json"
                  trigger="hover"
                  colors="primary:#fff"
                ></lord-icon>
                Add Password
              </span>
            </button>
          </div>

          <h1 className="text-lg md:text-xl mb-5 font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#6c63ff] to-[#8882ff] hover:scale-105 transition-transform duration-300">
            Your Password
          </h1>
          <div className="overflow-x-auto">
            {passwordArr.length === 0 && <div>No password to show</div>}
            {passwordArr.length !== 0 && (
              <table className="w-full max-w-4xl bg-gradient-to-br from-[#3b3a5e] to-[#6c63ff] rounded-lg shadow-md overflow-hidden mx-auto">
                <thead className="bg-gradient-to-r from-[#6c63ff] to-[#8882ff] text-white">
                  <tr>
                    <th className="px-4 py-2 text-sm md:text-base font-semibold tracking-wide">Website</th>
                    <th className="px-4 py-2 text-sm md:text-base font-semibold tracking-wide">Username</th>
                    <th className="px-4 py-2 text-sm md:text-base font-semibold tracking-wide">Password</th>
                    <th className="px-4 py-2 text-sm md:text-base font-semibold tracking-wide">Actions</th>
                  </tr>
                </thead>
                <div className="overflow-y-auto max-h-64"> 
                </div>
                <tbody className="table-auto w-full">
                  {passwordArr.map((item, index) => (
                    <tr
                      key={index}
                      className="bg-[#f9f9ff] hover:bg-gradient-to-r hover:from-[#e6e0ff] hover:to-[#d4cfff] transition-all duration-300 ease-in-out transform hover:scale-[1.02]"
                    >
                      {/* Website */}
                      <td className="px-4 py-2 text-gray-800 text-sm md:text-base font-medium truncate">
                        {editIndex === index ? (
                          <input
                            value={editData.Website}
                            onChange={handleEditChange}
                            name="Website"
                            className="w-full p-2 rounded-md border border-gray-300 text-sm"
                          />
                        ) : (
                          <>
                            {item.Website}
                            <button
                              onClick={() => copyToClipboard(item.Website)}
                              className="ml-2 p-1 rounded-full bg-[#6c63ff] hover:bg-[#8882ff] text-white transition-all duration-300 inline-flex items-center"
                            >
                              <img
                                src="src/assets/copy.svg"
                                alt="Copy"
                                className="w-4 h-4"
                              />
                            </button>
                          </>
                        )}
                      </td>

                      {/* Username */}
                      <td className="px-4 py-2 text-gray-800 text-sm md:text-base font-medium truncate">
                        {editIndex === index ? (
                          <input
                            value={editData.Username}
                            onChange={handleEditChange}
                            name="Username"
                            className="w-full p-2 rounded-md border border-gray-300 text-sm"
                          />
                        ) : (
                          <>
                            {item.Username}
                            <button
                              onClick={() => copyToClipboard(item.Username)}
                              className="ml-2 p-1 rounded-full bg-[#6c63ff] hover:bg-[#8882ff] text-white transition-all duration-300 inline-flex items-center"
                            >
                              <img
                                src="src/assets/copy.svg"
                                alt="Copy"
                                className="w-4 h-4"
                              />
                            </button>
                          </>
                        )}
                      </td>

                      {/* Password */}
                      <td className="px-4 py-2 text-gray-800 text-sm md:text-base font-medium truncate">
                        {editIndex === index ? (
                          <input
                            value={editData.Password}
                            onChange={handleEditChange}
                            name="Password"
                            className="w-full p-2 rounded-md border border-gray-300 text-sm"
                          />
                        ) : (
                          <>
                            {item.Password}
                            <button
                              onClick={() => copyToClipboard(item.Password)}
                              className="ml-2 p-1 rounded-full bg-[#6c63ff] hover:bg-[#8882ff] text-white transition-all duration-300 inline-flex items-center"
                            >
                              <img
                                src="src/assets/copy.svg"
                                alt="Copy"
                                className="w-4 h-4"
                              />
                            </button>
                          </>
                        )}
                      </td>

                      {/* Actions */}
                      <td className="px-4 py-2 flex justify-center items-center space-x-2">
                        {editIndex === index ? (
                          <button
                            onClick={() => saveEdit(index)}
                            className="px-3 py-1 bg-green-500 text-white text-sm rounded-md hover:bg-green-600"
                          >
                            Save
                          </button>
                        ) : (
                          <>
                            {/* Edit Button */}
                            <button
                              onClick={() => startEditing(index)}
                              className="flex justify-center items-center relative group p-2 rounded-full bg-gradient-to-r from-[#4caf50] to-[#81c784] hover:from-[#81c784] hover:to-[#4caf50] shadow-md hover:shadow-lg transition-all duration-300"
                            >
                              <span className="absolute inset-0 rounded-full bg-gradient-to-r blur-md opacity-0 group-hover:opacity-100 transition duration-300"></span>
                              <lord-icon
                                src="https://cdn.lordicon.com/swcqkzdc.json"
                                trigger="hover"
                                colors="primary:#ffffff"
                                style={{ width: "20px", height: "20px" }}
                              ></lord-icon>
                            </button>

                            {/* Delete Button */}
                            <button
                              onClick={() => deletePassword(index)}
                              className="flex justify-center items-center relative group p-2 rounded-full bg-gradient-to-r from-[#ff6b6b] to-[#ff8787] hover:from-[#ff8787] hover:to-[#ff6b6b] shadow-md hover:shadow-lg transition-all duration-300"
                            >
                              <span className="absolute inset-0 rounded-full bg-gradient-to-r blur-md opacity-0 group-hover:opacity-100 transition duration-300"></span>
                              <lord-icon
                                src="https://cdn.lordicon.com/wpyrrmcq.json"
                                trigger="hover"
                                colors="primary:#ffffff"
                                style={{ width: "20px", height: "20px" }}
                              ></lord-icon>
                            </button>
                          </>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Manager;