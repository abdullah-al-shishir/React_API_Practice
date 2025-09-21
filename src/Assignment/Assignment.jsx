import React, { useEffect, useState } from "react";
import User from "./User";

const Assignment = () => {
  const [users, setUsers] = useState(null);
  const [isLoading, setisLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setTimeout(() => {
      fetch("https://jsonplaceholder.typicode.com/users")
        .then((res) => {
          if (!res.ok) {
            throw Error("Opps! Users not found.");
          } else {
            return res.json();
          }
        })
        .then((data) => {
          setUsers(data);
          setisLoading(false);
        })
        .catch((error) => {
          setError(error.message);
          setisLoading(false);
        });
    }, 1000);
  }, []);

  const USER =
    users && users.map((user, index) => <User key={index} USER={user} />);

  const loadingMsge = "Loading Users...";

  return (
    <div className="">
      <div className="grid justify-center text-center">
        <h1 className="text-center text-white text-3xl font-bold p-4">
          Users Management App
        </h1>
        {isLoading && <p className="text-white">{loadingMsge}</p>}
        {error && <p className="text-red-400">{error}</p>}
      </div>

      <div className="grid  md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {users && users.map((user) => <User key={user.id} user={user} />)}
      </div>
    </div>
  );
};

export default Assignment;
