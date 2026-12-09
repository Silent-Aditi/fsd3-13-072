function Book() {
  return (
    <>
      <h1>Let us</h1>
      <h3>Price: $40.00</h3>
    </>
  );
}

function App() {
  const books = [
    {
      name: "Let Us C",
      price: 550,
    },
    {
      name: "Java Programming",
      price: 450,
    },
    {
      name: "Python",
      price: 600,
    },
    {
      name: "React JS",
      price: 750,
    },
    {
      name: "C++ Programming",
      price: 500,
    },
  ];
   return (
    <>
      <h2>List of Books</h2>

      <Book {...books[0]} />
      <Book {...books[1]} />
      <Book {...books[2]} />
      <Book {...books[3]} />
      <Book {...books[4]} />
    </>
  );
}

export default App;