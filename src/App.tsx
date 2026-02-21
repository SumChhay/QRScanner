import { QrScanner } from "./components/QrScanner"

function App() {

  return (
    <>
     <QrScanner
          onDecode={(result) => alert(result)}
          onError={(error) => console.log(error?.message)}
      />
    </>
  )
}

export default App