import { MainPage } from '@/pages'
import {StoreProvider} from "@/app/providers";

function App() {
  return (
      <StoreProvider>
        <MainPage/>
      </StoreProvider>
  )
}

export default App
