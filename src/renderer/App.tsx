import Game from './components/Game'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-100">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-purple-800 mb-2">
            百合战域
          </h1>
          <p className="text-lg text-purple-600">
            Silk & Struggle - 双人回合制文字对抗游戏
          </p>
        </header>
        <Game />
      </div>
    </div>
  )
}

export default App

