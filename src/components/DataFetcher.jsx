import { useState, useEffect } from 'react';

function DataFetcher() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users/1')
      .then(response => response.json())
      .then(json => {
        setData(json);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error:', error);
        setLoading(false);
      });
  }, []);

  return (
    <div className="component-card">
      <h2>3. Data Fetcher (useEffect)</h2>
      {loading ? (
        <p>Loading...</p>
      ) : data ? (
        <div>
          <p><strong>User:</strong> {data.name}</p>
          <p><strong>Username:</strong> {data.username}</p>
          <p><strong>City:</strong> {data.address?.city}</p>
        </div>
      ) : (
        <p>Failed to load data</p>
      )}
    </div>
  );
}

export default DataFetcher;