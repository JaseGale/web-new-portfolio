import Box from "./components/Box"
import Aside from "./layout/Aside"
import Footer from "./layout/Footer"
import Header from "./layout/Header"
import Main from "./layout/Main"


function App() {
  return (
   <>

   <Box className="principal-box">
      <img src="src\images\pattern-rings.svg" alt="Imagen de Patrones" className="pattern-rings" />
      <img src="src\images\pattern-rings.svg" alt="Imagen de Patrones" className="pattern-rings-2" />
      <img src="src\images\pattern-rings.svg" alt="Imagen de Patrones" className="pattern-rings-3" />
      <Header/>
      <Aside/>
      <Main/>
      <Footer/>
    </Box>
  </>
  )
}

export default App
