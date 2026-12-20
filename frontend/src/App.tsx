import { Route, Switch } from 'wouter'
import { About } from '@/pages/About'
import { Home } from '@/pages/Home'
import { NotFound } from '@/pages/NotFound'

export default function App() {
  return (
    <Switch>
      <Route path="/">
        <Home />
      </Route>
      <Route path="/about">
        <About />
      </Route>
      <Route>
        <NotFound />
      </Route>
    </Switch>
  )
}
