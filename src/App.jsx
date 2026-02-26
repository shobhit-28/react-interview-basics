import { useState } from "react"
import AutoScroll from "./Components/AutoScroll"
import InfiniteScroll from "./Components/InfiniteScroll"
import NestedCheckList from "./Components/NestedCheckList"
import { fruits } from "./Data/nestedData"

function App() {
  const [checkListData, setCheckListData] = useState(fruits)

  return (
    <>
      <h3 style={{ textAlign: 'center', marginBottom: '10px' }}>React Basics</h3>
      {/* <InfiniteScroll /> */}
      {/* <AutoScroll /> */}
      <NestedCheckList data={checkListData} setData={setCheckListData} />
    </>
  )
}

export default App
