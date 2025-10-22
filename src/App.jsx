import { useState } from "react"
import Nav from "./Navigation/Nav"
import Products from "./Products/Products"
import Recommended from "./Recommended/Recommended"
import Sidebar from "./Sidebar/Sidebar"
import product from "./db/data"
import Card from "./components/Card"


function App() {

  const [selectedCategory, setSelectedCategory] = useState(null)
  const [query, setQuery] = useState("")

  const handleInputChange = event => {
    setQuery(event.target.value)
  }

  const filteredItems = product.filter(product => product.title.toLocaleLowerCase().indexOf(query.toLocaleLowerCase()) !== -1)

  const handleChange = event => {
    setSelectedCategory(event.target.value)
  }

  const handleClick = event => {
    setSelectedCategory(event.target.value)
  }

  function filteredData(product, selected, query) {
    let filteredProduct = product

    if (query) {
      filteredProduct = filteredItems
    }

    if (selected) {
      filteredProduct = filteredProduct.filter(
        ({ category, color, company, newPrice, title }) =>
          category === selected ||
          color === selected ||
          company === selected ||
          newPrice === selected ||
          title === selected)
    }

    return filteredProduct.map(({ img, title, star, reviews, newPrice, prevPrice }) => (
      <Card key={Math.random()}
        img={img}
        title={title}
        star={star}
        reviews={reviews}
        newPrice={newPrice}
        prevPrice={prevPrice}
      />
    ))
  }

  const result = filteredData(product, selectedCategory, query)
  return (
    <>
      <Sidebar handleChange={handleChange} />
      <Nav query={query} handleInputChange={handleInputChange} />
      <Recommended handleClick={handleClick} />
      <Products result={result} />
    </>
  )
}

export default App
