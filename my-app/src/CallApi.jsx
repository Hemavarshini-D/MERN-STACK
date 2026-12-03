import React, { useState, useEffect } from "react";

function CallApi() {
  const [data, setData] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts",
          {
                method: "POST",
                body: JSON.stringify({
                title: "foo",
                body: "bar",
                userId: 1,
            }),
            headers: {
              "Content-type": "application/json; ",
            },
          }
        );

        const result = await response.json();

        setData(result);
      } catch (error) {
        console.log("Error:", error);
      }
    }

    fetchData();
  }, []);

  return (
    <>
      <h1>Call API</h1>

      {data && (
        <div>
          <h2>Post Created Successfully</h2>
          <p>ID: {data.id}</p>
          <p>Title: {data.title}</p>
          <p>Body: {data.body}</p>
          <p>User ID: {data.userId}</p>
        </div>
      )}
    </>
  );
}

export default CallApi;