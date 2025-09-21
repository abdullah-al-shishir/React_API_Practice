import React from "react";

const User = (props) => {
  const { user } = props;

  return (
    <div className="m-2 ml-3 mr-3 bg-gray-900 p-3 text-white rounded-xl">
      <h1 className="text-xl font-bold">{user.id}</h1>
      <p className="text-amber-300 text-xl">{user.name}</p>
      <p>{user.email}</p>
      <p className="hover:underline">{user.phone}</p>
    </div>
  );
};

export default User;
