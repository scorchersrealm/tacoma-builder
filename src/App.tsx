import { Scene } from './components/Scene'
import { Configurator } from './components/ui/Configurator'
import './App.css'

export default function App() {
  return (
    <div className="app">
      <div className="app__viewport">
        <div className="app__stage">
          <Scene />
        </div>
        <Configurator />
      </div>
    </div>
  )
}
