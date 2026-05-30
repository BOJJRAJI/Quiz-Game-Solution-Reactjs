import {Route, Switch, Redirect} from 'react-router-dom'
import Login from './components/Login'
import Home from './components/Home'
import QuizGameRoute from './components/QuizGameRoute'
import GameResultRoute from './components/GameResultRoute'
import GameReportsRoute from './components/GameReportsRoute'
import NotFound from './components/NotFound'
import ProtectedRoute from './components/ProtectedRoute'

import './App.css'

// Replace your code here
function App() {
  return (
    <Switch>
      <Route exact path="/login" component={Login} />
      <ProtectedRoute exact path="/" component={Home} />
      <ProtectedRoute exact path="/quiz-game" component={QuizGameRoute} />
      <ProtectedRoute exact path="/game-results" component={GameResultRoute} />
      <ProtectedRoute exact path="/game-report" component={GameReportsRoute} />
      <Route exact path="/not-found" component={NotFound} />
      <Redirect to="/not-found" />
    </Switch>
  )
}

export default App
